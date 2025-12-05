import { BackendRequest } from "../config/BackendRequest";
import { add_user_to_organisation, get_response_error, get_user_details, get_organisation_details, get_user_organisation_membership } from "../config/volunteering_service_utils";
import DetailsForm from "../components/account-details/DetailsForm"
import { useState, useEffect } from "react";
import Banner from "../components/general/Banner";
import { useNavigate, useParams, Link } from "react-router-dom";
import { auth } from "../config/firebase_config";
import { onAuthStateChanged } from "firebase/auth";
import NotFound from "./NotFound";
import RenderError from "../errors/RenderError";

export default function OrganisationRegister() {
    const navigate = useNavigate();
    const [error, set_error] = useState(null);
    const [user, set_user] = useState("");
    const [user_details, set_user_details] = useState({});
    const { organisation_id } = useParams();
    const [loading, set_loading] = useState(true);
    const [not_found, set_not_found] = useState(false);
    const [is_member, set_member] = useState(false);

    const [preferred_hours, set_preferred_hours] = useState(0);
    const [select_hour, set_select_hour] = useState(0);
    const [custom_hour, set_custom_hour] = useState(0);
    const [preferred_days, set_preferred_days] = useState([]);
    const [organisation_name, set_organisation_name] = useState("");

    const [successful_form_user_details, set_successful_form_user_details] = useState(false);
    const [successful_form, set_successful_form] = useState(false);

    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                set_user(user);
                check_membership();
                load_user_profile();
                load_organisation_name();
            } else {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate, auth]);

    async function load_user_profile() {
        try {
            const details = await get_user_details();
            set_user_details(details?.data.tblUser);
        } catch (error) {
            set_error({ page: `Error loading user profile: ${error}.` });
        }

    }

    async function load_organisation_name() {
        set_loading(true);
        let org = null;

        const is_valid_uuid = /^[0-9A-Fa-f]{32}$/.test(organisation_id);

        // Validate UUIDv4
        if (!is_valid_uuid) {
            set_not_found(true)
            console.log("true");
        } else {
            try {
                const result = await get_organisation_details(organisation_id);
                org = result?.data.Organisation;

                if (!org) {
                    set_not_found(true);
                }

                set_organisation_name(org.name);
            } catch (error) {
                set_error({ page: `${error}. Please Try Again.` })
            }
        }

        set_loading(false);
    }

    //TODO: Check if the user is already registered to an organisation
    /**
     * Checks whether the user is already a member to the organisation.
     */
    async function check_membership() {
        set_member(false);

        const membership = await get_user_organisation_membership(organisation_id);
        console.log(membership)
        if (membership) {
            set_member(true);
        }
    }

    /**
     * Adds or Removes the input day from the array of preferred days.
     * 
     * @param {string} day A string representing a day of the week.
     */
    function toggle_day(day) {
        set_preferred_days(current_days =>
            current_days.includes(day)
                ? current_days.filter(d => d !== day)
                : [...current_days, day]
        );
    }

    function handle_hour_change(type, value) {
        if (type === "radio") {
            set_select_hour(value);
            set_custom_hour("");
        } else if (type === "custom") {
            set_custom_hour(value);
            set_select_hour("");
        }

        set_preferred_hours(value);
    }

    async function handle_submit(e) {
        e.preventDefault();
        set_error(null);

        let response = "";

        // Convert hours to an integer
        const pref_hours =
            preferred_hours === "" ? null : Number(preferred_hours);

        const body_data = { preferred_hours: pref_hours, preferred_days }
        // Validate the input in the backend
        try {
            const request = new BackendRequest("api_organisation_registeration_form", body_data);
            response = await request.send();
            const data = response.data;

            console.log(body_data)
            // Display the errors on the screen in their relevant positions
            if (response.status === 400) {
                set_error(get_response_error(data))
            }
        } catch (error) {
            set_error({ form_application: `${error}` })
            return
        }

        if (response.status === 200) {
            if (successful_form_user_details) {
                update_database(pref_hours);
            } else {
                set_error({ form: "You must have saved your profile details first" })
            }

        }

    }

    async function update_database(pref_hours) {
        try {
            const result = await add_user_to_organisation({
                organisationID: organisation_id,
                preferredWeeklyHours: pref_hours,
                preferredWeeklyDays: preferred_days.join(", ")
            });

            console.log(result)
            set_successful_form(true);
        } catch (error) {
            console.log("The request", {
                organisationID: organisation_id,
                preferredWeeklyHours: pref_hours,
                preferredWeeklyDays: preferred_days.join(", ")
            })
            console.log(error);
            set_error({ form_application: `${error}. Please Try Again.` });
        }
    }

    if (loading) {
        return (
            <div className="loading-screen">
                <p>Loading registration form...</p>
            </div>
        );
    }

    if (not_found) return <NotFound />

    if (is_member) {
        return (
            <div>
                <h1>Error</h1>
                <p> You're already a member of {organisation_name}.</p>
            </div>
        )
    }

    return (
        <>
            <h1>{organisation_name}: Volunteer Application Form</h1>
            <p>Please ensure your details your details are up to date first before continuing.</p>
            <div className="divide-y divide-gray-200">
                <div className="max-w-7xl gap-x-8 gap-y-10 px-4 py-16 sm:px-6 lg:px-8">
                    <DetailsForm
                        error={error}
                        set_error={set_error}
                        user={user}
                        initial_values={user_details}
                        set_successful_form={set_successful_form_user_details} />
                </div>
                {successful_form_user_details && (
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
            <form onSubmit={handle_submit}>
                <div name="hour-availability">
                    <h3>Availability (Hours per Week)</h3>
                    <ul>
                        <li>
                            <input name="rdo-hours" id="rdo-hours-5" type="radio" checked={preferred_hours === 5} onChange={() => handle_hour_change("radio", 5)}></input>
                            <label htmlFor="rdo-hours-5">5 Hours</label>
                        </li>
                        <li>
                            <input name="rdo-hours" id="rdo-hours-10" type="radio" checked={preferred_hours === 10} onChange={() => handle_hour_change("radio", 10)}></input>
                            <label htmlFor="rdo-hours-10">10 Hours</label>
                        </li>
                        <li>
                            <input name="rdo-hours" id="rdo-hours-20" type="radio" checked={preferred_hours === 20} onChange={() => handle_hour_change("radio", 20)}></input>
                            <label htmlFor="rdo-hours-20">20 Hours</label>
                        </li>
                        <li>
                            <label htmlFor="custom-hours">Custom Hours: </label>
                            <input
                                id="custom-hours"
                                type="number"
                                min="0"
                                max="168"
                                value={custom_hour}
                                onChange={(e) => handle_hour_change("custom", e.target.value)}>
                            </input>
                        </li>
                        {RenderError(error, "preferred_hours")}
                    </ul>
                </div>
                <div name="preferred-days">
                    <h3>Preferred Days</h3>
                    <ul>
                        {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(day => (
                            <li key={day}>
                                <input
                                    type="checkbox"
                                    checked={preferred_days.includes(day)}
                                    onChange={() => toggle_day(day)}
                                />
                                <label>{day}</label>
                            </li>
                        ))}
                    </ul>
                    {RenderError(error, "preferred_days")}
                </div>
                {!successful_form && (
                    <button>Submit Registration Form</button>
                )}                
            </form>
            {RenderError(error, "form_application")}
            {successful_form && (
                <div>
                    <Banner type="success"> Your application to join {organisation_name} has been successfully submitted.</Banner>
                    <Link to="/featured">
                        <button type="button" className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                            Go to Home
                        </button>
                    </ Link>
                </div>
            )}

        </>
    )
}