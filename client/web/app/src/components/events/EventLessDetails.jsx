import {format_date} from "../../config/volunteering_service_utils";

export default function EventLessDetails({event}) {
    return (
        <div>
            <p className="title-and-date">{event.title} | {format_date(event.startTime)}</p>
        </div>
    )
}