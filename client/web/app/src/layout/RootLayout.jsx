import BottomNavigationBar from "../components/navigation/BottomNavigationBar";
import { Outlet } from "react-router-dom";
import TopNavigationBar from "../components/navigation/TopNavigationBar";
import { useNavigation } from "../contexts/NavigationContext";

export default function RootLayout() {
    const { nav } = useNavigation();

    return (
        <>
            <TopNavigationBar nav={nav} />
            <div className="pt-20 pb-32">
                <Outlet />
            </div>
            <BottomNavigationBar nav={nav} />
        </>
    );
}