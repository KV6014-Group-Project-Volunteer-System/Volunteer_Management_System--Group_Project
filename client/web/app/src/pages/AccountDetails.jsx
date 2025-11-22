import { useEffect, useState } from "react";
import { auth } from '../config/firebase_config';
import { add_user, edit_user_details, get_response_error, handle_auth_state_change } from "../config/volunteering_service_utils";
import { useNavigate } from "react-router-dom";
import parsePhoneNumberFromString, { AsYouType } from "libphonenumber-js";
import FormFieldError from "../errors/FormFieldError";

export default function AccountDetails() {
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

    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = handle_auth_state_change(auth, set_user);
        return () => unsubscribe();
    }, [auth]);



    // Navigate the user to the login screen if they are not signed in.
    if (user == null) {
        navigate("/")
    }

    // Load the field from the database should it exist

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

        // Convert the phone number to E.164
        const parsed_number = parsePhoneNumberFromString(raw, "GB");

        if (parsed_number && parsed_number.isValid()) {
            set_e164_phone_number(parsed_number.number);
        } else {
            set_e164_phone_number("");
        }

        console.log(e164_phone_number);
    }

    async function handle_form_submit(e) {
        e.preventDefault();
        set_error(null);

        const weekly_hours_num =
            weekly_hour_preferences === "" ? null : Number(weekly_hour_preferences);

        let response = ""

        const body_data = {firstname, surname, date_of_birth, postcode, city_residence, phone_number, qualifications, weekly_hour_preferences: weekly_hours_num}
        // Validate the input from the user through the backend
        try {
            response = await fetch("http://127.0.0.1:5001/volunteer-management-sys-36160/us-central1/api_profile_details",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(body_data)
                }
            );
            const data = await response.json();

            console.log("Data:", JSON.stringify(data, null, 2)); // pretty-print

            // Display the errors on the screen in their relevant positions
            if (response.status === 400) {
                set_error(get_response_error(data))
            }

        } catch (error) {
            console.log(`Fetch Error: ${error}`);
            return
        }

        if (response.status === 200) {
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
                
            } catch (error) {
                console.log(error)
                set_error({form: "Database error: Please Try Again"})
                return
            }
        }
        //


        // TODO: decompose this UI code
        // TODO: Add the code to get the user's current information and populate it into the fields.


    }

    function get_current_date() {
        const date = new Date();

        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();
        let current_date = `${year}-${month}-${day}`;

        return current_date
    }


    return (
        <>
            <h1 className="header1">Welcome, {user ? user.email.substring(0, user.email.indexOf("@")) : "Guest"}</h1>
            <p className="paragraph">
                Just before you begin, we need to find a few more details about you.
            </ p>
            <p className="paragraph">
                Don't worry, your private details are not public. This information will only help to streamline the organisation registration process,
                saving you from having to constantly re-enter it later in the future.
            </p>
            <form onSubmit={handle_form_submit} className="account-details-form">
                <div className="form-section">
                    <h2 className="header2">Personal Details</h2>
                    <p className="paragraph">Please enter data for all fields marked with an asterisk (*)</p>

                    <div className="form-row">
                        <label htmlFor="firstname">Firstname *</label>
                        <input
                            type="text"
                            id="firstname"
                            value={firstname}
                            onChange={e => set_firstname(e.target.value)}
                            required
                        />
                        <FormFieldError message={error?.firstname} />
                    </div>

                    <div className="form-row">
                        <label htmlFor="surname">Surname *</label>
                        <input
                            type="text"
                            id="surname"
                            value={surname}
                            onChange={e => set_surname(e.target.value)}
                            required
                        />
                        <FormFieldError message={error?.surname} />
                    </div>

                    <div>
                        <label htmlFor="date-of-birth">Date of Birth *</label>
                        <input
                            type="date"
                            id="date-of-birth"
                            min="1945-01-01"
                            max={get_current_date()}
                            value={date_of_birth}
                            onChange={e => set_date_of_birth(e.target.value)}
                            required
                        />
                        <FormFieldError message={error?.date_of_birth} />
                    </div>

                    <div>
                        <label htmlFor="home-address-postcode">Home Address Postcode *</label>
                        <input
                            type="text"
                            id="home-address-postcode"
                            value={postcode}
                            onChange={e => set_postcode(e.target.value)}
                            required
                        />
                        <button type="button" onClick={handle_postcode} className="btn btn-postcode">Search for Postcode</button>
                        <FormFieldError message={error?.postcode} />
                    </div>

                    <div className="form-row">
                        <label htmlFor="home-address-city">City of Residence</label>
                        <input
                            type="text"
                            id="home-address-city"
                            value={city_residence}
                            readOnly
                        />
                        <FormFieldError message={error?.city_residence} />
                        <br /> <br />
                    </div>

                    <div classname="form-row">
                        <label htmlFor="phone-number">Phone Number *</label>
                        <input
                            type="tel"
                            id="phone-number"
                            value={phone_number}
                            onChange={e => handle_phone_number(e.target.value)}
                            required
                        />
                        <FormFieldError message={error?.phone_number} />
                    </div>

                    <div className="form-row">
                        <label htmlFor="qualifications">Qualifications  *</label>
                        <input
                            type="text"
                            id="qualifications"
                            value={qualifications}
                            onChange={e => set_qualifications(e.target.value)}
                            required
                        />
                        <FormFieldError message={error?.qualifications} />
                    </div>

                    <div className="form-row">
                        <label htmlFor="weekly-hour-preference">Weekly Hour Preference *</label>
                        <p className="paragraph">Specifying your weekly availability will help enable us to inform you when you are reaching your desired limit. This can help to reduce burnout.</p>
                        <input
                            type="number"
                            id="weekly-hour-preference"
                            value={weekly_hour_preferences}
                            onChange={e => set_weekly_hour_preferences(e.target.value)}
                            min="1"
                            max="168"
                            required
                        />
                        <FormFieldError message={error?.weekly_hour_preferences} />
                    </div>
                </div >
                <button className="btn btn-submit">Save Details</button>
                <FormFieldError message={error?.form} />
            </form >
        </>
    )
}