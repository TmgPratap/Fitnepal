
from rest_framework.permissions import BasePermission


class IsAdmin(BasePermission):
    message = "Only administrators can access this resource."

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role == "ADMIN"
        )


class IsTrainer(BasePermission):
    message = "Only trainers can access this resource."

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role == "TRAINER"
        )


class IsMember(BasePermission):
    message = "Only members can access this resource."

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role == "MEMBER"
        )


class IsAdminOrTrainer(BasePermission):
    message = "Only administrators and trainers can access this resource."

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role in ["ADMIN", "TRAINER"]
        )
