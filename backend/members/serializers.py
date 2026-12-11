from memberships.models import MembershipPlan
from django.db import transaction
from rest_framework import serializers

from accounts.models import User

from .models import Member


class MemberSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(
        source="user.email",
    )

    first_name = serializers.CharField(
        source="user.first_name",
    )

    last_name = serializers.CharField(
        source="user.last_name",
    )

    phone = serializers.CharField(
        source="user.phone",
        required=False,
        allow_blank=True,
    )

    name = serializers.SerializerMethodField()

    password = serializers.CharField(
        write_only=True,
        required=False,
        min_length=8,
    )

    is_active = serializers.BooleanField(
        source="user.is_active",
        read_only=True,
    )

    plan = serializers.PrimaryKeyRelatedField(
        source="membership_plan",
        queryset=MembershipPlan.objects.filter(
            status=MembershipPlan.Status.ACTIVE
        ),
    )

    plan_name = serializers.CharField(
        source="membership_plan.name",
        read_only=True,
    )

    plan_price = serializers.DecimalField(
        source="membership_plan.price",
        max_digits=10,
        decimal_places=2,
        read_only=True,
    )

    plan_duration = serializers.IntegerField(
        source="membership_plan.duration",
        read_only=True,
    )

    plan_features = serializers.ListField(
        source="membership_plan.features",
        read_only=True,
    )

    class Meta:
        model = Member
        fields = [
            "id",
            "email",
            "first_name",
            "last_name",
            "phone",
            "name",
            "password",
            "gender",
            "date_of_birth",
            "address",
            "plan",
            "plan_name",
            "plan_price",
            "plan_duration",
            "plan_features",
            "status",
            "join_date",
            "expiry_date",
            "emergency_contact",
            "notes",
            "is_active",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "name",
            "plan_name",
            "plan_price",
            "plan_duration",
            "plan_features",
            "is_active",
            "created_at",
            "updated_at",
        ]

    def get_name(self, obj):
        full_name = obj.user.get_full_name().strip()

        return full_name or obj.user.email

    def validate_email(self, value):
        queryset = User.objects.filter(email__iexact=value)

        if self.instance:
            queryset = queryset.exclude(
                pk=self.instance.user_id
            )

        if queryset.exists():
            raise serializers.ValidationError(
                "A user with this email already exists."
            )

        return value

    @transaction.atomic
    def create(self, validated_data):
        user_data = validated_data.pop("user")
        password = validated_data.pop("password", None)

        email = user_data["email"]
        first_name = user_data.get("first_name", "")
        last_name = user_data.get("last_name", "")
        phone = user_data.get("phone", "")

        user = User.objects.create_user(
            email=email,
            password=password,
            first_name=first_name,
            last_name=last_name,
            phone=phone,
            role=User.Role.MEMBER,
            is_active=True,
            is_staff=False,
            is_superuser=False,
        )

        return Member.objects.create(
            user=user,
            **validated_data,
        )

    @transaction.atomic
    def update(self, instance, validated_data):
        user_data = validated_data.pop(
            "user",
            {},
        )

        password = validated_data.pop(
            "password",
            None,
        )

        user = instance.user

        if "email" in user_data:
            user.email = user_data["email"]

        if "first_name" in user_data:
            user.first_name = user_data["first_name"]

        if "last_name" in user_data:
            user.last_name = user_data["last_name"]

        if "phone" in user_data:
            user.phone = user_data["phone"]

        if password:
            user.set_password(password)

        user.save()

        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        instance.save()

        return instance