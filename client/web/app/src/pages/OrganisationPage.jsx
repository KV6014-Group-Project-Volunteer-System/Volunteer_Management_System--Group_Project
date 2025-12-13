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
            title: organisation.name, // Use Null to display org name / logo
            leftButton: "back",
            rightButton: null,
        });
    }, [setNav, organisation]);


    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                // Run the async functions in order to avoid removing the loading screen too early
                async function init() {
                    set_loading(true);
                    set_user(user);
                    await check_membership();
                    await load_organisation();
                    set_loading(false);
                }
                init();
            } else {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate]);

    // Only set the closest event once the rest are loaded
    useEffect(() => {
        if (future_events.length > 0) {
            set_closest_event(future_events[0]);

            // Remove the closest event to avoid duplication
            set_events_to_show(future_events.slice(1));

        }
    }, [future_events, past_events])

    function load_organisation() {
        // Load organisation
        set_org(organisation_id);

        // Load organisation events
        load_organisation_events(organisation_id);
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
            set_not_found(true);
        } else {
            try {
                const result = await get_organisation_details(organisation_id);
                org = result?.data.Organisation;

                if (!org) {
                    set_not_found(true);
                }

                set_organisation(org);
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

        } catch (error) {
            set_error({ page: `${error}. Please Try Again.` })
        }
    }

    if (loading) return <LoadingScreen />;

    if (not_found) return <NotFound />

    return (
        <>
            {RenderError(error, "page")}
            <div className="grid grid-cols-6 gap-6 p-4">

                <div className="col-span-2 flex flex-col gap-4">
                    <img
                        className="aspect-square w-24 sm:w-32 md:w-40 lg:w-48 rounded-full object-contain mx-auto"
                        src={"https://img.logo.dev/name/" + organisation.name + "?token=pk_fSYrHIIkSGyfuQI7jX2WQw&format=webp&retina=true"}
                        alt={organisation.name + "logo"}
                    />
                    <a className="text-gray-400 text-xs post" href="https://logo.dev">Logos provided by Logo.dev</a>
                    {!is_member && (
                        <Link to={"register-form"}>
                            <button className="sm:col-span-2 my-3 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                                Apply to Organisation
                            </button>
                        </Link>
                    )}
                </div>
                <div className="col-span-4 flex flex-col gap-4">
                    <label htmlFor="about-us" className="text-lg font-semibold text-gray-900">About Us</label>
                    <p className="description" id="about-us">
                        {organisation.description}
                    </p>
                </div>
            </div>



            <div className="events">
                <h2 className="text-lg font-semibold">Upcoming Events</h2>
                {future_events.length === 0 ? (
                    "There are no upcoming events for this organisation"
                ) : (
                    <>
                        <div className="upcoming-event-singular">

                            <EventMoreDetails event={closest_event} />
                        </div>

                        <div className="upcoming-events-list-less-details">
                            <ul role="list">
                                {events_to_show.map(event => {
                                    return (
                                        <li key={event.eventID} className="flex items-center justify-between gap-x-6 py-2 border-b border-gray-300">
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
                        <h2 className="text-lg font-semibold">Past Events</h2>
                        <ul role="list">
                            {past_events.map(event => {
                                return (
                                    <li key={event.eventID} className="flex items-center justify-between gap-x-6 py-2 border-b border-gray-300">
                                        <EventLessDetails event={event} />
                                    </li>
                                )
                            })}

                        </ul>
                    </div>
                )
                }

            </div>

        </>
    )
}