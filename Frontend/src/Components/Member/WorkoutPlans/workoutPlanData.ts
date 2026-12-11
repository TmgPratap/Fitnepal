import type { WorkoutPlan } from "./types";

export const initialWorkoutPlans: WorkoutPlan[] = [
    {
        id: 1,
        memberId: 1,
        name: "Strength & Muscle Building",
        description:
            "A structured strength training program focused on building muscle, improving compound lifts, and increasing overall strength.",
        trainerId: 2,
        trainerName: "Aayush Sharma",
        goal: "Muscle Gain",
        experienceLevel: "Intermediate",
        durationWeeks: 8,
        startDate: "2026-12-01",
        endDate: "2027-01-25",
        status: "Active",
        createdAt: "2026-11-28T10:00:00",
        updatedAt: "2026-12-01T09:00:00",

        days: [
            {
                id: 1,
                dayNumber: 1,
                dayName: "Monday",
                focus: "Chest & Triceps",
                isRestDay: false,
                exercises: [
                    {
                        id: 1,
                        name: "Barbell Bench Press",
                        muscleGroup: "Chest",
                        equipment: "Barbell",
                        sets: 4,
                        reps: "8-10",
                        restSeconds: 90,
                        instructions:
                            "Keep your feet firmly planted and lower the bar toward the middle of your chest with controlled movement.",
                    },
                    {
                        id: 2,
                        name: "Incline Dumbbell Press",
                        muscleGroup: "Upper Chest",
                        equipment: "Dumbbells",
                        sets: 3,
                        reps: "10-12",
                        restSeconds: 60,
                        instructions:
                            "Keep the bench at a moderate incline and press the dumbbells upward while maintaining control.",
                    },
                    {
                        id: 3,
                        name: "Cable Tricep Pushdown",
                        muscleGroup: "Triceps",
                        equipment: "Cable Machine",
                        sets: 3,
                        reps: "12-15",
                        restSeconds: 60,
                        instructions:
                            "Keep your elbows close to your body and push the cable downward until your arms are fully extended.",
                    },
                ],
            },

            {
                id: 2,
                dayNumber: 2,
                dayName: "Tuesday",
                focus: "Back & Biceps",
                isRestDay: false,
                exercises: [
                    {
                        id: 4,
                        name: "Lat Pulldown",
                        muscleGroup: "Back",
                        equipment: "Cable Machine",
                        sets: 4,
                        reps: "8-12",
                        restSeconds: 90,
                        instructions:
                            "Pull the bar toward your upper chest while keeping your torso stable.",
                    },
                    {
                        id: 5,
                        name: "Seated Cable Row",
                        muscleGroup: "Back",
                        equipment: "Cable Machine",
                        sets: 3,
                        reps: "10-12",
                        restSeconds: 60,
                        instructions:
                            "Pull the handle toward your torso while squeezing your shoulder blades together.",
                    },
                    {
                        id: 6,
                        name: "Dumbbell Bicep Curl",
                        muscleGroup: "Biceps",
                        equipment: "Dumbbells",
                        sets: 3,
                        reps: "10-12",
                        restSeconds: 60,
                        instructions:
                            "Keep your elbows close to your body and curl the dumbbells without swinging.",
                    },
                ],
            },

            {
                id: 3,
                dayNumber: 3,
                dayName: "Wednesday",
                focus: "Rest & Recovery",
                isRestDay: true,
                exercises: [],
            },

            {
                id: 4,
                dayNumber: 4,
                dayName: "Thursday",
                focus: "Legs",
                isRestDay: false,
                exercises: [
                    {
                        id: 7,
                        name: "Barbell Squat",
                        muscleGroup: "Legs",
                        equipment: "Barbell",
                        sets: 4,
                        reps: "8-10",
                        restSeconds: 120,
                        instructions:
                            "Keep your chest upright and lower your hips while keeping your knees aligned with your feet.",
                    },
                    {
                        id: 8,
                        name: "Leg Press",
                        muscleGroup: "Quadriceps",
                        equipment: "Leg Press Machine",
                        sets: 3,
                        reps: "10-12",
                        restSeconds: 90,
                        instructions:
                            "Lower the platform under control and press through your feet without locking your knees.",
                    },
                    {
                        id: 9,
                        name: "Standing Calf Raise",
                        muscleGroup: "Calves",
                        equipment: "Machine",
                        sets: 3,
                        reps: "15-20",
                        restSeconds: 45,
                        instructions:
                            "Raise your heels as high as possible, pause briefly, then lower under control.",
                    },
                ],
            },

            {
                id: 5,
                dayNumber: 5,
                dayName: "Friday",
                focus: "Shoulders & Core",
                isRestDay: false,
                exercises: [
                    {
                        id: 10,
                        name: "Dumbbell Shoulder Press",
                        muscleGroup: "Shoulders",
                        equipment: "Dumbbells",
                        sets: 3,
                        reps: "8-12",
                        restSeconds: 90,
                        instructions:
                            "Press the dumbbells overhead while keeping your core engaged and back stable.",
                    },
                    {
                        id: 11,
                        name: "Lateral Raise",
                        muscleGroup: "Shoulders",
                        equipment: "Dumbbells",
                        sets: 3,
                        reps: "12-15",
                        restSeconds: 45,
                        instructions:
                            "Raise the dumbbells sideways to shoulder height with a slight bend in your elbows.",
                    },
                    {
                        id: 12,
                        name: "Plank",
                        muscleGroup: "Core",
                        equipment: "Bodyweight",
                        sets: 3,
                        reps: "30-60 sec",
                        restSeconds: 45,
                        durationMinutes: 1,
                        instructions:
                            "Keep your body in a straight line and brace your core throughout the hold.",
                    },
                ],
            },

            {
                id: 6,
                dayNumber: 6,
                dayName: "Saturday",
                focus: "Full Body Conditioning",
                isRestDay: false,
                exercises: [
                    {
                        id: 13,
                        name: "Kettlebell Swing",
                        muscleGroup: "Full Body",
                        equipment: "Kettlebell",
                        sets: 3,
                        reps: "15",
                        restSeconds: 60,
                        instructions:
                            "Drive the kettlebell using your hips while maintaining a neutral spine.",
                    },
                    {
                        id: 14,
                        name: "Push Ups",
                        muscleGroup: "Chest",
                        equipment: "Bodyweight",
                        sets: 3,
                        reps: "12-15",
                        restSeconds: 45,
                        instructions:
                            "Keep your body straight and lower your chest toward the floor under control.",
                    },
                ],
            },

            {
                id: 7,
                dayNumber: 7,
                dayName: "Sunday",
                focus: "Rest & Recovery",
                isRestDay: true,
                exercises: [],
            },
        ],
    },
];