
from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsAdminOrTrainerReadOnly(BasePermission):
    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False

        role = getattr(request.user, "role", None)

        if role == "ADMIN":
            return True

        if role == "TRAINER" and request.method in SAFE_METHODS:
            return True

        return False
