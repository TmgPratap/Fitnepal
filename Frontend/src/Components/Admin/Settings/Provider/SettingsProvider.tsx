import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import { defaultSettings } from "../settingsData";

import type { AppSettings } from "../settingsTypes";

interface SettingsContextType {
    settings: AppSettings;
    updateSettings: <K extends keyof AppSettings>(
        section: K,
        values: Partial<AppSettings[K]>
    ) => void;
    resetSettings: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(
    undefined
);

const STORAGE_KEY = "fittrack-nepal-settings";

interface SettingsProviderProps {
    children: ReactNode;
}

export function SettingsProvider({
    children,
}: SettingsProviderProps) {
    const [settings, setSettings] = useState<AppSettings>(() => {
        try {
            const savedSettings = localStorage.getItem(STORAGE_KEY);

            if (savedSettings) {
                const parsed = JSON.parse(savedSettings) as Partial<AppSettings>;

                return {
                    ...defaultSettings,
                    ...parsed,
                    general: {
                        ...defaultSettings.general,
                        ...parsed.general,
                    },
                    gym: {
                        ...defaultSettings.gym,
                        ...parsed.gym,
                    },
                    membership: {
                        ...defaultSettings.membership,
                        ...parsed.membership,
                    },
                    attendance: {
                        ...defaultSettings.attendance,
                        ...parsed.attendance,
                    },
                    notifications: {
                        ...defaultSettings.notifications,
                        ...parsed.notifications,
                    },
                    system: {
                        ...defaultSettings.system,
                        ...parsed.system,
                    },
                };
            }
        } catch (error) {
            console.error("Failed to load settings:", error);
        }

        return defaultSettings;
    });

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        } catch (error) {
            console.error("Failed to save settings:", error);
        }
    }, [settings]);

    const updateSettings = useCallback(
        <K extends keyof AppSettings>(
            section: K,
            values: Partial<AppSettings[K]>
        ) => {
            setSettings((previous) => ({
                ...previous,
                [section]: {
                    ...previous[section],
                    ...values,
                },
            }));
        },
        []
    );

    const resetSettings = useCallback(() => {
        setSettings(defaultSettings);
    }, []);

    return (
        <SettingsContext.Provider
            value={{
                settings,
                updateSettings,
                resetSettings,
            }}
        >
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings() {
    const context = useContext(SettingsContext);

    if (!context) {
        throw new Error(
            "useSettings must be used inside SettingsProvider"
        );
    }

    return context;
}