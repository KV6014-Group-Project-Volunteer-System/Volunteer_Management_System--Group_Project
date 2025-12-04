import { useEffect, useState } from "react";
import FormFieldError from "../../errors/FormFieldError";
import parsePhoneNumberFromString, { AsYouType } from "libphonenumber-js";
import { edit_user_details, get_response_error } from "../../config/volunteering_service_utils";
import { Link } from "react-router-dom";
import Banner from "../general/Banner.jsx";
import { BackendRequest } from "../../config/BackendRequest.js";


export default function DetailsForm({ error, set_error, user, initial_values }) {
    const [firstname, set_firstname] = useState();
    const [surname, set_surname] = useState("");
    const [date_of_birth, set_date_of_birth] = useState("");
    const [postcode, set_postcode] = useState("");
    const [city_residence, set_city_residence] = useState("");
    const [phone_number, set_phone_number] = useState("");
    const [e164_phone_number, set_e164_phone_number] = useState("");
    const [qualifications, set_qualifications] = useState("");
    const [weekly_hour_preferences, set_weekly_hour_preferences] = useState(0);

    const [successful_form, set_successful_form] = useState(false);

    useEffect(() => {
        set_firstname(initial_values?.firstname || "");
        set_surname(initial_values?.surname || "");
        set_date_of_birth(initial_values?.date_of_birth || "");
        set_postcode(initial_values?.postcode || "");
        set_city_residence(initial_values?.city_residence || "");
        set_phone_number(initial_values?.phone_number || "");
        set_qualifications(initial_values?.qualifications || "");
        set_weekly_hour_preferences(initial_values?.weekly_hour_preferences || 0);
    }, [initial_values]);

    function get_current_date() {
        const date = new Date();

        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();
        let current_date = `${year}-${month}-${day}`;

        return current_date;
    }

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
        set_error(null);

        if (postcode.length > 0) {
            const cleaned_postcode = postcode.replace(" ", "");

            const result = await lookup_postcode(cleaned_postcode);

            if (result) {
                set_city_residence(result.admin_district);
            } else {
                // Invalid Postcode
                set_error({ postcode: `${cleaned_postcode} is not a valid postcode` })
                set_city_residence("");
            }
        }
    }

    function handle_phone_number(e) {
        const raw = e;

        // Format the phone number on screen
        const formatter = new AsYouType("GB");
        const formatted_text = formatter.input(raw);
        set_phone_number(formatted_text);

        // Convert the phone number to the E.164 format
        const parsed_number = parsePhoneNumberFromString(raw, "GB");

        if (parsed_number && parsed_number.isValid()) {
            set_e164_phone_number(parsed_number.number);
        } else {
            set_e164_phone_number("");
        }
    }

    async function handle_form_submit(e) {
        e.preventDefault();
        set_error(null);

        const weekly_hours_num =
            weekly_hour_preferences === "" ? null : Number(weekly_hour_preferences);

        let response = ""

        const body_data = { firstname, surname, date_of_birth, postcode, city_residence, phone_number, qualifications, weekly_hour_preferences: weekly_hours_num }
        // Validate the input from the user through the backend
        try {
            const request = new BackendRequest("api_profile_details", body_data);
            response = await request.send();
            const data = response.data;

            // Display the errors on the screen in their relevant positions
            if (response.status === 400) {
                set_error(get_response_error(data))
            }
        } catch (error) {
            set_error({ form: `${error}` })
            return
        }

        if (response.status === 200) {
            update_database(weekly_hours_num);
        }
    }

    async function update_database(weekly_hours_num) {
        try {
            const result = await edit_user_details({
                userID: user.uid,
                firstname: firstname,
                surname: surname,
                dateOfBirth: date_of_birth,
                postcode: postcode,
                cityResidence: city_residence,
                phoneNumber: phone_number,
                qualifications: qualifications,
                weeklyHourPreference: weekly_hours_num
            });
            console.log(result)
            set_successful_form(true);
        } catch (error) {
            console.log(error);
            set_error({ form: `${error}. Please Try Again.` });
        }
    }

    return (
        <>

            <form onSubmit={handle_form_submit} className="md:col-span-2">
                <div className="min-w-full grid grid-cols-1 gap-x-6 gap-y-8 sm:max-w-xl sm:grid-cols-6">
                    <div className="sm:col-span-6 mt-10 flex items-center gap-x-6">
                        <div className="w-full flex-1 border-t border-gray-200" />
                        <p className="text-sm/6 font-medium text-nowrap text-gray-500">Personal Details</p>
                        <div className="w-full flex-1 border-t border-gray-200" />
                        {error?.page ? (
                            <FormFieldError message={error.page} />
                        ) : (
                            <></>
                        )
                        }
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
                                required
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                            />
                            {error?.firstname ? (
                                <FormFieldError message={error.firstname} />
                            ) : (
                                <></>
                            )
                            }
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
                                required
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                            />
                            {error?.surname ? (
                                <FormFieldError message={error.surname} />
                            ) : (
                                <></>
                            )
                            }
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
                                min="1945-01-01"
                                max={get_current_date()}
                                value={date_of_birth}
                                onChange={e => set_date_of_birth(e.target.value)}
                                required
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                            />
                            {error?.date_of_birth ? (
                                <FormFieldError message={error.date_of_birth} />
                            ) : (
                                <></>
                            )
                            }
                        </div>
                    </div>
                    <div className="sm:col-span-4"></div>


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
                                required
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                            />
                        </div>
                        {error?.postcode ? (
                            <FormFieldError message={error.postcode} />
                        ) : (
                            <></>
                        )
                        }
                    </div>

                    <div className="sm:col-span-2 flex items-end">
                        <button onClick={handle_postcode} className="flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                            Search for Postcode
                        </button>
                    </div>

                    <div className="sm:col-span-4">
                        <label htmlFor="home-address-city" className="block text-sm/6 font-medium text-gray-900">
                            Area of Residence
                        </label>
                        <div className="mt-2">
                            <input
                                id="home-address-city"
                                name="home-address-city"
                                type="text"
                                value={city_residence}
                                disabled
                                required
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 disabled:outline-gray-200 sm:text-sm/6"
                            />
                        </div>
                    </div>

                    <div className="sm:col-span-2">
                        <label htmlFor="phone-number" className="block text-sm/6 font-medium text-gray-900">
                            Phone Number
                        </label>
                        <div className="mt-2">
                            <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-600">
                                <div className="shrink-0 text-base text-gray-500 select-none sm:text-sm/6"></div>
                                <input
                                    id="phone-number"
                                    name="phone-number"
                                    type="tel"
                                    placeholder="07123 456789"
                                    value={phone_number}
                                    onChange={e => handle_phone_number(e.target.value)}
                                    required
                                    className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
                                />
                                {error?.phone_number ? (
                                    <FormFieldError message={error.phone_number} />
                                ) : (
                                    <></>
                                )
                                }
                            </div>
                        </div>
                    </div>

                    <div className="sm:col-span-6 mt-10 flex items-center gap-x-6">
                        <div className="w-full flex-1 border-t border-gray-200" />
                        <p className="text-sm/6 font-medium text-nowrap text-gray-500">Role Specific Details</p>
                        <div className="w-full flex-1 border-t border-gray-200" />
                    </div>

                    <div className="sm:col-span-6">
                        <label htmlFor="qualifications" className="block text-sm/6 font-medium text-gray-900">
                            Qualifications
                        </label>
                        <div className="mt-2">
                            <textarea
                                id="qualifications"
                                name="qualifications"
                                rows="3"
                                value={qualifications}
                                onChange={e => set_qualifications(e.target.value)}
                                required
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 disabled:outline-gray-200 sm:text-sm/6"
                            />
                            {error?.qualifications ? (
                                <FormFieldError message={error.qualifications} />
                            ) : (
                                <></>
                            )
                            }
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
                                required
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                            />
                            {error?.weekly_hour_preferences ? (
                                <FormFieldError message={error.weekly_hour_preferences} />
                            ) : (
                                <></>
                            )
                            }
                        </div>
                    </div>
                    <button className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                        Save Details
                    </button>
                </div >
                {error?.form ? (
                    <FormFieldError message={error.form} />
                ) : (
                    <></>
                )
                }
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
            </form >
        </>
    );
}