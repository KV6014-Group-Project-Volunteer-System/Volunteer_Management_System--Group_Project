import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import EventMoreDetails from "../components/events/EventMoreDetails"
import { auth } from "../config/firebase_config";
import { get_user_events } from "../config/volunteering_service_utils";
import { Link, useNavigate } from "react-router-dom";

//TODO: Implement this page
export default function Featured() {
    const navigate = useNavigate();
    const [, set_user] = useState("");
    const [error, set_error] = useState(null);

    const [events, set_events] = useState([]);
    const [organisations, set_organisations] = useState([]);


    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                set_user(user);
                load_events();
            } else {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate, auth]);

    // get events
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
            // set_events(result.data.tblUsers)

        } catch (error) {
            set_error({ page: { error } })
        }
    }

    return (
        <div>
            <Link to={"/search/organisation"}>
                <button type="button">Search for Organisations</button>
            </Link>

            <div className="events">
                {events.length === 0 ? (
                    "There are no upcoming events for any organisations you are a part of."
                ) : (
                    <ul>
                        {events.map(event => {
                            return (
                                <li className="list-row" key={event.eventID}>
                                    <p>{event.organisationName} | {event.type}</p>
                                    <EventMoreDetails event={event} />
                                </li>
                            )
                        })}
                    </ul>
                )}
            </div>
        </div>
    )
}