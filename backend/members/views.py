from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from accounts.permissions import IsAdmin, IsMember

from .models import Member
from .serializers import MemberSerializer


class MemberViewSet(viewsets.ModelViewSet):
    serializer_class = MemberSerializer

    def get_queryset(self):
        return (
            Member.objects
            .select_related("user")
            .filter(user__is_active=True)
            .order_by("-created_at")
        )

    def get_permissions(self):
        if self.action == "me":
            return [IsAuthenticated(), IsMember()]

        return [IsAuthenticated(), IsAdmin()]

    def perform_destroy(self, instance):
        instance.user.is_active = False
        instance.user.save(update_fields=["is_active"])

    @action(detail=False, methods=["get"])
    def me(self, request):
        try:
            member = Member.objects.select_related("user").get(
                user=request.user
            )
        except Member.DoesNotExist:
            return Response(
                {"detail": "Member profile not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = self.get_serializer(member)

        return Response(serializer.data)
