import {
    createContext,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from "react";

import {
    monthlyReports,
    membershipDistribution,
    trainerPerformance,
} from "../reportData";

import type { ReportDateRange } from "../reportTypes";

interface ReportsContextType {
    dateRange: ReportDateRange;
    setDateRange: (range: ReportDateRange) => void;
    monthlyData: typeof monthlyReports;
    membershipData: typeof membershipDistribution;
    trainerData: typeof trainerPerformance;
}

const ReportsContext = createContext<ReportsContextType | null>(null);

export function ReportsProvider({ children }: { children: ReactNode }) {
    const [dateRange, setDateRange] = useState<ReportDateRange>("12m");

    const monthlyData = useMemo(() => {
        const countByRange: Record<ReportDateRange, number> = {
            "30d": 1,
            "90d": 3,
            "6m": 6,
            "12m": 12,
        };

        return monthlyReports.slice(-countByRange[dateRange]);
    }, [dateRange]);

    return (
        <ReportsContext.Provider
            value={{
                dateRange,
                setDateRange,
                monthlyData,
                membershipData: membershipDistribution,
                trainerData: trainerPerformance,
            }}
        >
            {children}
        </ReportsContext.Provider>
    );
}

export function useReports() {
    const context = useContext(ReportsContext);

    if (!context) {
        throw new Error("useReports must be used inside ReportsProvider");
    }

    return context;
}