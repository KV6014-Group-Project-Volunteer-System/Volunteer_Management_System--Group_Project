import { useState } from "react"
import { auth } from '../config/firebase_config'
import { RegisterForm } from "../components/authentication/RegisterForm"
import { LoginForm } from "../components/authentication/LoginForm"
import { SingleSignOnForm } from "../components/authentication/SingleSignOnForm"
import { Logout } from "../components/authentication/Logout"
import { handle_auth_state_change } from "../config/volunteering_service"
import { useEffect } from "react"

export default function AuthenticationPage() {
  const [runtime_error, set_runtime_error] = useState(null);
  const [user, set_user] = useState(null);

  // Set the global user for the application
  useEffect(() => {
    const unsubscribe = handle_auth_state_change(auth, set_user);
    return () => unsubscribe();
  }, [auth]);

  if (runtime_error) {
    throw Error(runtime_error.message, runtime_error.options)
  }
  console.log("This is definetly working")
  return (
    <>
      <h1 className="header1">App Name</h1>
      <RegisterForm set_runtime_error={set_runtime_error} />
      <LoginForm set_runtime_error={set_runtime_error} />
      <SingleSignOnForm set_runtime_error={set_runtime_error} />
      <p>By clicking continue, you agree to our Terms of Service and Privacy Policy</p>
      <p>Current User: {user?.email}, {user?.uid}</p>
      <Logout set_runtime_error={set_runtime_error} />
    </>
  )
}