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
        <form onSubmit={handle_login_submit} className="space-y-6">
            <div>
                <h2 className="font-bold text-center" >Sign In to Your Account</h2>
                <div className="mt-2">
                    <label htmlFor="login_email" className="block text-sm/6 font-medium text-gray-900">
                        Email address
                    </label>
                    <input
                        type="email"
                        id="login_email"
                        value={login_email}
                        onChange={e => set_login_email(e.target.value)}
                        placeholder="email@domain.com"
                        required
                        autoComplete="email"
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-green-600 sm:text-sm/6"
                    />
                </div>

                <div className="mt-2">
                    <label htmlFor="login_password" className="block text-sm/6 font-medium text-gray-900">
                        Password
                    </label>
                    <input
                        type="password"
                        id="login_password"
                        value={login_password}
                        onChange={e => set_login_password(e.target.value)}
                        required
                        autoComplete="current-password"
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-green-600 sm:text-sm/6"
                    />
                </div>
            </div>
            <div>
                <button
                    type="submit"
                    className="flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
                >
                    Sign in
                </button>
            </div>
        </form>
    )
}