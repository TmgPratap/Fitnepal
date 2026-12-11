import { CreditCard } from "lucide-react";

import SettingsSection from "./SettingsSection";
import { useSettings } from "./Provider/SettingsProvider";

export default function MembershipSettings() {
    const { settings, updateSettings } = useSettings();

    const membership = settings.membership;

    return (
        <div className="space-y-6">
            <SettingsSection
                title="Membership Configuration"
                description="Configure default membership duration, renewal, and expiry rules."
            >
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <CreditCard size={22} />
                    </div>

                    <div>
                        <h3 className="font-medium text-gray-900">
                            Membership Rules
                        </h3>
                        <p className="text-sm text-gray-500">
                            Control how memberships are managed
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Default Membership Duration (Days)
                        </label>

                        <input
                            type="number"
                            min={1}
                            value={membership.defaultDuration}
                            onChange={(e) =>
                                updateSettings("membership", {
                                    defaultDuration: Math.max(1, Number(e.target.value)),
                                })
                            }
                            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />

                        <p className="mt-1 text-xs text-gray-500">
                            Default duration when creating a membership.
                        </p>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Grace Period (Days)
                        </label>

                        <input
                            type="number"
                            min={0}
                            value={membership.gracePeriodDays}
                            onChange={(e) =>
                                updateSettings("membership", {
                                    gracePeriodDays: Math.max(0, Number(e.target.value)),
                                })
                            }
                            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />

                        <p className="mt-1 text-xs text-gray-500">
                            Additional days allowed after membership expiry.
                        </p>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Expiry Reminder (Days Before)
                        </label>

                        <input
                            type="number"
                            min={0}
                            value={membership.expiryReminderDays}
                            onChange={(e) =>
                                updateSettings("membership", {
                                    expiryReminderDays: Math.max(0, Number(e.target.value)),
                                })
                            }
                            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />
                    </div>
                </div>

                <div className="space-y-4 border-t border-gray-100 pt-5">
                    <label className="flex cursor-pointer items-start justify-between gap-4">
                        <div>
                            <p className="text-sm font-medium text-gray-800">
                                Enable Automatic Renewal
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                                Allow memberships to renew automatically when eligible.
                            </p>
                        </div>

                        <input
                            type="checkbox"
                            checked={membership.autoRenewal}
                            onChange={(e) =>
                                updateSettings("membership", {
                                    autoRenewal: e.target.checked,
                                })
                            }
                            className="mt-1 h-4 w-4 accent-emerald-600"
                        />
                    </label>

                    <label className="flex cursor-pointer items-start justify-between gap-4">
                        <div>
                            <p className="text-sm font-medium text-gray-800">
                                Allow Expired Members
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                                Allow members with expired memberships to access gym services.
                            </p>
                        </div>

                        <input
                            type="checkbox"
                            checked={membership.allowExpiredMembers}
                            onChange={(e) =>
                                updateSettings("membership", {
                                    allowExpiredMembers: e.target.checked,
                                })
                            }
                            className="mt-1 h-4 w-4 accent-emerald-600"
                        />
                    </label>
                </div>
            </SettingsSection>
        </div>
    );
}