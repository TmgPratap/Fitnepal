
from rest_framework.routers import DefaultRouter

from .views import (
    WorkoutPlanViewSet,
    DailyWorkoutAssignmentViewSet,
)


router = DefaultRouter()

router.register(
    r"assignments",
    DailyWorkoutAssignmentViewSet,
    basename="daily-workout-assignment",
)

router.register(
    "",
    WorkoutPlanViewSet,
    basename="workout-plan",
)

urlpatterns = router.urls
