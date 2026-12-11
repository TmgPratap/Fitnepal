
from rest_framework import filters, viewsets

from .models import Exercise
from .permissions import IsAdminOrTrainerReadOnly
from .serializers import ExerciseSerializer


class ExerciseViewSet(viewsets.ModelViewSet):
    queryset = Exercise.objects.all()
    serializer_class = ExerciseSerializer
    permission_classes = [IsAdminOrTrainerReadOnly]

    filter_backends = [filters.SearchFilter]
    search_fields = ["name", "description"]

    def get_queryset(self):
        queryset = Exercise.objects.all()

        category = self.request.query_params.get("category")
        muscle_group = self.request.query_params.get("muscleGroup")
        difficulty = self.request.query_params.get("difficulty")
        status = self.request.query_params.get("status")

        if category:
            queryset = queryset.filter(category=category)

        if muscle_group:
            queryset = queryset.filter(muscle_group=muscle_group)

        if difficulty:
            queryset = queryset.filter(difficulty=difficulty)

        if status:
            queryset = queryset.filter(status=status)

        return queryset
