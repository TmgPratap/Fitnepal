
from django.contrib import admin

from .models import Member


@admin.register(Member)
class MemberAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "user",
        "gender",
        "membership_plan",
        "status",
        "join_date",
        "expiry_date",
    )

    list_filter = (
        "membership_plan",
        "status",
        "gender",
    )

    search_fields = (
        "user__email",
        "user__first_name",
        "user__last_name",
        "user__phone",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )
