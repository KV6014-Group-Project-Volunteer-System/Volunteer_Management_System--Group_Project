import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";

export default function OrganisationPage() {
    const navigate = useNavigate();
    const [organisation, set_organisation] = useState({});
    const [events, set_events] = useState([]);

    useEffect(() => {
        set_organisation({
            name: "St John Ambulance",
            type: "First Aid",
            description: "Some description about St John."
        });

        set_events([{
            event_id: "1",
            title: "Tree Planting",
            type: "Task",
            date: "2025-11-14",
            time_of_day_beginning: "09:00",
            time_of_day_end: "13:00",
            description: "Planting Trees",
            location: "Green Park"
        }])
    })

    return (
        <div className="organisation-profile">
            <h1 className="header1">Organisation Profile Name</h1>
            <div className="basic-details">
                <label htmlFor="about-us">About Us</label>
                <p className="description" id="about-us">
                    Some description about the organisation.
                </p>
                <button type="button">Apply to Organisation</button>
            </div>

            <div className="events">
                <h2 className="header2">Upcoming Events</h2>
                <div className="upcoming-event-singular">
                    <p className="title-and-date">Title | Date</p>
                    <p className="location-and-time">Location | Time Beginning - Time End</p>
                    <p className="description">Description</p>
                    <button type="button">Register to Event</button>
                </div>
                <div className="upcoming-events-list">
                    <ul>
                        <li className="list-row">
                            <p className="title-and-date">Title | Date</p>
                            <button type="button">View More Details</button>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}