import { Link } from "react-router-dom";
import { Plus, Search, SlidersHorizontal, X } from "lucide-react";

import { Button } from "../../UI/Button";
import type {
    WorkoutDifficulty,
    WorkoutGoal,
    WorkoutPlanStatus,
} from "./workoutPlanTypes";

interface WorkoutPlanToolbarProps {
    searchQuery: string;
    setSearchQuery: (value: string) => void;
    selectedStatus: WorkoutPlanStatus | "All";
    setSelectedStatus: (value: WorkoutPlanStatus | "All") => void;
    selectedGoal: WorkoutGoal | "All";
    setSelectedGoal: (value: WorkoutGoal | "All") => void;
    selectedDifficulty: WorkoutDifficulty | "All";
    setSelectedDifficulty: (value: WorkoutDifficulty | "All") => void;
}

export default function WorkoutPlanToolbar({
    searchQuery,
    setSearchQuery,
    selectedStatus,
    setSelectedStatus,
    selectedGoal,
    setSelectedGoal,
    selectedDifficulty,
    setSelectedDifficulty,
}: WorkoutPlanToolbarProps) {
    const hasFilters =
        searchQuery ||
        selectedStatus !== "All" ||
        selectedGoal !== "All" ||
        selectedDifficulty !== "All";

    const clearFilters = () => {
        setSearchQuery("");
        setSelectedStatus("All");
        setSelectedGoal("All");
        setSelectedDifficulty("All");
    };

    const selectClass =
        "h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10";

    return (
        <div className="mb-5 space-y-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row">
                <div className="relative w-full sm:max-w-sm">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search workout plans..."
                        className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
                    />
                </div>

                <Link to="/admin/workout-plans/new">
                    <Button className="w-full sm:w-auto">
                        <Plus size={17} />
                        Create Workout Plan
                    </Button>
                </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <SlidersHorizontal size={16} />
                    Filters
                </div>

                <select
                    value={selectedStatus}
                    onChange={(e) =>
                        setSelectedStatus(e.target.value as WorkoutPlanStatus | "All")
                    }
                    className={selectClass}
                >
                    <option value="All">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>

                <select
                    value={selectedGoal}
                    onChange={(e) =>
                        setSelectedGoal(e.target.value as WorkoutGoal | "All")
                    }
                    className={selectClass}
                >
                    <option value="All">All Goals</option>
                    <option value="Weight Loss">Weight Loss</option>
                    <option value="Muscle Building">Muscle Building</option>
                    <option value="Strength">Strength</option>
                    <option value="General Fitness">General Fitness</option>
                    <option value="Flexibility">Flexibility</option>
                </select>

                <select
                    value={selectedDifficulty}
                    onChange={(e) =>
                        setSelectedDifficulty(
                            e.target.value as WorkoutDifficulty | "All"
                        )
                    }
                    className={selectClass}
                >
                    <option value="All">All Difficulty</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                </select>

                {hasFilters && (
                    <button
                        type="button"
                        onClick={clearFilters}
                        className="inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-800"
                    >
                        <X size={15} />
                        Clear filters
                    </button>
                )}
            </div>
        </div>
    );
}