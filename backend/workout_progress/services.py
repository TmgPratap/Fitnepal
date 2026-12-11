
from datetime import timedelta

from django.db.models import Count, Sum
from django.db.models.functions import TruncDate
from django.utils import timezone

from workout_sessions.models import (
    MemberWorkoutSession,
    WorkoutSetLog,
)


def get_member_workout_queryset(member):
    return MemberWorkoutSession.objects.filter(
        assignment__member=member
    )


def get_member_set_queryset(member):
    return WorkoutSetLog.objects.filter(
        exercise_log__session__assignment__member=member,
        is_completed=True,
    )


def get_workout_overview(member):
    today = timezone.localdate()
    sessions = get_member_workout_queryset(member)

    completed_sessions = sessions.filter(status="Completed")

    total_sessions = sessions.count()
    completed_count = completed_sessions.count()

    completion_rate = (
        round(completed_count / total_sessions * 100, 1)
        if total_sessions
        else 0
    )

    completed_sets = get_member_set_queryset(member)

    total_reps = (
        completed_sets.aggregate(total=Sum("actual_reps"))["total"] or 0
    )

    total_volume = 0

    for workout_set in completed_sets.only(
        "actual_reps", "weight_kg"
    ).iterator():
        if workout_set.actual_reps and workout_set.weight_kg is not None:
            total_volume += (
                workout_set.actual_reps * float(workout_set.weight_kg)
            )

    weekly_start = today - timedelta(days=6)
    monthly_start = today - timedelta(days=29)

    weekly_workouts = completed_sessions.filter(
        completed_at__date__gte=weekly_start,
        completed_at__date__lte=today,
    ).count()

    monthly_workouts = completed_sessions.filter(
        completed_at__date__gte=monthly_start,
        completed_at__date__lte=today,
    ).count()

    active_dates = set(
        completed_sessions.filter(
            completed_at__date__lte=today
        ).annotate(
            workout_date=TruncDate("completed_at")
        ).values_list("workout_date", flat=True)
    )

    streak = 0
    streak_date = today

    if streak_date not in active_dates:
        streak_date -= timedelta(days=1)

    while streak_date in active_dates:
        streak += 1
        streak_date -= timedelta(days=1)

    return {
        "totalWorkouts": total_sessions,
        "completedWorkouts": completed_count,
        "completionRate": completion_rate,
        "totalReps": total_reps,
        "totalVolumeKg": round(total_volume, 2),
        "weeklyWorkouts": weekly_workouts,
        "monthlyWorkouts": monthly_workouts,
        "currentStreak": streak,
    }


def get_workout_activity(member, period="week"):
    today = timezone.localdate()
    days = 30 if period == "month" else 7
    start_date = today - timedelta(days=days - 1)

    daily_counts = (
        get_member_workout_queryset(member)
        .filter(
            status="Completed",
            completed_at__date__gte=start_date,
            completed_at__date__lte=today,
        )
        .annotate(workout_date=TruncDate("completed_at"))
        .values("workout_date")
        .annotate(count=Count("id"))
    )

    counts_by_date = {
        item["workout_date"]: item["count"]
        for item in daily_counts
    }

    return [
        {
            "date": (start_date + timedelta(days=offset)).isoformat(),
            "workouts": counts_by_date.get(
                start_date + timedelta(days=offset), 0
            ),
        }
        for offset in range(days)
    ]


def get_exercise_progress(member, exercise_id=None):
    completed_sets = (
        get_member_set_queryset(member)
        .select_related(
            "exercise_log__daily_exercise",
            "exercise_log__session",
            "exercise_log__daily_exercise__exercise",
        )
        .order_by("exercise_log__session__started_at")
    )

    if exercise_id:
        completed_sets = completed_sets.filter(
            exercise_log__daily_exercise__exercise_id=exercise_id
        )

    results = {}

    for workout_set in completed_sets:
        daily_exercise = workout_set.exercise_log.daily_exercise
        exercise = daily_exercise.exercise
        session = workout_set.exercise_log.session

        exercise_key = str(exercise.id)

        if exercise_key not in results:
            results[exercise_key] = {
                "exerciseId": exercise_key,
                "exerciseName": daily_exercise.exercise_name,
                "history": [],
            }

        results[exercise_key]["history"].append({
            "date": timezone.localtime(session.started_at).date().isoformat(),
            "reps": workout_set.actual_reps,
            "weightKg": (
                float(workout_set.weight_kg)
                if workout_set.weight_kg is not None
                else None
            ),
            "setNumber": workout_set.set_number,
        })

    return list(results.values())
