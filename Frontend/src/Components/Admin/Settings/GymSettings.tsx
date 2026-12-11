import { Dumbbell } from "lucide-react";

import SettingsSection from "./SettingsSection";
import { useSettings } from "./Provider/SettingsProvider";

export default function GymSettings() {
    const { settings, updateSettings } = useSettings();

    const gym = settings.gym;

    return (
        <div className="space-y-6">
            <SettingsSection
                title="Gym Information"
                description="Manage your gym's public information and contact details."
            >
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <Dumbbell size={22} />
                    </div>

                    <div>
                        <h3 className="font-medium text-gray-900">
                            Gym Profile
                        </h3>
                        <p className="text-sm text-gray-500">
                            Basic business information
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Gym Name
                        </label>

                        <input
                            value={gym.gymName}
                            onChange={(e) =>
                                updateSettings("gym", {
                                    gymName: e.target.value,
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
                            value={gym.email}
                            onChange={(e) =>
                                updateSettings("gym", {
                                    email: e.target.value,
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
                            value={gym.phone}
                            onChange={(e) =>
                                updateSettings("gym", {
                                    phone: e.target.value,
                                })
                            }
                            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Website
                        </label>

                        <input
                            type="url"
                            value={gym.website}
                            onChange={(e) =>
                                updateSettings("gym", {
                                    website: e.target.value,
                                })
                            }
                            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Address
                        </label>

                        <input
                            value={gym.address}
                            onChange={(e) =>
                                updateSettings("gym", {
                                    address: e.target.value,
                                })
                            }
                            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Gym Description
                        </label>

                        <textarea
                            rows={4}
                            value={gym.description}
                            onChange={(e) =>
                                updateSettings("gym", {
                                    description: e.target.value,
                                })
                            }
                            className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />
                    </div>
                </div>
            </SettingsSection>
        </div>
    );
}