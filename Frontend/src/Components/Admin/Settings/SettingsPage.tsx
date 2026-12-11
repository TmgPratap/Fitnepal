import { useState } from "react";

import {
    Bell,
    Building2,
    CalendarCheck,
    CreditCard,
    MonitorCog,
    Settings,
    UserRound,
    RotateCcw,
    Save,
} from "lucide-react";

import GeneralSettings from "./GeneralSettings";
import GymSettings from "./GymSettings";
import MembershipSettings from "./MembershipSettings";
import AttendanceSettings from "./AttendanceSettings";
import NotificationSettings from "./NotificationSettings";
import SystemSettings from "./SystemSettings";

import { useSettings } from "./Provider/SettingsProvider";
import { useToast, ResetSettingModal } from "../../UI";

const tabs = [
    { id: "general", label: "General", icon: UserRound },
    { id: "gym", label: "Gym Profile", icon: Building2 },
    { id: "membership", label: "Membership", icon: CreditCard },
    { id: "attendance", label: "Attendance", icon: CalendarCheck },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "system", label: "System", icon: MonitorCog },
] as const;

type SettingsTab = (typeof tabs)[number]["id"];

export default function SettingsPage() {
    const [activeTab, setActiveTab] =
        useState<SettingsTab>("general");

    const [resetModalOpen, setResetModalOpen] = useState(false);

    const { resetSettings } = useSettings();
    const { showToast } = useToast();

    const handleReset = () => {
        resetSettings();
        setResetModalOpen(false);

        showToast({
            title: "Settings restored",
            message: "All settings have been restored to their default values.",
            variant: "success",
        });
    };

    const handleSave = () => {
        showToast({
            title: "Settings saved",
            message: "Your settings have been saved successfully.",
            variant: "success",
        });
    };

    const renderActiveTab = () => {
        switch (activeTab) {
            case "general":
                return <GeneralSettings />;

            case "gym":
                return <GymSettings />;

            case "membership":
                return <MembershipSettings />;

            case "attendance":
                return <AttendanceSettings />;

            case "notifications":
                return <NotificationSettings />;

            case "system":
                return <SystemSettings />;

            default:
                return <GeneralSettings />;
        }
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <Settings className="text-emerald-600" size={23} />

                        <h1 className="text-2xl font-bold text-gray-900">
                            Settings
                        </h1>
                    </div>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage your gym information, membership rules, attendance,
                        and application preferences.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={() => setResetModalOpen(true)}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                    >
                        <RotateCcw size={16} />
                        Reset
                    </button>

                    <button
                        type="button"
                        onClick={handleSave}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700"
                    >
                        <Save size={16} />
                        Save Changes
                    </button>
                </div>
            </div>

            {/* Settings Navigation */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="flex gap-1 overflow-x-auto border-b border-gray-200 px-3 pt-3">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;

                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition ${isActive
                                    ? "border-emerald-600 text-emerald-700"
                                    : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-800"
                                    }`}
                            >
                                <Icon size={17} />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                <div className="p-4 sm:p-6">
                    {renderActiveTab()}
                </div>
            </div>

            {/* Footer */}
            <div className="flex flex-col gap-1 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between">
                <p>FitTrack Nepal Administration Settings</p>
                <p>Settings are automatically stored in this browser.</p>
            </div>

            {/* Reset Confirmation Modal */}
            <ResetSettingModal
                open={resetModalOpen}
                onClose={() => setResetModalOpen(false)}
                onConfirm={handleReset}
                itemName="all application settings"
                itemType="settings"
                confirmText="Reset Settings"
                description="Are you sure you want to restore all settings to their default values? This action cannot be undone."
            />
        </div>
    );
}