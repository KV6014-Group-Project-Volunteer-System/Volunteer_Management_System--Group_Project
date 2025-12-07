import BottomNavigationBar from "../components/navigation/BottomNavigationBar";
import { Outlet } from "react-router-dom";
import TopNavigationBar from "../components/navigation/TopNavigationBar";

export default function RootLayout() {
    return (
        <>
            <TopNavigationBar />
            <div className="pt-20 pb-32">
                <Outlet />
            </div>
            <BottomNavigationBar />
        </>
    )
}