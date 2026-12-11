
from django.urls import path

from .views import (
    WorkoutProgressOverviewView,
    WorkoutActivityView,
    ExerciseProgressHistoryView,
)

urlpatterns = [
    path(
        "overview/",
        WorkoutProgressOverviewView.as_view(),
        name="workout-progress-overview",
    ),
    path(
        "activity/",
        WorkoutActivityView.as_view(),
        name="workout-progress-activity",
    ),
    path(
        "exercises/",
        ExerciseProgressHistoryView.as_view(),
        name="workout-progress-exercises",
    ),
]
