import { Link } from "react-router-dom";
import EventLessDetails from "./EventLessDetails";

export default function EventLessDetailsWithLink({ event }) {
    return (
        <div>
            <EventLessDetails event={event} />
            <div className="flex flex-none items-center gap-x-4">
                <Link to={`/event/${event.eventID}`}
                    className="text-center rounded-md bg-white px-2.5 py-1.5 text-sm font-semibold text-gray-900 shadow-xs inset-ring inset-ring-gray-300 hover:bg-gray-50"
                >
                    View More <br className="block sm:hidden" /> Organisation
                </Link>
            </div>
        </div>
    )
}