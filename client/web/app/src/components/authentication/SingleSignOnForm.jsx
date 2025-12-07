import { signInWithPopup } from 'firebase/auth';
import { apple_provider, auth, google_provider } from '../../config/firebase_config';
import { add_user, get_user_details } from "../../config/volunteering_service_utils";
import { useNavigate } from "react-router-dom";
import { AuthenticationError } from '../../errors/AuthenticationErrors';
import { useState, useRef } from 'react';

export function SingleSignOnForm(props) {
    const navigate = useNavigate();
    const is_click_locked = useRef(false);
    const [auth_pop_up, set_auth_pop_up] = useState(false);

    async function handle_sso_google_login(e) {
        e.preventDefault();


        // Prevent multiple pop-ups from appearing on the screen.
        if (is_click_locked.current) return;

        is_click_locked.current = true;

        set_auth_pop_up(true);

        try {
            const user_credential = await signInWithPopup(auth, google_provider);
            handle_login(user_credential);
        } catch (error) {
            console.log(error);
            props.set_runtime_error(new AuthenticationError("", error.code))
        } finally {
            is_click_locked.current = false;
            set_auth_pop_up(false);
        }
    }

    async function handle_sso_apple_login(e) {
        e.preventDefault();

        // Prevent multiple pop-ups from appearing on the screen.
        if (is_click_locked.current) return;

        is_click_locked.current = true;
        set_auth_pop_up(true);

        try {
            const user_credential = await signInWithPopup(auth, apple_provider);
            handle_login(user_credential);
        } catch (error) {
            console.log(error);
            props.set_runtime_error(new AuthenticationError("", error.code));
        } finally {
            is_click_locked.current = false;
            set_auth_pop_up(false);
        }
    }

    async function handle_login(user_credential) {
        const response = await get_user_details();
        const user = response?.data.tblUser

        const user_exists = Boolean(user?.userID);

        // Check if the user already exists in the database
        if (user_exists) {
            navigate("/featured");
        } else {
            add_user_to_db(user_credential);
            navigate("/setup-account");
        }

    }

    async function add_user_to_db(user_credential) {
        try {
            await add_user(user_credential.user.uid, user_credential.user.email);
        } catch (error) {
            props.set_runtime_error(error);
        }
    }

    return (
        <form className="single-sign-on-form">
            <div className="mt-6 grid grid-cols-1 gap-4">
                <button
                    disabled={auth_pop_up}
                    onClick={handle_sso_google_login}
                    className="flex w-full items-center justify-center gap-3 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring inset-ring-gray-300 hover:bg-gray-50 focus-visible:inset-ring-transparent disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white"
                    id="sso_google"
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
                        <path
                            d="M12.0003 4.75C13.7703 4.75 15.3553 5.36002 16.6053 6.54998L20.0303 3.125C17.9502 1.19 15.2353 0 12.0003 0C7.31028 0 3.25527 2.69 1.28027 6.60998L5.27028 9.70498C6.21525 6.86002 8.87028 4.75 12.0003 4.75Z"
                            fill="#EA4335"
                        />
                        <path
                            d="M23.49 12.275C23.49 11.49 23.415 10.73 23.3 10H12V14.51H18.47C18.18 15.99 17.34 17.25 16.08 18.1L19.945 21.1C22.2 19.01 23.49 15.92 23.49 12.275Z"
                            fill="#4285F4"
                        />
                        <path
                            d="M5.26498 14.2949C5.02498 13.5699 4.88501 12.7999 4.88501 11.9999C4.88501 11.1999 5.01998 10.4299 5.26498 9.7049L1.275 6.60986C0.46 8.22986 0 10.0599 0 11.9999C0 13.9399 0.46 15.7699 1.28 17.3899L5.26498 14.2949Z"
                            fill="#FBBC05"
                        />
                        <path
                            d="M12.0004 24.0001C15.2404 24.0001 17.9654 22.935 19.9454 21.095L16.0804 18.095C15.0054 18.82 13.6204 19.245 12.0004 19.245C8.8704 19.245 6.21537 17.135 5.2654 14.29L1.27539 17.385C3.25539 21.31 7.3104 24.0001 12.0004 24.0001Z"
                            fill="#34A853"
                        />
                    </svg>
                    <span className="text-sm/6 font-semibold">Continue With Google</span>
                </button>
                <button
                    disabled={auth_pop_up}
                    onClick={handle_sso_apple_login}
                    id="sso_apple"
                    className="flex w-full items-center justify-center gap-3 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring inset-ring-gray-300 hover:bg-gray-50 focus-visible:inset-ring-transparent disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white"
                >
                    <svg xmlns:x="ns_extend;" xmlns:i="ns_ai;" xmlns:graph="ns_graphs;" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" id="Layer_1" x="0px" y="0px" viewBox="0 0 41.5 51" xml:space="preserve" className="h-5 w-5">
                        <g>
                            <path d="M40.2,17.4c-3.4,2.1-5.5,5.7-5.5,9.7c0,4.5,2.7,8.6,6.8,10.3c-0.8,2.6-2,5-3.5,7.2c-2.2,3.1-4.5,6.3-7.9,6.3s-4.4-2-8.4-2   c-3.9,0-5.3,2.1-8.5,2.1s-5.4-2.9-7.9-6.5C2,39.5,0.1,33.7,0,27.6c0-9.9,6.4-15.2,12.8-15.2c3.4,0,6.2,2.2,8.3,2.2   c2,0,5.2-2.3,9-2.3C34.1,12.2,37.9,14.1,40.2,17.4z M28.3,8.1C30,6.1,30.9,3.6,31,1c0-0.3,0-0.7-0.1-1c-2.9,0.3-5.6,1.7-7.5,3.9   c-1.7,1.9-2.7,4.3-2.8,6.9c0,0.3,0,0.6,0.1,0.9c0.2,0,0.5,0.1,0.7,0.1C24.1,11.6,26.6,10.2,28.3,8.1z">
                            </path>
                        </g>
                    </svg>
                    <span className="text-sm/6 font-semibold">Continue With Apple</span>
                </button>
            </div>
        </form>
    )
}