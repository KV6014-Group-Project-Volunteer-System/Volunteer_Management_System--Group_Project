import { useState } from "react";
import { auth, google_provider, apple_provider } from "../config/firebase_config";
import { createUserWithEmailAndPassword, signInWithPopup, signOut, onAuthStateChanged, signInWithEmailAndPassword, validatePassword } from "firebase/auth";
import { AuthenticationError } from "../errors/authentication_errors";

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
            set_error_message("");
        } catch(error) {
            console.error(error.code);
            const authentication_error = new AuthenticationError("", error.code)
            set_error_message(authentication_error.message)
        }        
    };

    const sign_in_with_google = async () => {
        try {
            await signInWithPopup(auth, google_provider);
        } catch(error) {
            console.error(error);
        }        
    };

    const sign_in_with_apple = async () => {
        try {
            await signInWithPopup(auth, apple_provider);
        } catch(error) {
            console.error(error);
        }        
    };

    // Login user with an existing email/password account
    const login_user = async () => {
        try {
            await signInWithEmailAndPassword(auth, login_email, login_password);
            set_error_message("");
        } catch(error) {            
            console.error(error.code);
            const authentication_error = new AuthenticationError("", error.code)
            set_error_message(authentication_error.message)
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
        <h1 className="lbl_app_title"> App name </h1>
        <h2 className="lbl_create_account"> Create an Account </h2>
        <p className="lbl_enter_email"> Enter your email to sign up for this app </p>
        {error_message && (
        <p style={{ color: "red", marginBottom: "10px" }}>{error_message}</p>
      )}

        <input
            className = "txt_input"
            placeholder = "email@domain.com"
            type = "email"
            onChange={
                (e) => set_register_email(e.target.value)
            }
        />

        <input
            className = "txt_input"
            placeholder = "Password...."
            type = "password"
            onChange={
                (e) => set_register_password(e.target.value)
            }
        />

        <button onClick={register_user} className="btn_reg_log"> Register </button>

        <hr class="hr-text gradient" data-content="or"/>
        <h2> Login to an Existing or External Account</h2>
        
        <input
            className = "txt_input"
            placeholder = "email@domain.com"
            type = "email"
            onChange={
                (e) => set_login_email(e.target.value)
            }
        />

        <input
            className="txt_input"
            placeholder="Password...."
            type = "password"
            onChange={
                (e) => set_login_password(e.target.value)
            }
        />

        <button onClick={login_user} className="btn_reg_log"> Login with Email & Password </button>
        <div>   
            <button onClick={sign_in_with_google} className="btn_external"> Continue with Google </button>
        </div>

        <div> 
            <button onClick={sign_in_with_apple} className="btn_external"> Continue with Apple </button>
        </div>

        <h2> Logout </h2>
        <button onClick={logout}> Logout </button>

        <p className="lbl_tos_and_policy"> By clicking continue, you agree to our <strong> Terms of Service </strong> and <strong> Privacy Policy </strong></p>

        <p> User: {user?.email || "Not signed in"} </p>
    </div>
    );
} 