import { Link } from "react-router-dom"

export default function BottomNavigationBar() {
    return (
        <nav className="fixed bottom-0 left-0 w-full bg-black z-50">
            <div className="flex items-center justify-around p-4">
                <Link to="/featured">
                    <button type="button" className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                        Featured | Placeholder until we have pictures
                    </button>
                </ Link>
                <Link to="/notifications">
                    <button type="button" className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                        Notifications
                    </button>
                </ Link>
                <Link to="/calendar">
                    <button type="button" className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                        Calendar
                    </button>
                </ Link>
                <Link to="/social-feed">
                    <button type="button" className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                        Social Feed
                    </button>
                </ Link>
                <Link to="/Menu">
                    <button type="button" className="sm:col-span-2 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                        Menu
                    </button>
                </ Link>
            </div>
        </nav>
    )
}