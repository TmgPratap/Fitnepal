
import { Eye, Pencil, Trash2 } from "lucide-react";
import type { Member } from "./memberTypes";
import MemberStatusBadge from "./MemberStatusBadge";

interface MemberTableProps {
    members: Member[];
    onView: (id: string) => void;
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
}

export default function MemberTable({
    members,
    onView,
    onEdit,
    onDelete,
}: MemberTableProps) {
    if (!members.length) {
        return (
            <div className="px-5 py-16 text-center">
                <p className="font-medium text-gray-800">No members found</p>
                <p className="mt-1 text-sm text-gray-500">
                    Try changing your search or filters.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-212.5 text-left">
                <thead className="bg-gray-50">
                    <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                        <th className="px-5 py-4">Member</th>
                        <th className="px-5 py-4">Member ID</th>
                        <th className="px-5 py-4">Plan</th>
                        <th className="px-5 py-4">Join Date</th>
                        <th className="px-5 py-4">Expiry Date</th>
                        <th className="px-5 py-4">Status</th>
                        <th className="px-5 py-4 text-right">Actions</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                    {members.map((member) => (
                        <tr key={member.id} className="hover:bg-gray-50">
                            <td className="px-5 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-700">
                                        {member.name.split(" ").map((part) => part[0]).join("")}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">
                                            {member.name}
                                        </p>
                                        <p className="text-xs text-gray-500">{member.email}</p>
                                    </div>
                                </div>
                            </td>

                            <td className="px-5 py-4 text-sm text-gray-600">
                                {member.id}
                            </td>

                            <td className="px-5 py-4 text-sm text-gray-600">
                                {member.plan}
                            </td>

                            <td className="px-5 py-4 text-sm text-gray-600">
                                {member.joinDate}
                            </td>

                            <td className="px-5 py-4 text-sm text-gray-600">
                                {member.expiryDate}
                            </td>

                            <td className="px-5 py-4">
                                <MemberStatusBadge status={member.status} />
                            </td>

                            <td className="px-5 py-4">
                                <div className="flex justify-end gap-1">
                                    <button
                                        onClick={() => onView(member.id)}
                                        title="View member"
                                        className="rounded-lg p-2 text-gray-500 hover:bg-emerald-50 hover:text-emerald-700"
                                    >
                                        <Eye size={17} />
                                    </button>

                                    <button
                                        onClick={() => onEdit(member.id)}
                                        title="Edit member"
                                        className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
                                    >
                                        <Pencil size={17} />
                                    </button>

                                    <button
                                        onClick={() => onDelete(member.id)}
                                        title="Delete member"
                                        className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
