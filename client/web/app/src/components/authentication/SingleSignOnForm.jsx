import { signInWithPopup } from 'firebase/auth';
import { apple_provider, auth, google_provider } from '../../config/firebase_config';
import { add_user } from "../../config/volunteering_service_utils";

export function SingleSignOnForm(props) {
    async function handle_sso_google_login(e) {
        e.preventDefault();

        let user_credential;

        try {
            user_credential = await signInWithPopup(auth, google_provider);
        } catch (error) {
            props.set_runtime_error(error)
        }

        add_user_to_db(user_credential);

    }

    async function handle_sso_apple_login(e) {
        e.preventDefault();

        let user_credential;

        try {
            user_credential = await signInWithPopup(auth, apple_provider);
        } catch (error) {
            props.set_runtime_error(error)
        }

        add_user_to_db(user_credential);
    }

    async function add_user_to_db(user_credential) {
        try {
            const result = await add_user(user_credential.user.uid, user_credential.user.email);
        } catch (error) {
            props.set_runtime_error(error);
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