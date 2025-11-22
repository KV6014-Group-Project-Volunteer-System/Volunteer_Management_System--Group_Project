import { signInWithPopup } from 'firebase/auth';
import { apple_provider, auth, google_provider } from '../../config/firebase_config';
import { add_user, get_user_details } from "../../config/volunteering_service_utils";
import { useNavigate } from "react-router-dom";

export function SingleSignOnForm(props) {
    const navigate = useNavigate();

    async function handle_sso_google_login(e) {
        e.preventDefault();

        let user_credential;

        try {
            user_credential = await signInWithPopup(auth, google_provider);
        } catch (error) {
            props.set_runtime_error(error)
            return;
        }

        handle_login(user_credential);
    }

    async function handle_sso_apple_login(e) {
        e.preventDefault();

        let user_credential;

        try {
            user_credential = await signInWithPopup(auth, apple_provider);
        } catch (error) {
            props.set_runtime_error(error)
            return;
        }

        handle_login(user_credential);
    }

    async function handle_login(user_credential){
        const response = await get_user_details();

        const user = response?.data.tblUser
        // Check if the user already exists in the database
        if (user) {
            navigate("/featured");
        } else {
            add_user_to_db(user_credential);
            navigate("/setup-account");
        }

    }

    async function add_user_to_db(user_credential) {
        try {
            const result = await add_user(user_credential.user.uid, user_credential.user.email);
        } catch (error) {
            props.set_runtime_error(error);
            return;
        }
    }

    return (
        <form className="single-sign-on-form">
            <div className="form-row">
                <ul>
                    <li>
                        <button onClick={handle_sso_google_login} className="btn btn-sso" id="sso_google">Continue with Google</button>
                    </li>
                    <li>
                        <button onClick={handle_sso_apple_login} className="btn btn-sso" id="sso_apple">Continue with Apple</button>
                    </li>
                </ul>
            </div>
        </form>
    )
}