import { useEffect, useState } from "react";
import { auth } from '../config/firebase_config';
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";

import DetailsForm from "../components/account-details/DetailsForm";

export default function SetupAccount() {
    const navigate = useNavigate();
    const [user, set_user] = useState(null);
    const [error, set_error] = useState(null);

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
    }, [navigate, auth]);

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

                <DetailsForm error={error} set_error={set_error} user={user} />
            </div>
        </div>
    )
}