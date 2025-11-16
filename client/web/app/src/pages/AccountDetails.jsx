import { useEffect, useState } from "react"
import { auth } from '../config/firebase_config'
import { handle_auth_state_change } from "../config/volunteering_service";
import { useNavigate } from "react-router-dom";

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
        } catch(error) {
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
                <div className="form-row">
                    <h2>Personal Details</h2>
                    <ul>
                        <li>
                            <label htmlFor="firstname">Firstname</label>
                            <input
                                type="text"
                                id="firstname"
                                value={firstname}
                                onChange={e => set_firstname(e.target.value)}
                            />
                        </li>
                        <li>
                            <label htmlFor="surname">Surname</label>
                            <input
                                type="text"
                                id="surname"
                                value={surname}
                                onChange={e => set_surname(e.target.value)}
                            />
                        </li>
                        <li>
                            <label htmlFor="date-of-birth">Date of Birth</label>
                            <input
                                type="date"
                                id="date-of-birth"
                                min="01/01/1945"
                                max={get_current_date}
                                value={date_of_birth}
                                onChange={e => set_date_of_birth(e.target.value)}
                            />
                        </li>
                        <li>
                            <label htmlFor="home-address-postcode">Home Address Postcode</label>
                            <input
                                type="text"
                                id="home-address-postcode"
                                value={postcode}
                                onChange={e => set_postcode(e.target.value)}
                            />
                            <button onClick={handle_postcode} className="btn btn-postcode">Search for Postcode</button>
                            {postcode_error && <p style={{ color: "red" }}>{postcode_error}</p>}
                        </li>
                        <li>
                            <label htmlFor="home-address-city">City of Residence</label>
                            <input
                                type="text"
                                id="home-address-city"
                                value={city_residence}
                                readOnly
                            />
                        </li>
                        <li>
                            <label htmlFor="qualifications">Qualifications</label>
                            <input
                                type="text"
                                id="qualifications"
                                value={qualifications}
                                onChange={e => set_qualifications(e.target.value)}
                            />
                        </li>
                        <li>
                            <label htmlFor="weekly-hour-availability">Weekly Hour Availability</label>
                            <p className="paragraph">Specifying your weekly availability will help to reduce burnout by allowing us to issues reminders to you.</p>
                            <input
                                type="text"
                                id="weekly-hour-availability"
                                value={weekly_hour_preferences}
                                onChange={e => set_weekly_hour_preferences(e.target.value)}
                            />
                        </li>
                    </ul>
                </div>
                <button className="btn btn-submit">Save Details</button>
            </form>
        </>

    )
}