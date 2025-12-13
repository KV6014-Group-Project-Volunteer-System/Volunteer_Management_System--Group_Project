import { format_date } from "../../config/volunteering_service_utils";

export default function EventLessDetails({ event }) {
    return (
        <div className="min-w-0">
            <div className="flex items-start">
                <p className="text-sm/6 font-semibold text-gray-900">{event.title}</p>
            </div>
            <div className="mt-1 flex items-center gap-x-2 text-xs/5 text-gray-500">
                <p className="whitespace-nowrap">
                    {format_date(event.startTime)}
                </p>
            </div>
        </div>
    )
}

