import { useEffect, useState } from "react";
import UserDetails from "../components/events/UserDetails";

export default function Event() {
    const [rota_users, set_rota_users] = useState([]);
    const [rota_users, set_rota_users] = useState([]);


    useEffect(() => {
        set_rota_users([
            {full_name: "Test", events: "4"}
        ])
    })


    return (
        <>
            <div className="event-details">
                <h1>Event Name</h1>
                <h1>Event Date</h1>
                <p className="description">Description</p>

            </div>
            <div className="users">
                <ul className="rota">
                    {rota_users.map(user => {
                        return (
                            <li>
                                <UserDetails user={user} />
                            </li>
                        )
                    })}
                </ul>
                <button>Enroll</button>
                <ul className="reserve">
                    <li>
                        <p>User 1</p>
                        <p>Events: 4</p>
                    </li>
                </ul>
                <button>Become a Reserve</button>
            </div>
        </>
    )
}