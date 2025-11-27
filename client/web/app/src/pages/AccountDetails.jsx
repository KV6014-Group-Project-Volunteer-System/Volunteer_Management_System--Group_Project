import { useEffect, useState } from "react"
import { auth } from '../config/firebase_config'
import { handle_auth_state_change } from "../config/volunteering_service";
import { useNavigate } from "react-router-dom";
import Banner from "../components/general/Banner.jsx"

export default function AccountDetails() {
    const navigate = useNavigate();
    const [firstname, set_firstname] = useState("");
    const [surname, set_surname] = useState("");
    const [date_of_birth, set_date_of_birth] = useState("");
    const [postcode, set_postcode] = useState("");
    const [city_residence, set_city_residence] = useState("");
    const [qualifications, set_qualifications] = useState("");
    const [weekly_hour_preferences, set_weekly_hour_preferences] = useState("");
    const [user, set_user] = useState(null);
    const [postcode_error, set_postcode_error] = useState("");

    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = handle_auth_state_change(auth, set_user);
        return () => unsubscribe();
    }, [auth]);

    // Navigate the user to the login screen if they are not signed in.
    if (user == null) {
        navigate("/")
    }

    // Load the field from the database should they exist

    async function lookup_postcode(postcode) {
        try {
            const response = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(postcode)}`);
            const data = await response.json();

            if (data.status === 200) {
                return data.result;
            }
        } catch (error) {
            console.log(error);
            return null;
        }
    }

    async function handle_postcode(e) {
        e.preventDefault();
        if (postcode.length >= 5) {
            const cleaned_postcode = postcode.replace(" ", "");

            const result = await lookup_postcode(cleaned_postcode);

            if (result) {
                set_city_residence(result.admin_district);
            } else {
                // Invalid Postcode
                set_postcode_error("Postcode not found.");
            }
        }
    }

    function handle_form_submit(e) {
        e.preventDefault();
        // Validate the input from the user through the backend

        // Update the Database
    }

    function get_current_date() {
        const date = new Date();

        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();
        let current_date = `${day}/${month}/${year}`;

        return current_date
    }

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
                <form onSubmit={handle_form_submit} className="md:col-span-2">
                    <div className="min-w-full grid grid-cols-1 gap-x-6 gap-y-8 sm:max-w-xl sm:grid-cols-6">
                        <div className="sm:col-span-6 mt-10 flex items-center gap-x-6">
                            <div className="w-full flex-1 border-t border-gray-200" />
                            <p className="text-sm/6 font-medium text-nowrap text-gray-500">Personal Details</p>
                            <div className="w-full flex-1 border-t border-gray-200" />
                        </div>
                        <div className="sm:col-span-3">
                            <label htmlFor="firstname" className="block text-sm/6 font-medium text-gray-900">
                                First name
                            </label>
                            <div className="mt-2">
                                <input
                                    id="firstname"
                                    name="firstname"
                                    type="text"
                                    autoComplete="given-name"
                                    value={firstname}
                                    onChange={e => set_firstname(e.target.value)}
                                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-3">
                            <label htmlFor="surname" className="block text-sm/6 font-medium text-gray-900">
                                Surname
                            </label>
                            <div className="mt-2">
                                <input
                                    id="surname"
                                    name="surname"
                                    type="text"
                                    autoComplete="family-name"
                                    value={surname}
                                    onChange={e => set_surname(e.target.value)}
                                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                />
                            </div>
                        </div>
                        <div className="sm:col-span-2">
                            <label htmlFor="date-of-birth" className="block text-sm/6 font-medium text-gray-900">
                                Date of Birth
                            </label>
                            <div className="mt-2">
                                <input
                                    id="date-of-birth"
                                    name="date-of-birth"
                                    type="date"

                                    min="01/01/1945"
                                    max={get_current_date}
                                    value={date_of_birth}
                                    onChange={e => set_date_of_birth(e.target.value)}
                                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                />
                            </div>
                        </div>
                        <div className="sm:col-span-4"></div>

                        {postcode_error && <div className="sm:col-span-6"><Banner type="error">{postcode_error}</Banner></div>}


                        <div className="sm:col-span-2">
                            <label htmlFor="postcode" className="block text-sm/6 font-medium text-gray-900">
                                Home Address Postcode
                            </label>
                            <div className="mt-2">
                                <input
                                    id="postcode"
                                    name="postcode"
                                    type="text"
                                    autoComplete="family-name"
                                    value={postcode}
                                    onChange={e => set_postcode(e.target.value)}
                                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                />
                            </div>
                        </div>
                        <div className="sm:col-span-2 flex items-end">
                            <button onClick={handle_postcode} className="flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                                Search for Postcode
                            </button>
                        </div>

                        <div className="sm:col-span-4">
                            <label htmlFor="city_of_residence" className="block text-sm/6 font-medium text-gray-900">
                                Area of Residence
                            </label>
                            <div className="mt-2">
                                <input
                                    id="city_of_residence"
                                    name="city_of_residence"
                                    type="text"
                                    value={city_residence}
                                    disabled
                                    className="block w-full rounded-md bg-white px-3 py-1.5 text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 disabled:outline-gray-200 sm:text-sm/6"
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-6 mt-10 flex items-center gap-x-6">
                            <div className="w-full flex-1 border-t border-gray-200" />
                            <p className="text-sm/6 font-medium text-nowrap text-gray-500">Role Specific Details</p>
                            <div className="w-full flex-1 border-t border-gray-200" />
                        </div>

                        <div className="sm:col-span-6">
                            <label htmlFor="city_of_residence" className="block text-sm/6 font-medium text-gray-900">
                                Qualifications
                            </label>
                            <div className="mt-2">
                                <textarea
                                    id="qualifications"
                                    name="qualifications"
                                    rows="3"
                                    value={qualifications}
                                    onChange={e => set_qualifications(e.target.value)}
                                    className="block w-full rounded-md bg-white px-3 py-1.5 text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 disabled:outline-gray-200 sm:text-sm/6"
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:max-w-xl sm:grid-cols-6">
                            <div className="sm:col-span-5">
                                <label htmlFor="weekly-hour-availability" className="block text-sm/6 font-medium text-gray-900">
                                    Weekly Hour Availability
                                </label>
                                <p className="mt-1 text-sm/6 text-gray-500">
                                    Specifying your weekly availability will help to reduce burnout by allowing us to issues reminders to you.
                                </p>
                            </div>
                            <div className="sm:col-span-1 flex items-center">
                                <input
                                    id="weekly-hour-availability"
                                    name="weekly-hour-availability"
                                    type="number"
                                    min="1"
                                    max="48"
                                    value={weekly_hour_preferences}
                                    onChange={e => set_weekly_hour_preferences(e.target.value)}
                                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                />
                            </div>
                        </div>
                        <button className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                            Save Details
                        </button>
                    </div>

                </form>
            </div>
        </div>

    )
}