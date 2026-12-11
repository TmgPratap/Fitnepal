
import { Filter, Plus, Search, X } from "lucide-react";

import { Button, Input, Select } from "../../UI";

interface ExerciseToolbarProps {
    search: string;
    category: string;
    difficulty: string;
    status: string;
    onSearchChange: (value: string) => void;
    onCategoryChange: (value: string) => void;
    onDifficultyChange: (value: string) => void;
    onStatusChange: (value: string) => void;
    onClear: () => void;
    onAdd: () => void;
}

export default function ExerciseToolbar({
    search,
    category,
    difficulty,
    status,
    onSearchChange,
    onCategoryChange,
    onDifficultyChange,
    onStatusChange,
    onClear,
    onAdd,
}: ExerciseToolbarProps) {
    const hasFilters =
        search ||
        category !== "All" ||
        difficulty !== "All" ||
        status !== "All";

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex flex-col gap-4">

                {/* Top row: Search and Add button */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="relative min-w-0 flex-1">
                        <Search
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <Input
                            value={search}
                            onChange={(event) =>
                                onSearchChange(event.target.value)
                            }
                            placeholder="Search exercises..."
                            className="w-full pl-9"
                        />
                    </div>

                    <Button
                        onClick={onAdd}
                        className="w-full shrink-0 sm:w-auto"
                        leftIcon={<Plus size={17} />}
                    >
                        Add Exercise
                    </Button>
                </div>

                {/* Bottom row: Filters */}
                <div className="flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center">
                    <div className="flex shrink-0 items-center gap-2">
                        <Filter size={16} className="text-gray-400" />
                        <span className="text-sm font-medium text-gray-600">
                            Filters
                        </span>
                    </div>

                    <div className="grid min-w-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-3">
                        <Select
                            value={category}
                            onChange={(event) =>
                                onCategoryChange(event.target.value)
                            }
                            options={[
                                { label: "All Categories", value: "All" },
                                { label: "Strength", value: "Strength" },
                                { label: "Cardio", value: "Cardio" },
                                { label: "Flexibility", value: "Flexibility" },
                                { label: "Balance", value: "Balance" },
                                { label: "Functional", value: "Functional" },
                            ]}
                        />

                        <Select
                            value={difficulty}
                            onChange={(event) =>
                                onDifficultyChange(event.target.value)
                            }
                            options={[
                                { label: "All Levels", value: "All" },
                                { label: "Beginner", value: "Beginner" },
                                { label: "Intermediate", value: "Intermediate" },
                                { label: "Advanced", value: "Advanced" },
                            ]}
                        />

                        <Select
                            value={status}
                            onChange={(event) =>
                                onStatusChange(event.target.value)
                            }
                            options={[
                                { label: "All Status", value: "All" },
                                { label: "Active", value: "Active" },
                                { label: "Inactive", value: "Inactive" },
                            ]}
                        />
                    </div>

                    {hasFilters && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={onClear}
                            className="shrink-0 self-start sm:self-auto"
                            leftIcon={<X size={15} />}
                        >
                            Clear
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
