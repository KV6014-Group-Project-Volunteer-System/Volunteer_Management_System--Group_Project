import { useState } from "react"
import { auth } from '../../config/firebase_config'
import { RegisterForm } from "./RegisterForm"
import { LoginForm } from "./LoginForm"
import { SingleSignOnForm } from "./SingleSignOnForm"
import { Logout } from "./Logout"
import { useAuthState } from "react-firebase-hooks/auth";

export default function AuthenticationPage() {
  const [user, loading, error]  = useAuthState(auth);
  const [runtime_error, set_runtime_error] = useState(null);

  if (runtime_error) {
    throw Error(runtime_error.message, runtime_error.options)
  }

  return (
    <>
      <h1 className="header1">App Name</h1>
      <RegisterForm set_runtime_error={set_runtime_error} />
      <LoginForm set_runtime_error={set_runtime_error} />
      <SingleSignOnForm set_runtime_error={set_runtime_error} />
      <p>By clicking continue, you agree to our Terms of Service and Privacy Policy</p>
      <p>Current User: {auth.currentUser?.email}, {auth.currentUser?.uid}</p>
      <Logout set_runtime_error={set_runtime_error} />
    </>
  )
}