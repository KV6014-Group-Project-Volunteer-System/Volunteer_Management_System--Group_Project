import AccountDetails from "./AccountDetails";

export default function OrganisationRegister() {
    return (
        <>
            <p>Ensure your details sure your details are correct first before continuing.</p>
            <AccountDetails />
            <div name="hour-availability">
                <header2>Availability (Hours per Week)</header2>
                <ul>
                    <li>
                        <input name="rdo-hours" id="cbx-hours-5" type="radio"></input>
                        <label htmlFor="cbx-hours-5">5 Hours</label>
                    </li>
                    <li>
                        <input name="rdo-hours" id="cbx-hours-10" type="radio"></input>
                        <label htmlFor="cbx-hours-10">10 Hours</label>
                    </li>
                    <li>
                        <input name="rdo-hours" id="cbx-hours-20" type="radio"></input>
                        <label htmlFor="cbx-hours-20">20 Hours</label>
                    </li>
                    <li>
                        <label htmlFor="custom-hours">Custom Hours: </label>
                        <input
                            id="custom-hours"
                            type="number"
                            min="0"
                            max="168">
                        </input>
                    </li>
                </ul>
            </div>
            <div name="preferred-days">
                <header2>Preferred Days</header2>
                <ul>
                    <li>
                        <input id="cbx-hours-monday" type="checkbox"></input>
                        <label htmlFor="cbx-hours-monday">Monday</label>
                    </li>
                    <li>
                        <input id="cbx-hours-tuesday" type="checkbox"></input>
                        <label htmlFor="cbx-hours-tuesday">Tuesday</label>
                    </li>
                    <li>
                        <input id="cbx-hours-wednesday" type="checkbox"></input>
                        <label htmlFor="cbx-hours-wednesday">Wednesday</label>
                    </li>
                    <li>
                        <input id="cbx-hours-thursday" type="checkbox"></input>
                        <label htmlFor="cbx-hours-thursday">Thursday</label>
                    </li>
                    <li>
                        <input id="cbx-hours-friday" type="checkbox"></input>
                        <label htmlFor="cbx-hours-friday">Friday</label>
                    </li>
                    <li>
                        <input id="cbx-hours-saturday" type="checkbox"></input>
                        <label htmlFor="cbx-hours-saturday">Saturday</label>
                    </li>
                    <li>
                        <input id="cbx-hours-sunday" type="checkbox"></input>
                        <label htmlFor="cbx-hours-sunday">Sunday</label>
                    </li>
                </ul>
            </div>
        </>
    )
}