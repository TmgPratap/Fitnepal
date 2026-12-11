import {
    apiClient,
    setTokens,
    clearTokens,
} from "./apiClient";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export interface AuthUser {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    phone: string;
    role: string;
}

export interface LoginResponse {
    access: string;
    refresh: string;
    user: AuthUser;
}

export interface MemberProfile {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    phone: string;
    name: string;

    gender: "Male" | "Female" | "Other";
    date_of_birth: string;
    address: string;

    plan: number;
    plan_name: string;
    plan_price: string;
    plan_duration: number;
    plan_features: string[];

    status: "Active" | "Pending" | "Expired";

    join_date: string;
    expiry_date: string;

    emergency_contact: string;
    notes?: string;

    is_active: boolean;

    created_at: string;
    updated_at: string;
}

/* -------------------------------------------------------------------------- */
/* Login                                                                      */
/* -------------------------------------------------------------------------- */

export async function loginRequest(
    email: string,
    password: string
): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>(
        "/auth/login/",
        {
            email: email.trim(),
            password,
        }
    );

    setTokens(
        response.data.access,
        response.data.refresh
    );

    return response.data;
}

/* -------------------------------------------------------------------------- */
/* Current authenticated user                                                 */
/* -------------------------------------------------------------------------- */

export async function getCurrentUser(): Promise<AuthUser> {
    const response = await apiClient.get<{
        success: boolean;
        user: AuthUser;
    }>("/auth/me/");

    return response.data.user;
}

/* -------------------------------------------------------------------------- */
/* Current member profile                                                     */
/* -------------------------------------------------------------------------- */

export async function getCurrentMember(): Promise<MemberProfile> {
    const response = await apiClient.get<MemberProfile>(
        "/members/me/"
    );

    return response.data;
}

/* -------------------------------------------------------------------------- */
/* Logout                                                                     */
/* -------------------------------------------------------------------------- */

export function logoutRequest(): void {
    clearTokens();
}