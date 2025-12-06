import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import EventMoreDetails from "../components/events/EventMoreDetails"
import { auth } from "../config/firebase_config";
import { get_user_events } from "../config/volunteering_service_utils";
import { Link, useNavigate } from "react-router-dom";
import RenderError from "../errors/RenderError";
import { DynamicFilter } from "../components/DynamicFilter";
import { apply_filters, generate_date_filter_criteria, generate_filter_criteria, get_date_bucket } from "../utils/filtering";

//TODO: Implement this page
export default function Featured() {
    const navigate = useNavigate();
    const [user, set_user] = useState("");
    const [error, set_error] = useState(null);
    const [loading, set_loading] = useState(true);

    const [events, set_events] = useState([]);
    const [organisation_filter_criteria, set_organisation_filter_criteria] = useState([]);
    const [date_filter_criteria, set_date_filter_criteria] = useState([]);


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

            // If the user is not apart of any organisation
            if (result.data.tblUsers.length === 0) {
                return;
            }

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
            set_error({ page: `${error}` })
        }
    }

    const DATE_FILTERS = [
        { type: "Today", completed: false },
        { type: "This Week", completed: false },
        { type: "This Month", completed: false },
        { type: "Upcoming", completed: false },
    ];

    /**
     * Whenever the list of events changes, create filter criteria based
     * on each organisation's name.
     */
    useEffect(() => {
        set_organisation_filter_criteria(generate_filter_criteria(events, "organisationName"));
        set_date_filter_criteria(generate_date_filter_criteria(events));
    }, [events]);

    const events_with_date_bucket = events.map(event => ({
        ...event,
        date_bucket: get_date_bucket(event)
    }));

    let filtered_events = apply_filters(events_with_date_bucket, organisation_filter_criteria, "organisationName");

    filtered_events = apply_filters(filtered_events, date_filter_criteria, "date_bucket");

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
                            <div className="filter-organisation">
                                <h2>Organisation</h2>
                                <ul>
                                    <DynamicFilter filter_criteria={organisation_filter_criteria} set_filter_criteria={set_organisation_filter_criteria} />
                                </ul>
                            </div>
                            <div className="filter-date">
                                <h2>Date</h2>
                                <ul>
                                    <DynamicFilter filter_criteria={date_filter_criteria} set_filter_criteria={set_date_filter_criteria} />
                                </ul>
                            </div>


                        </div>
                    </>
                )}
            </div>
        </div>
    )
}