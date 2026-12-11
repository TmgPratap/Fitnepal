import { Outlet } from "react-router-dom";

import { SettingsProvider } from "./Provider/SettingsProvider";

export default function SettingsLayout() {
    return (
        <SettingsProvider>
            <Outlet />
        </SettingsProvider>
    );
}