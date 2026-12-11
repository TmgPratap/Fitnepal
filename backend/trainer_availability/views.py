from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from accounts.permissions import IsAdmin

from .models import TrainerAvailability
from .serializers import TrainerAvailabilitySerializer


class TrainerAvailabilityViewSet(viewsets.ModelViewSet):
    serializer_class = TrainerAvailabilitySerializer

    def get_queryset(self):
        queryset = TrainerAvailability.objects.select_related(
            "trainer",
            "trainer__user",
        )

        trainer_id = self.request.query_params.get("trainer")

        if trainer_id:
            queryset = queryset.filter(trainer_id=trainer_id)

        day = self.request.query_params.get("day")

        if day is not None:
            queryset = queryset.filter(day_of_week=day)

        return queryset

    def get_permissions(self):
        return [
            IsAuthenticated(),
            IsAdmin(),
        ]