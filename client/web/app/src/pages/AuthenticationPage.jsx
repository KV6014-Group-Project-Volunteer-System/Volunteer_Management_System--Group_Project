import { useState } from "react";
import { auth } from '../config/firebase_config';
import { RegisterForm } from "../components/authentication/RegisterForm";
import { LoginForm } from "../components/authentication/LoginForm";
import { SingleSignOnForm } from "../components/authentication/SingleSignOnForm";
import { Logout } from "../components/authentication/Logout";
import { handle_auth_state_change } from "../config/volunteering_service_utils";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";

export default function AuthenticationPage() {
  const [runtime_error, set_runtime_error] = useState(null);
  const [user, set_user] = useState(null);
  const navigate = useNavigate();

  // Set the global user for the application
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        set_user(user);
        // Navigate the user to the home screen if they are already logged in.
        // navigate("/featured");
      } else {
        set_user(null);
      }
    });

    return () => unsubscribe();
  }, [navigate, auth]);

    useEffect(() => {
    const unsubscribe = handle_auth_state_change(auth, set_user);
    return () => unsubscribe();
  }, [auth]);

  if (runtime_error) {
    throw Error(runtime_error.message, runtime_error.options)
  }

  return (
    <>
      <h1 className="header1">App Name</h1>
      <RegisterForm set_runtime_error={set_runtime_error} />
      <LoginForm set_runtime_error={set_runtime_error} />
      <SingleSignOnForm set_runtime_error={set_runtime_error} />
      <p className="paragraph">By clicking continue, you agree to our Terms of Service and Privacy Policy</p>
      <p>Current User: {user?.email}, {user?.uid}</p>
      <Logout set_runtime_error={set_runtime_error} />
    </>
  )
}