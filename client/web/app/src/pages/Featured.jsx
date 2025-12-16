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
import { ChevronDownIcon, ChevronRightIcon, MagnifyingGlassIcon } from "@heroicons/react/20/solid";

//TODO: Implement this page
export default function Featured() {
    const navigate = useNavigate();
    const [user, set_user] = useState("");
    const [error, set_error] = useState(null);
    const [loading_user, set_loading_user] = useState(true);
    const [loading_events, set_loading_events] = useState(true);
    const [show_filters, set_show_filters] = useState(false);

    const [events, set_events] = useState([]);
    const [organisation_filter_criteria, set_organisation_filter_criteria] = useState([]);
    const [date_filter_criteria, set_date_filter_criteria] = useState([]);

    const { setNav } = useNavigation();

    const toggle_show_filters = () => {
        set_show_filters(!show_filters);
    }

    const exampleEvents = [
        {
            eventID: "example-1",
            organisationName: "Green Park",
            title: "Tree Planting",
            type: "Volunteering",
            startTime: "2025-11-14T09:00:00Z",
            endTime: "2025-11-14T13:00:00Z",
            description: "Plant trees with a group of thirty!",
            locationAddress: "Green Park",
            date_bucket: get_date_bucket({
                startTime: "2025-11-14T09:00:00Z",
                endTime: "2025-11-14T13:00:00Z"
            }),
            is_registered: false,
        },
        {
            eventID: "example-2",
            organisationName: "Helping Hands",
            title: "Food Drive",
            type: "Volunteering",
            startTime: "2025-11-20T10:00:00Z",
            endTime: "2025-11-20T14:00:00Z",
            description: "Support your community by distributing food parcels.",
            locationAddress: "Town Hall",
            date_bucket: get_date_bucket({
                startTime: "2025-11-20T10:00:00Z",
                endTime: "2025-11-20T14:00:00Z"
            }),
            is_registered: false,
        }
    ];

    useEffect(() => {
        setNav({
            showTop: true,
            showBottom: true,
            title: null, // use Null to display organsiation name or logo
            leftButton: "filter",
            rightButton: "messages",
        });
    }, [setNav]);



    //get current user. if they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                set_loading_user(true);
                set_user(user);
                load_events();
                set_loading_user(false);
            } else {
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate]);


    //loads the events from the organisations the user has joined
    async function load_events() {
        try {
            set_loading_events(true);
            const result = await get_user_events();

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

            // remove dates in the past
            const upcoming_events = all_events.filter(event => new Date(event.startTime) >= new Date());

            // events ordered by start time
            upcoming_events.sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

            console.log(upcoming_events);
            set_events(upcoming_events);
            set_loading_events(false);

        } catch (error) {
            set_error({ page: `${error}` })
        }
    }

    useEffect(() => {
        set_organisation_filter_criteria(generate_filter_criteria(events, "organisationName"));

        const date_criteria = (generate_date_filter_criteria(events));
        if (date_criteria.length > 0) {
            set_date_filter_criteria(generate_date_filter_criteria(events));
        }

    }, [events]);

    let filtered_events = apply_filters(events, organisation_filter_criteria, "organisationName");

    filtered_events = apply_filters(filtered_events, date_filter_criteria, "date_bucket");

    if (loading_user || loading_events) return <LoadingScreen />;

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

                        <button onClick={toggle_show_filters} className="flex items-center pb-2">{show_filters ? <ChevronDownIcon className="h-5 w-5 mr-2" /> : <ChevronRightIcon className="h-5 w-5 mr-2" />} Filters</button>
                        
                        <fieldset className={show_filters ? "block" : "hidden"}>
                            <legend className="text-base font-semibold text-gray-900">Organisation Type</legend>
                            <div className="mt-4 divide-y divide-gray-200 border-t border-b border-gray-200">
                                <DynamicFilter filter_criteria={organisation_filter_criteria} set_filter_criteria={set_organisation_filter_criteria} />
                            </div>
                            <legend className="text-base font-semibold text-gray-900">Date</legend>
                            <div className="mt-4 divide-y divide-gray-200 border-t border-b border-gray-200">
                                <DynamicFilter filter_criteria={date_filter_criteria} set_filter_criteria={set_date_filter_criteria} />
                            </div>
                        </fieldset>


                    </>
                )}
            </div>
        </div>
    )
}