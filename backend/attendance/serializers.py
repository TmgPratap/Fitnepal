
from rest_framework import serializers

from .models import Attendance


class AttendanceSerializer(serializers.ModelSerializer):
    member_name = serializers.CharField(
        source="member.user.get_full_name",
        read_only=True,
    )

    member_email = serializers.EmailField(
        source="member.user.email",
        read_only=True,
    )

    member_id = serializers.IntegerField(
        source="member.id",
        read_only=True,
    )

    class Meta:
        model = Attendance
        fields = [
            "id",
            "member_id",
            "member_name",
            "member_email",
            "attendance_date",
            "check_in_time",
            "check_out_time",
            "checkout_method",
            "status",
            "notes",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "member_id",
            "member_name",
            "member_email",
            "attendance_date",
            "check_in_time",
            "check_out_time",
            "checkout_method",
            "status",
            "created_at",
            "updated_at",
        ]
