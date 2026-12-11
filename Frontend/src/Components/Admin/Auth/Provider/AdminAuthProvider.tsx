
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import {
    getCurrentUser,
    loginRequest,
    logoutRequest,
    type AuthUser,
} from "../../../../Services/api/authApi";

interface AdminAuthContextType {
    currentUser: AuthUser | null;

    isAuthenticated: boolean;
    isLoading: boolean;

    login: (
        email: string,
        password: string
    ) => Promise<void>;

    logout: () => void;
}

const AdminAuthContext =
    createContext<AdminAuthContextType | undefined>(
        undefined
    );

export function AdminAuthProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [currentUser, setCurrentUser] =
        useState<AuthUser | null>(null);

    const [isLoading, setIsLoading] =
        useState(true);

    /* ---------------------------------------------------------------------- */
    /* Restore existing Admin session                                         */
    /* ---------------------------------------------------------------------- */

    const restoreSession = useCallback(async () => {
        try {
            const user = await getCurrentUser();

            if (user.role !== "ADMIN") {
                throw new Error(
                    "This account does not have Admin access."
                );
            }

            setCurrentUser(user);
        } catch {
            logoutRequest();
            setCurrentUser(null);
        }
    }, []);

    /* ---------------------------------------------------------------------- */
    /* Initial session restoration                                            */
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
    /* Admin Login                                                             */
    /* ---------------------------------------------------------------------- */

    const login = useCallback(
        async (
            email: string,
            password: string
        ) => {
            setIsLoading(true);

            try {
                const response = await loginRequest(
                    email,
                    password
                );

                if (response.user.role !== "ADMIN") {
                    logoutRequest();

                    throw new Error(
                        "This account does not have Admin access."
                    );
                }

                setCurrentUser(response.user);
            } catch (error) {
                logoutRequest();
                setCurrentUser(null);

                throw error;
            } finally {
                setIsLoading(false);
            }
        },
        []
    );

    /* ---------------------------------------------------------------------- */
    /* Admin Logout                                                            */
    /* ---------------------------------------------------------------------- */

    const logout = useCallback(() => {
        logoutRequest();
        setCurrentUser(null);
    }, []);

    /* ---------------------------------------------------------------------- */
    /* Provider                                                                */
    /* ---------------------------------------------------------------------- */

    return (
        <AdminAuthContext.Provider
            value={{
                currentUser,

                isAuthenticated:
                    Boolean(currentUser),

                isLoading,

                login,

                logout,
            }}
        >
            {children}
        </AdminAuthContext.Provider>
    );
}

/* -------------------------------------------------------------------------- */
/* Hook                                                                       */
/* -------------------------------------------------------------------------- */

export function useAdminAuth() {
    const context = useContext(AdminAuthContext);

    if (!context) {
        throw new Error(
            "useAdminAuth must be used inside AdminAuthProvider."
        );
    }

    return context;
}
