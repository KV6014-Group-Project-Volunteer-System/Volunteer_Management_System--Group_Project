import { useState, useEffect } from "react";
import UserDetails from "../components/events/UserDetails";
import NotFound from "./NotFound";
import { useNavigate, useParams } from "react-router-dom";
import { add_user_event, check_user_organisation_membership, format_date, get_event_details, get_user_events_count, get_users_on_event } from "../config/volunteering_service_utils"
import RenderError from "../errors/RenderError"
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase_config";
import Banner from "../components/general/Banner";

export default function EventPage() {
    const navigate = useNavigate();
    const [rota_users, set_rota_users] = useState([]);
    const [reserve_users, set_reserve_users] = useState([]);
    const { event_id } = useParams();
    const [event, set_event] = useState({});
    const [successful_register_form, set_successful_register_form] = useState(false);

    const [error, set_error] = useState(null);
    const [not_found, set_not_found] = useState(false);
    const [is_member, set_member] = useState(false);


    //TODO: get membership
    // TODO: check if the user is already signed up to the event. if so, change the "enroll" button to "unregister" and delete the record from the database
    // TODO: (maybe). List how many people (rota) are needed for the event
    // TODO: get user details to ensure they do not go over their recommended limit

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {                
                load_event_details();
                check_membership();
                load_users();
            } else {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate, auth]);


    async function check_membership() {
        const member = await check_user_organisation_membership(organisation_id)
        set_member(member);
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
                } catch (error) {
                    console.log(error)
                    set_error({ page: `${error}. Please Try Again.` })
                }
            }
        }
    }

    async function load_users() {
        try {
            const result = await get_users_on_event(event_id);
            const users = result?.data.EventUsers;

            // const user_events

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
                console.log(user_events_count)
                all_users[i] = {
                    ...all_users[i],
                    events_count: user_events_count?.data.EventUsers[0]._count
                };
                console.log(all_users[i])
            }

            // Filter users into rota and reserve
            set_rota_users(all_users.filter((user) => user.volunteerType === "Rota"))
            set_reserve_users(all_users.filter((user) => user.volunteerType == ! "Rota"))

        } catch (error) {
            console.log(error)
            set_error({ page: `${error}. Please Try Again.` })
        }
    }
    //if (not_found) return <NotFound />

    if (!is_member) {
        console.log("Event", event)
        return (
            <div>
                <h1>Error</h1>
                <p> You're not a member of {event?.organisationID.name}. Please sign-up first before trying to register for a task.</p>
            </div>
        )
    }

    async function handle_register(volunteer_type) {
        const hours_worked = event.endTime - event.startTime
        try {
            await add_user_event(event_id, volunteer_type, hours_worked)
            set_successful_register_form(true);
        } catch (error) {
            set_error({ form: `${error}. Please Try Again.` })
        }
    }
    function handle_unregister() {
        // remove the event
    }
    return (
        <>
            {RenderError(error, "page")}
            <div className="event-details">
                <h1>{event?.title}</h1>
                <h1>{format_date(event?.startTime)}</h1>
                <p className="description">{event?.description}</p>
                <p className="volunteers-needed">{rota_users.length}/{event.volunteersNeeded} Volunteers</p>
            </div>
            <div className="users">
                <div className="users-rota">
                    <h2>Rota</h2>
                    {rota_users.length === 0 && "No users have currently signed up on the rota."}
                    <ul className="rota-list">
                        {rota_users.map(user => {
                            return (
                                <li key={user.userID}>
                                    <UserDetails user={user} />
                                </li>
                            )
                        })}
                    </ul>
                    // TODO: has already registered -> remove the button
                    <button disabled={rota_users.length === event.volunteersNeeded} onClick={() => handle_register("Rota")}>Register for Event</button>
                </div>

                <div className="users-reserve">
                    <h2>Reserves</h2>
                    {reserve_users.length === 0 && "No users have currently signed up as a reserve."}
                    <ul className="reserve-list">
                        {reserve_users.map(user => {
                            return (
                                <li key={user.userID}>
                                    <UserDetails user={user} />
                                </li>
                            )
                        })}
                    </ul>
                    <button onClick={() => handle_register("Reserve")}>Become a Reserve</button>
                </div>
                {successful_register_form && (
                    <Banner type="success"> You have been successfully registered to {event.title}.</Banner>
                )}
                {RenderError(error, "form")}
            </div>
        </>
    )
}