import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { auth } from "../config/firebase_config";
import { useNavigate } from "react-router-dom";
import { useNavigation } from "../contexts/NavigationContext";

export default function RetrospectiveLogTask() {
    const navigate = useNavigate();
    const { setNav } = useNavigation();
    useEffect(() => {
        setNav({
            showTop: true,
            showBottom: true,
            title: "Retrospective Log Task", // Use Null to display org name / logo
            leftButton: "back",
            rightButton: null,
        });
    }, [setNav]);

    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (!user) {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate]);

    return (
        <div className="mx-auto max-w-md px-4 pb-24 pt-4 md:max-w-2xl lg:max-w-3xl">
            {/* Description */}
            <p className="mb-6 text-sm text-gray-500">
                Please fill out the following form to perform a retrospective log
                task. First, select an organisation and then a subsequent task from
                the drop down lists below. Then, enter how many hours you worked
                for that event.
            </p>

            {/* Form */}
            <form className="space-y-4 md:space-y-6">
                {/* Organisation */}
                <div>
                    <label
                        htmlFor="organisation-select"
                        className="mb-1 block text-sm font-medium"
                    >
                        Organisation:
                    </label>
                    <select
                        required
                        id="organisation-select"
                        className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">--Please choose an Organisation--</option>
                    </select>
                </div>

                {/* Event */}
                <div>
                    <label
                        htmlFor="event-select"
                        className="mb-1 block text-sm font-medium"
                    >
                        Event:
                    </label>
                    <select
                        required
                        id="event-select"
                        className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">--Please choose an Event--</option>
                    </select>
                </div>

                {/* Hours worked */}
                <div>
                    <label
                        htmlFor="hours-worked"
                        className="mb-1 block text-sm font-medium"
                    >
                        Hours Worked:
                    </label>
                    <input
                        id="hours-worked"
                        type="number"
                        min="1"
                        max="168"
                        placeholder="Enter Hours Worked"
                        required
                        className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="mt-2 w-full rounded-md bg-black py-2 text-sm font-medium text-white hover:bg-gray-800"
                >
                    Submit Log
                </button>
            </form>

            {/* Past tasks */}
            <div className="mt-8">
                <h2 className="mb-3 text-sm font-semibold">
                    Past Self-logged Tasks
                </h2>

                <ul className="space-y-3">
                    {[
                        "Riverside Fayre - First Aid",
                        "Tree Planting",
                        "Business Park - First Aid",
                    ].map((task, index) => (
                        <li
                            key={index}
                            className="flex items-center justify-between"
                        >
                            <p className="text-sm text-gray-700">{task}</p>

                            <div className="flex gap-2">
                                <button className="rounded-md bg-blue-600 px-3 py-1 text-xs text-white hover:bg-blue-700">
                                    Edit
                                </button>
                                <button className="rounded-md bg-red-600 px-3 py-1 text-xs text-white hover:bg-red-700">
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
