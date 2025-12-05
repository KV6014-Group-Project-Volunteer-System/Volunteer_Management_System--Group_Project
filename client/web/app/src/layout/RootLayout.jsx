import NavigationBar from "../components/NavigationBar";
import { Outlet } from "react-router-dom";

export default function RootLayout() {
    return (
        <>
            <div className="pb-32">
                <Outlet/>
            </div>
            <NavigationBar />
        </>
    )
}