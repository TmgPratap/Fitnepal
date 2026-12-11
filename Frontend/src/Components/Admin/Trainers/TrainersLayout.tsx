import { Outlet } from "react-router-dom";
import { TrainersProvider } from "./Provider/TrainersProvider";


export default function TrainersLayout() {
    return (
        <TrainersProvider>
            <Outlet />
        </TrainersProvider>
    );
}