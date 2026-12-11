import { MonitorCog } from "lucide-react";

import SettingsSection from "./SettingsSection";
import { useSettings } from "./Provider/SettingsProvider";

export default function SystemSettings() {
    const { settings, updateSettings } = useSettings();

    const system = settings.system;

    return (
        <div className="space-y-6">
            <SettingsSection
                title="System Preferences"
                description="Configure the application's regional and display preferences."
            >
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <MonitorCog size={22} />
                    </div>

                    <div>
                        <h3 className="font-medium text-gray-900">
                            Application Configuration
                        </h3>
                        <p className="text-sm text-gray-500">
                            Manage currency, date, time, and display settings
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Currency
                        </label>

                        <select
                            value={system.currency}
                            onChange={(e) =>
                                updateSettings("system", {
                                    currency: e.target.value as typeof system.currency,
                                })
                            }
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        >
                            <option value="NPR">NPR - Nepalese Rupee</option>
                            <option value="USD">USD - US Dollar</option>
                            <option value="INR">INR - Indian Rupee</option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Date Format
                        </label>

                        <select
                            value={system.dateFormat}
                            onChange={(e) =>
                                updateSettings("system", {
                                    dateFormat: e.target.value as typeof system.dateFormat,
                                })
                            }
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        >
                            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Time Format
                        </label>

                        <select
                            value={system.timeFormat}
                            onChange={(e) =>
                                updateSettings("system", {
                                    timeFormat: e.target.value as typeof system.timeFormat,
                                })
                            }
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        >
                            <option value="12-hour">12-hour (AM/PM)</option>
                            <option value="24-hour">24-hour</option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Default Pagination Size
                        </label>

                        <select
                            value={system.defaultPageSize}
                            onChange={(e) =>
                                updateSettings("system", {
                                    defaultPageSize: Number(e.target.value),
                                })
                            }
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        >
                            <option value={5}>5 records</option>
                            <option value={10}>10 records</option>
                            <option value={15}>15 records</option>
                            <option value={20}>20 records</option>
                            <option value={50}>50 records</option>
                        </select>
                    </div>
                </div>
            </SettingsSection>
        </div>
    );
}