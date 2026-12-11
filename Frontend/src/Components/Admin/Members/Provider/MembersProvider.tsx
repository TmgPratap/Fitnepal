
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import type { Member } from "../memberTypes";
import type { MemberPayload } from "../Services/memberApi";

import {
    getMembers,
    createMember,
    updateMember as updateMemberRequest,
    deactivateMember,
} from "../Services/memberApi";

import { getApiErrorMessage } from "../../../../Services/api/getApiErrorMessage";

interface MembersContextType {
    members: Member[];
    isLoading: boolean;
    error: string | null;

    addMember: (member: MemberPayload) => Promise<Member>;
    updateMember: (member: Member, password?: string) => Promise<Member>;
    deleteMember: (id: string) => Promise<void>;

    getMember: (id: string) => Member | undefined;
    refreshMembers: () => Promise<void>;
}

const MembersContext = createContext<MembersContextType | undefined>(
    undefined
);

export function MembersProvider({ children }: { children: ReactNode }) {
    const [members, setMembers] = useState<Member[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch members from Django
    const refreshMembers = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const data = await getMembers();
            setMembers(data);
        } catch (err) {
            setError(getApiErrorMessage(err));
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        let mounted = true;

        async function loadMembers() {
            try {
                const data = await getMembers();

                if (mounted) {
                    setMembers(data);
                    setError(null);
                }
            } catch (err) {
                if (mounted) {
                    setError(getApiErrorMessage(err));
                }
            } finally {
                if (mounted) {
                    setIsLoading(false);
                }
            }
        }

        void loadMembers();

        return () => {
            mounted = false;
        };
    }, []);

    // Create member
    const addMember = async (member: MemberPayload) => {
        try {
            const createdMember = await createMember(member);

            setMembers((previous) => [
                createdMember,
                ...previous,
            ]);

            setError(null);
            return createdMember;
        } catch (err) {
            setError(getApiErrorMessage(err));
            throw err;
        }
    };

    // Update member
    const updateMember = async (
        updatedMember: Member,
        password?: string
    ) => {
        const { id, ...memberData } = updatedMember;

        try {
            const savedMember = await updateMemberRequest(id, {
                ...memberData,
                ...(password ? { password } : {}),
            });

            setMembers((previous) =>
                previous.map((member) =>
                    member.id === savedMember.id
                        ? savedMember
                        : member
                )
            );

            setError(null);
            return savedMember;
        } catch (err) {
            setError(getApiErrorMessage(err));
            throw err;
        }
    };

    // Deactivate member account
    const deleteMember = async (id: string) => {
        try {
            await deactivateMember(id);

            setMembers((previous) =>
                previous.filter((member) => member.id !== id)
            );

            setError(null);
        } catch (err) {
            setError(getApiErrorMessage(err));
            throw err;
        }
    };

    const getMember = (id: string) =>
        members.find((member) => member.id === id);

    return (
        <MembersContext.Provider
            value={{
                members,
                isLoading,
                error,
                addMember,
                updateMember,
                deleteMember,
                getMember,
                refreshMembers,
            }}
        >
            {children}
        </MembersContext.Provider>
    );
}

export function useMembers() {
    const context = useContext(MembersContext);

    if (!context) {
        throw new Error("useMembers must be used inside MembersProvider");
    }

    return context;
}
