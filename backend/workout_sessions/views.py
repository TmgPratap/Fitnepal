
from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils import timezone

from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.permissions import IsMember
from members.models import Member
from workout_plans.models import (
    DailyWorkoutAssignment,
    DailyWorkoutAssignmentStatus,
)

from attendance.models import Attendance
from attendance.services import (
    close_expired_attendances,
    is_gym_open,
)

from .models import (
    MemberWorkoutSession,
    WorkoutExerciseLog,
    WorkoutSetLog,
    WorkoutSessionStatus,
)

from .serializers import (
    MemberWorkoutSessionSerializer,
    WorkoutSetLogUpdateSerializer,
)


# --------------------------------------------------
# Helper functions
# --------------------------------------------------

def get_member_profile(request):
    try:
        return request.user.member_profile

    except Member.DoesNotExist:
        return None


def get_attendance_error(member, now=None):
    """
    Checks whether the member currently has an active
    attendance record and whether the gym is open.

    Returns a DRF Response when access is not allowed.
    Returns None when access is allowed.
    """

    if now is None:
        now = timezone.now()

    close_expired_attendances(now)

    if not is_gym_open(now):
        return Response(
            {
                "detail": (
                    "The gym is currently closed. "
                    "Workout access is available between "
                    "5:00 AM and 8:00 PM."
                )
            },
            status=status.HTTP_403_FORBIDDEN,
        )

    today = timezone.localdate()

    attendance = Attendance.objects.filter(
        member=member,
        attendance_date=today,
        check_out_time__isnull=True,
    ).first()

    if not attendance:
        return Response(
            {
                "detail": (
                    "You must check in and remain checked in "
                    "before accessing your workout."
                )
            },
            status=status.HTTP_403_FORBIDDEN,
        )

    return None


def get_member_sessions_queryset(member):
    return (
        MemberWorkoutSession.objects
        .filter(assignment__member=member)
        .select_related(
            "assignment",
            "assignment__member",
            "assignment__member__user",
            "assignment__trainer",
            "assignment__trainer__user",
            "assignment__workout_plan",
        )
        .prefetch_related(
            "exercise_logs",
            "exercise_logs__daily_exercise",
            "exercise_logs__sets",
        )
    )


# --------------------------------------------------
# 1. List member workout sessions
# GET /api/workout-sessions/
# --------------------------------------------------

