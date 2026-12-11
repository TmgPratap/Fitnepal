from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from accounts.permissions import IsAdmin

from .models import MembershipPlan
from .serializers import MembershipPlanSerializer


class MembershipPlanViewSet(viewsets.ModelViewSet):
    serializer_class = MembershipPlanSerializer

    def get_queryset(self):
        return MembershipPlan.objects.all().order_by("price")

    def get_permissions(self):
        return [
            IsAuthenticated(),
            IsAdmin(),
        ]