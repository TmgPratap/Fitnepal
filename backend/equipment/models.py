
from django.db import models


class Equipment(models.Model):
    class Category(models.TextChoices):
        CARDIO = "Cardio", "Cardio"
        STRENGTH = "Strength", "Strength"
        FREE_WEIGHTS = "Free Weights", "Free Weights"
        FUNCTIONAL = "Functional Training", "Functional Training"
        OTHER = "Other", "Other"

    class Condition(models.TextChoices):
        EXCELLENT = "Excellent", "Excellent"
        GOOD = "Good", "Good"
        FAIR = "Fair", "Fair"
        POOR = "Poor", "Poor"

    class Status(models.TextChoices):
        AVAILABLE = "Available", "Available"
        IN_USE = "In Use", "In Use"
        MAINTENANCE = "Under Maintenance", "Under Maintenance"
        RETIRED = "Retired", "Retired"

    name = models.CharField(max_length=150)

    category = models.CharField(
        max_length=30,
        choices=Category.choices,
        default=Category.OTHER,
    )

    brand = models.CharField(max_length=100, blank=True)
    model = models.CharField(max_length=100, blank=True)

    quantity = models.PositiveIntegerField(default=1)

    condition = models.CharField(
        max_length=20,
        choices=Condition.choices,
        default=Condition.GOOD,
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.AVAILABLE,
    )

    purchase_date = models.DateField(null=True, blank=True)

    purchase_cost = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        null=True,
        blank=True,
    )

    location = models.CharField(max_length=150, blank=True)

    last_maintenance = models.DateField(null=True, blank=True)

    next_maintenance = models.DateField(null=True, blank=True)

    description = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["name"]
        verbose_name = "Equipment"
        verbose_name_plural = "Equipment"

    def __str__(self):
        return self.name
