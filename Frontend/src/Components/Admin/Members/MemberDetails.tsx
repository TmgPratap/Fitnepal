
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil, Mail, Phone, MapPin, CalendarDays } from "lucide-react";

import MemberStatusBadge from "./MemberStatusBadge";
import { useMembers } from "./Provider/MembersProvider";

export default function MemberDetails() {
    const { memberId } = useParams();
    const navigate = useNavigate();
    const { getMember } = useMembers();

    const member = memberId ? getMember(memberId) : undefined;

    if (!member) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                <h2 className="font-semibold text-gray-900">Member not found</h2>
                <button
                    onClick={() => navigate("/admin/members")}
                    className="mt-4 text-sm text-emerald-700"
                >
                    Back to Members
                </button>
            </div>
        );
    }

    const details = [
        { label: "Member ID", value: member.id },
        { label: "Gender", value: member.gender },
        { label: "Date of Birth", value: member.dateOfBirth || "Not provided" },
        { label: "Emergency Contact", value: member.emergencyContact },
        { label: "Membership Plan", value: member.plan },
        { label: "Join Date", value: member.joinDate },
        { label: "Expiry Date", value: member.expiryDate },
    ];

    return (
        <div className="space-y-6">
            <button
                onClick={() => navigate("/admin/members")}
                className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900"
            >
                <ArrowLeft size={17} /> Back to Members
            </button>

            {/* Profile header */}
            <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-xl font-bold text-emerald-700">
                            {member.name.split(" ").map((part) => part[0]).join("")}
                        </div>

                        <div>
                            <h1 className="text-xl font-bold text-gray-900">
                                {member.name}
                            </h1>
                            <p className="mt-1 text-sm text-gray-500">
                                Member since {member.joinDate}
                            </p>
                            <div className="mt-2">
                                <MemberStatusBadge status={member.status} />
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={() => navigate(`/admin/members/${member.id}/edit`)}
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
                    >
                        <Pencil size={16} /> Edit Member
                    </button>
                </div>
            </section>

            {/* Contact information */}
            <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="mb-5 font-semibold text-gray-900">
                    Contact Information
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div className="flex items-center gap-3">
                        <Mail className="text-gray-400" size={19} />
                        <div>
                            <p className="text-xs text-gray-500">Email Address</p>
                            <p className="mt-1 text-sm font-medium text-gray-800">
                                {member.email}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Phone className="text-gray-400" size={19} />
                        <div>
                            <p className="text-xs text-gray-500">Phone Number</p>
                            <p className="mt-1 text-sm font-medium text-gray-800">
                                {member.phone}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 sm:col-span-2">
                        <MapPin className="text-gray-400" size={19} />
                        <div>
                            <p className="text-xs text-gray-500">Address</p>
                            <p className="mt-1 text-sm font-medium text-gray-800">
                                {member.address || "Not provided"}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Membership details */}
            <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="mb-5 font-semibold text-gray-900">
                    Membership Details
                </h2>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {details.map((item) => (
                        <div key={item.label}>
                            <p className="text-xs text-gray-500">{item.label}</p>
                            <p className="mt-1 text-sm font-semibold text-gray-800">
                                {item.value}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-5 text-sm text-gray-500">
                    <CalendarDays size={17} />
                    Emergency contact: {member.emergencyContact}
                </div>
            </section>

            {member.notes && (
                <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h2 className="mb-3 font-semibold text-gray-900">Additional Notes</h2>
                    <p className="text-sm leading-6 text-gray-600">{member.notes}</p>
                </section>
            )}
        </div>
    );
}
