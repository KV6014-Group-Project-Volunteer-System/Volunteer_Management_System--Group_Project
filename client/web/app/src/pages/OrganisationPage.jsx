import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../config/firebase_config";

export default function OrganisationPage() {
    const navigate = useNavigate();
    const [organisation, set_organisation] = useState({});
    const [events, set_events] = useState([]);
    const [closest_event, set_closest_event] = useState({});
    const [loading, set_loading] = useState(true);


    useEffect(() => {
        set_data();
    }, [navigate]);

    function set_data() {
        set_loading(true);

        const organisation = {
            name: "St John Ambulance",
            type: "First Aid",
            description: "Some description about St John."
        };

        const organisation_events = [{
            event_id: "1",
            title: "Tree Planting",
            type: "Task",
            date: "2025-11-14",
            time_of_day_beginning: "09:00",
            time_of_day_end: "13:00",
            description: "Planting Trees",
            location: "Green Park"
        }, {
            event_id: "2",
            title: "Summerside Fayre: First Aid",
            type: "Task",
            date: "2025-11-16",
            time_of_day_beginning: "10:00",
            time_of_day_end: "13:00",
            description: "First Aid",
            location: "Summerside"
        }];

        set_organisation(organisation);
        set_events(organisation_events);
        set_closest_event(organisation_events[0]);

        set_loading(false);
    }

    if (loading) {
        return (
            <div className="loading-screen">
                <p>Loading organisation...</p>
            </div>
        );
    }

    return (
        <div className="organisation-profile">
            <h1 className="header1">{organisation.name}</h1>
            <div className="basic-details">
                <label htmlFor="about-us">About Us</label>
                <p className="description" id="about-us">
                    {organisation.description}
                </p>
                <button type="button">Apply to Organisation</button>
            </div>

            <div className="events">
                <h2 className="header2">Upcoming Events</h2>
                {events.length === 0 && "There are no upcoming events for this organisation"}
                <div className="upcoming-event-singular">
                    <p className="title-and-date">{closest_event.title} | {closest_event.date}</p>
                    <p className="location-and-time">{closest_event.location} | {closest_event.time_of_day_beginning} - {closest_event.time_of_day_end}</p>
                    <p className="description">{closest_event.description}</p>
                    <button type="button">Register to Event</button>
                </div>

                <div className="upcoming-events-list">
                    <ul>
                        {events.map(event => {
                            return (
                                <li className="list-row" key={event._event_id}>
                                    <p className="title-and-date">{event.title} | {event.date}</p>
                                    <button type="button">View More Details</button>
                                </li>
                            )
                        })}

                    </ul>
                </div>
            </div>
        </div>
    )
}