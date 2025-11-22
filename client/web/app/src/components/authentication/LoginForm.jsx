import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { AuthenticationError } from "../../errors/AuthenticationErrors";
import { auth } from '../../config/firebase_config';
import { useNavigate } from "react-router-dom";

export function LoginForm(props) {
    const [login_email, set_login_email] = useState("");
    const [login_password, set_login_password] = useState("");
    const navigate = useNavigate();

    async function handle_login_submit(e) {
        e.preventDefault();

        // Ignore null inputs
        if (login_email === "" || login_password === "")
            return;

        try {
            await signInWithEmailAndPassword(auth, login_email, login_password)
        } catch (error) {
            props.set_runtime_error(new AuthenticationError("", error.code));
            return;
        }

        // Reset the input textboxes everytime a form is submitted
        set_login_email("")
        set_login_password("")

        navigate("/featured")
    }
    return (
        <form onSubmit={handle_login_submit} className="login-form">
            <div className="form-row">
                <h2 className="header2">Login to an Existing Account</h2>
                <ul>
                    <li>
                        <input
                            type="text"
                            id="login_email"
                            value={login_email}
                            onChange={e => set_login_email(e.target.value)}
                            placeholder="email@domain.com"
                        />
                    </li>
                    <li>
                        <input
                            type="password"
                            id="login_password"
                            value={login_password}
                            onChange={e => set_login_password(e.target.value)}
                        />
                    </li>
                </ul>
            </div>
            <button className="btn btn-submit">Login</button>
        </form>
    )
}