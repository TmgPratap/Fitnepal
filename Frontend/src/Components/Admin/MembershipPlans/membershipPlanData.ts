import type { MembershipPlan } from "./membershipPlanTypes";

export const initialMembershipPlans: MembershipPlan[] = [
    {
        id: "PLAN001",
        name: "Basic",
        description: "A simple membership plan for regular gym access.",
        price: 2500,
        duration: "1 Month",
        features: [
            "Gym access",
            "Locker access",
            "Basic fitness assessment",
        ],
        status: "Active",
        createdAt: "2026-01-10",
    },

    {
        id: "PLAN002",
        name: "Standard",
        description: "A balanced plan for members who train consistently.",
        price: 6500,
        duration: "3 Months",
        features: [
            "Gym access",
            "Locker access",
            "Fitness assessment",
            "Workout guidance",
        ],
        status: "Active",
        createdAt: "2026-01-15",
    },

    {
        id: "PLAN003",
        name: "Premium",
        description: "Our complete membership experience with additional support.",
        price: 12000,
        duration: "6 Months",
        features: [
            "Unlimited gym access",
            "Locker access",
            "Monthly fitness assessment",
            "Personalized workout plan",
            "Trainer consultation",
        ],
        status: "Active",
        createdAt: "2026-02-05",
    },

    {
        id: "PLAN004",
        name: "Annual",
        description: "Best value membership for long-term fitness goals.",
        price: 20000,
        duration: "12 Months",
        features: [
            "Unlimited gym access",
            "Locker access",
            "Monthly fitness assessment",
            "Personalized workout plan",
            "Trainer consultation",
            "Priority support",
        ],
        status: "Inactive",
        createdAt: "2026-02-20",
    },
];