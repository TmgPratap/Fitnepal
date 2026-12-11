import {
    Award,
    CalendarDays,
    Clock3,
    Mail,
    Phone,
} from "lucide-react";

import { Avatar, Badge, Button, Card } from "../../../../Components/UI";

import type { Trainer } from "../types";

interface TrainerCardProps {
    trainer: Trainer;
    onBook: (trainer: Trainer) => void;
}

export default function TrainerCard({
    trainer,
    onBook,
}: TrainerCardProps) {
    return (
        <Card className="p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Avatar
                        name={trainer.name}
                        size="lg"
                    />

                    <div>
                        <h3 className="font-semibold text-gray-900">
                            {trainer.name}
                        </h3>

                        <p className="text-sm text-emerald-600">
                            {trainer.specialization}
                        </p>
                    </div>
                </div>

                <Badge
                    variant={
                        trainer.status === "Active"
                            ? "success"
                            : "danger"
                    }
                >
                    {trainer.status}
                </Badge>
            </div>

            <p className="mt-4 min-h-12 text-sm leading-6 text-gray-600">
                {trainer.bio}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                    <Award className="h-4 w-4 text-emerald-600" />
                    <span>
                        {trainer.experienceYears} years
                    </span>
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                    <CalendarDays className="h-4 w-4 text-emerald-600" />
                    <span>Available</span>
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="h-4 w-4 text-emerald-600" />
                    <span className="truncate">
                        {trainer.email}
                    </span>
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="h-4 w-4 text-emerald-600" />
                    <span>{trainer.phone}</span>
                </div>
            </div>

            <Button
                className="mt-5 w-full"
                variant="primary"
                disabled={trainer.status !== "Active"}
                onClick={() => onBook(trainer)}
            >
                <Clock3 className="mr-2 h-4 w-4" />
                Book Trainer
            </Button>
        </Card>
    );
}