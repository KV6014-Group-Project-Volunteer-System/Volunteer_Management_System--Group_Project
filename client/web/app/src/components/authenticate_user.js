import { useState } from "react";
import { auth, google_provider } from "../config/firebase_config";
import { createUserWithEmailAndPassword, signInWithPopup, signOut, onAuthStateChanged, signInWithEmailAndPassword, validatePassword } from "firebase/auth";

export const AuthenticateUser = () => {
    const [register_email, set_register_email] = useState("");
    const [register_password, set_register_password] = useState("");

    const [login_email, set_login_email] = useState("");
    const [login_password, set_login_password] = useState("");

    const [user, set_user] = useState({})

    const [error_message, set_error_message] = useState("")

    onAuthStateChanged(auth, (current_user) => {
        set_user(current_user)
    })
    
    console.log(user?.email)
    // Register Users
    const register_user = async () => {
        try {
            await createUserWithEmailAndPassword(auth, register_email, register_password);
        } catch(error) {
            set_error_message(error.message);
            console.error(error);
        }        
    };

    const sign_in_with_google = async () => {
        try {
            await signInWithPopup(auth, google_provider);
        } catch(error) {
            console.error(error);
        }        
    };

    // Login user with an existing email/password account
    const login_user = async () => {
        try {
            await signInWithEmailAndPassword(auth, login_email, login_password);
        } catch(error) {
            console.error(error);
            set_error_message(error.message);
        }        
    }; 
    
    // Logout User
    const logout = async () => {
        try {
            await signOut(auth);
        } catch(error) {
            console.error(error);
        }        
    };

    return (
    <div>
        <h1> Register Account </h1>

        {error_message && (
        <p style={{ color: "red", marginBottom: "10px" }}>{error_message}</p>
      )}

        <input
            placeholder="Email...."
            type = "email"
            onChange={
                (e) => set_register_email(e.target.value)
            }
        />

        <input
            placeholder="Password...."
            type = "password"
            onChange={
                (e) => set_register_password(e.target.value)
            }
        />

        <button onClick={register_user}> Register </button>

        <h1> Login to an Existing or External Account</h1>

        <input
            placeholder="Email...."
            type = "email"
            onChange={
                (e) => set_login_email(e.target.value)
            }
        />

        <input
            placeholder="Password...."
            type = "password"
            onChange={
                (e) => set_login_password(e.target.value)
            }
        />

        <button onClick={login_user}> Login with Email & Password </button>

        <button onClick={sign_in_with_google}> Sign In with Google </button>

        <h1> Logout </h1>
        <button onClick={logout}> Logout </button>
    </div>
    );
} 