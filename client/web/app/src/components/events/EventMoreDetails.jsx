import { Link } from "react-router-dom";
import {format_time} from "../../config/volunteering_service_utils";
import {format_date} from "../../config/volunteering_service_utils";


export default function EventMoreDetails({event}) {
    return (
        <div>
            <p className="title-and-date">{event.title} | {format_date(event.startTime)}</p>
            <p className="location-and-time">{event.locationAddress} | {format_time(event.startTime)} - {format_time(event?.endTime)}</p>
            <p className="description">{event.description}</p>
            <Link to={`/event/${event.eventID}`} >
                <button type="button">{event.is_registered ? "View Registration" : "Register for Event"}</button>
            </Link>
        </div>
    )
}