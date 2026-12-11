from rest_framework.routers import DefaultRouter

from .views import TrainerBookingViewSet


router = DefaultRouter()

router.register(
    r"",
    TrainerBookingViewSet,
    basename="trainer-booking",
)

urlpatterns = router.urls