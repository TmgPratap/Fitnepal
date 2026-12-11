import { Outlet } from "react-router-dom";
import { MembershipPlansProvider } from "./Provider/MembershipPlansProvider";



export default function MembershipPlansLayout() {
    return (
        <MembershipPlansProvider>
            <Outlet />
        </MembershipPlansProvider>
    );
}