import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import type { Member } from "../../../Admin/Members/memberTypes";

import {
    getCurrentMember,
    getCurrentUser,
    loginRequest,
    logoutRequest,
    type AuthUser,
    type MemberProfile,
} from "../../../../Services/api/authApi";

/* -------------------------------------------------------------------------- */
/* Context type                                                               */
/* -------------------------------------------------------------------------- */

interface MemberAuthContextType {
    currentMember: Member | null;
    currentUser: AuthUser | null;
    memberProfile: MemberProfile | null;

    isAuthenticated: boolean;
    isLoading: boolean;

    login: (
        email: string,
        password: string
    ) => Promise<void>;

    logout: () => void;

    refreshMemberProfile: () => Promise<void>;
}

/* -------------------------------------------------------------------------- */
/* Context                                                                    */
/* -------------------------------------------------------------------------- */

const MemberAuthContext =
    createContext<MemberAuthContextType | undefined>(
        undefined
    );

/* -------------------------------------------------------------------------- */
/* Backend → Frontend adapter                                                 */
/* -------------------------------------------------------------------------- */

function mapMemberProfileToMember(
    profile: MemberProfile
): Member {
    return {
        id: String(profile.id),

        name: profile.name,

        email: profile.email,

        phone: profile.phone,

        gender: profile.gender,

        dateOfBirth: profile.date_of_birth,

        address: profile.address,

        plan:
            profile.plan_name === "Premium"
                ? "Premium"
                : profile.plan_name === "Standard"
                    ? "Standard"
                    : "Basic",

        status: profile.status,

        joinDate: profile.join_date,

        expiryDate: profile.expiry_date,

        emergencyContact:
            profile.emergency_contact,

        notes: profile.notes,
    };
}

/* -------------------------------------------------------------------------- */
/* Provider                                                                   */
/* -------------------------------------------------------------------------- */

export function MemberAuthProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [currentUser, setCurrentUser] =
        useState<AuthUser | null>(null);

    const [memberProfile, setMemberProfile] =
        useState<MemberProfile | null>(null);

    const [currentMember, setCurrentMember] =
        useState<Member | null>(null);

    const [isLoading, setIsLoading] =
        useState(true);

    /* ---------------------------------------------------------------------- */
    /* Restore existing JWT session                                           */
    /* ---------------------------------------------------------------------- */

    const restoreSession = useCallback(async () => {
        try {
            const user = await getCurrentUser();

            /*
             * This provider is specifically for MEMBER accounts.
             */
            if (user.role !== "MEMBER") {
                throw new Error(
                    "This account does not have member access."
                );
            }

            const profile =
                await getCurrentMember();

            setCurrentUser(user);

            setMemberProfile(profile);

            setCurrentMember(
                mapMemberProfileToMember(profile)
            );
        } catch {
            /*
             * No valid session.
             */
            logoutRequest();

            setCurrentUser(null);
            setMemberProfile(null);
            setCurrentMember(null);
        }
    }, []);

    /* ---------------------------------------------------------------------- */
    /* Initial session restore                                                */
    /* ---------------------------------------------------------------------- */

    useEffect(() => {
        let mounted = true;

        async function initialize() {
            await restoreSession();

            if (mounted) {
                setIsLoading(false);
            }
        }

        initialize();

        return () => {
            mounted = false;
        };
    }, [restoreSession]);

    /* ---------------------------------------------------------------------- */
    /* Login                                                                   */
    /* ---------------------------------------------------------------------- */

    const login = useCallback(
        async (
            email: string,
            password: string
        ) => {
            setIsLoading(true);

            try {
                const response =
                    await loginRequest(
                        email,
                        password
                    );

                /*
                 * Prevent ADMIN/TRAINER accounts from
                 * entering the Member portal.
                 */
                if (
                    response.user.role !==
                    "MEMBER"
                ) {
                    logoutRequest();

                    throw new Error(
                        "This account does not have member access."
                    );
                }

                /*
                 * Get the complete Member profile
                 * after successful authentication.
                 */
                const profile =
                    await getCurrentMember();

                setCurrentUser(
                    response.user
                );

                setMemberProfile(profile);

                setCurrentMember(
                    mapMemberProfileToMember(
                        profile
                    )
                );
            } catch (error) {
                logoutRequest();

                setCurrentUser(null);
                setMemberProfile(null);
                setCurrentMember(null);

                throw error;
            } finally {
                setIsLoading(false);
            }
        },
        []
    );

    /* ---------------------------------------------------------------------- */
    /* Logout                                                                  */
    /* ---------------------------------------------------------------------- */

    const logout = useCallback(() => {
        logoutRequest();

        setCurrentUser(null);
        setMemberProfile(null);
        setCurrentMember(null);
    }, []);

    /* ---------------------------------------------------------------------- */
    /* Refresh member profile                                                  */
    /* ---------------------------------------------------------------------- */

    const refreshMemberProfile =
        useCallback(async () => {
            if (!currentUser) {
                return;
            }

            const profile =
                await getCurrentMember();

            setMemberProfile(profile);

            setCurrentMember(
                mapMemberProfileToMember(profile)
            );
        }, [currentUser]);

    /* ---------------------------------------------------------------------- */
    /* Provider                                                                */
    /* ---------------------------------------------------------------------- */

    return (
        <MemberAuthContext.Provider
            value={{
                currentMember,

                currentUser,

                memberProfile,

                isAuthenticated:
                    Boolean(currentUser) &&
                    Boolean(currentMember),

                isLoading,

                login,

                logout,

                refreshMemberProfile,
            }}
        >
            {children}
        </MemberAuthContext.Provider>
    );
}

/* -------------------------------------------------------------------------- */
/* Hook                                                                       */
/* -------------------------------------------------------------------------- */

export function useMemberAuth() {
    const context =
        useContext(MemberAuthContext);

    if (!context) {
        throw new Error(
            "useMemberAuth must be used inside MemberAuthProvider."
        );
    }

    return context;
}