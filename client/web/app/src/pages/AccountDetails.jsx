import { useEffect, useState } from "react";
import { auth } from '../config/firebase_config';
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { get_user_details } from "../config/volunteering_service_utils";
import DetailsForm from "../components/account-details/DetailsForm";
import Banner from "../components/general/Banner";
import LoadingScreen from "../components/LoadingScreen";

export default function AccountDetails() {
    const navigate = useNavigate();
    const [successful_form, set_successful_form] = useState(false);
    const [loading, set_loading] = useState(true);

    const [user, set_user] = useState(null);
    const [user_details, set_user_details] = useState({});
    const [error, set_error] = useState(null);

    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                set_loading(true);
                set_user(user);
                load_user_profile();
                set_loading(false);
            } else {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate, auth]);

    // Load the account details from the database should it exist
    async function load_user_profile() {
        try {
            const details = await get_user_details();
            console.log(details?.data.tblUser)
            set_user_details(details?.data.tblUser);
        } catch (error) {
            set_error({ page: `Error loading user profile: ${error}.` });
        }        
        
    }

    if (loading) return <LoadingScreen />;

    return (
        <div className="divide-y divide-gray-200">
            <div className="max-w-7xl gap-x-8 gap-y-10 px-4 py-16 sm:px-6 lg:px-8">
                <DetailsForm
                    error={error}
                    set_error={set_error}
                    user={user}
                    initial_values={user_details}
                    set_successful_form={set_successful_form} />
            </div>
            {successful_form && (
                <div>
                    <Banner type="success"> Your details have been saved successfully.</Banner>
                    <Link to="/featured">
                        <button type="button" className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                            Go to Home
                        </button>
                    </ Link>
                </div>
            )}
        </div >
    )
}