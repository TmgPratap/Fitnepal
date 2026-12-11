import type { Maintenance } from "./maintenanceTypes";

export const maintenanceData: Maintenance[] = [
    {
        id: "MNT001",
        equipmentId: "EQ001",
        equipmentName: "Treadmill",
        maintenanceType: "Preventive",
        priority: "Medium",
        status: "Completed",
        scheduledDate: "2026-11-05",
        completedDate: "2026-11-05",
        assignedTechnician: "Rajesh Shrestha",
        cost: 3500,
        description:
            "Routine treadmill inspection, belt alignment and lubrication.",
        notes:
            "Belt tension adjusted and motor inspected. Equipment is operating normally.",
        createdAt: "2026-11-01",
    },
    {
        id: "MNT002",
        equipmentId: "EQ004",
        equipmentName: "Stationary Bike",
        maintenanceType: "Inspection",
        priority: "Low",
        status: "Completed",
        scheduledDate: "2026-11-08",
        completedDate: "2026-11-08",
        assignedTechnician: "Bikash Karki",
        cost: 1500,
        description:
            "General inspection of resistance system and pedals.",
        notes:
            "No major issues found. Pedal alignment adjusted.",
        createdAt: "2026-11-04",
    },
    {
        id: "MNT003",
        equipmentId: "EQ005",
        equipmentName: "Cable Crossover",
        maintenanceType: "Corrective",
        priority: "High",
        status: "In Progress",
        scheduledDate: "2026-11-18",
        assignedTechnician: "Rajesh Shrestha",
        cost: 7500,
        description:
            "Repair cable tension system and inspect pulley assembly.",
        notes:
            "Pulley bearing replacement required.",
        createdAt: "2026-11-15",
    },
    {
        id: "MNT004",
        equipmentId: "EQ007",
        equipmentName: "Leg Press",
        maintenanceType: "Preventive",
        priority: "Medium",
        status: "Pending",
        scheduledDate: "2026-12-03",
        assignedTechnician: "Bikash Karki",
        cost: 3000,
        description:
            "Scheduled preventive maintenance for leg press machine.",
        notes:
            "Inspect hydraulic system, bolts and seat adjustment mechanism.",
        createdAt: "2026-11-25",
    },
    {
        id: "MNT005",
        equipmentId: "EQ002",
        equipmentName: "Olympic Barbell",
        maintenanceType: "Inspection",
        priority: "Low",
        status: "Completed",
        scheduledDate: "2026-10-22",
        completedDate: "2026-10-22",
        assignedTechnician: "Suman Thapa",
        cost: 500,
        description:
            "Inspect barbell surface, sleeves and structural condition.",
        notes:
            "Barbell is in good condition and safe for use.",
        createdAt: "2026-10-20",
    },
    {
        id: "MNT006",
        equipmentId: "EQ003",
        equipmentName: "Dumbbell Set",
        maintenanceType: "Inspection",
        priority: "Medium",
        status: "Pending",
        scheduledDate: "2026-12-06",
        assignedTechnician: "Suman Thapa",
        cost: 1200,
        description:
            "Inspect dumbbell handles and weights for damage or loose components.",
        notes:
            "Check all pairs individually.",
        createdAt: "2026-11-27",
    },
    {
        id: "MNT007",
        equipmentId: "EQ006",
        equipmentName: "Kettlebell",
        maintenanceType: "Corrective",
        priority: "High",
        status: "Cancelled",
        scheduledDate: "2026-11-12",
        assignedTechnician: "Rajesh Shrestha",
        cost: 1000,
        description:
            "Inspect damaged kettlebell handle.",
        notes:
            "Maintenance cancelled because replacement equipment was ordered.",
        createdAt: "2026-11-09",
    },
    {
        id: "MNT008",
        equipmentId: "EQ008",
        equipmentName: "Yoga Mat",
        maintenanceType: "Inspection",
        priority: "Low",
        status: "Completed",
        scheduledDate: "2026-11-10",
        completedDate: "2026-11-10",
        assignedTechnician: "Suman Thapa",
        cost: 800,
        description:
            "Inspect yoga mats for wear and hygiene condition.",
        notes:
            "Several mats cleaned and inspected. No replacement required.",
        createdAt: "2026-11-07",
    },
    {
        id: "MNT009",
        equipmentId: "EQ001",
        equipmentName: "Treadmill",
        maintenanceType: "Corrective",
        priority: "Critical",
        status: "Pending",
        scheduledDate: "2026-12-01",
        assignedTechnician: "Rajesh Shrestha",
        cost: 12000,
        description:
            "Investigate abnormal treadmill motor noise.",
        notes:
            "Machine should remain unused until inspection is completed.",
        createdAt: "2026-11-29",
    },
    {
        id: "MNT010",
        equipmentId: "EQ004",
        equipmentName: "Stationary Bike",
        maintenanceType: "Preventive",
        priority: "Medium",
        status: "Pending",
        scheduledDate: "2026-12-10",
        assignedTechnician: "Bikash Karki",
        cost: 2200,
        description:
            "Routine servicing of resistance and drive system.",
        notes:
            "Check resistance knob, pedals and drive belt.",
        createdAt: "2026-11-28",
    },
];