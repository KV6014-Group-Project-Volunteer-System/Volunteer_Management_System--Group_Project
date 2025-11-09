import { useState } from "react"
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase_config";
import { AuthenticationError } from "../../errors/AuthenticationErrors";
import { add_user } from "../../config/volunteering_service";

export function RegisterForm(props) {
    const [register_email, set_register_email] = useState("");
    const [register_password, set_register_password] = useState("");

    async function handle_register_submit(e) {
        e.preventDefault();

        // Ignore null inputs
        if (register_email === "" || register_password === "")
            return

        let user_credential;

        try {
            user_credential = await createUserWithEmailAndPassword(auth, register_email, register_password)
            console.log(`Unique ID: ${user_credential.user.uid}`, `Email Address: ${user_credential.user.email}`);
        } catch (error) {
            props.set_runtime_error(new AuthenticationError("", error.code));
            return;
        }

        // Reset the input textboxes everytime a form is submitted
        set_register_email("")
        set_register_password("")

        // Add the user to the database
        try {
            console.log(`Auth Object: ${user_credential.user.uid}`);
            const result = await add_user(user_credential.user.uid, user_credential.user.email);
            console.log(`Result: ${result}`);
        } catch(error) {
            console.error("Database error", error);
        }
        
    }
    
    return (
        <form onSubmit={handle_register_submit} className="create-account-form">
            <div className="form-row">
                <h2 className="header2">Create an Account</h2>
                <p>Enter your email to sign up for this app</p>
                <ul>
                    <li>
                        <input
                            type="text"
                            id="register_email"
                            value={register_email}
                            onChange={e => set_register_email(e.target.value)}
                            placeholder="email@domain.com"
                        />
                    </li>
                    <li>
                        <input
                            type="password"
                            id="register_password"
                            value={register_password}
                            onChange={e => set_register_password(e.target.value)}
                        />
                    </li>
                </ul>
            </div>
            <button className="btn btn-submit">Register</button>
        </form>
    )
}