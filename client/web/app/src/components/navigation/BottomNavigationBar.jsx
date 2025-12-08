import { HomeIcon as HomeIconActive, BellIcon as BellIconActive, CalendarIcon as CalendarIconActive, NewspaperIcon as NewspaperIconActive, UserCircleIcon as UserCircleIconActive } from "@heroicons/react/20/solid"
import { HomeIcon, BellIcon, CalendarIcon, NewspaperIcon, UserCircleIcon } from "@heroicons/react/24/outline"
import { Link, useLocation } from "react-router-dom"


export default function BottomNavigationBar( { nav } ) {
    const location = useLocation();
    if (!nav.showBottom) return null;
    
    return (
        <nav className="fixed bottom-0 left-0 w-full bg-white z-50 border-t border-gray-200 shadow-md">
            <div className="flex items-center justify-around p-4">
                <Link to="/featured" title="Featured Page">
                    {location.pathname === "/featured" ? <HomeIconActive className="h-6 text-green-500" aria-hidden="true" /> : <HomeIcon className="h-6 text-black hover:text-green-500 focus:text-green-500" aria-hidden="true" />}
                </Link>
                <Link to="/notifications" title="Notifications Page">
                    {location.pathname === "/notifications" ? <BellIconActive className="h-6 text-green-500" aria-hidden="true" /> : <BellIcon className="h-6 text-black hover:text-green-500 focus:text-green-500" aria-hidden="true" />}
                </Link>
                <Link to="/calendar" title="Calendar Page">
                    {location.pathname === "/calendar" ? <CalendarIconActive className="h-6 text-green-500" aria-hidden="true" /> : <CalendarIcon className="h-6 text-black hover:text-green-500 focus:text-green-500" aria-hidden="true" />}
                </Link>
                <Link to="/social-feed" title="Social Feed Page">
                    {location.pathname === "/social-feed" ? <NewspaperIconActive className="h-6 text-green-500" aria-hidden="true" /> : <NewspaperIcon className="h-6 text-black hover:text-green-500 focus:text-green-500" aria-hidden="true" />}
                </Link>
                <Link to="/Menu" title="Menu Page">
                    {location.pathname === "/Menu" ? <UserCircleIconActive className="h-6 text-green-500" aria-hidden="true" /> : <UserCircleIcon className="h-6 text-black hover:text-green-500 focus:text-green-500" aria-hidden="true" />}
                </Link>
            </div>
        </nav>
    )
}