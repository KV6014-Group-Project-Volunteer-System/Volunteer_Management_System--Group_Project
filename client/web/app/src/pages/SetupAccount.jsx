import { useEffect, useState } from "react";
import { auth } from '../config/firebase_config';
import { onAuthStateChanged } from "firebase/auth";
import { edit_user_details, get_response_error, get_user_details, handle_auth_state_change } from "../config/volunteering_service_utils";
import { useNavigate } from "react-router-dom";

import DetailsForm from "../components/account-details/DetailsForm";

export default function SetupAccount() {
    const navigate = useNavigate();
    const [user, set_user] = useState(null);
    const [error, set_error] = useState(null);

    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                set_user(user);
            } else {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate, auth]);
    
    return (
        <>
            <h1 className="header1">Welcome, {user ? user.email.substring(0, user.email.indexOf("@")) : "Guest"}</h1>
            <p className="paragraph">
                Just before you begin, we need to find a few more details about you.
            </ p>
            <p className="paragraph">
                Don't worry, your private details are not public. This information will only help to streamline the organisation registration process,
                saving you from having to constantly re-enter it later in the future.
            </p>
            <DetailsForm error={error} set_error={set_error} user={user}/>
        </>
    )
}