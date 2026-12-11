from rest_framework.routers import DefaultRouter

from .views import TrainerAvailabilityViewSet


router = DefaultRouter()

router.register(
    r"",
    TrainerAvailabilityViewSet,
    basename="trainer-availability",
)

urlpatterns = router.urls