class MyWorkoutSessionsView(APIView):
    permission_classes = [
        IsAuthenticated,
        IsMember,
    ]

    def get(self, request):
        member = get_member_profile(request)

        if not member:
            return Response(
                {"detail": "Member profile not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        queryset = get_member_sessions_queryset(member)

        return Response(
            MemberWorkoutSessionSerializer(
                queryset,
                many=True,
            ).data,
            status=status.HTTP_200_OK,
        )


# --------------------------------------------------
# 2. Start a workout session
# POST /api/workout-sessions/start/<assignment_id>/
# --------------------------------------------------

class StartWorkoutSessionView(APIView):
    permission_classes = [
        IsAuthenticated,
        IsMember,
    ]

    def post(self, request, assignment_id):
        member = get_member_profile(request)

        if not member:
            return Response(
                {"detail": "Member profile not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        now = timezone.now()

        attendance_error = get_attendance_error(member, now)

        if attendance_error:
            return attendance_error

        with transaction.atomic():
            assignment = get_object_or_404(
                DailyWorkoutAssignment.objects
                .select_for_update()
                .select_related(
                    "member",
                    "trainer",
                    "workout_plan",
                ),
                id=assignment_id,
                member=member,
            )

            today = timezone.localdate()

            if assignment.scheduled_date != today:
                return Response(
                    {
                        "detail": (
                            "You can only start the workout "
                            "assigned for today."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            if assignment.status == DailyWorkoutAssignmentStatus.COMPLETED:
                return Response(
                    {"detail": "This workout has already been completed."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            if assignment.status == DailyWorkoutAssignmentStatus.MISSED:
                return Response(
                    {"detail": "This workout has been marked as missed."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            existing_session = (
                MemberWorkoutSession.objects
                .filter(assignment=assignment)
                .first()
            )

            if existing_session:
                session = (
                    get_member_sessions_queryset(member)
                    .get(id=existing_session.id)
                )

                return Response(
                    MemberWorkoutSessionSerializer(session).data,
                    status=status.HTTP_200_OK,
                )

            daily_exercises = list(
                assignment.exercises.all()
            )

            if not daily_exercises:
                return Response(
                    {
                        "detail": (
                            "This assigned workout has no exercises."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            session = MemberWorkoutSession.objects.create(
                assignment=assignment,
                status=WorkoutSessionStatus.IN_PROGRESS,
                started_at=now,
            )

            for daily_exercise in daily_exercises:
                exercise_log = WorkoutExerciseLog.objects.create(
                    session=session,
                    daily_exercise=daily_exercise,
                )

                WorkoutSetLog.objects.bulk_create([
                    WorkoutSetLog(
                        exercise_log=exercise_log,
                        set_number=set_number,
                    )
                    for set_number in range(
                        1,
                        daily_exercise.sets + 1,
                    )
                ])

            assignment.status = (
                DailyWorkoutAssignmentStatus.IN_PROGRESS
            )

            assignment.save(
                update_fields=[
                    "status",
                    "updated_at",
                ]
            )

        session = (
            get_member_sessions_queryset(member)
            .get(id=session.id)
        )

        return Response(
            {
                "message": "Workout session started successfully.",
                "session": MemberWorkoutSessionSerializer(
                    session
                ).data,
            },
            status=status.HTTP_201_CREATED,
        )


# --------------------------------------------------
# 3. Retrieve workout session details
# GET /api/workout-sessions/<session_id>/
# --------------------------------------------------

class MyWorkoutSessionDetailView(APIView):
    permission_classes = [
        IsAuthenticated,
        IsMember,
    ]

    def get(self, request, session_id):
        member = get_member_profile(request)

        if not member:
            return Response(
                {"detail": "Member profile not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        session = get_object_or_404(
            get_member_sessions_queryset(member),
            id=session_id,
        )

        return Response(
            MemberWorkoutSessionSerializer(session).data,
            status=status.HTTP_200_OK,
        )


# --------------------------------------------------
# 4. Update actual set performance
# PATCH /api/workout-sessions/<session_id>/sets/<set_id>/
# --------------------------------------------------

class WorkoutSetLogUpdateView(APIView):
    permission_classes = [
        IsAuthenticated,
        IsMember,
    ]

    def patch(self, request, session_id, set_id):
        member = get_member_profile(request)

        if not member:
            return Response(
                {"detail": "Member profile not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        now = timezone.now()

        attendance_error = get_attendance_error(member, now)

        if attendance_error:
            return attendance_error

        with transaction.atomic():
            session = get_object_or_404(
                MemberWorkoutSession.objects
                .select_for_update()
                .filter(assignment__member=member),
                id=session_id,
            )

            if session.status == WorkoutSessionStatus.COMPLETED:
                return Response(
                    {
                        "detail": (
                            "This workout session has already "
                            "been completed."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            set_log = get_object_or_404(
                WorkoutSetLog.objects
                .select_for_update()
                .select_related(
                    "exercise_log",
                    "exercise_log__session",
                ),
                id=set_id,
                exercise_log__session=session,
            )

            if set_log.exercise_log.is_completed:
                return Response(
                    {
                        "detail": (
                            "This exercise has already been completed."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            serializer = WorkoutSetLogUpdateSerializer(
                set_log,
                data=request.data,
                partial=True,
            )

            serializer.is_valid(raise_exception=True)
            serializer.save()

        return Response(
            {
                "message": "Set performance updated successfully.",
                "set": {
                    "id": str(set_log.id),
                    "setNumber": set_log.set_number,
                    "actualReps": set_log.actual_reps,
                    "weightKg": (
                        str(set_log.weight_kg)
                        if set_log.weight_kg is not None
                        else None
                    ),
                    "isCompleted": set_log.is_completed,
                    "notes": set_log.notes,
                },
            },
            status=status.HTTP_200_OK,
        )


# --------------------------------------------------
# 5. Complete an exercise
# POST /api/workout-sessions/<session_id>/exercises/<exercise_log_id>/complete/
# --------------------------------------------------

class CompleteWorkoutExerciseView(APIView):
    permission_classes = [
        IsAuthenticated,
        IsMember,
    ]

    def post(self, request, session_id, exercise_log_id):
        member = get_member_profile(request)

        if not member:
            return Response(
                {"detail": "Member profile not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        now = timezone.now()

        attendance_error = get_attendance_error(member, now)

        if attendance_error:
            return attendance_error

        with transaction.atomic():
            session = get_object_or_404(
                MemberWorkoutSession.objects
                .select_for_update()
                .filter(assignment__member=member),
                id=session_id,
            )

            if session.status == WorkoutSessionStatus.COMPLETED:
                return Response(
                    {
                        "detail": (
                            "This workout session has already "
                            "been completed."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            exercise_log = get_object_or_404(
                WorkoutExerciseLog.objects
                .select_for_update()
                .filter(session=session),
                id=exercise_log_id,
            )

            if exercise_log.is_completed:
                return Response(
                    {"detail": "This exercise is already completed."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            set_logs = list(
                exercise_log.sets.all()
            )

            prescribed_sets = (
                exercise_log.daily_exercise.sets
            )

            if len(set_logs) != prescribed_sets:
                return Response(
                    {
                        "detail": (
                            "The exercise does not have all "
                            "its prescribed set records."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            if not set_logs or any(
                not set_log.is_completed
                or set_log.actual_reps is None
                or set_log.actual_reps < 1
                for set_log in set_logs
            ):
                return Response(
                    {
                        "detail": (
                            "Complete all prescribed sets and "
                            "record actual repetitions before "
                            "completing this exercise."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            exercise_log.is_completed = True

            exercise_log.save(
                update_fields=[
                    "is_completed",
                    "updated_at",
                ]
            )

        return Response(
            {
                "message": "Exercise completed successfully.",
                "exerciseLogId": str(exercise_log.id),
                "isCompleted": True,
            },
            status=status.HTTP_200_OK,
        )


# --------------------------------------------------
# 6. Complete the entire workout session
# POST /api/workout-sessions/<session_id>/complete/
# --------------------------------------------------

class CompleteWorkoutSessionView(APIView):
    permission_classes = [
        IsAuthenticated,
        IsMember,
    ]

    def post(self, request, session_id):
        member = get_member_profile(request)

        if not member:
            return Response(
                {"detail": "Member profile not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        now = timezone.now()

        attendance_error = get_attendance_error(member, now)

        if attendance_error:
            return attendance_error

        with transaction.atomic():
            session = get_object_or_404(
                MemberWorkoutSession.objects
                .select_for_update()
                .filter(assignment__member=member),
                id=session_id,
            )

            if session.status == WorkoutSessionStatus.COMPLETED:
                return Response(
                    {
                        "detail": (
                            "This workout session has already "
                            "been completed."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            exercise_logs = list(
                session.exercise_logs
                .prefetch_related("sets")
                .select_related("daily_exercise")
            )

            if not exercise_logs:
                return Response(
                    {
                        "detail": (
                            "This workout session has no exercises."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            for exercise_log in exercise_logs:
                set_logs = list(exercise_log.sets.all())

                prescribed_sets = (
                    exercise_log.daily_exercise.sets
                )

                if (
                    len(set_logs) != prescribed_sets
                    or not exercise_log.is_completed
                    or not set_logs
                    or any(
                        not set_log.is_completed
                        or set_log.actual_reps is None
                        or set_log.actual_reps < 1
                        for set_log in set_logs
                    )
                ):
                    return Response(
                        {
                            "detail": (
                                "Complete all exercises and "
                                "their prescribed sets before "
                                "finishing the workout."
                            )
                        },
                        status=status.HTTP_400_BAD_REQUEST,
                    )

            notes = request.data.get("notes")

            if notes is not None:
                if not isinstance(notes, str):
                    return Response(
                        {"detail": "Notes must be a text value."},
                        status=status.HTTP_400_BAD_REQUEST,
                    )

                session.notes = notes

            session.status = WorkoutSessionStatus.COMPLETED
            session.completed_at = now

            session.save(
                update_fields=[
                    "status",
                    "completed_at",
                    "notes",
                    "updated_at",
                ]
            )

            assignment = session.assignment

            assignment.status = (
                DailyWorkoutAssignmentStatus.COMPLETED
            )

            assignment.save(
                update_fields=[
                    "status",
                    "updated_at",
                ]
            )

        session = (
            get_member_sessions_queryset(member)
            .get(id=session.id)
        )

        return Response(
            {
                "message": "Workout completed successfully.",
                "session": MemberWorkoutSessionSerializer(
                    session
                ).data,
            },
            status=status.HTTP_200_OK,
        )
