
from django.contrib import admin

from .models import Maintenance


@admin.register(Maintenance)
class MaintenanceAdmin(admin.ModelAdmin):
    list_display = (
        "equipment",
        "maintenance_type",
        "priority",
        "status",
        "scheduled_date",
        "assigned_technician",
        "cost",
    )

    list_filter = (
        "maintenance_type",
        "priority",
        "status",
        "scheduled_date",
    )

    search_fields = (
        "equipment__name",
        "assigned_technician",
        "description",
    )

    ordering = ("-scheduled_date",)
