import { useState, useEffect } from "react";
import UserDetails from "../components/events/UserDetails";
import NotFound from "./NotFound";
import { useNavigate, useParams } from "react-router-dom";
import { add_user_event, check_user_organisation_membership, delete_user_event, format_date, format_time, get_event_details, get_user_events_count, get_user_organisation_membership, get_users_on_event } from "../config/volunteering_service_utils"
import RenderError from "../errors/RenderError"
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase_config";
import Banner from "../components/general/Banner";
import LoadingScreen from "../components/LoadingScreen";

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

    // TODO: get user details to ensure they do not go over their recommended limit

    // TODO: differ between task and course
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

            // Flatten the array to get just a user
            let all_users = users.map(user => ({
                ...user.userID,               // firstname, surname, userID
                volunteerType: user.volunteerType,
                hoursWorked: user.hoursWorked
            }));

            // Query the database for the number of event completed by each user
            // Unforntunately, this will result in N+1 querying. However, Data Connect just doesn't provide
            // a way to have field attributes as queries.
            for (let i = 0; i < all_users.length; i++) {
                const user_events_count = await get_user_events_count(all_users[i].userID);

                all_users[i] = {
                    ...all_users[i],
                    events_count: user_events_count?.data.EventUsers[0]._count
                };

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
        <>
            {RenderError(error, "page")}
            <div className="event-details">
                <h1>{event?.title}</h1>
                <h1>{format_date(event?.startTime)}</h1>
                <p className="description">{event?.description}</p>
                {event.type === "Training Session" ? (
                    <p>Volunteers: {rota_users.length}</p>
                ) : (
                    <>
                        <p className="volunteers-needed">{rota_users.length}/{event.volunteersNeeded} Rota Volunteers</p>
                        <p className="volunteers-reserved">{reserve_users.length} Reserve Volunteers</p>
                    </>
                )}

            </div>
            <div className="users">
                <div className="users-rota">

                    {rota_users.length === 0 && (
                        event.type === "Task"
                            ? <h2>Rota</h2> && "No users have currently signed up on the rota."
                            : <h2>Volunteers</h2> && "No users have currently signed up onto this event."
                    )}
                    <ul className="rota-list">
                        {rota_users.map(user => {
                            return (
                                <li key={user.userID}>
                                    <UserDetails user={user} />
                                </li>
                            )
                        })}
                    </ul>
                    {
                        !is_registered &&
                        <button disabled={rota_users.length === event.volunteersNeeded && rota_users.length !== 0} onClick={() => handle_register("Rota")}>Register for Event</button>
                    }

                </div>

                {event.type !== "Training Session" && (
                    <div className="users-reserve">
                        <h2>Reserves</h2>
                        {reserve_users.length === 0 && "No users have currently signed up as a reserve."}
                        <ul className="reserve-list">
                            {reserve_users.map(user => (
                                <li key={user.userID}>
                                    <UserDetails user={user} />
                                </li>
                            ))}
                        </ul>
                        {!is_registered && (
                            <button onClick={() => handle_register("Reserve")}>
                                Register for Event
                            </button>
                        )}
                    </div>
                )}
                {show_confirmation && (
                    <div className="confirmation-modal">
                        <p>
                            This event is {pending_hours_worked.toFixed(1)} hours long, which exceeds your current preferred weekly hours ({user.preferredWeeklyHours}) plus hours you have worked already this week ({user.hoursWorkedAlready}). Do you want to proceed anyways?
                        </p>
                        <button onClick={() => add_user_to_event(pending_volunteer_type, pending_hours_worked)}>
                            Yes, proceed
                        </button>
                        <button onClick={() => set_show_confirmation(false)}>No, cancel</button>
                    </div>
                )}
                {is_registered &&
                    <button onClick={() => handle_unregister()}>Unregister for Event</button>
                }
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
        </>
    )
}