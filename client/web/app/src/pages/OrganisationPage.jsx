import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { auth } from "../config/firebase_config";
import { onAuthStateChanged } from "firebase/auth";
import { get_organisation_details } from "../config/volunteering_service_utils";
import FormFieldError from "../errors/FormFieldError";
import validator from "validator";
import NotFound from "./NotFound";

export default function OrganisationPage() {
    const navigate = useNavigate();
    const [user, set_user] = useState("");
    const [error, set_error] = useState(null);
    const [loading, set_loading] = useState(true);
    const [not_found, set_not_found] = useState(false);

    const { organisation_id } = useParams();
    const [organisation, set_organisation] = useState({});
    const [events, set_events] = useState([]);
    const [closest_event, set_closest_event] = useState({});  


    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                set_user(user);
                load_organisation();
            } else {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate, auth]);

    function load_organisation() {
        set_loading(true);

        // Load organisation

        //TODO: check if the organisation_id is a valid UUI4
        set_org(organisation_id);

        // Load organisation events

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

    /**
     * 
     * @param {UUIDv4} organisation_id The UUIDv4 identifier for a specific organisation, which should be taken from the URL.
     */
    async function set_org(organisation_id) {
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

                set_organisation(org);
                console.log(org.description)
            } catch (error) {
                set_error({ page: `${error}. Please Try Again.` })
            }
        }
    }

    /**
     * 
     * @param {UUIDv4} organisation_id The UUIDv4 identifier for a specific organisation.
     * @returns {Array} An array of events for the organisation.
     */
    async function get_organisation_events(organisation_id) {
        try {
            
        } catch (error) {
            set_error({ page: `${error}. Please Try Again.` })
        }
        return []
    }

    if (loading) {
        return (
            <div className="loading-screen">
                <p>Loading organisation...</p>
            </div>
        );
    }

    if (not_found) return <NotFound />

    return (
        <div className="organisation-profile">
            {error?.page ? (
                <FormFieldError message={error.page} />
            ) : (
                <></>
            )
            }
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
                                <li className="list-row" key={event.event_id}>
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