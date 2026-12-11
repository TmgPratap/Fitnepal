
from django.db import transaction
from rest_framework import serializers

from accounts.models import User
from .models import Trainer


class TrainerSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField(read_only=True)

    assigned_members = serializers.SerializerMethodField(read_only=True)

    email = serializers.EmailField(
        source="user.email",
        required=True,
    )

    first_name = serializers.CharField(
        source="user.first_name",
        required=False,
        allow_blank=True,
    )

    last_name = serializers.CharField(
        source="user.last_name",
        required=False,
        allow_blank=True,
    )

    phone = serializers.CharField(
        source="user.phone",
        required=False,
        allow_blank=True,
    )

    password = serializers.CharField(
        write_only=True,
        required=True,
        min_length=8,
        style={"input_type": "password"},
    )

    is_active = serializers.BooleanField(
        source="user.is_active",
        read_only=True,
    )

    class Meta:
        model = Trainer
        fields = [
            "id",
            "name",
            "email",
            "first_name",
            "last_name",
            "phone",
            "password",
            "gender",
            "date_of_birth",
            "specialization",
            "experience_years",
            "certifications",
            "bio",
            "status",
            "assigned_members",
            "is_active",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "name",
            "is_active",
            "created_at",
            "updated_at",
        ]

    def get_name(self, obj):
        full_name = obj.user.get_full_name().strip()
        return full_name or obj.user.email

    def get_assigned_members(self, obj):
        return (
            obj.bookings
            .exclude(status="Cancelled")
            .values("member_id")
            .distinct()
            .count()
        )

    def validate_email(self, value):
        email = value.lower().strip()

        queryset = User.objects.filter(email=email)

        if self.instance:
            queryset = queryset.exclude(
                pk=self.instance.user_id
            )

        if queryset.exists():
            raise serializers.ValidationError(
                "A user with this email already exists."
            )

        return email

    def validate_specialization(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "Specialization is required."
            )

        return value

    def validate_experience_years(self, value):
        if value < 0:
            raise serializers.ValidationError(
                "Experience cannot be negative."
            )

        return value

    def validate_certifications(self, value):
        if not isinstance(value, list):
            raise serializers.ValidationError(
                "Certifications must be a list."
            )

        cleaned = []

        for certification in value:
            if not isinstance(certification, str):
                raise serializers.ValidationError(
                    "Each certification must be text."
                )

            certification = certification.strip()

            if certification:
                cleaned.append(certification)

        return cleaned

    @transaction.atomic
    def create(self, validated_data):
        user_data = validated_data.pop("user")
        password = validated_data.pop("password")

        user = User.objects.create_user(
            email=user_data["email"],
            password=password,
            first_name=user_data.get("first_name", ""),
            last_name=user_data.get("last_name", ""),
            phone=user_data.get("phone", ""),
            role=User.Role.TRAINER,
        )

        trainer = Trainer.objects.create(
            user=user,
            **validated_data,
        )

        return trainer

    @transaction.atomic
    def update(self, instance, validated_data):
        user_data = validated_data.pop("user", {})
        password = validated_data.pop("password", None)

        user = instance.user

        for attr, value in user_data.items():
            setattr(user, attr, value)

        if password:
            user.set_password(password)

        if user_data or password:
            user.save()

        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        instance.save()

        return instance
