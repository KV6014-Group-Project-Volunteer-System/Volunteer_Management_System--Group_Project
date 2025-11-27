import { signOut } from "firebase/auth";
import { auth } from "../../config/firebase_config";

export function Logout(props) {

    async function handle_logout(e) {
        try {
            await signOut(auth)
        } catch (error) {
            props.set_runtime_error(error)
        }
    }

    return (
        <button onClick={handle_logout} className="flex justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
            Sign Out
        </button>
    )
}