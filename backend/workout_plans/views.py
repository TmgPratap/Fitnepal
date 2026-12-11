
from rest_framework import filters, viewsets
from rest_framework.exceptions import PermissionDenied

from trainers.models import Trainer
from trainer_bookings.models import TrainerBooking

from .models import (
    WorkoutPlan,
    DailyWorkoutAssignment,
)
from .permissions import (
    IsAdminOrTrainerReadOnly,
    IsAdminOrTrainer,
    CanManageDailyWorkoutAssignment,
)
from .serializers import (
    WorkoutPlanSerializer,
    DailyWorkoutAssignmentSerializer,
)


class WorkoutPlanViewSet(viewsets.ModelViewSet):
    queryset = WorkoutPlan.objects.select_related(
        "assigned_trainer__user"
    ).prefetch_related(
        "exercises__exercise"
    )

    serializer_class = WorkoutPlanSerializer
    permission_classes = [IsAdminOrTrainerReadOnly]

    filter_backends = [
        filters.SearchFilter,
    ]

    search_fields = [
        "name",
        "description",
    ]

    def get_queryset(self):
        queryset = super().get_queryset()

        goal = self.request.query_params.get("goal")
        difficulty = self.request.query_params.get("difficulty")
        status = self.request.query_params.get("status")
        trainer = self.request.query_params.get("assignedTrainer")

        if goal:
            queryset = queryset.filter(goal=goal)

        if difficulty:
            queryset = queryset.filter(difficulty=difficulty)

        if status:
            queryset = queryset.filter(status=status)

        if trainer:
            queryset = queryset.filter(
                assigned_trainer_id=trainer
            )

        return queryset


class DailyWorkoutAssignmentViewSet(viewsets.ModelViewSet):
    serializer_class = DailyWorkoutAssignmentSerializer

    permission_classes = [
        IsAdminOrTrainer,
        CanManageDailyWorkoutAssignment,
    ]

    queryset = DailyWorkoutAssignment.objects.select_related(
        "member__user",
        "trainer__user",
        "workout_plan",
    ).prefetch_related(
        "exercises"
    )

    def get_queryset(self):
        queryset = super().get_queryset()

        user = self.request.user
        role = getattr(user, "role", None)

        # Admin can access every assignment.
        if role == "ADMIN":
            return queryset

        # Trainer can access only assignments belonging to
        # their trainer profile and authorized members.
        if role == "TRAINER":
            try:
                trainer_profile = user.trainer_profile
            except Trainer.DoesNotExist:
                return queryset.none()

            valid_member_ids = TrainerBooking.objects.filter(
                trainer=trainer_profile,
                status__in=[
                    TrainerBooking.Status.CONFIRMED,
                    TrainerBooking.Status.COMPLETED,
                ],
            ).values_list(
                "member_id",
                flat=True,
            )

            return queryset.filter(
                trainer=trainer_profile,
                member_id__in=valid_member_ids,
            ).distinct()

        return queryset.none()

    def perform_create(self, serializer):
        user = self.request.user

        # Trainers must create assignments under their own profile.
        if getattr(user, "role", None) == "TRAINER":
            try:
                trainer_profile = user.trainer_profile
            except Trainer.DoesNotExist:
                raise PermissionDenied(
                    "Trainer profile not found."
                )

            requested_trainer = serializer.validated_data.get(
                "trainer"
            )

            if requested_trainer != trainer_profile:
                raise PermissionDenied(
                    "You can only create assignments under your own profile."
                )

        serializer.save()
