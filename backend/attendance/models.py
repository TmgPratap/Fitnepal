
from django.db import models
from django.core.exceptions import ValidationError


class Attendance(models.Model):
    class Status(models.TextChoices):
        PRESENT = "Present", "Present"

    class CheckoutMethod(models.TextChoices):
        MANUAL = "manual", "Manual"
        AUTOMATIC = "automatic", "Automatic"

    member = models.ForeignKey(
        "members.Member",
        on_delete=models.PROTECT,
        related_name="attendance_records",
    )

    attendance_date = models.DateField()

    check_in_time = models.DateTimeField()
    check_out_time = models.DateTimeField(null=True, blank=True)

    checkout_method = models.CharField(
        max_length=20,
        choices=CheckoutMethod.choices,
        null=True,
        blank=True,
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PRESENT,
    )

    notes = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-attendance_date", "-check_in_time"]
        constraints = [
            models.UniqueConstraint(
                fields=["member", "attendance_date"],
                name="unique_member_attendance_per_day",
            )
        ]

    def clean(self):
        if (
            self.check_out_time
            and self.check_out_time < self.check_in_time
        ):
            raise ValidationError(
                "Check-out time cannot be earlier than check-in time."
            )

        if self.checkout_method and not self.check_out_time:
            raise ValidationError(
                "Checkout method requires a checkout time."
            )

    def __str__(self):
        return (
            f"{self.member.user.get_full_name()} - "
            f"{self.attendance_date} - {self.status}"
        )
