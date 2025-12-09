import { useEffect, useState } from "react";
import { auth } from '../config/firebase_config';
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { get_user_details } from "../config/volunteering_service_utils";
import DetailsForm from "../components/account-details/DetailsForm";
import { useNavigation } from "../contexts/NavigationContext";
import Banner from "../components/general/Banner";
import { Link } from "react-router-dom";

export default function AccountDetails() {
    const { setNav } = useNavigation();
    const navigate = useNavigate();
    const [successful_form, set_successful_form] = useState(false);
    const [user_details, set_user_details] = useState({});

    const [user, set_user] = useState(null);
    const [error, set_error] = useState(null);

    useEffect(() => {
        setNav({
            showTop: true,
            showBottom: true,
            title: "Account Details", // Use Null to display org name / logo
            leftButton: "back",
            rightButton: null,
        });
    }, [setNav]);

    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                set_user(user);
                load_user_profile();
            } else {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate, auth]);

    // Load the field from the database should it exist
    async function load_user_profile() {
        try {
            const details = await get_user_details();
            set_user_details(details?.data.tblUser);
        } catch (error) {
            console.log("Error loading user profile: ", error);
            
        }
    }

    return (
        <div className="divide-y divide-gray-200">
            <div className="max-w-7xl gap-x-8 gap-y-10 px-4 py-16 sm:px-6 lg:px-8">
                <DetailsForm error={error} set_error={set_error} user={user} initial_values={{ firstname, surname, date_of_birth, postcode, city_residence, phone_number, qualifications, weekly_hour_preferences }} set_successful_form={set_successful_form} />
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