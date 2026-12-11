import { Outlet } from "react-router-dom";

import { MaintenanceProvider } from "./Provider/MaintenanceProvider";

export default function MaintenanceLayout() {
    return (
        <MaintenanceProvider>
            <Outlet />
        </MaintenanceProvider>
    );
}