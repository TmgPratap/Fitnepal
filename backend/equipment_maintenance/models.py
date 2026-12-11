
from django.db import models


class Maintenance(models.Model):

    class MaintenanceType(models.TextChoices):
        PREVENTIVE = "Preventive", "Preventive"
        CORRECTIVE = "Corrective", "Corrective"
        INSPECTION = "Inspection", "Inspection"

    class Priority(models.TextChoices):
        LOW = "Low", "Low"
        MEDIUM = "Medium", "Medium"
        HIGH = "High", "High"
        CRITICAL = "Critical", "Critical"

    class Status(models.TextChoices):
        PENDING = "Pending", "Pending"
        IN_PROGRESS = "In Progress", "In Progress"
        COMPLETED = "Completed", "Completed"
        CANCELLED = "Cancelled", "Cancelled"

    equipment = models.ForeignKey(
        "equipment.Equipment",
        on_delete=models.PROTECT,
        related_name="maintenance_records",
    )

    maintenance_type = models.CharField(
        max_length=20,
        choices=MaintenanceType.choices,
        default=MaintenanceType.PREVENTIVE,
    )

    priority = models.CharField(
        max_length=20,
        choices=Priority.choices,
        default=Priority.MEDIUM,
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PENDING,
    )

    scheduled_date = models.DateField()

    completed_date = models.DateField(
        null=True,
        blank=True,
    )

    assigned_technician = models.CharField(
        max_length=150,
    )

    cost = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0,
    )

    description = models.TextField()

    notes = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-scheduled_date", "-created_at"]
        verbose_name = "Maintenance"
        verbose_name_plural = "Maintenance Records"

    def __str__(self):
        return f"{self.equipment.name} - {self.maintenance_type}"
