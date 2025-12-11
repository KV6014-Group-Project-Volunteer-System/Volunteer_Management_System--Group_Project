import { useState, useEffect } from "react";
import UserDetails from "../components/events/UserDetails";
import NotFound from "./NotFound";
import { useParams } from "react-router-dom";
import { format_date, get_event_details, get_users_on_event } from "../config/volunteering_service_utils"

export default function EventPage() {
    const [rota_users, set_rota_users] = useState([]);
    const [reserve_users, set_reserve_users] = useState([]);
    const { event_id } = useParams();
    const [event, set_event] = useState({});

    const [error, set_error] = useState(null);
    const [not_found, set_not_found] = useState(false);

    //TODO: get parameter from URL
    //TODO: get membership
    //TODO: get event details
    // TODO: check if the user is already signed up to the event. if so, change the "enroll" button to "unregister" and delete the record from the database
    // TODO: (maybe). List how many people (rota) are needed for the event
    // TODO: get user details to ensure they do not go over their recommended limit

    useEffect(() => {
        load_event_details();
        load_users();
        set_rota_users([
            { full_name: "Rota User 1", events: 4 },
            { full_name: "Rota User 2", events: 6 }
        ]);
        set_reserve_users([
            { full_name: "Reserve User 1", events: 4 },
            { full_name: "Reserve User 2", events: 5 }
        ])
    }, [error])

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

            // Filter users into rota and reserve
            // Flatten the array to get just a user
            const all_users = users.flatMap(user_on_event => {
                const user = user_on_event.userID
                console.log(user)
                return 

            })
            console.log(users)
           // set_event(event);
        } catch (error) {
            console.log(error)
            set_error({ page: `${error}. Please Try Again.` })
        }
    }
    //if (not_found) return <NotFound />

    return (
        <>
            <div className="event-details">
                <h1>{event?.title}</h1>
                <h1>{format_date(event?.startTime)}</h1>
                <p className="description">{event?.description}</p>
            </div>
            <div className="users">
                <div className="users-rota">
                    <h2>Rota</h2>
                    <ul className="rota-list">
                        {rota_users.map(user => {
                            return (
                                <li key={user.id}>
                                    <UserDetails user={user} />
                                </li>
                            )
                        })}
                    </ul>
                    <button>Enroll</button>
                </div>

                <div className="users-reserve">
                    <h2>Rota</h2>
                    <ul className="reserve-list">
                        {reserve_users.map(user => {
                            return (
                                <li key={user.id}>
                                    <UserDetails user={user} />
                                </li>
                            )
                        })}
                    </ul>
                    <button>Become a Reserve</button>
                </div>
            </div>
        </>
    )
}