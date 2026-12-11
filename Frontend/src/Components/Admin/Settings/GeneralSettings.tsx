import { UserRound } from "lucide-react";

import SettingsSection from "./SettingsSection";
import { useSettings } from "./Provider/SettingsProvider";

export default function GeneralSettings() {
    const { settings, updateSettings } = useSettings();

    const general = settings.general;

    return (
        <div className="space-y-6">
            <SettingsSection
                title="Administrator Information"
                description="Manage the primary administrator's contact information."
            >
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <UserRound size={22} />
                    </div>

                    <div>
                        <p className="font-medium text-gray-900">
                            Administrator Profile
                        </p>
                        <p className="text-sm text-gray-500">
                            Primary account information
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Administrator Name
                        </label>

                        <input
                            type="text"
                            value={general.adminName}
                            onChange={(e) =>
                                updateSettings("general", {
                                    adminName: e.target.value,
                                })
                            }
                            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Email Address
                        </label>

                        <input
                            type="email"
                            value={general.adminEmail}
                            onChange={(e) =>
                                updateSettings("general", {
                                    adminEmail: e.target.value,
                                })
                            }
                            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Phone Number
                        </label>

                        <input
                            type="tel"
                            value={general.adminPhone}
                            onChange={(e) =>
                                updateSettings("general", {
                                    adminPhone: e.target.value,
                                })
                            }
                            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />
                    </div>
                </div>
            </SettingsSection>
        </div>
    );
}