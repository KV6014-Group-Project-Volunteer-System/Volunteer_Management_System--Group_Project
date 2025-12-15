import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "../config/firebase_config";
import { get_user_events } from "../config/volunteering_service_utils";
import { Link, useNavigate } from "react-router-dom";
import LoadingScreen from "../components/LoadingScreen";
import { useNavigation } from "../contexts/NavigationContext";
import { get_date_bucket, apply_filters } from "../utils/filtering";
import Banner from "../components/general/Banner";
import { MagnifyingGlassIcon } from "@heroicons/react/20/solid";

export default function Featured() {
    const navigate = useNavigate();
    const [loading, set_loading] = useState(true);
    const [events, set_events] = useState([]);

    const { setNav } = useNavigation();

    // --- Navigation Bar (WIZARD OF OZ FILTER BUTTON) ---
    useEffect(() => {
        setNav({
            showTop: true,
            showBottom: true,
            title: "Featured",
            leftButton: "filter",     //  filter button does nothing now
            rightButton: "messages",
        });
    }, [setNav]);

    // --- Authentication ---
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                load_events();
            } else {
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate]);

    // --- Load Real Events (kept minimal) ---
    async function load_events() {
        try {
            const result = await get_user_events();

            if (result.data.tblUsers.length === 0) {
                set_loading(false);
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
                    description: event.description,
                    startTime: event.startTime,
                    locationAddress: event.locationAddress,
                    date_bucket: get_date_bucket(event),
                    is_registered: registeredEventIDs.has(event.eventID)
                }));
            });

            const upcoming = all_events
                .filter(e => new Date(e.startTime) >= new Date())
                .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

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

        set_loading(false);
    }

    if (loading) return <LoadingScreen />;

    // --- Example Events (UI Design Mode) ---
    const exampleEvents = [
        {
            title: "Tree Planting",
            organisationName: "Green Park",
            description: "Plant trees with a group of thirty!",
            startTime: "14th November",
            locationAddress: "Green Park",
        },
        {
            title: "Food Drive",
            organisationName: "Helping Hands",
            description: "Support your community by distributing food parcels.",
            startTime: "20th November",
            locationAddress: "Town Hall",
        }
    ];

    // Real events if available, otherwise UI examples
    const displayEvents = events.length > 0 ? events : exampleEvents;

    return (
        <div className="flex flex-col p-4 space-y-4">
            {RenderError(error, "page")}
            <Link to={"/search/organisation"}>
                <button className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                        <MagnifyingGlassIcon className="h-5 w-5 mr-2" /> Search for Organisations
                </button>
            </Link>

            <div className="events">
                {events.length === 0 ? (
                    <Banner type="info">There are no upcoming events for any organisations you are a part of.</Banner>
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

            {/* Title */}
            <h2 className="text-xl font-bold mb-2">Upcoming Events</h2>

            {/* Message only shown when using example events */}
            {events.length === 0 && (
                <div className="text-gray-500 mb-2">Showing example events…</div>
            )}

            {/* Event Cards */}
            <div className="space-y-4 mt-4">
                {displayEvents.map((event, index) => (
                    <div
                        key={index}
                        className="bg-white p-4 rounded-xl shadow flex justify-between items-start border border-gray-200"
                    >
                        {/* Event Details */}
                        <div className="w-3/4">
                            <p className="font-semibold text-gray-900 flex items-center gap-2">
                                ⭐ {event.title}
                            </p>
                            <p className="text-sm text-gray-600">
                                {event.organisationName} • {event.startTime}
                            </p>
                            <p className="text-sm text-gray-600">{event.locationAddress}</p>
                            <p className="text-sm text-gray-700 mt-1 line-clamp-2">
                                {event.description}
                            </p>
                        </div>

                        {/* Right Button - Wizard of Oz */}
                        <button className="bg-green-400 hover:bg-green-500 text-white px-4 py-1 rounded-lg shadow">
                            Button
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
