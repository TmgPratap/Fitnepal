
from django.conf import settings
from django.db import models


class Trainer(models.Model):
    class Gender(models.TextChoices):
        MALE = "Male", "Male"
        FEMALE = "Female", "Female"
        OTHER = "Other", "Other"

    class Status(models.TextChoices):
        ACTIVE = "Active", "Active"
        INACTIVE = "Inactive", "Inactive"

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="trainer_profile",
    )

    gender = models.CharField(
        max_length=10,
        choices=Gender.choices,
        blank=True,
    )

    date_of_birth = models.DateField(
        null=True,
        blank=True,
    )

    specialization = models.CharField(
        max_length=150,
        help_text="Primary training specialization.",
    )

    experience_years = models.PositiveIntegerField(
        default=0,
        help_text="Number of years of training experience.",
    )

    certifications = models.JSONField(
        default=list,
        blank=True,
        help_text="List of trainer certifications.",
    )

    bio = models.TextField(
        blank=True,
        help_text="Short professional biography.",
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.ACTIVE,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        name = self.user.get_full_name().strip()

        if name:
            return f"{name} - {self.specialization}"

        return f"{self.user.email} - {self.specialization}"
