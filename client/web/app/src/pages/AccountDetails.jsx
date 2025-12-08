import { useEffect, useState } from "react";
import { auth } from '../config/firebase_config';
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { get_user_details } from "../config/volunteering_service_utils";
import DetailsForm from "../components/account-details/DetailsForm";
import { useNavigation } from "../contexts/NavigationContext";

export default function AccountDetails() {
    const { setNav } = useNavigation();
    const navigate = useNavigate();
    const [firstname, set_firstname] = useState("");
    const [surname, set_surname] = useState("");
    const [date_of_birth, set_date_of_birth] = useState("");
    const [postcode, set_postcode] = useState("");
    const [city_residence, set_city_residence] = useState("");
    const [phone_number, set_phone_number] = useState("");
    const [e164_phone_number, set_e164_phone_number] = useState("");
    const [qualifications, set_qualifications] = useState("");
    const [weekly_hour_preferences, set_weekly_hour_preferences] = useState(0);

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
        let user_details = null;
        try {
            user_details = await get_user_details();
        } catch (error) {
            console.log("Error loading user profile: ", error);
            return;
        }
        user_details = user_details?.data.tblUser;

        set_firstname(user_details?.firstname);
        set_surname(user_details?.surname);
        set_date_of_birth(user_details?.dateOfBirth);
        set_postcode(user_details?.postcode);
        set_city_residence(user_details?.cityResidence);
        set_phone_number(user_details?.phoneNumber);
        set_qualifications(user_details?.qualifications);
        set_weekly_hour_preferences(user_details?.weeklyHourPreference);
    }


    //set_successful_form(true);

    // TODO: decompose this UI code
    // TODO: Add the code to get the user's current information and populate it into the fields.

    return (
        <div className="divide-y divide-gray-200">
            <div className="max-w-7xl gap-x-8 gap-y-10 px-4 py-16 sm:px-6 lg:px-8">
                <DetailsForm error={error} set_error={set_error} user={user} initial_values={{ firstname, surname, date_of_birth, postcode, city_residence, phone_number, qualifications, weekly_hour_preferences }} />
            </div>
        </div >
    )
}