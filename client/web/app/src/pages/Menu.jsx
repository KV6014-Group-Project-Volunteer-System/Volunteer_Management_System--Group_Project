import { Link, useNavigate } from "react-router-dom";
import { Logout } from "../components/authentication/Logout";
import { useEffect, useState } from "react";
import { auth } from "../config/firebase_config";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigation } from "../contexts/NavigationContext";


export default function Menu() {
    const navigate = useNavigate();
    const [error, set_error] = useState(null);
    const [user, set_user] = useState(null);
    const { setNav } = useNavigation();

    useEffect(() => {
        setNav({
        showTop: true,
        showBottom: true,
        title: "Menu", // Use Null to display org name / logo
        leftButton: "back",
        rightButton: null,
    });
    }, [setNav]);

    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                set_user(user);
            } else {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate]);

    return (
        <div className="mt-10 grid grid-cols-1 gap-y-6 px-4 sm:grid-cols-2 sm:gap-x-8 sm:px-6 lg:px-8">
            <Link to="/account">
                <button type="button" className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                    Account
                </button>
            </ Link>
            {/* Could just remove the settings page if we already have accessibility and notification preferences as they pretty much over what we need*/}
            <Link to="/account/settings">
                <button type="button" className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                    Settings
                </button>
            </ Link>
            <Link to="/account/accessibility">
                <button type="button" className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                    Accessibility
                </button>
            </ Link>
            <Link to="/account/analytics-dashboard">
                <button type="button" className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                    Analytics Dashboard
                </button>
            </ Link>
            <Link to="/retrospective-log-tasks">
                <button type="button" className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                    Retrospective Log Task
                </button>
            </ Link>
            <Link to="/account/notifications/preferences">
                <button type="button" className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                    Notification Preferences
                </button>
            </ Link>
            <Logout set_runtime_error={set_error} ></Logout>
        </div>


    )
}