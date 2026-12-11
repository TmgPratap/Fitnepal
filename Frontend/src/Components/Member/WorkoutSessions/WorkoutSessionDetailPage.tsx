import {
    ArrowLeft,
    CheckCircle2,
    Dumbbell,
    Flag,
} from "lucide-react";

import {
    useNavigate,
    useParams,
} from "react-router-dom";

import {
    Button,
    Card,
} from "../../UI";

import {
    useMemberWorkoutSessions,
} from "./Provider/MemberWorkoutSessionsProvider";

import ExerciseLogCard from "./components/ExerciseLogCard";
import WorkoutSessionSummary from "./components/WorkoutSessionSummary";

export default function WorkoutSessionDetailPage() {
    const navigate = useNavigate();

    const { sessionId } = useParams<{
        sessionId: string;
    }>();

    const {
        getSessionById,
        updateSet,
        completeExercise,
        completeSession,
    } = useMemberWorkoutSessions();

    const session = getSessionById(
        Number(sessionId)
    );


    if (!session) {
        return (
            <div className="space-y-6">

                <Button
                    variant="secondary"
                    onClick={() => navigate(-1)}
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                </Button>

                <Card>
                    <div className="py-12 text-center">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Workout session not found
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            The requested workout session does not exist.
                        </p>
                    </div>
                </Card>

            </div>
        );
    }


    const isCompleted =
        session.status === "Completed";


    const completedExercises =
        session.exercises.filter(
            (exercise) => exercise.completed
        ).length;


    const handleFinishWorkout = () => {
        completeSession(
            session.id,
            "Workout completed successfully."
        );

        navigate(
            `/member/workout-sessions/${session.id}`
        );
    };


    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex items-start gap-3">

                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => navigate(-1)}
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back
                    </Button>

                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            {session.workoutName}
                        </h1>

                        <p className="mt-1 text-sm text-gray-500">
                            {session.workoutFocus}
                        </p>
                    </div>

                </div>


                {!isCompleted && (
                    <Button
                        variant="primary"
                        onClick={handleFinishWorkout}
                    >
                        <Flag className="mr-2 h-4 w-4" />
                        Finish Workout
                    </Button>
                )}

            </div>


            {/* Summary */}
            <WorkoutSessionSummary
                session={session}
            />


            {/* Progress */}
            <Card>
                <div className="space-y-3">

                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Workout Progress
                            </h2>

                            <p className="text-sm text-gray-500">
                                {completedExercises} of{" "}
                                {session.exercises.length} exercises completed
                            </p>
                        </div>

                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    </div>


                    <div className="h-2 overflow-hidden rounded-full bg-gray-100">

                        <div
                            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                            style={{
                                width:
                                    session.exercises.length ===
                                        0
                                        ? "0%"
                                        : `${(completedExercises /
                                            session.exercises
                                                .length) *
                                        100
                                        }%`,
                            }}
                        />

                    </div>

                </div>
            </Card>


            {/* Exercises */}
            <section>

                <div className="mb-4 flex items-center gap-2">
                    <Dumbbell className="h-5 w-5 text-gray-500" />

                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            Exercises
                        </h2>

                        <p className="text-sm text-gray-500">
                            Log your performance for each set.
                        </p>
                    </div>
                </div>


                <div className="space-y-4">

                    {session.exercises.map(
                        (exercise) => (
                            <ExerciseLogCard
                                key={exercise.id}
                                exercise={exercise}
                                onUpdateSet={(
                                    setId,
                                    reps,
                                    weight
                                ) =>
                                    updateSet({
                                        sessionExerciseId:
                                            exercise.id,
                                        setId,
                                        actualReps:
                                            reps,
                                        actualWeight:
                                            weight,
                                    })
                                }
                                onComplete={() =>
                                    completeExercise({
                                        sessionExerciseId:
                                            exercise.id,
                                    })
                                }
                            />
                        )
                    )}

                </div>

            </section>


            {isCompleted && (
                <Card>
                    <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
                            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        </div>

                        <div>
                            <h3 className="font-semibold text-gray-900">
                                Workout Completed
                            </h3>

                            <p className="text-sm text-gray-500">
                                Great job completing this workout session.
                            </p>
                        </div>

                    </div>
                </Card>
            )}

        </div>
    );
}