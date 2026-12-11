import { Outlet } from "react-router-dom";
import PageTransition from "../../Common/PageTransition";

export default function MembersLayout() {
    return (
        <PageTransition>
            <Outlet />
        </PageTransition>
    );
}