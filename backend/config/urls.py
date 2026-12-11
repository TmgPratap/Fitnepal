from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),

    path("api/", include("core.urls")),

    path("api/auth/", include("accounts.urls")),

    path("api/members/", include("members.urls")),

    path("api/membership-plans/", include("memberships.urls")),

    path("api/trainers/", include("trainers.urls")),

    path("api/trainer-availability/", include("trainer_availability.urls")),

    path("api/trainer-bookings/", include("trainer_bookings.urls")),

    path("api/attendance/", include("attendance.urls")),

    path("api/exercises/", include("exercises.urls")),

    path("api/workout-plans/",include("workout_plans.urls")),

    path(
    "api/workout-sessions/",
    include("workout_sessions.urls")),


    path(
    "api/workout-progress/",
    include("workout_progress.urls")),

    path("api/equipment/", include("equipment.urls")),

    path("api/maintenance/", include("equipment_maintenance.urls")),
]
