
from django.contrib import admin

from .models import Equipment


@admin.register(Equipment)
class EquipmentAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "category",
        "brand",
        "quantity",
        "condition",
        "status",
        "location",
    )

    list_filter = (
        "category",
        "condition",
        "status",
    )

    search_fields = (
        "name",
        "brand",
        "model",
        "location",
    )

    ordering = ("name",)
