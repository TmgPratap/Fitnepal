import { Outlet } from "react-router-dom";
import { EquipmentProvider } from "./Provider/EquipmentProvider";

export default function EquipmentLayout() {
    return (
        <EquipmentProvider>
            <Outlet />
        </EquipmentProvider>
    );
}