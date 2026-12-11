
from django.db import IntegrityError, transaction
from django.utils import timezone

from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from members.models import Member
from .models import Attendance
from .serializers import AttendanceSerializer
from .services import (
    is_gym_open,
    close_expired_attendances,
    get_gym_schedule,
)
from accounts.permissions import IsAdmin, IsMember


class GymScheduleView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(get_gym_schedule())


class AttendanceCheckInView(APIView):
    permission_classes = [IsAuthenticated, IsMember]

    def post(self, request):
        now = timezone.now()

        # Clean up any expired attendance before processing check-in.
        close_expired_attendances(now)

        if not is_gym_open(now):
            return Response(
                {
                    "detail": (
                        "The gym is currently closed. "
                        "Check-in is available between "
                        "5:00 AM and 8:00 PM."
                    ),
                    "schedule": get_gym_schedule(),
                },
                status=status.HTTP_403_FORBIDDEN,
            )

        try:
            member = request.user.member_profile
        except Member.DoesNotExist:
            return Response(
                {"detail": "Member profile not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        today = timezone.localdate()

        existing = Attendance.objects.filter(
            member=member,
            attendance_date=today,
        ).first()

        if existing:
            return Response(
                {
                    "detail": "You have already checked in today.",
                    "attendance": AttendanceSerializer(existing).data,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            with transaction.atomic():
                attendance = Attendance.objects.create(
                    member=member,
                    attendance_date=today,
                    check_in_time=now,
                )
        except IntegrityError:
            return Response(
                {"detail": "You have already checked in today."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            {
                "message": "Check-in successful.",
                "attendance": AttendanceSerializer(attendance).data,
            },
            status=status.HTTP_201_CREATED,
        )


class AttendanceCheckOutView(APIView):
    permission_classes = [IsAuthenticated, IsMember]

    def post(self, request):
        now = timezone.now()

        # If the gym is already closed, automatically close
        # any remaining active attendance records.
        close_expired_attendances(now)

        try:
            member = request.user.member_profile
        except Member.DoesNotExist:
            return Response(
                {"detail": "Member profile not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        today = timezone.localdate()

        attendance = Attendance.objects.filter(
            member=member,
            attendance_date=today,
        ).first()

        if not is_gym_open(now):
            response_data = {
                "detail": (
                    "The gym is closed. Manual checkout is unavailable. "
                    "Any active attendance was automatically checked out "
                    "at 8:00 PM."
                ),
                "schedule": get_gym_schedule(),
            }

            if attendance:
                response_data["attendance"] = (
                    AttendanceSerializer(attendance).data
                )

            return Response(
                response_data,
                status=status.HTTP_403_FORBIDDEN,
            )

        if not attendance:
            return Response(
                {"detail": "You must check in before checking out."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if attendance.check_out_time:
            return Response(
                {
                    "detail": "You have already checked out today.",
                    "attendance": AttendanceSerializer(attendance).data,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        attendance.check_out_time = now
        attendance.checkout_method = (
            Attendance.CheckoutMethod.MANUAL
        )

        attendance.save(
            update_fields=[
                "check_out_time",
                "checkout_method",
                "updated_at",
            ]
        )

        return Response(
            {
                "message": "Check-out successful.",
                "attendance": AttendanceSerializer(attendance).data,
            },
            status=status.HTTP_200_OK,
        )


class MyAttendanceView(APIView):
    permission_classes = [IsAuthenticated, IsMember]

    def get(self, request):
        close_expired_attendances()

        try:
            member = request.user.member_profile
        except Member.DoesNotExist:
            return Response(
                {"detail": "Member profile not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        queryset = Attendance.objects.filter(member=member)

        date_from = request.query_params.get("from")
        date_to = request.query_params.get("to")

        if date_from:
            queryset = queryset.filter(
                attendance_date__gte=date_from
            )

        if date_to:
            queryset = queryset.filter(
                attendance_date__lte=date_to
            )

        return Response(
            AttendanceSerializer(queryset, many=True).data
        )


class AdminAttendanceListView(APIView):
    permission_classes = [IsAuthenticated, IsAdmin]

    def get(self, request):
        close_expired_attendances()

        queryset = Attendance.objects.select_related(
            "member",
            "member__user",
        )

        attendance_date = request.query_params.get("date")
        member_id = request.query_params.get("member")
        attendance_status = request.query_params.get("status")

        if attendance_date:
            queryset = queryset.filter(
                attendance_date=attendance_date
            )

        if member_id:
            queryset = queryset.filter(member_id=member_id)

        if attendance_status:
            queryset = queryset.filter(status=attendance_status)

        return Response(
            AttendanceSerializer(queryset, many=True).data
        )


class AdminTodayAttendanceView(APIView):
    permission_classes = [IsAuthenticated, IsAdmin]

    def get(self, request):
        close_expired_attendances()

        today = timezone.localdate()

        members = Member.objects.filter(
            user__is_active=True
        ).select_related(
            "user",
            "membership_plan",
        )

        attendance_records = Attendance.objects.filter(
            attendance_date=today,
        ).select_related("member", "member__user")

        attendance_by_member = {
            record.member_id: record
            for record in attendance_records
        }

        results = []

        for member in members:
            record = attendance_by_member.get(member.id)

            results.append({
                "member_id": member.id,
                "member_name": member.user.get_full_name(),
                "member_email": member.user.email,
                "date": today,
                "status": "Present" if record else "Absent",
                "check_in_time": (
                    record.check_in_time if record else None
                ),
                "check_out_time": (
                    record.check_out_time if record else None
                ),
            })

        present_count = sum(
            1 for item in results
            if item["status"] == "Present"
        )

        return Response({
            "date": today,
            "total_members": len(results),
            "present": present_count,
            "absent": len(results) - present_count,
            "attendance": results,
        })
