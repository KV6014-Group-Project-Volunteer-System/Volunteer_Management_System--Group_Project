import { BackendRequest } from "../config/BackendRequest";
import { get_response_error } from "../config/volunteering_service_utils";
import AccountDetails from "./AccountDetails";
import { useState } from "react";
import FormFieldError from "../errors/FormFieldError";

export default function OrganisationRegister() {
    const [preferred_hours, set_preferred_hours] = useState(0);
    const [select_hour, set_select_hour] = useState(0);
    const [custom_hour, set_custom_hour] = useState(0);


    const [preferred_days, set_preferred_days] = useState([]);
    const [error, set_error] = useState(null);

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
            set_error({ form: `${error}` })
            return
        }

        if (response.status === 200) {
            console.log("this should trigger")
            // update_database(weekly_hours_num);
        }

    }

    function update_database(pref_hours) {
        
    }

    return (
        <>
            <p>Ensure your details sure your details are correct first before continuing.</p>
            <AccountDetails />
            <form onSubmit={handle_submit}>
                <div name="hour-availability">
                    <header2>Availability (Hours per Week)</header2>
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
                        {error?.preferred_hours ? (
                            <FormFieldError message={error.preferred_hours} />
                        ) : (
                            <></>
                        )
                        }
                    </ul>
                </div>
                <div name="preferred-days">
                    <header2>Preferred Days</header2>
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
                    {error?.preferred_days ? (
                        <FormFieldError message={error.preferred_days} />
                    ) : (
                        <></>
                    )
                    }
                </div>
                <button>Submit Registration Form</button>
            </form>

        </>
    )
}