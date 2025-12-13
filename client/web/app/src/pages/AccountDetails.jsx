import { useEffect, useState } from "react";
import { auth } from '../config/firebase_config';
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { format_date, get_user_details, get_user_events, get_user_organisation_events } from "../config/volunteering_service_utils";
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
                load_user_details()
            } else {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate]);

    async function load_user_profile() {
        try {
            const details = await get_user_details();
            set_user_details(details?.data.tblUser);
        } catch (error) {
            console.log("Error loading user profile: ", error);
        }
    }

    async function load_user_details() {
        // Load user organisation
        // Load user events registered to
        try {
            const result = await get_user_organisation_events();
            console.log(result)

            const all_organisations = result.data.tblUsers[0].UserOrganisations_on_userID.map(organisation => {
                const org = organisation.organisationID;

                return org
            })

            set_organisations(all_organisations);

            const all_events = result.data.tblUsers[0].EventUsers_on_userID.map(event => {
                const ev = event.eventID

                return {
                    eventTitle: ev.title,
                    eventDate: format_date(ev.startTime),
                    hoursWorked: event.hoursWorked
                }
            })

            // filter events to past and future

            // get organisations
            // set_tasks_completed() with time
            // set_tasks_registered to do
        } catch (error) {

        }
    }

    return (
        <div className="divide-y divide-gray-200">
            <div className="max-w-7xl gap-x-8 gap-y-10 px-4 py-16 sm:px-6 lg:px-8">
                <DetailsForm error={error} set_error={set_error} user={user} initial_values={user_details} set_successful_form={set_successful_form} />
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