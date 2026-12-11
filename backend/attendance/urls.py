
from django.urls import path

from .views import (
    AttendanceCheckInView,
    AttendanceCheckOutView,
    GymScheduleView,
    MyAttendanceView,
    AdminAttendanceListView,
    AdminTodayAttendanceView,
)

urlpatterns = [
    path("schedule/", GymScheduleView.as_view(), name="gym-schedule"),
    
    path(
        "check-in/",
        AttendanceCheckInView.as_view(),
        name="attendance-check-in",
    ),
    path(
        "check-out/",
        AttendanceCheckOutView.as_view(),
        name="attendance-check-out",
    ),
    path(
        "me/",
        MyAttendanceView.as_view(),
        name="my-attendance",
    ),
    path(
        "today/",
        AdminTodayAttendanceView.as_view(),
        name="today-attendance",
    ),
    path(
        "",
        AdminAttendanceListView.as_view(),
        name="attendance-list",
    ),
]
