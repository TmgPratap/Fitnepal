import { Outlet } from "react-router-dom";
import { ExercisesProvider } from "./Provider/ExercisesProvider";

export default function ExercisesLayout() {
    return (
        <ExercisesProvider>
            <Outlet />
        </ExercisesProvider>
    );
}