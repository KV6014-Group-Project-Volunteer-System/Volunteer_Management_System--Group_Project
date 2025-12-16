import { useState, useEffect } from "react";
import UserDetails from "../components/events/UserDetails";
import NotFound from "./NotFound";
import { useNavigate, useParams } from "react-router-dom";
import { add_user_event, delete_user_event, format_date_short, format_time, get_event_details, get_user_organisation_membership, get_users_on_event } from "../config/volunteering_service_utils"
import RenderError from "../errors/RenderError"
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase_config";
import Banner from "../components/general/Banner";
import LoadingScreen from "../components/LoadingScreen";
import { useNavigation } from "../contexts/NavigationContext";

export default function EventPage() {
    const navigate = useNavigate();
    const [rota_users, set_rota_users] = useState([]);
    const [reserve_users, set_reserve_users] = useState([]);
    const { event_id } = useParams();
    const [event, set_event] = useState({});
    const [successful_register_form, set_successful_register_form] = useState(false);
    const [successful_unregister_form, set_successful_unregister_form] = useState(false);
    const [show_confirmation, set_show_confirmation] = useState(false);
    const [pending_volunteer_type, set_pending_volunteer_type] = useState("");
    const [pending_hours_worked, set_pending_hours_worked] = useState(0);

    const [user, set_user] = useState("");
    const [error, set_error] = useState(null);
    const [not_found, set_not_found] = useState(false);
    const [is_member, set_member] = useState(false);
    const [is_registered, set_registered] = useState(false);
    const [loading, set_loading] = useState(true);

    const { setNav } = useNavigation();

    useEffect(() => {
        setNav({
            showTop: true,
            showBottom: true,
            title: event.title, // Use Null to display org name / logo
            leftButton: "back",
            rightButton: null,
        });
    }, [setNav, event]);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                // Run the async functions in order
                async function init() {
                    set_loading(true);
                    const event_details = await load_event_details();
                    await check_membership(event_details);
                    await load_users(user);
                    set_loading(false);
                }
                init()

            } else {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate, auth, is_registered]);

    /**
     * Checks whether the user is apart of the organisation.
     * @param {Object} event_details The details of an organisation event.
     */
    async function check_membership(event_details) {
        if (event_details == null) return;
        const user_details = await get_user_organisation_membership(event_details.organisationID.organisationID);

        set_member(user_details.data.UserOrganisation !== null);

        if (user_details.data.UserOrganisation !== null) {
            let hours_worked_already = 0;
            if (user_details.data.EventUsers[0].hoursWorked_sum !== null) {
                hours_worked_already = user_details.data.EventUsers[0].hoursWorked_sum;
            }

            const current_user = {
                userID: user_details.data.UserOrganisation.userID.userID,
                preferredWeeklyHours: user_details.data.UserOrganisation.preferredWeeklyHours,
                hoursWorkedAlready: hours_worked_already
            };

            set_user(current_user);
        }
    }

    async function load_event_details() {
        {
            const is_valid_uuid = /^[0-9A-Fa-f]{32}$/.test(event_id);

            // Validate UUIDv4
            if (!is_valid_uuid) {
                console.log("invalid uuid")
                set_not_found(true);
            } else {
                try {
                    const result = await get_event_details(event_id);
                    const event = result?.data.Event;

                    if (!event) {
                        set_not_found(true);
                    }

                    set_event(event);
                    return event;
                } catch (error) {
                    console.log(error)
                    set_error({ page: `${error}. Please Try Again.` })
                    return null;
                }
            }
        }
    }

    async function load_users(current_user) {
        try {
            const result = await get_users_on_event(event_id);
            const users = result?.data.EventUsers;
            console.log(users)

            // Flatten the array to get just a user
            let all_users = users.map(user => ({
                ...user.userID,               // firstname, surname, userID
                volunteerType: user.volunteerType,
                hoursWorked: user.hoursWorked,
                events_count: user.userID.EventUsers_on_userID[0]._count
            }));

            // Check whether the user is already registered to the task
            for (let i = 0; i < all_users.length; i++) {
                if (all_users[i].userID === current_user.uid) {
                    set_registered(true);
                }

            }

            // Filter users into rota and reserve
            set_rota_users(all_users.filter((user) => user.volunteerType === "Rota"));
            set_reserve_users(all_users.filter((user) => user.volunteerType !== "Rota"));


        } catch (error) {
            console.log(error)
            set_error({ page: `${error}. Please Try Again.` })
        }
    }

    async function handle_register(volunteer_type) {
        set_error(null);
        set_successful_register_form(false);
        set_successful_unregister_form(false);

        const hours_worked = (new Date(event.endTime) - new Date(event.startTime)) / (1000 * 60 * 60);

        if (is_registered) {
            set_error({ form: "You have already registered for this event." });

        } else if (hours_worked > user.preferredWeeklyHours + user.hoursWorkedAlready) {
            // Show a confirmation prompt to the user, asking whether they would like to continue
            set_pending_volunteer_type(volunteer_type);
            set_pending_hours_worked(hours_worked);
            set_show_confirmation(true);

        } else {
            await add_user_to_event(volunteer_type, hours_worked)
        }
    }

    async function add_user_to_event(volunteer_type, hours_worked) {
        try {
            await add_user_event(event_id, volunteer_type, hours_worked)
            set_registered(true);
            set_successful_register_form(true);

        } catch (error) {
            set_error({ form: `${error}. Please Try Again.` })
        } finally {
            set_show_confirmation(false);
        }
    }

    async function handle_unregister() {
        set_successful_register_form(false);
        set_successful_unregister_form(false);
        set_error(null);

        try {
            await delete_user_event(event_id)
            set_registered(false);
            set_successful_unregister_form(true);

        } catch (error) {
            set_error({ form: `${error}. Please Try Again.` })
        }
    }

    if (loading) return <LoadingScreen />;

    if (not_found) return <NotFound />

    if (!is_member) {
        return (
            <div>
                <h1>Error</h1>
                <p> You're not a member of {event?.organisationID?.name}. Please sign-up first before trying to register for an event.</p>
            </div>
        )
    }
    return (
        <div className="mx-auto max-w-md px-4 pb-24">
            {RenderError(error, "page")}
            <div className="py-4">
                <div className="flex items-center gap-3">
                    <div className="flex w-14 flex-col items-center justify-center rounded-lg bg-green-600 py-2 text-white text-center shadow">
                        <span className="text-lg font-bold">
                            {format_date_short(event.startTime)}
                        </span>
                    </div>

                    <div className="flex-1">
                        <h1 className="text-lg font-semibold leading-tight">
                            {event?.title}
                        </h1>
                        <p className="text-sm text-gray-500">
                            {format_time(event.startTime)} - {format_time(event.endTime)}
                        </p>
                    </div>
                </div>

                <p className="mt-3 text-sm text-gray-600">
                    {event?.description}
                </p>

                <a className="flex items-center gap-2 font-bold text-sm"
                    href={"https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(event.locationAddress)}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c .317 .158 .69 .158 .77 .77Z" />
                    </svg>
                    Click for map directions
                </a>
            </div>
            <div className="mb-6 space-y-1 text-sm">
                {event.type === "Training Session" ? (
                    <p className="font-medium">
                        Volunteers: {rota_users.length}
                    </p>
                ) : (
                    <>
                        <p className="font-medium">{rota_users.length}/{event.volunteersNeeded} Rota Volunteers</p>
                        <p className="text-gray-600">{reserve_users.length} Reserve Volunteers</p>
                    </>
                )}
            </div>

            <div className="mb-8 divide-y divide-gray-200">
                <h2 className="mb-2 text-lg font-semibold">Rota</h2>

                {rota_users.length === 0 ? (
                    <p className="text-sm text-gray-500">
                        No users have currently signed up.
                    </p>
                ) : (
                    <ul className="space-y-2 pb-2">
                        {rota_users.map(volunteer => (
                            <li key={volunteer.userID}>
                                <UserDetails user={volunteer} current_user={user} />
                            </li>
                        ))}
                    </ul>
                )}
                {!is_registered &&
                    <button
                        disabled={rota_users.length === event.volunteersNeeded && rota_users.length !== 0}
                        onClick={() => handle_register("Rota")}
                        className="
                            mt-4 w-full rounded-lg bg-green-600 py-2 text-white
                            transition-colors
                            hover:bg-green-700
                            focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2
                            active:bg-green-800
                            disabled:bg-gray-300 disabled:cursor-not-allowed
                            my-5
                        "
                    >
                        Register for Event
                    </button>
                }

                {event.type !== "Training Session" && (
                    <div className="mb-8 divide-y divide-gray-200">
                        <h2 className="mb-2 text-lg font-semibold">Reserves</h2>

                        {reserve_users.length === 0 ? (
                            <p className="text-sm text-gray-500">
                                No users have currently signed up as reserves.
                            </p>
                        ) : (
                            <ul className="space-y-2 pb-2">
                                {reserve_users.map(volunteer => (
                                    <li key={volunteer.userID}>
                                        <UserDetails user={volunteer} current_user={user} />
                                    </li>
                                ))}
                            </ul>
                        )}

                        {!is_registered && (
                            <button
                                onClick={() => handle_register("Reserve")}
                                className="
                                    mt-4 w-full rounded-lg bg-gray-600 py-2 text-white
                                    transition-colors
                                    hover:bg-gray-700
                                    focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2
                                    active:bg-gray-800
                                "
                            >
                                Become a Reserve
                            </button>
                        )}
                    </div>
                )}

                {show_confirmation && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
                        <div className="w-full max-w-sm rounded-lg bg-white p-4">
                            <p className="mb-4 text-sm text-gray-700">
                                This event is {pending_hours_worked.toFixed(1)} hours long, which
                                exceeds your preferred weekly hours ({user.preferredWeeklyHours})
                                taking into account your hours already worked ({user.hoursWorkedAlready}).
                                Proceed anyway?
                            </p>

                            <div className="flex gap-2">
                                <button
                                    onClick={() =>
                                        add_user_to_event(pending_volunteer_type, pending_hours_worked)
                                    }
                                    className="
                                        mt-4 w-full rounded-lg bg-green-600 py-2 text-white
                                        transition-colors
                                        hover:bg-green-700
                                        focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2
                                        active:bg-green-800
                                        disabled:bg-gray-300 disabled:cursor-not-allowed
                                    "
                                >
                                    Yes
                                </button>
                                <button
                                    onClick={() => set_show_confirmation(false)}
                                    className="
                                        mt-4 w-full rounded-lg border border-gray-300 py-2 text-gray-700
                                        transition-colors
                                        hover:bg-gray-100
                                        focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2
                                        active:bg-gray-200
                                    "
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {is_registered && (
                    <button
                        onClick={() => handle_unregister()}
                        className="
                            w-full rounded-lg bg-red-100 py-2 text-red-700
                            transition-colors
                            hover:bg-red-200
                            focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2
                            active:bg-red-300
                            my-5
                        "
                    >
                        Unregister from Event
                    </button>
                )}

                {successful_register_form && (
                    <Banner type="success"> You have been successfully registered to {event.title}.</Banner>
                )
                }
                {successful_unregister_form && (
                    <Banner type="success"> You have been successfully unregistered from {event.title}.</Banner>
                )
                }
                {RenderError(error, "form")}
            </div>
        </div>
    )
}