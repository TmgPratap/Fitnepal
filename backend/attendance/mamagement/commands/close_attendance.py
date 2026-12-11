
from django.core.management.base import BaseCommand

from attendance.services import close_expired_attendances


class Command(BaseCommand):
    help = "Automatically check out members after gym closing time."

    def handle(self, *args, **options):
        closed_count = close_expired_attendances()

        if closed_count:
            self.stdout.write(
                self.style.SUCCESS(
                    f"Successfully checked out {closed_count} member(s)."
                )
            )
        else:
            self.stdout.write(
                "No expired attendance records need closing."
            )
