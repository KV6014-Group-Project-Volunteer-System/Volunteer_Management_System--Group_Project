import { Link } from "react-router-dom";
import { format_time, format_date } from "../../config/volunteering_service_utils";

export default function EventMoreDetails({ event }) {
    return (
        <div className="flex items-center justify-between gap-x-6 py-5 mt-4">
            <div className="flex flex-col w-full">
                <div className="flex items-center gap-2">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.8}
                        stroke="currentColor"
                        className="w-5 h-5 text-gray-800"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M11.48 3.499a.562.562 0 011.04 0l2.04 5.052a.563.563 0 00.475.347l5.405.39c.499.036.702.663.321.988l-4.12 3.487a.563.563 0 00-.182.557l1.27 5.273a.562.562 0 01-.84.61l-4.67-2.727a.563.563 0 00-.586 0L6.77 20.203a.562.562 0 01-.84-.61l1.27-5.273a.563.563 0 00-.182-.557L2.9 10.276a.563.563 0 01.321-.988l5.405-.39a.563.563 0 00.475-.347l2.04-5.052z"
                        />
                    </svg>

                    <p className="text-base font-semibold text-gray-900">
                        {event.title}
                    </p>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                    <div>
                        <span className="font-semibold text-gray-900">Date </span>
                        {format_date(event.startTime)}
                    </div>
                    <div>
                        <span className="font-semibold text-gray-900">Time </span>
                        {format_time(event.startTime)} – {format_time(event.endTime)}
                    </div>
                </div>

                <div className="text-sm text-gray-600 mt-1">
                    <span className="font-semibold text-gray-900">Location </span>
                    {event.locationAddress}
                </div>

                <p className="mt-2 text-sm text-green-600 leading-snug">
                    {event.description}
                </p>
            </div>

            <div className="flex flex-col justify-start ml-4">
                <Link
                    to={`/event/${event.eventID}`}
                    className="px-4 py-2 rounded-xl bg-green-400 text-white font-medium shadow hover:bg-green-500 transition"
                >
                    {event.is_registered ? "View" : "Reserve"}
                </Link>
            </div>
        </div>
    );
}