import { useState } from "react"
import { apple_provider, auth, google_provider } from './config/firebase_config'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth"
import { AuthenticationError } from "./errors/AuthenticationErrors"

export default function App() {
  const [register_email, set_register_email] = useState("");
  const [register_password, set_register_password] = useState("");
  const [login_email, set_login_email] = useState("");
  const [login_password, set_login_password] = useState("");
  const [runtime_error, set_runtime_error] = useState(null);

  async function handle_register_submit(e) {
    e.preventDefault();

    // Ignore null inputs
    if (register_email === "" || register_password === "")
      return

    try {
      await createUserWithEmailAndPassword(auth, register_email, register_password)
    } catch (error) {
      set_runtime_error(new AuthenticationError("", error.code))
    }

    // Reset the input textboxes everytime a form is submitted
    set_register_email("")
    set_register_password("")
    set_login_email("")
    set_login_password("")
  }

  async function handle_login_submit(e) {
    e.preventDefault();
    // Ignore null inputs

    if (login_email === "" || login_password === "")
      return

    try {
      await signInWithEmailAndPassword(auth, login_email, login_password)
    } catch(error) {
      set_runtime_error(new AuthenticationError("", error.code))
    }
    

    // Reset the input textboxes everytime a form is submitted
    set_register_email("")
    set_register_password("")
    set_login_email("")
    set_login_password("")
  }

  async function handle_sso_google_login(e) {
    e.preventDefault();

    try {
      await signInWithPopup(auth, google_provider)
    } catch(error) {
      set_runtime_error(error)
    }
    

  }

  async function handle_sso_apple_login(e) {
    e.preventDefault();
    try {
      await signInWithPopup(auth, apple_provider)
    } catch(error) {
      set_runtime_error(error)
    }
    

  }

  async function handle_logout(e) {
    await signOut(auth)
  }

  if (runtime_error) {
    throw Error(runtime_error.message, runtime_error.options)
  }

  return (
    <>
      <h1 className="header1">App Name</h1>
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
      <form className="single-sign-on-form">
        <div className="form-row">
          <ul>
            <li>
              <button onClick={handle_sso_google_login} className="btn btn-sso" id="sso_google">Continue with Google</button>
            </li>
            <li>
              <button onClick={handle_sso_apple_login} className="btn btn-sso" id="sso_apple">Continue with Apple</button>
            </li>
          </ul>
        </div>
      </form>
      <p>By clicking continue, you agree to our Terms of Service and Privacy Policy</p>
      <p>Current User: {auth.currentUser?.email}, {auth.currentUser?.uid}</p>
      <button onClick={handle_logout}>Sign Out</button>
    </>
  )
}