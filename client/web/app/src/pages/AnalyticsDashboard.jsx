import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import KPICard from "../components/analytics/KPICard";
import { auth } from "../config/firebase_config";
import { useNavigate } from "react-router-dom";
import { useNavigation } from "../contexts/NavigationContext";

export default function AnalyticsDashboard() {
    const navigate = useNavigate();
    const { setNav } = useNavigation();
    useEffect(() => {
        setNav({
            showTop: true,
            showBottom: true,
            title: "Analytics Dashboard", // Use Null to display org name / logo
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
        <div className="mx-auto max-w-md px-4 pb-24 md:max-w-5xl">
            {/* KPI grid */}
            <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                <KPICard KPI_name={"Events Completed"} KPI_figure={"10"} />
                <KPICard KPI_name={"Hours Worked"} KPI_figure={"42"} />
                <KPICard KPI_name={"Avg Hours per Event"} KPI_figure={"4.2"} />
                <KPICard KPI_name={"Organisations Supported"} KPI_figure={"2"} />
            </div>

            {/* Filter + Charts layout */}
            <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-5">
                {/* Filter */}
                <div className="rounded-lg border bg-white p-4 md:col-span-1">
                    <h2 className="mb-4 text-sm font-semibold">Filter</h2>

                    {/* Time filter */}
                    <div className="mb-5">
                        <p className="mb-2 text-xs font-medium text-gray-600">Time</p>

                        <input
                            type="range"
                            min="2024"
                            max="2026"
                            step="1"
                            defaultValue="2025"
                            className="w-full accent-blue-600"
                        />

                        <div className="mt-1 flex justify-between text-[10px] text-gray-400">
                            <span>2024</span>
                            <span>2026</span>
                        </div>
                    </div>

                    {/* Organisation filter */}
                    <div>
                        <p className="mb-2 text-xs font-medium text-gray-600">
                            Organisation
                        </p>

                        <label className="mb-2 flex items-center gap-2 text-sm">
                            <input type="checkbox" className="accent-blue-600" />
                            St John Ambulance
                        </label>

                        <label className="flex items-center gap-2 text-sm">
                            <input type="checkbox" className="accent-blue-600" />
                            National Trust
                        </label>
                    </div>
                </div>

                {/* Line chart */}
                <div className="rounded-lg border bg-white p-3 md:col-span-2">
                    <p className="mb-2 text-xs font-medium text-gray-600">
                        Hours Worked over Time
                    </p>

                    <div className="relative h-28">
                        <svg
                            viewBox="0 0 100 40"
                            className="absolute inset-0 h-full w-full"
                            preserveAspectRatio="none"
                        >
                            <polyline
                                points="0,30 15,25 30,28 i 45,18 60,22 75,15 100,10"
                                fill="none"
                                stroke="#2563eb"
                                strokeWidth="2"
                            />
                        </svg>

                        <span className="absolute bottom-0 left-0 text-[10px] text-gray-400">
                            Time
                        </span>
                    </div>
                </div>

                {/* Bar chart */}
                <div className="rounded-lg border bg-white p-3 md:col-span-2">
                    <p className="mb-2 text-xs font-medium text-gray-600">
                        Hours Worked Split
                    </p>

                    <div className="flex h-28 items-end gap-2">
                        <div className="w-4 rounded bg-blue-600" style={{ height: "70%" }} />
                        <div className="w-4 rounded bg-green-600" style={{ height: "45%" }} />
                        <div className="w-4 rounded bg-gray-400" style={{ height: "30%" }} />
                    </div>

                    <p className="mt-1 text-[10px] text-gray-400">
                        Organisations
                    </p>
                </div>
            </div>


            {/* Goals & Certificates */}
            <div className="mb-6">
                <h2 className="mb-3 text-sm font-semibold">
                    Upcoming Goals and Certificates
                </h2>

                <ul className="space-y-3 text-sm">
                    {/* Goal 1 */}
                    <li className="rounded-lg border bg-white p-3">
                        <p className="font-medium">
                            Yearly Retention Goal | St John Ambulance
                        </p>
                        <p className="mb-2 text-xs text-gray-500">
                            28 / 100 Hours Worked This Year
                        </p>

                        <div className="h-2 w-full rounded-full bg-gray-200">
                            <div
                                className="h-2 rounded-full bg-green-600"
                                style={{ width: "28%" }}
                            />
                        </div>
                    </li>

                    {/* Goal 2 */}
                    <li className="rounded-lg border bg-white p-3">
                        <p className="font-medium">
                            Experienced Volunteer | Overall
                        </p>
                        <p className="mb-2 text-xs text-gray-500">
                            42 / 500 Hours Worked Overall
                        </p>

                        <div className="h-2 w-full rounded-full bg-gray-200">
                            <div
                                className="h-2 rounded-full bg-blue-600"
                                style={{ width: "8.4%" }}
                            />
                        </div>
                    </li>
                </ul>
            </div>

            {/* Event History */}
            <div>
                <h2 className="mb-3 text-sm font-semibold">Event History</h2>

                <ul className="space-y-2 text-sm">
                    <li className="rounded-lg border bg-white p-3">
                        Riverside Fayre - First Aid
                    </li>
                    <li className="rounded-lg border bg-white p-3">
                        Tree Planting
                    </li>
                    <li className="rounded-lg border bg-white p-3">
                        Business Park - First Aid
                    </li>
                </ul>
            </div>
        </div>
    );
}
