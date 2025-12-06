import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import EventMoreDetails from "../components/events/EventMoreDetails"
import { auth } from "../config/firebase_config";
import { get_user_events } from "../config/volunteering_service_utils";
import { Link, useNavigate } from "react-router-dom";
import RenderError from "../errors/RenderError";
import { DynamicFilter } from "../components/DynamicFilter";
import { apply_filters } from "../utils/filtering";

//TODO: Implement this page
export default function Featured() {
    const navigate = useNavigate();
    const [user, set_user] = useState("");
    const [error, set_error] = useState(null);
    const [loading, set_loading] = useState(true);

    const [events, set_events] = useState([]);
    const [filter_criteria, set_filter_criteria] = useState([]);

    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                set_loading(true);
                set_user(user);
                load_events();
                set_loading(false);
            } else {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate, auth]);


    /**
     * Loads all the events from the organisations the user is a part of.
     */
    async function load_events() {
        try {
            const result = await get_user_events();

            const user = result.data.tblUsers[0];

            const all_events = user.UserOrganisations_on_userID.flatMap(user_organisation => {
                const org = user_organisation.organisationID;
                console.log("Organisation: ", org)

                return org.Events_on_organisationID.map(event => ({
                    eventID: event.eventID,
                    organisationName: org.name,
                    title: event.title,
                    type: event.type,
                    startTime: event.startTime,
                    endTime: event.endTime,
                    description: event.description,
                    locationAddress: event.locationAddress
                }));
            });

            set_events(all_events);

        } catch (error) {
            set_error({ page: { error } })
        }
    }

    // Get the filter criteria (organisations)
    useEffect(() => {
        const org_count = new Map();

        events.forEach(event => {
            if (!event.organisationName) return;

            org_count.set(event.organisationName, (org_count.get(event.organisationName) || 0) + 1);
        });

        const sorted_org_types = [...org_count.entries()]
            .map(([type, count]) => ({
                type,
                count,
                completed: false
            }));

        set_filter_criteria(sorted_org_types);
    }, [events]);

    const filtered_events = apply_filters(events, filter_criteria, ["organisationName"]);

    if (loading) {
        return (
            <div className="loading-screen">
                <p>Loading...</p>
            </div>
        );
    }

    return (
        <div>
            {RenderError(error, "page")}
            <Link to={"/search/organisation"}>
                <button type="button">Search for Organisations</button>
            </Link>

            <div className="events">
                {events.length === 0 ? (
                    "There are no upcoming events for any organisations you are a part of."
                ) : (
                    <>
                        <div className="events-list">
                            <ul>
                                {filtered_events.map(event => {
                                    return (
                                        <li className="list-row" key={event.eventID}>
                                            <p>{event.organisationName} | {event.type}</p>
                                            <EventMoreDetails event={event} />
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>

                        <div className="filter">
                            <h1>Filter</h1>
                            <ul>
                                <DynamicFilter filter_criteria={filter_criteria} set_filter_criteria={set_filter_criteria} />
                            </ul>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}