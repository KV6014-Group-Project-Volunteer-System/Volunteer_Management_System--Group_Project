import { useState } from "react"
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase_config";
import { AuthenticationError } from "../../errors/AuthenticationErrors";
import { add_user } from "../../config/volunteering_service_utils";
import { useNavigate } from "react-router-dom";

export function RegisterForm(props) {
    const [register_email, set_register_email] = useState("");
    const [register_password, set_register_password] = useState("");
    const navigate = useNavigate();

    async function handle_register_submit(e) {
        e.preventDefault();

        // Ignore null inputs
        if (register_email === "" || register_password === "")
            return

        let user_credential;

        try {
            user_credential = await createUserWithEmailAndPassword(auth, register_email, register_password);
        } catch (error) {
            props.set_runtime_error(new AuthenticationError("", error.code));
            return;
        }

        // Reset the input textboxes everytime a form is submitted
        set_register_email("")
        set_register_password("")

        // Add the user to the database
        try {
            const result = await add_user(user_credential.user.uid, user_credential.user.email);
        } catch (error) {
            props.set_runtime_error(error);
            return;
        }

        navigate("/setup-account")

        // Should everything succeed, redirect the user to the 'AccountDetails' screen

    }

    return (
        <form onSubmit={handle_register_submit} className="space-y-6">
            <div>
                <h2 className="font-bold text-center" >Create an Account</h2>
                <p className="text-center">Enter your email to sign up for this app</p>
                <div className="mt-2">
                    <label htmlFor="register_email" className="block text-sm/6 font-medium text-gray-900">
                        Email address
                    </label>
                    <input
                        type="email"
                        id="register_email"
                        value={register_email}
                        onChange={e => set_register_email(e.target.value)}
                        placeholder="email@domain.com"
                        required
                        autoComplete="email"
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-green-600 sm:text-sm/6"
                    />
                </div>
                <div className="mt-2">
                    <label htmlFor="register_password" className="block text-sm/6 font-medium text-gray-900">
                        Password
                    </label>
                    <input
                        type="password"
                        id="register_password"
                        value={register_password}
                        onChange={e => set_register_password(e.target.value)}
                        required
                        autoComplete="current-password"
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-green-600 sm:text-sm/6"
                    />

                </div>
            </div>
            <div>
                <button type="submit"
                    className="flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                    Register
                </button>
            </div>
        </form>
    )
}