import {
    Filter,
    Plus,
    Search,
    X,
} from "lucide-react";
import { Button, Input, Select } from "../../UI";



interface TrainerToolbarProps {
    search: string;
    status: string;
    specialization: string;
    onSearchChange: (value: string) => void;
    onStatusChange: (value: string) => void;
    onSpecializationChange: (value: string) => void;
    onClear: () => void;
    onAdd: () => void;
}

export default function TrainerToolbar({
    search,
    status,
    specialization,
    onSearchChange,
    onStatusChange,
    onSpecializationChange,
    onClear,
    onAdd,
}: TrainerToolbarProps) {
    const hasFilters =
        search ||
        status !== "All" ||
        specialization !== "All";

    return (
        <div className="mb-5 rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">

                <div className="flex flex-1 flex-col gap-3 md:flex-row">
                    <div className="relative flex-1">
                        <Search
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <Input
                            value={search}
                            onChange={(e) =>
                                onSearchChange(e.target.value)
                            }
                            placeholder="Search trainers..."
                            className="pl-9"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <Filter
                            size={16}
                            className="text-gray-400"
                        />

                        <Select
                            value={status}
                            onChange={(e) =>
                                onStatusChange(e.target.value)
                            }
                            options={[
                                {
                                    label: "All Status",
                                    value: "All",
                                },
                                {
                                    label: "Active",
                                    value: "Active",
                                },
                                {
                                    label: "Inactive",
                                    value: "Inactive",
                                },
                            ]}
                        />

                        <Select
                            value={specialization}
                            onChange={(e) =>
                                onSpecializationChange(
                                    e.target.value
                                )
                            }
                            options={[
                                {
                                    label: "All Specializations",
                                    value: "All",
                                },
                                {
                                    label: "Strength Training",
                                    value: "Strength Training",
                                },
                                {
                                    label: "Weight Loss",
                                    value: "Weight Loss",
                                },
                                {
                                    label: "Muscle Building",
                                    value: "Muscle Building",
                                },
                                {
                                    label: "Cardio",
                                    value: "Cardio",
                                },
                                {
                                    label: "Yoga",
                                    value: "Yoga",
                                },
                                {
                                    label: "CrossFit",
                                    value: "CrossFit",
                                },
                                {
                                    label: "General Fitness",
                                    value: "General Fitness",
                                },
                            ]}
                        />

                        {hasFilters && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={onClear}
                                leftIcon={<X size={15} />}
                            >
                                Clear
                            </Button>
                        )}
                    </div>
                </div>

                <Button
                    onClick={onAdd}
                    leftIcon={<Plus size={17} />}
                >
                    Add Trainer
                </Button>
            </div>
        </div>
    );
}