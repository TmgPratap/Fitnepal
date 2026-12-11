
from django.contrib import admin

from .models import Attendance


@admin.register(Attendance)
class AttendanceAdmin(admin.ModelAdmin):
    list_display = (
        "member",
        "attendance_date",
        "check_in_time",
        "check_out_time",
        "status",
    )

    list_filter = (
        "status",
        "attendance_date",
    )

    search_fields = (
        "member__user__first_name",
        "member__user__last_name",
        "member__user__email",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )
