import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { auth } from "../config/firebase_config";
import { onAuthStateChanged } from "firebase/auth";
import { check_user_organisation_membership, get_organisation_details, get_organisation_events_future, get_organisation_events_past } from "../config/volunteering_service_utils";
import NotFound from "./NotFound";
import EventMoreDetails from "../components/events/EventMoreDetails";
import EventLessDetailsWithLink from "../components/events/EventLessDetailsWithLink";
import EventLessDetails from "../components/events/EventLessDetails";
import LoadingScreen from "../components/LoadingScreen";
import RenderError from "../errors/RenderError";
import { useNavigation } from "../contexts/NavigationContext";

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
    const [is_member, set_member] = useState(false);

    const [future_events, set_future_events] = useState([]);
    const [past_events, set_past_events] = useState([]);
    const [closest_event, set_closest_event] = useState({});

    const { setNav } = useNavigation();

    useEffect(() => {
        setNav({
            showTop: true,
            showBottom: true,
            title: null, // Use Null to display org name / logo
            leftButton: "back",
            rightButton: null,
        });
    }, [setNav]);


    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                set_loading(true);
                set_user(user);
                check_membership();
                load_organisation();
                set_loading(false);
            } else {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate, auth]);

    // Only set the closest event once the rest are loaded
    useEffect(() => {
        console.log("Future Events: ", future_events)
        if (future_events.length > 0) {
            set_closest_event(future_events[0]);
            console.log("this should happen")
            // Remove the closest event to avoid duplication
            set_events_to_show(future_events.slice(1, -1));
        }
    }, [future_events, past_events])

    function load_organisation() {


        // Load organisation
        set_org(organisation_id);

        // Load organisation events
        load_organisation_events(organisation_id);


        console.log("Events: ", events)
        console.log("Closest Event: ", events[0])
    }

    async function check_membership() {
        const member = await check_user_organisation_membership(organisation_id)
        set_member(member);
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
            const future_result = await get_organisation_events_future(organisation_id);
            const past_result = await get_organisation_events_past(organisation_id);

            const future_org_events = future_result?.data.Events;
            const past_org_events = past_result?.data.Events;

            set_future_events(future_org_events);
            set_past_events(past_org_events);
            set_events(events);

        } catch (error) {
            set_error({ page: `${error}. Please Try Again.` })
        }
    }

    if (loading) return <LoadingScreen />;

    if (not_found) return <NotFound />

    return (
        <div className="organisation-profile">
            {RenderError(error, "page")}
            <h1 className="header1">{organisation.name}</h1>
            <div className="basic-details">
                <label htmlFor="about-us">About Us</label>
                <p className="description" id="about-us">
                    {organisation.description}
                </p>

                {!is_member && (
                    <Link to={"register-form"}>
                        <button type="button">Apply to Organisation</button>
                    </Link>
                )}

            </div>

            <div className="events">
                <h2 className="header2">Upcoming Events</h2>
                {future_events.length === 0 ? (
                    "There are no upcoming events for this organisation"
                ) : (
                    <>
                        <div className="upcoming-event-singular">
                            <EventMoreDetails event={closest_event} />
                        </div>

                        <div className="upcoming-events-list-less-details">
                            <ul>
                                {events_to_show.map(event => {
                                    return (
                                        <li className="list-row" key={event.eventID}>
                                            <EventLessDetailsWithLink event={event} />
                                        </li>
                                    )
                                })}

                            </ul>
                        </div>
                    </>
                )
                }
                {past_events.length > 0 && (
                    <div className="past-events-list-less-details">
                        <h2 className="header2">Past Events</h2>
                        <ul>
                            {past_events.map(event => {
                                return (
                                    <li className="list-row" key={event.eventID}>
                                        <EventLessDetails event={event} />
                                    </li>
                                )
                            })}

                        </ul>
                    </div>
                )
                }

            </div>
        </div>
    )
}