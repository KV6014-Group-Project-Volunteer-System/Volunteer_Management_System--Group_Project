import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import EventMoreDetails from "../components/events/EventMoreDetails"
import { auth } from "../config/firebase_config";
import { get_user_events } from "../config/volunteering_service_utils";
import { Link, useNavigate } from "react-router-dom";
import RenderError from "../errors/RenderError";
import { DynamicFilter } from "../components/DynamicFilter";
import { apply_filters, generate_date_filter_criteria, generate_filter_criteria, get_date_bucket } from "../utils/filtering";
import LoadingScreen from "../components/LoadingScreen";
import { useNavigation } from "../contexts/NavigationContext";
import Banner from "../components/general/Banner";
import { MagnifyingGlassIcon } from "@heroicons/react/20/solid";

//TODO: Implement this page
export default function Featured() {
    const navigate = useNavigate();
    const [user, set_user] = useState("");
    const [error, set_error] = useState(null);
    const [loading, set_loading] = useState(true);

    const [events, set_events] = useState([]);
    const [organisation_filter_criteria, set_organisation_filter_criteria] = useState([]);
    const [date_filter_criteria, set_date_filter_criteria] = useState([]);

    const { setNav } = useNavigation();

    // --- Example Events (UI Design Mode) ---
    const exampleEvents = [
        {
            title: "Tree Planting",
            organisationName: "Green Park",
            description: "Plant trees with a group of thirty!",
            startTime: "14th November",
            locationAddress: "Green Park",
            type: "Volunteering"
        },
        {
            title: "Food Drive",
            organisationName: "Helping Hands",
            description: "Support your community by distributing food parcels.",
            startTime: "20th November",
            locationAddress: "Town Hall",
            type: "Volunteering"
        }
    ];

    useEffect(() => {
        setNav({
            showTop: true,
            showBottom: true,
            title: null, // Use Null to display org name / logo
            leftButton: "filter",
            rightButton: "messages",
        });
    }, [setNav]);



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
    }, [navigate]);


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

            const registeredEventIDs = new Set(
                user.EventUsers_on_userID.map(eu => eu.eventID.eventID)
            );

            const all_events = user.UserOrganisations_on_userID.flatMap(user_organisation => {
                const org = user_organisation.organisationID;

                return org.Events_on_organisationID.map(event => ({
                    eventID: event.eventID,
                    organisationName: org.name,
                    title: event.title,
                    type: event.type,
                    startTime: event.startTime,
                    endTime: event.endTime,
                    description: event.description,
                    locationAddress: event.locationAddress,
                    date_bucket: get_date_bucket(event),
                    is_registered: registeredEventIDs.has(event.eventID)
                }));
            });

            // Remove dates in the past
            const upcoming_events = all_events.filter(event => new Date(event.startTime) >= new Date());

            // Order the events by start time
            upcoming_events.sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

            console.log(upcoming_events);
            set_events(upcoming_events);

        } catch (error) {
            set_error({ page: `${error}` })
        }
    }

    /**
     * Whenever the list of events changes, create filter criteria based
     * on each organisation's name and the dates of events.
     */
    useEffect(() => {
        set_organisation_filter_criteria(generate_filter_criteria(events, "organisationName"));

        const date_criteria = (generate_date_filter_criteria(events));
        if (date_criteria.length > 0) {
            set_date_filter_criteria(generate_date_filter_criteria(events));
        }

    }, [events]);

    let filtered_events = apply_filters(events, organisation_filter_criteria, "organisationName");

    filtered_events = apply_filters(filtered_events, date_filter_criteria, "date_bucket");

    if (loading) return <LoadingScreen />;

    return (
        <div className="flex flex-col p-4 space-y-4">
            {RenderError(error, "page")}
            <Link to={"/search/organisation"}>
                <button className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                        <MagnifyingGlassIcon className="h-5 w-5 mr-2" /> Search for Organisations
                </button>
            </Link>

            <div className="events">
                <h2 className="text-xl font-bold mb-2">Featured Events</h2>
                {events.length === 0 ? (
                    <>
                    <Banner type="info">There are no featured events for any organisations you are a part of. Below are examples.</Banner>
                    <br />
                    <div className="events-list">
                            <ul>
                                {
                                    exampleEvents.map((event, index) => (
                                        <li className="list-row" key={event.eventID}>
                                            <p>{event.organisationName} | {event.type}</p>
                                            <EventMoreDetails event={event} />
                                        </li>
                                    ))
                                }
                            </ul>
                    </div>
                    </>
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