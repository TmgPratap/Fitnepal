
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users } from "lucide-react";

import MemberToolbar from "./MemberToolbar";
import MemberTable from "./MemberTable";
import { useMembers } from "./Provider/MembersProvider";
import { ConfirmDeleteModal, useToast } from "../../UI";

export default function MemberList() {
    const { members, deleteMember } = useMembers();
    const { showToast } = useToast();
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [plan, setPlan] = useState("");
    const [page, setPage] = useState(1);

    // Delete confirmation state
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);

    const pageSize = 6;

    const filteredMembers = useMemo(() => {
        return members.filter((member) => {
            const query = search.toLowerCase();

            const matchesSearch =
                member.name.toLowerCase().includes(query) ||
                member.email.toLowerCase().includes(query) ||
                member.id.toLowerCase().includes(query);

            const matchesStatus = !status || member.status === status;
            const matchesPlan = !plan || member.plan === plan;

            return matchesSearch && matchesStatus && matchesPlan;
        });
    }, [members, search, status, plan]);

    const totalPages = Math.ceil(filteredMembers.length / pageSize);

    const currentPage = Math.min(page, Math.max(totalPages, 1));

    const paginatedMembers = filteredMembers.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize
    );

    // Open delete confirmation
    const handleDeleteClick = (id: string) => {
        setSelectedMemberId(id);
        setDeleteModalOpen(true);
    };

    // Close delete confirmation
    const handleCloseDeleteModal = () => {
        setDeleteModalOpen(false);
        setSelectedMemberId(null);
    };

    // Confirm deletion
    const handleConfirmDelete = () => {
        if (!selectedMemberId) return;

        const member = members.find(
            (item) => item.id === selectedMemberId
        );

        if (!member) return;

        deleteMember(selectedMemberId);

        setDeleteModalOpen(false);
        setSelectedMemberId(null);

        if (paginatedMembers.length === 1 && currentPage > 1) {
            setPage((previous) => Math.max(1, previous - 1));
        }

        showToast({
            title: "Member deleted",
            message: `${member.name} has been removed successfully.`,
            variant: "success",
        });
    };

    const selectedMember = members.find(
        (member) => member.id === selectedMemberId
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <div className="flex items-center gap-2">
                        <Users className="text-emerald-600" size={23} />
                        <h1 className="text-2xl font-bold text-gray-900">
                            Members
                        </h1>
                    </div>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage your gym members and their memberships.
                    </p>
                </div>

                <div className="rounded-lg border border-gray-200 bg-white px-4 py-2">
                    <p className="text-xs text-gray-500">Total Members</p>
                    <p className="text-lg font-bold text-gray-900">
                        {members.length}
                    </p>
                </div>
            </div>

            {/* Member table */}
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="border-b border-gray-100 p-5">
                    <MemberToolbar
                        search={search}
                        setSearch={(value) => {
                            setSearch(value);
                            setPage(1);
                        }}
                        status={status}
                        setStatus={(value) => {
                            setStatus(value);
                            setPage(1);
                        }}
                        plan={plan}
                        setPlan={(value) => {
                            setPlan(value);
                            setPage(1);
                        }}
                        onAdd={() => navigate("/admin/members/new")}
                    />
                </div>

                <MemberTable
                    members={paginatedMembers}
                    onView={(id) => navigate(`/admin/members/${id}`)}
                    onEdit={(id) => navigate(`/admin/members/${id}/edit`)}
                    onDelete={handleDeleteClick}
                />

                {/* Pagination */}
                {filteredMembers.length > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 px-5 py-4">
                        <p className="text-sm text-gray-500">
                            Showing{" "}
                            {(currentPage - 1) * pageSize + 1}–
                            {Math.min(currentPage * pageSize, filteredMembers.length)}{" "}
                            of {filteredMembers.length} members
                        </p>

                        <div className="flex items-center gap-2">
                            <button
                                disabled={currentPage === 1}
                                onClick={() => setPage((previous) => previous - 1)}
                                className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Previous
                            </button>

                            <span className="px-2 text-sm text-gray-600">
                                {currentPage} / {Math.max(totalPages, 1)}
                            </span>

                            <button
                                disabled={currentPage >= totalPages}
                                onClick={() => setPage((previous) => previous + 1)}
                                className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </section>

            {/* Delete Confirmation Modal */}
            <ConfirmDeleteModal
                open={deleteModalOpen}
                onClose={handleCloseDeleteModal}
                onConfirm={handleConfirmDelete}
                itemName={selectedMember?.name}
                itemType="Member"
            />
        </div>
    );
}
