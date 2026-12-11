
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from accounts.permissions import IsAdmin
from .models import Maintenance
from .serializers import MaintenanceSerializer


class MaintenanceViewSet(viewsets.ModelViewSet):
    serializer_class = MaintenanceSerializer
    permission_classes = [IsAuthenticated, IsAdmin]

    def get_queryset(self):
        queryset = Maintenance.objects.select_related(
            "equipment"
        ).all()

        equipment_id = self.request.query_params.get("equipment")
        status = self.request.query_params.get("status")
        priority = self.request.query_params.get("priority")
        maintenance_type = self.request.query_params.get("maintenance_type")

        if equipment_id:
            queryset = queryset.filter(equipment_id=equipment_id)

        if status:
            queryset = queryset.filter(status=status)

        if priority:
            queryset = queryset.filter(priority=priority)

        if maintenance_type:
            queryset = queryset.filter(
                maintenance_type=maintenance_type
            )

        return queryset
