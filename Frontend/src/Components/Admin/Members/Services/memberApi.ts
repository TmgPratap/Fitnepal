
import { apiClient } from "../../../../Services/api/apiClient";
import type { Member, Gender, MemberStatus } from "../memberTypes";

const MEMBERS_URL = "/members/";

interface MemberApiResponse {
    id: string | number;
    email: string;
    first_name: string;
    last_name: string;
    phone: string;
    name: string;
    gender: Gender | "";
    date_of_birth: string | null;
    address: string;
    plan: string | number;
    plan_name: string;
    plan_price: string | number;
    plan_duration: number;
    plan_features: string[];
    status: MemberStatus;
    join_date: string;
    expiry_date: string | null;
    emergency_contact: string;
    notes: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export type MemberPayload = Omit<Member, "id" | "plan"> & {
    password?: string;
};

interface MemberApiPayload {
    email: string;
    first_name: string;
    last_name: string;
    phone: string;
    password?: string;
    gender: Gender;
    date_of_birth: string | null;
    address: string;
    plan: number;
    status: MemberStatus;
    join_date: string;
    expiry_date: string | null;
    emergency_contact: string;
    notes: string;
}

function mapMember(member: MemberApiResponse): Member {
    return {
        id: String(member.id),
        name:
            member.name ||
            `${member.first_name} ${member.last_name}`.trim(),
        email: member.email,
        phone: member.phone ?? "",
        gender: member.gender || "Male",
        dateOfBirth: member.date_of_birth ?? "",
        address: member.address ?? "",
        plan: member.plan_name,
        planId: String(member.plan),
        status: member.status,
        joinDate: member.join_date,
        expiryDate: member.expiry_date ?? "",
        emergencyContact: member.emergency_contact ?? "",
        notes: member.notes ?? "",
    };
}

function mapPayload(member: MemberPayload): MemberApiPayload {
    const nameParts = member.name.trim().split(/\s+/);

    const firstName = nameParts[0] ?? "";
    const lastName = nameParts.slice(1).join(" ");

    return {
        email: member.email.trim(),
        first_name: firstName,
        last_name: lastName,
        phone: member.phone.trim(),
        ...(member.password
            ? { password: member.password }
            : {}),
        gender: member.gender,
        date_of_birth: member.dateOfBirth || null,
        address: member.address,
        plan: Number(member.planId),
        status: member.status,
        join_date: member.joinDate,
        expiry_date: member.expiryDate || null,
        emergency_contact: member.emergencyContact,
        notes: member.notes ?? "",
    };
}

export async function getMembers(): Promise<Member[]> {
    const response = await apiClient.get<
        MemberApiResponse[] | { results: MemberApiResponse[] }
    >(MEMBERS_URL);

    const data = Array.isArray(response.data)
        ? response.data
        : response.data.results;

    return data.map(mapMember);
}

export async function createMember(
    member: MemberPayload
): Promise<Member> {
    const response = await apiClient.post<MemberApiResponse>(
        MEMBERS_URL,
        mapPayload(member)
    );

    return mapMember(response.data);
}

export async function updateMember(
    id: string,
    member: MemberPayload
): Promise<Member> {
    const response = await apiClient.patch<MemberApiResponse>(
        `${MEMBERS_URL}${id}/`,
        mapPayload(member)
    );

    return mapMember(response.data);
}

export async function deactivateMember(id: string): Promise<void> {
    await apiClient.delete(`${MEMBERS_URL}${id}/`);
}
