
import { apiClient } from "../../../../Services/api/apiClient";
import type { MembershipPlan } from "../membershipPlanTypes";

const MEMBERSHIP_PLANS_URL = "/membership-plans/";

interface MembershipPlanApiResponse {
    id: string | number;
    name: string;
    description: string;
    price: string | number;
    duration: number;
    features: string[];
    status: "Active" | "Inactive";
    created_at: string;
    updated_at: string;
}

export interface MembershipPlanPayload {
    name: string;
    description: string;
    price: number;
    duration: number;
    features: string[];
    status: "Active" | "Inactive";
}

const durationToDays: Record<string, number> = {
    "1 Month": 30,
    "3 Months": 90,
    "6 Months": 180,
    "12 Months": 365,
};

const daysToDuration: Record<number, MembershipPlan["duration"]> = {
    30: "1 Month",
    90: "3 Months",
    180: "6 Months",
    365: "12 Months",
};

function mapMembershipPlan(plan: MembershipPlanApiResponse): MembershipPlan {
    return {
        id: String(plan.id),
        name: plan.name,
        description: plan.description,
        price: Number(plan.price),
        duration: daysToDuration[plan.duration] ?? "1 Month",
        features: plan.features ?? [],
        status: plan.status,
        createdAt: plan.created_at.split("T")[0],
    };
}

function mapPayload(
    plan: Omit<MembershipPlan, "id" | "createdAt">
): MembershipPlanPayload {
    return {
        name: plan.name,
        description: plan.description,
        price: plan.price,
        duration: durationToDays[plan.duration],
        features: plan.features,
        status: plan.status,
    };
}

export async function getMembershipPlans(): Promise<MembershipPlan[]> {
    const response = await apiClient.get<
        MembershipPlanApiResponse[] | {
            results: MembershipPlanApiResponse[];
        }
    >(MEMBERSHIP_PLANS_URL);

    const data = Array.isArray(response.data)
        ? response.data
        : response.data.results;

    return data.map(mapMembershipPlan);
}

export async function createMembershipPlan(
    plan: Omit<MembershipPlan, "id" | "createdAt">
): Promise<MembershipPlan> {
    const response = await apiClient.post<MembershipPlanApiResponse>(
        MEMBERSHIP_PLANS_URL,
        mapPayload(plan)
    );

    return mapMembershipPlan(response.data);
}

export async function updateMembershipPlan(
    id: string,
    plan: Omit<MembershipPlan, "id" | "createdAt">
): Promise<MembershipPlan> {
    const response = await apiClient.put<MembershipPlanApiResponse>(
        `${MEMBERSHIP_PLANS_URL}${id}/`,
        mapPayload(plan)
    );

    return mapMembershipPlan(response.data);
}

export async function deleteMembershipPlan(id: string): Promise<void> {
    await apiClient.delete(`${MEMBERSHIP_PLANS_URL}${id}/`);
}
