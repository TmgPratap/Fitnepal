from rest_framework.routers import DefaultRouter

from .views import MembershipPlanViewSet


router = DefaultRouter()

router.register(
    r"",
    MembershipPlanViewSet,
    basename="membership-plans",
)

urlpatterns = router.urls