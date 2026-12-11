import {
    Eye,
    Pencil,
    Trash2,
} from "lucide-react";

import type { Trainer } from "./trainerTypes";
import TrainerStatusBadge from "./TrainerStatusBadge";
import { Button } from "../../UI";

interface TrainerTableProps {
    trainers: Trainer[];
    onView: (id: string) => void;
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
}

export default function TrainerTable({
    trainers,
    onView,
    onEdit,
    onDelete,
}: TrainerTableProps) {
    return (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="overflow-x-auto">
                <table className="w-full min-w-237.5 text-left">
                    <thead className="border-b border-gray-200 bg-gray-50">
                        <tr>
                            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Trainer
                            </th>

                            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Specialization
                            </th>

                            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Experience
                            </th>

                            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Members
                            </th>

                            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Joining Date
                            </th>

                            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Status
                            </th>

                            <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {trainers.map((trainer) => {
                            const initials = trainer.name
                                .split(" ")
                                .map((name) => name[0])
                                .join("")
                                .slice(0, 2)
                                .toUpperCase();

                            return (
                                <tr
                                    key={trainer.id}
                                    className="transition-colors hover:bg-gray-50"
                                >
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700">
                                                {initials}
                                            </div>

                                            <div className="min-w-0">
                                                <p className="font-medium text-gray-900">
                                                    {trainer.name}
                                                </p>

                                                <p className="text-sm text-gray-500">
                                                    {trainer.email}
                                                </p>

                                                <p className="text-xs text-gray-400">
                                                    {trainer.id}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-sm text-gray-700">
                                        {trainer.specialization}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-gray-700">
                                        {trainer.experience}{" "}
                                        {trainer.experience === 1
                                            ? "year"
                                            : "years"}
                                    </td>

                                    <td className="px-5 py-4 text-sm font-medium text-gray-700">
                                        {trainer.assignedMembers}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-gray-600">
                                        {trainer.joiningDate}
                                    </td>

                                    <td className="px-5 py-4">
                                        <TrainerStatusBadge
                                            status={trainer.status}
                                        />
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex justify-end gap-1">
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() =>
                                                    onView(trainer.id)
                                                }
                                                aria-label="View trainer"
                                                leftIcon={
                                                    <Eye size={16} />
                                                }
                                            />

                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() =>
                                                    onEdit(trainer.id)
                                                }
                                                aria-label="Edit trainer"
                                                leftIcon={
                                                    <Pencil size={16} />
                                                }
                                            />

                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() =>
                                                    onDelete(trainer.id)
                                                }
                                                aria-label="Delete trainer"
                                                className="text-red-600 hover:bg-red-50 hover:text-red-700"
                                                leftIcon={
                                                    <Trash2 size={16} />
                                                }
                                            />
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}