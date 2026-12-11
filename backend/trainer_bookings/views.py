
from datetime import datetime, timedelta

from django.db import transaction
from django.utils import timezone

from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from accounts.permissions import IsAdmin, IsMember
from trainer_availability.models import TrainerAvailability
from trainers.models import Trainer

from .models import TrainerBooking
from .serializers import TrainerBookingSerializer


class TrainerBookingViewSet(viewsets.ModelViewSet):
    serializer_class = TrainerBookingSerializer

    def get_queryset(self):
        queryset = TrainerBooking.objects.select_related(
            "member",
            "member__user",
            "trainer",
            "trainer__user",
        )

        user = self.request.user
        role = getattr(user, "role", None)

        if role == "ADMIN":
            return queryset

        if role == "MEMBER":
            return queryset.filter(member__user=user)

        if role == "TRAINER":
            return queryset.filter(trainer__user=user)

        return queryset.none()

    def get_permissions(self):
        if self.action in ["create", "available_slots"]:
            return [IsAuthenticated(), IsMember()]

        if self.action in ["list", "retrieve"]:
            return [IsAuthenticated()]

        if self.action in [
            "cancel",
            "confirm",
            "reject",
            "complete",
        ]:
            return [IsAuthenticated()]

        if self.action in [
            "update",
            "partial_update",
            "destroy",
        ]:
            return [IsAuthenticated(), IsAdmin()]

        return [IsAuthenticated(), IsAdmin()]

    def update(self, request, *args, **kwargs):
        if any(
            field in request.data
            for field in [
                "trainer",
                "booking_date",
                "start_time",
                "end_time",
                "status",
            ]
        ):
            return Response(
                {
                    "detail": (
                        "Booking schedule and status cannot be changed "
                        "directly. Use the appropriate booking action."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        return super().update(request, *args, **kwargs)

    def destroy(self, request, *args, **kwargs):
        return Response(
            {
                "detail": (
                    "Bookings cannot be permanently deleted. "
                    "Use the cancel endpoint instead."
                )
            },
            status=status.HTTP_405_METHOD_NOT_ALLOWED,
        )

    def _cancel_booking(self, booking, user, reason=""):
        role = getattr(user, "role", None)

        if role == "ADMIN":
            cancelled_by = TrainerBooking.CancelledBy.ADMIN

        elif role == "MEMBER" and booking.member.user_id == user.id:
            cancelled_by = TrainerBooking.CancelledBy.MEMBER

        elif role == "TRAINER" and booking.trainer.user_id == user.id:
            cancelled_by = TrainerBooking.CancelledBy.TRAINER

        else:
            raise PermissionDenied(
                "You cannot cancel this booking."
            )

        if booking.status in [
            TrainerBooking.Status.CANCELLED,
            TrainerBooking.Status.COMPLETED,
        ]:
            return Response(
                {"detail": "This booking cannot be cancelled."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        booking.status = TrainerBooking.Status.CANCELLED
        booking.cancelled_by = cancelled_by
        booking.cancellation_reason = reason.strip()

        booking.save(
            update_fields=[
                "status",
                "cancelled_by",
                "cancellation_reason",
                "updated_at",
            ]
        )

        return Response(
            {
                "message": "Booking cancelled successfully.",
                "booking": self.get_serializer(booking).data,
            },
            status=status.HTTP_200_OK,
        )

    @action(detail=True, methods=["post"])
    def cancel(self, request, pk=None):
        booking = self.get_object()

        reason = request.data.get("reason", "")

        if not isinstance(reason, str):
            return Response(
                {"reason": "Reason must be a string."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return self._cancel_booking(
            booking,
            request.user,
            reason,
        )

    @action(detail=True, methods=["post"])
    def confirm(self, request, pk=None):
        booking = self.get_object()
        role = getattr(request.user, "role", None)

        is_admin = role == "ADMIN"
        is_assigned_trainer = (
            role == "TRAINER"
            and booking.trainer.user_id == request.user.id
        )

        if not is_admin and not is_assigned_trainer:
            raise PermissionDenied(
                "Only the assigned trainer or admin can confirm this booking."
            )

        if booking.status != TrainerBooking.Status.PENDING:
            return Response(
                {"detail": "Only pending bookings can be confirmed."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        booking.status = TrainerBooking.Status.CONFIRMED
        booking.save(update_fields=["status", "updated_at"])

        return Response(
            {
                "message": "Booking confirmed successfully.",
                "booking": self.get_serializer(booking).data,
            }
        )

    @action(detail=True, methods=["post"])
    def reject(self, request, pk=None):
        booking = self.get_object()
        role = getattr(request.user, "role", None)

        is_admin = role == "ADMIN"
        is_assigned_trainer = (
            role == "TRAINER"
            and booking.trainer.user_id == request.user.id
        )

        if not is_admin and not is_assigned_trainer:
            raise PermissionDenied(
                "Only the assigned trainer or admin can reject this booking."
            )

        if booking.status != TrainerBooking.Status.PENDING:
            return Response(
                {"detail": "Only pending bookings can be rejected."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        reason = request.data.get("reason", "")

        if not isinstance(reason, str):
            return Response(
                {"reason": "Reason must be a string."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return self._cancel_booking(
            booking,
            request.user,
            reason,
        )

    @action(detail=True, methods=["post"])
    def complete(self, request, pk=None):
        booking = self.get_object()
        role = getattr(request.user, "role", None)

        is_admin = role == "ADMIN"
        is_assigned_trainer = (
            role == "TRAINER"
            and booking.trainer.user_id == request.user.id
        )

        if not is_admin and not is_assigned_trainer:
            raise PermissionDenied(
                "Only the assigned trainer or admin can complete this booking."
            )

        if booking.status != TrainerBooking.Status.CONFIRMED:
            return Response(
                {"detail": "Only confirmed bookings can be completed."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        booking.status = TrainerBooking.Status.COMPLETED
        booking.save(update_fields=["status", "updated_at"])

        return Response(
            {
                "message": "Booking marked as completed.",
                "booking": self.get_serializer(booking).data,
            }
        )

    @action(
        detail=False,
        methods=["get"],
        url_path="available-slots",
    )
    def available_slots(self, request):
        trainer_id = request.query_params.get("trainer")
        date_string = request.query_params.get("date")

        if not trainer_id:
            return Response(
                {"trainer": "This query parameter is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if not date_string:
            return Response(
                {"date": "This query parameter is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            trainer = Trainer.objects.select_related("user").get(
                pk=trainer_id,
                status=Trainer.Status.ACTIVE,
                user__is_active=True,
            )
        except (Trainer.DoesNotExist, ValueError, TypeError):
            return Response(
                {"trainer": "Active trainer not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        try:
            booking_date = datetime.strptime(
                date_string,
                "%Y-%m-%d",
            ).date()
        except ValueError:
            return Response(
                {"date": "Use YYYY-MM-DD format."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        today = timezone.localdate()

        if booking_date < today:
            return Response(
                {"date": "Booking date cannot be in the past."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        availability = TrainerAvailability.objects.filter(
            trainer=trainer,
            day_of_week=booking_date.weekday(),
        ).order_by("start_time")

        existing_bookings = TrainerBooking.objects.filter(
            trainer=trainer,
            booking_date=booking_date,
            status__in=[
                TrainerBooking.Status.PENDING,
                TrainerBooking.Status.CONFIRMED,
            ],
        )

        slot_duration = timedelta(hours=1)
        slot_interval = timedelta(hours=1)

        available_slots = []

        for period in availability:
            current_start = datetime.combine(
                booking_date,
                period.start_time,
            )

            availability_end = datetime.combine(
                booking_date,
                period.end_time,
            )

            while current_start + slot_duration <= availability_end:
                current_end = current_start + slot_duration

                if booking_date == today:
                    current_time = timezone.localtime().replace(
                        tzinfo=None,
                        second=0,
                        microsecond=0,
                    )

                    if current_start <= current_time:
                        current_start += slot_interval
                        continue

                overlaps = existing_bookings.filter(
                    start_time__lt=current_end.time(),
                    end_time__gt=current_start.time(),
                ).exists()

                if not overlaps:
                    available_slots.append(
                        {
                            "start_time": current_start.strftime("%H:%M:%S"),
                            "end_time": current_end.strftime("%H:%M:%S"),
                        }
                    )

                current_start += slot_interval

        return Response(
            {
                "trainer": trainer.id,
                "trainer_name": (
                    trainer.user.get_full_name()
                    or trainer.user.email
                ),
                "date": booking_date,
                "available_slots": available_slots,
            }
        )
