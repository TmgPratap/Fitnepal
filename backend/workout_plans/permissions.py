
from rest_framework.permissions import BasePermission, SAFE_METHODS

from trainers.models import Trainer
from trainer_bookings.models import TrainerBooking


class IsAdminOrTrainerReadOnly(BasePermission):
    """
    Admin: full access to workout plan templates.
    Trainer: read-only access to workout plan templates.
    """

    message = "You do not have permission to perform this action."

    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        role = getattr(user, "role", None)

        if role == "ADMIN":
            return True

        if role == "TRAINER":
            return request.method in SAFE_METHODS

        return False


class IsAdminOrTrainer(BasePermission):
    """
    Only authenticated Admin and Trainer users
    can access assignment management.
    """

    message = "Only admins and trainers can access this resource."

    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        return getattr(user, "role", None) in [
            "ADMIN",
            "TRAINER",
        ]



class CanManageDailyWorkoutAssignment(BasePermission):
    """
    Admin: full access.

    Trainer:
    - Can view their own authorized assignments.
    - Can edit assignments only while they are Assigned.
    - Cannot delete assignments.
    """

    message = (
        "You do not have permission to access this workout assignment."
    )

    def has_object_permission(self, request, view, obj):
        user = request.user
        role = getattr(user, "role", None)

        if role == "ADMIN":
            return True

        if role != "TRAINER":
            return False

        try:
            trainer_profile = user.trainer_profile
        except Trainer.DoesNotExist:
            return False

        # Assignment must belong to this trainer.
        if obj.trainer_id != trainer_profile.id:
            return False

        # Trainer must still have an authorized booking with the member.
        has_valid_booking = TrainerBooking.objects.filter(
            member=obj.member,
            trainer=trainer_profile,
            status__in=[
                TrainerBooking.Status.CONFIRMED,
                TrainerBooking.Status.COMPLETED,
            ],
        ).exists()

        if not has_valid_booking:
            return False

        # Trainers can view their assignments.
        if request.method in SAFE_METHODS:
            return True

        # Trainers can edit only assignments that have not started.
        if request.method in ["PUT", "PATCH"]:
            return obj.status == "Assigned"

        # Trainers cannot delete assignments.
        return False

