import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { auth } from "../config/firebase_config";
import { onAuthStateChanged } from "firebase/auth";
import { get_organisation_details, get_organisation_events } from "../config/volunteering_service_utils";
import FormFieldError from "../errors/FormFieldError";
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

    // Only set the closest event once the rest are loaded
    useEffect(() => {
        if (events.length > 0) {
            set_closest_event(events[0]);
            console.log(typeof (events[0].startTime))
        }
    }, [events])

    function load_organisation() {
        set_loading(true);

        // Load organisation
        set_org(organisation_id);

        // Load organisation events
        load_organisation_events(organisation_id);


        console.log("Events: ", events)
        console.log("Closest Event: ", events[0])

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
     * Retrieves the events for a specified organisation.
     * 
     * @param {UUIDv4} organisation_id The UUIDv4 identifier for a specific organisation.
     */
    async function load_organisation_events(organisation_id) {
        try {
            const result = await get_organisation_events(organisation_id);
            const org_events = result?.data.Events;

            set_events(org_events);
            console.log(org_events);
        } catch (error) {
            set_error({ page: `${error}. Please Try Again.` })
        }
    }

    /**
     * Converts a timestamp to just a Day, Month, Year format
     * 
     * @param {string} timestamp A string representing an ISO-8601 date/time.
     * @return {string} The Day, Month and Year in a dd/mm/yyyy format.
     */
    function format_date(timestamp) {
        const d = new Date(timestamp);
        return d.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" })
    }

    /**
     * Converts a timestamp to just a 24 hour format.
     * 
     * @param {string} timestamp A string representing an ISO-8601 date/time.
     * @returns {string} The time in a hh:mm format.
     */
    function format_time(timestamp) {
        const d = new Date(timestamp);
        return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: true })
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
                <Link to={"register-form"}>
                <button type="button">Apply to Organisation</button>
                </Link>                
            </div>

            <div className="events">
                <h2 className="header2">Upcoming Events</h2>
                {events.length === 0 ? (
                    "There are no upcoming events for this organisation"
                ) : (
                    <>
                        <div className="upcoming-event-singular">
                            <p className="title-and-date">{closest_event?.title} | {format_date(closest_event.startTime)}</p>
                            <p className="location-and-time">{closest_event.locationAddress} | {format_time(closest_event.startTime)} - {format_time(closest_event?.endTime)}</p>
                            <p className="description">{closest_event.description}</p>
                            <Link to={`/event/${closest_event.eventID}`} >
                                <button type="button">Register to Event</button>
                            </Link>
                        </div>

                        <div className="upcoming-events-list">
                            <ul>
                                {events.map(event => {
                                    return (
                                        <li className="list-row" key={event.eventID}>
                                            <p className="title-and-date">{event.title} | {format_date(event.startTime)}</p>
                                            <Link to={`/event/${event.eventID}`} >
                                                <button type="button">View More Details</button>
                                            </Link>
                                        </li>
                                    )
                                })}

                            </ul>
                        </div>
                    </>
                )
                }

            </div>
        </div>
    )
}