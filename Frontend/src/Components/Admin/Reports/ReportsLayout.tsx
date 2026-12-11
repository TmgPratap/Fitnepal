import { Outlet } from "react-router-dom";
import { ReportsProvider } from "./Provider/ReportsProvider";

export default function ReportsLayout() {
    return (
        <ReportsProvider>
            <Outlet />
        </ReportsProvider>
    );
}