from django.contrib import admin

from .models import TrainerBooking


@admin.register(TrainerBooking)
class TrainerBookingAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "member",
        "trainer",
        "booking_date",
        "start_time",
        "end_time",
        "status",
        "created_at",
    )

    list_filter = (
        "status",
        "booking_date",
        "trainer",
    )

    search_fields = (
        "member__user__first_name",
        "member__user__last_name",
        "member__user__email",
        "trainer__user__first_name",
        "trainer__user__last_name",
        "trainer__user__email",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    ordering = ("-booking_date", "-start_time")