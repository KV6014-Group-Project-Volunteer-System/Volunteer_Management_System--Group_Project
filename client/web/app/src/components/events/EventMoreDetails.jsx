import { Link } from "react-router-dom";
import { format_time } from "../../config/volunteering_service_utils";
import { format_date } from "../../config/volunteering_service_utils";


export default function EventMoreDetails({ event }) {
    return (
        <li key={event.eventID} className="flex items-center justify-between gap-x-6 py-5">
            <div className="min-w-0">
                <div className="flex items-start">
                    <p className="text-sm/6 font-semibold text-gray-900">{event.title}</p>
                    <p className="text-sm/6 text-gray-500">, {event.locationAddress}</p>
                </div>
                <div className="mt-1 flex items-center gap-x-2 text-xs/5 text-gray-500">
                    <p className="whitespace-nowrap">
                        {format_date(event.startTime)}
                    </p>
                    <svg viewBox="0 0 2 2" className="size-0.5 fill-current">
                        <circle r={1} cx={1} cy={1} />
                    </svg>
                    <p className="truncate">{format_time(event.startTime)} - {format_time(event?.endTime)}</p>
                </div>
                <p className="mt-1 line-clamp-2 text-sm/6 text-gray-600">{event.description}</p>
            </div>
            <div className="flex flex-none items-center gap-x-4">
                <Link to={`/event/${event.eventID}`}
                    className="text-center rounded-md bg-white px-2.5 py-1.5 text-sm font-semibold text-gray-900 shadow-xs inset-ring inset-ring-gray-300 hover:bg-gray-50"
                >
                    {event.is_registered ? (<>View <br className="block sm:hidden" /> Registration</>) : (<>Register <br className="block sm:hidden" /> for Event</>)}
                    {/* View <br className="block sm:hidden"/> Organisation */}
                </Link>
            </div>
        </li>

    )
}