
from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from .views import (
    LoginView,
    MemberRegisterView,
    CurrentUserView,
    LogoutView,
)


urlpatterns = [
    path("login/", LoginView.as_view(), name="login"),

    path("register/", MemberRegisterView.as_view(), name="member-register"),

    path("refresh/", TokenRefreshView.as_view(), name="token-refresh"),

    path("me/", CurrentUserView.as_view(), name="current-user"),

    path("logout/", LogoutView.as_view(), name="logout"),
]
