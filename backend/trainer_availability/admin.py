from django.contrib import admin

from .models import TrainerAvailability


@admin.register(TrainerAvailability)
class TrainerAvailabilityAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "trainer",
        "day_of_week",
        "start_time",
        "end_time",
    )

    list_filter = (
        "day_of_week",
        "trainer",
    )

    search_fields = (
        "trainer__user__first_name",
        "trainer__user__last_name",
        "trainer__user__email",
    )

    ordering = (
        "day_of_week",
        "start_time",
    )