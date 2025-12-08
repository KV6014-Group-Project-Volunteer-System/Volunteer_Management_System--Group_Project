import { useEffect, useState } from "react";
import { auth } from '../config/firebase_config';
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import Banner from "../components/general/Banner";
import { useNavigation } from "../contexts/NavigationContext";

import DetailsForm from "../components/account-details/DetailsForm";
import LoadingScreen from "../components/LoadingScreen";

export default function SetupAccount() {
    const { setNav } = useNavigation();

    useEffect(() => {
        setNav({
        showTop: true,
        showBottom: false,
        title: "Setup Account", // Use Null to display org name / logo
        leftButton: null,
        rightButton: null,
    });
    }, [setNav]);

    const navigate = useNavigate();
    const [user, set_user] = useState(null);
    const [error, set_error] = useState(null);
    const [successful_form, set_successful_form] = useState(false);
    const [loading, set_loading] = useState(true);

    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                set_loading(true);
                set_user(user);
                set_loading(false);
            } else {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate, auth]);

    if (loading) return <LoadingScreen />;

    return (
        <div className="divide-y divide-gray-200">
            <div className="max-w-7xl gap-x-8 gap-y-10 px-4 py-16 sm:px-6 lg:px-8">
                <div>
                    <h2 className="text-base/7 font-semibold text-gray-900">Welcome, {user ? user.email.substring(0, user.email.indexOf("@")) : "Guest"}</h2>
                    <p className="mt-1 text-sm/6 text-gray-500">Just before you begin, we need to find a few more details about you.</p>
                </div>
                <div>
                    <p className="mt-1 text-sm/6 text-gray-500">
                        Don't worry, your private details are not public. This information will only help to streamline the organisation registration process,
                        saving you from having to constantly re-enter it later in the future.
                    </p>
                </div>
                <DetailsForm error={error} set_error={set_error} user={user} set_successful_form={set_successful_form} />
            </div>
            {successful_form && (
                <div>
                    <Banner type="success"> Your details have been saved successfully.</Banner>
                    <Link to="/featured">
                        <button type="button" className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                            Go to Home
                        </button>
                    </Link>
                </div>
            )}
        </div>
    )
}