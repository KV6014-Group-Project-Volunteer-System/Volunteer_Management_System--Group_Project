import { ArrowLeftIcon } from "@heroicons/react/20/solid";
import { ChatBubbleLeftIcon, FunnelIcon } from "@heroicons/react/24/outline";
import { Link, useNavigate } from "react-router-dom"

function UiSelector(name) {
    const navigate = useNavigate();

    switch (name) {
        case "messages":
            return (
                <Link to="/Messages" className="col-span-1">
                    <ChatBubbleLeftIcon className="h-6 w-6 text-black hover:text-green-500 focus:text-green-500" aria-hidden="true" />
                </Link>
            );
        case "back":
            return (
                <Link to={'..'} onClick={(e) => {
                    e.preventDefault();
                    navigate(-1);
                }}
                    className="col-span-1">
                    <ArrowLeftIcon className="h-6 w-6 text-black hover:text-green-500 focus:text-green-500" aria-hidden="true" />
                </Link>
            );
        case "filter":
            return (
                <FunnelIcon className="col-span-1 h-6 w-6 text-black hover:text-green-500 focus:text-green-500" aria-hidden="true" />
            );
        default:
            return null;
    }
}

export default function TopNavigationBar({ nav }) {
    if (!nav.showTop) return null;


    return (

        <nav className="fixed top-0 left-0 w-full bg-white text-black z-50 shadow-md">
            <div className="relative grid grid-cols-6 items-center justify-center p-4">
                {UiSelector(nav.leftButton)}

                <h1 className="col-span-4 text-center text-xl font-bold tracking-wide">
                    {!nav.title ? "App Name" : nav.title}
                </h1>

                <div className="justify-self-end">
                    {UiSelector(nav.rightButton)}
                </div>

            </div>
        </nav>
    );
}
