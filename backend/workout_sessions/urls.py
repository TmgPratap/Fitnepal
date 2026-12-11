
from django.urls import path

from .views import (
    MyWorkoutSessionsView,
    StartWorkoutSessionView,
    MyWorkoutSessionDetailView,
    WorkoutSetLogUpdateView,
    CompleteWorkoutExerciseView,
    CompleteWorkoutSessionView,
)


urlpatterns = [
    # List all workout sessions belonging to the logged-in member
    path(
        "",
        MyWorkoutSessionsView.as_view(),
        name="my-workout-sessions",
    ),

    # Start a workout using a daily assignment
    path(
        "start/<uuid:assignment_id>/",
        StartWorkoutSessionView.as_view(),
        name="start-workout-session",
    ),

    # Retrieve a specific workout session
    path(
        "<uuid:session_id>/",
        MyWorkoutSessionDetailView.as_view(),
        name="my-workout-session-detail",
    ),

    # Update actual set performance
    path(
        "<uuid:session_id>/sets/<uuid:set_id>/",
        WorkoutSetLogUpdateView.as_view(),
        name="update-workout-set",
    ),

    # Complete an individual exercise
    path(
        "<uuid:session_id>/exercises/<uuid:exercise_log_id>/complete/",
        CompleteWorkoutExerciseView.as_view(),
        name="complete-workout-exercise",
    ),

    # Complete the entire workout session
    path(
        "<uuid:session_id>/complete/",
        CompleteWorkoutSessionView.as_view(),
        name="complete-workout-session",
    ),
]
