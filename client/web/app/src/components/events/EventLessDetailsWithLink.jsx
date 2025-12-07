import { Link } from "react-router-dom";
import EventLessDetails from "./EventLessDetails";

export default function EventLessDetailsWithLink({event}) {
    return (
        <div>
            <EventLessDetails event={event}/>
            <Link to={`/event/${event.eventID}`} >
                <button type="button">View More Details</button>
            </Link>
        </div>
    )
}