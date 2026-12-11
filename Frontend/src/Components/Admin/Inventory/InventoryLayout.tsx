import { Outlet } from "react-router-dom";

import { InventoryProvider } from "./Provider/InventoryProvider";

export default function InventoryLayout() {
    return (
        <InventoryProvider>
            <Outlet />
        </InventoryProvider>
    );
}