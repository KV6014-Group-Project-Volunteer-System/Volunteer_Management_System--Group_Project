export default function App() {
  return (
    <>
      <h1 className="header1">App Name</h1>
      <form className="create-account-form">
        <div className="form-row">
          <h2 className="header2">Create an Account</h2>
          <p>Enter your email to sign up for this app</p>
          <ul>
            <li>
              <input
                type="text"
                id="register_email"
                placeholder="email@domain.com"
              />
            </li>
            <li>
              <input
                type="password"
                id="register_password"
              />
            </li>
          </ul>
        </div>
        <button className="btn btn-submit">Register</button>
      </form>
      <form className="login-form">
        <div className="form-row">
          <h2 className="header2">Login to an Existing Account</h2>
          <ul>
            <li>
              <input
                type="text"
                id="login_email"
                placeholder="email@domain.com"
              />
            </li>
            <li>
              <input
                type="password"
                id="login_password"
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
              <button className="btn btn-sso" id="sso_google">Continue with Google</button>
            </li>
            <li>
              <button className="btn btn-sso" id="sso_apple">Continue with Apple</button>
            </li>
          </ul>
        </div>
      </form>
      <p>By clicking continue, you agree to our Terms of Service and Privacy Policy</p>
    </>
  )
}