from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from accounts.permissions import IsAdmin

from .models import Trainer
from .serializers import TrainerSerializer


class TrainerViewSet(viewsets.ModelViewSet):
    serializer_class = TrainerSerializer

    def get_queryset(self):
        return (
            Trainer.objects
            .select_related("user")
            .filter(user__is_active=True)
            .order_by("-created_at")
        )

    def get_permissions(self):
        return [
            IsAuthenticated(),
            IsAdmin(),
        ]

    def perform_destroy(self, instance):
        """
        Soft-delete the trainer by deactivating the
        associated user account.

        We don't physically delete the trainer because
        future bookings and availability records may
        need to preserve historical trainer data.
        """
        instance.user.is_active = False
        instance.user.save(update_fields=["is_active"])