import { Link } from "react-router-dom"

export default function TopNavigationBar() {
    return (
        <nav className="fixed top-0 left-0 w-full bg-black text-white z-50 shadow-md">
            <div className="relative flex items-center justify-center p-4">

                <h1 className="text-xl font-bold tracking-wide">
                    App Name
                </h1>

                <Link to="/Messages" className="absolute right-4 top-1/2 -translate-y-1/2">
                    <button type="button" className="rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-500 active:bg-green-700 transition-colors">
                        Messages
                    </button>
                </Link>

            </div>
        </nav>
    );
}
