import { Eye, Pencil, Trash2 } from "lucide-react";

import {Button} from "../../UI";
import ExerciseStatusBadge from "./ExerciseStatusBadge";
import type { Exercise } from "./exerciseTypes";

interface ExerciseTableProps {
    exercises: Exercise[];
    onView: (id: string) => void;
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
}

export default function ExerciseTable({
    exercises,
    onView,
    onEdit,
    onDelete,
}: ExerciseTableProps) {
    return (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="overflow-x-auto">
                <table className="w-full min-w-237.5 text-left">
                    <thead className="border-b border-gray-200 bg-gray-50">
                        <tr>
                            {[
                                "Exercise",
                                "Category",
                                "Muscle Group",
                                "Difficulty",
                                "Equipment",
                                "Duration",
                                "Status",
                                "Actions",
                            ].map((heading) => (
                                <th
                                    key={heading}
                                    className={`px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500 ${heading === "Actions" ? "text-right" : ""
                                        }`}
                                >
                                    {heading}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {exercises.map((exercise) => (
                            <tr
                                key={exercise.id}
                                className="transition-colors hover:bg-gray-50"
                            >
                                <td className="px-5 py-4">
                                    <p className="font-medium text-gray-900">
                                        {exercise.name}
                                    </p>
                                    <p className="mt-0.5 text-xs text-gray-400">
                                        {exercise.id}
                                    </p>
                                </td>

                                <td className="px-5 py-4 text-sm text-gray-700">
                                    {exercise.category}
                                </td>

                                <td className="px-5 py-4 text-sm text-gray-700">
                                    {exercise.muscleGroup}
                                </td>

                                <td className="px-5 py-4">
                                    <DifficultyBadge
                                        difficulty={exercise.difficulty}
                                    />
                                </td>

                                <td className="max-w-45 px-5 py-4 text-sm text-gray-600">
                                    <span className="line-clamp-2">
                                        {exercise.equipment.join(", ")}
                                    </span>
                                </td>

                                <td className="px-5 py-4 text-sm text-gray-700">
                                    {exercise.duration} min
                                </td>

                                <td className="px-5 py-4">
                                    <ExerciseStatusBadge
                                        status={exercise.status}
                                    />
                                </td>

                                <td className="px-5 py-4">
                                    <div className="flex justify-end gap-1">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            aria-label="View exercise"
                                            onClick={() => onView(exercise.id)}
                                            leftIcon={<Eye size={16} />}
                                        />

                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            aria-label="Edit exercise"
                                            onClick={() => onEdit(exercise.id)}
                                            leftIcon={<Pencil size={16} />}
                                        />

                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            aria-label="Delete exercise"
                                            onClick={() => onDelete(exercise.id)}
                                            className="text-red-600 hover:bg-red-50 hover:text-red-700"
                                            leftIcon={<Trash2 size={16} />}
                                        />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function DifficultyBadge({
    difficulty,
}: {
    difficulty: Exercise["difficulty"];
}) {
    const styles: Record<Exercise["difficulty"], string> = {
        Beginner: "bg-green-50 text-green-700",
        Intermediate: "bg-amber-50 text-amber-700",
        Advanced: "bg-red-50 text-red-700",
    };

    return (
        <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${styles[difficulty]}`}
        >
            {difficulty}
        </span>
    );
}