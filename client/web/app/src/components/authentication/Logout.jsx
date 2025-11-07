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
        <button onClick={handle_logout}>Sign Out</button>
    )
}