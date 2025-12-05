import NavigationBar from "../components/NavigationBar";
import { Outlet } from "react-router-dom";

export default function RootLayout() {
    return (
        <>
            <div>
                <Outlet/>
            </div>
            <NavigationBar />
        </>
    )
}