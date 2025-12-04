import { BackendRequest } from "../config/BackendRequest";
import AccountDetails from "./AccountDetails";
import { use, useState } from "react";

export default function OrganisationRegister() {
    const [preferred_hours, set_preferred_hours] = useState(0);
    const [preferred_days, set_preferred_days] = useState([]);
    const [error, set_error] = useState(null);

    /**
     * Adds or Removes the input day from the array of preferred days.
     * 
     * @param {string} day A string representing a day of the week.
     */
    function toggle_day(day) {
        set_days(current_days =>
            current_days.includes(day)
                ? current_days.filter(d => d !== day)
                : [...current_days, day]
        );
    }

    async function handle_submit(e) {
        e.preventDefault();
        set_error(null);

        const body_data = { preferred_hours, preferred_days }
        // Validate the input in the backend
        try {
            const request = new BackendRequest("api_organisation_registeration_form", body_data);
            response = request.send();
            const data = response.data;
        } catch (error) {

        }

    }

    return (
        <>
            <p>Ensure your details sure your details are correct first before continuing.</p>
            <AccountDetails />
            <form>
                <div name="hour-availability">
                    <header2>Availability (Hours per Week)</header2>
                    <ul>
                        <li>
                            <input name="rdo-hours" id="rdo-hours-5" type="radio" checked={preferred_hours === 5} onChange={() => set_hours(5)}></input>
                            <label htmlFor="rdo-hours-5">5 Hours</label>
                        </li>
                        <li>
                            <input name="rdo-hours" id="rdo-hours-10" type="radio" checked={preferred_hours === 10} onChange={() => set_hours(10)}></input>
                            <label htmlFor="rdo-hours-10">10 Hours</label>
                        </li>
                        <li>
                            <input name="rdo-hours" id="rdo-hours-20" type="radio" checked={preferred_hours === 20} onChange={() => set_hours(20)}></input>
                            <label htmlFor="rdo-hours-20">20 Hours</label>
                        </li>
                        <li>
                            <label htmlFor="custom-hours">Custom Hours: </label>
                            <input
                                id="custom-hours"
                                type="number"
                                min="0"
                                max="168"
                                onChange={(e) => set_preferred_hours(e.target.value)}>
                            </input>
                        </li>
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
                </div>
                <button type="button" onSubmit={handle_submit}>Submit Registration</button>
            </form>

        </>
    )
}