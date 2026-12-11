from django.contrib import admin

from .models import Trainer


@admin.register(Trainer)
class TrainerAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "get_name",
        "get_email",
        "specialization",
        "experience_years",
        "status",
        "get_user_status",
        "created_at",
    )

    list_filter = (
        "status",
        "user__is_active",
        "specialization",
    )

    search_fields = (
        "user__first_name",
        "user__last_name",
        "user__email",
        "user__phone",
        "specialization",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    ordering = ("-created_at",)

    def get_name(self, obj):
        return obj.user.get_full_name() or obj.user.email

    get_name.short_description = "Name"

    def get_email(self, obj):
        return obj.user.email

    get_email.short_description = "Email"

    def get_user_status(self, obj):
        return "Active" if obj.user.is_active else "Inactive"

    get_user_status.short_description = "Account Status"