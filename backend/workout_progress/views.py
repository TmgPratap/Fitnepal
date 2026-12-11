
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.permissions import IsMember

from .serializers import (
    ExerciseProgressSerializer,
    WorkoutActivitySerializer,
    WorkoutOverviewSerializer,
)
from .services import (
    get_exercise_progress,
    get_workout_activity,
    get_workout_overview,
)


class WorkoutProgressOverviewView(APIView):
    permission_classes = [IsAuthenticated, IsMember]

    def get(self, request):
        member = getattr(request.user, "member_profile", None)

        if not member:
            return Response(
                {"detail": "Member profile not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        data = get_workout_overview(member)

        return Response(
            WorkoutOverviewSerializer(data).data,
            status=status.HTTP_200_OK,
        )


class WorkoutActivityView(APIView):
    permission_classes = [IsAuthenticated, IsMember]

    def get(self, request):
        member = getattr(request.user, "member_profile", None)

        if not member:
            return Response(
                {"detail": "Member profile not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        period = request.query_params.get("period", "week").lower()

        if period not in ["week", "month"]:
            return Response(
                {"detail": "Period must be either 'week' or 'month'."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        data = get_workout_activity(member, period)

        return Response(
            WorkoutActivitySerializer(data, many=True).data,
            status=status.HTTP_200_OK,
        )


class ExerciseProgressHistoryView(APIView):
    permission_classes = [IsAuthenticated, IsMember]

    def get(self, request):
        member = getattr(request.user, "member_profile", None)

        if not member:
            return Response(
                {"detail": "Member profile not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        exercise_id = request.query_params.get("exerciseId")

        data = get_exercise_progress(member, exercise_id)

        return Response(
            ExerciseProgressSerializer(data, many=True).data,
            status=status.HTTP_200_OK,
        )
