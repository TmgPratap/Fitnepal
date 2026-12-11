import { Outlet } from "react-router-dom";

import { TrainerBookingsProvider } from "./Provider/TrainerBookingsProvider";

export default function TrainerBookingsLayout() {
    return (
        <TrainerBookingsProvider>
            <Outlet />
        </TrainerBookingsProvider>
    );
}