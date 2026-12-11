import type { WorkoutSession } from "./types";

export const initialWorkoutSessions: WorkoutSession[] = [
    {
        id: 1,
        memberId: 1,
        workoutPlanId: 1,
        workoutDayId: 1,
        workoutName: "Chest & Triceps",
        workoutFocus: "Chest & Triceps",
        sessionDate: "2026-11-30",
        startedAt: "2026-11-30T07:15:00",
        completedAt: "2026-11-30T08:20:00",
        durationMinutes: 65,
        status: "Completed",

        exercises: [
            {
                id: 1,
                exerciseId: 1,
                exerciseName: "Barbell Bench Press",
                muscleGroup: "Chest",
                equipment: "Barbell",
                targetSets: 4,
                targetReps: "8-10",
                restSeconds: 90,
                instructions:
                    "Keep your feet firmly planted and lower the bar toward the middle of your chest with controlled movement.",
                completed: true,

                sets: [
                    {
                        id: 1,
                        setNumber: 1,
                        targetReps: "8-10",
                        actualReps: 10,
                        actualWeight: 50,
                        completed: true,
                    },
                    {
                        id: 2,
                        setNumber: 2,
                        targetReps: "8-10",
                        actualReps: 10,
                        actualWeight: 50,
                        completed: true,
                    },
                    {
                        id: 3,
                        setNumber: 3,
                        targetReps: "8-10",
                        actualReps: 8,
                        actualWeight: 55,
                        completed: true,
                    },
                    {
                        id: 4,
                        setNumber: 4,
                        targetReps: "8-10",
                        actualReps: 8,
                        actualWeight: 55,
                        completed: true,
                    },
                ],
            },

            {
                id: 2,
                exerciseId: 2,
                exerciseName: "Incline Dumbbell Press",
                muscleGroup: "Upper Chest",
                equipment: "Dumbbells",
                targetSets: 3,
                targetReps: "10-12",
                restSeconds: 60,
                instructions:
                    "Keep the bench at a moderate incline and press the dumbbells upward while maintaining control.",
                completed: true,

                sets: [
                    {
                        id: 5,
                        setNumber: 1,
                        targetReps: "10-12",
                        actualReps: 12,
                        actualWeight: 18,
                        completed: true,
                    },
                    {
                        id: 6,
                        setNumber: 2,
                        targetReps: "10-12",
                        actualReps: 10,
                        actualWeight: 20,
                        completed: true,
                    },
                    {
                        id: 7,
                        setNumber: 3,
                        targetReps: "10-12",
                        actualReps: 10,
                        actualWeight: 20,
                        completed: true,
                    },
                ],
            },

            {
                id: 3,
                exerciseId: 3,
                exerciseName: "Cable Tricep Pushdown",
                muscleGroup: "Triceps",
                equipment: "Cable Machine",
                targetSets: 3,
                targetReps: "12-15",
                restSeconds: 60,
                instructions:
                    "Keep your elbows close to your body and push the cable downward until your arms are fully extended.",
                completed: true,

                sets: [
                    {
                        id: 8,
                        setNumber: 1,
                        targetReps: "12-15",
                        actualReps: 15,
                        actualWeight: 20,
                        completed: true,
                    },
                    {
                        id: 9,
                        setNumber: 2,
                        targetReps: "12-15",
                        actualReps: 15,
                        actualWeight: 20,
                        completed: true,
                    },
                    {
                        id: 10,
                        setNumber: 3,
                        targetReps: "12-15",
                        actualReps: 12,
                        actualWeight: 25,
                        completed: true,
                    },
                ],
            },
        ],

        notes: "Good workout. Increased bench press weight on the final two sets.",

        createdAt: "2026-11-30T07:15:00",
        updatedAt: "2026-11-30T08:20:00",
    },
];