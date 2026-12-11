
from datetime import datetime, time

from django.conf import settings
from django.db import transaction
from django.utils import timezone

from .models import Attendance


GYM_OPEN_TIME = getattr(
    settings,
    "FITTRACK_GYM_OPEN_TIME",
    time(5, 0),
)

GYM_CLOSE_TIME = getattr(
    settings,
    "FITTRACK_GYM_CLOSE_TIME",
    time(20, 0),
)


def is_gym_open(now=None):
    """
    Check whether the gym is currently operating.

    Opening: 05:00
    Closing: 20:00
    Timezone: Asia/Kathmandu
    """
    now = now or timezone.now()
    local_now = timezone.localtime(now)

    return GYM_OPEN_TIME <= local_now.time() < GYM_CLOSE_TIME


def get_gym_schedule():
    return {
        "timezone": "Asia/Kathmandu",
        "opening_time": GYM_OPEN_TIME.strftime("%H:%M"),
        "closing_time": GYM_CLOSE_TIME.strftime("%H:%M"),
        "is_open": is_gym_open(),
    }


@transaction.atomic
def close_expired_attendances(now=None):
    """
    Automatically close attendance records that should no longer
    remain active.

    Records are closed at exactly 8:00 PM on their attendance date,
    even if this function runs later.
    """
    now = now or timezone.now()
    local_now = timezone.localtime(now)
    today = local_now.date()

    open_records = Attendance.objects.select_for_update().filter(
        check_out_time__isnull=True,
        attendance_date__lte=today,
    )

    records_to_update = []

    for record in open_records:
        # Previous gym days must always be closed.
        # Today's records are closed once the gym reaches closing time.
        should_close = (
            record.attendance_date < today
            or local_now.time() >= GYM_CLOSE_TIME
        )

        if not should_close:
            continue

        local_checkout = datetime.combine(
            record.attendance_date,
            GYM_CLOSE_TIME,
        )

        checkout_time = timezone.make_aware(
            local_checkout,
            timezone.get_current_timezone(),
        )

        record.check_out_time = checkout_time
        record.checkout_method = (
            Attendance.CheckoutMethod.AUTOMATIC
        )
        record.updated_at = now

        records_to_update.append(record)

    if records_to_update:
        Attendance.objects.bulk_update(
            records_to_update,
            [
                "check_out_time",
                "checkout_method",
                "updated_at",
            ],
        )

    return len(records_to_update)
