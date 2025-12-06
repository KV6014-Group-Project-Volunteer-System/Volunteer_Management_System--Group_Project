import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { auth } from "../config/firebase_config";
import { onAuthStateChanged } from "firebase/auth";
import { get_organisation_details, get_organisation_events } from "../config/volunteering_service_utils";
import FormFieldError from "../errors/FormFieldError";
import NotFound from "./NotFound";
import EventMoreDetails from "../components/events/EventMoreDetails";
import EventLessDetails from "../components/events/EventLessDetails";

export default function OrganisationPage() {
    const navigate = useNavigate();
    const [user, set_user] = useState("");
    const [error, set_error] = useState(null);
    const [loading, set_loading] = useState(true);
    const [not_found, set_not_found] = useState(false);

    const { organisation_id } = useParams();
    const [organisation, set_organisation] = useState({});
    const [events, set_events] = useState([]);
    const [events_to_show, set_events_to_show] = useState([]);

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

            // Remove the closest event to avoid duplication
            set_events_to_show(events.slice(1, -1))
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
        } catch (error) {
            set_error({ page: `${error}. Please Try Again.` })
        }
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
                            <EventMoreDetails event={closest_event}/>
                        </div>

                        <div className="upcoming-events-list-less-details">
                            <ul>
                                {events_to_show.map(event => {
                                    return (
                                        <li className="list-row" key={event.eventID}>
                                            <EventLessDetails event={event}/>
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