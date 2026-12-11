
from django.conf import settings
from django.db import models


class TrainerBooking(models.Model):
    class Status(models.TextChoices):
        PENDING = "Pending", "Pending"
        CONFIRMED = "Confirmed", "Confirmed"
        CANCELLED = "Cancelled", "Cancelled"
        COMPLETED = "Completed", "Completed"

    class CancelledBy(models.TextChoices):
        MEMBER = "MEMBER", "Member"
        TRAINER = "TRAINER", "Trainer"
        ADMIN = "ADMIN", "Admin"

    member = models.ForeignKey(
        "members.Member",
        on_delete=models.PROTECT,
        related_name="trainer_bookings",
    )

    trainer = models.ForeignKey(
        "trainers.Trainer",
        on_delete=models.PROTECT,
        related_name="bookings",
    )

    booking_date = models.DateField()
    start_time = models.TimeField()
    end_time = models.TimeField()

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PENDING,
    )

    notes = models.TextField(blank=True)

    cancelled_by = models.CharField(
        max_length=20,
        choices=CancelledBy.choices,
        null=True,
        blank=True,
    )

    cancellation_reason = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-booking_date", "-start_time"]

    def __str__(self):
        return (
            f"{self.member} - {self.trainer} "
            f"({self.booking_date})"
        )
