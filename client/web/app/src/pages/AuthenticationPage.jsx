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
import Banner from "../components/general/Banner.jsx";

export default function AuthenticationPage() {
  const [runtime_error, set_runtime_error] = useState(null);
  const [user, set_user] = useState(null);
  const navigate = useNavigate();
  const [new_user, set_new_user] = useState(false)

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

  return (
    <div className="h-screen">
      <div className="flex min-h-full flex-col justify-center py-12 sm:px-6 lg:px-8 m-auto">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <img
            alt="Your Company"
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
            className="mx-auto h-10 w-auto"
          />
          <h2 className="mt-6 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
            Sign in to your account
          </h2>
        </div>
        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-[480px]">
          <div className="bg-white px-6 py-12 shadow-sm sm:rounded-lg sm:px-12">
            {runtime_error && <Banner type="error" className="pb-4">{runtime_error.message}</Banner>}
            {new_user ? (
              <RegisterForm set_runtime_error={set_runtime_error} />
            ) : (
              <LoginForm set_runtime_error={set_runtime_error} />
            )}

            <div className="mt-10 flex items-center gap-x-6">
              <div className="w-full flex-1 border-t border-gray-200" />
              <p className="text-sm/6 font-medium text-nowrap text-gray-500">Or</p>
              <div className="w-full flex-1 border-t border-gray-200" />
            </div>
            <SingleSignOnForm set_runtime_error={set_runtime_error} />

            {new_user ? (
              <p className="mt-10 text-center text-sm/6 text-gray-500">
                Already a member?{' '}
                <button onClick={() => { set_new_user(false); set_runtime_error(null) }} className="font-semibold text-black hover:text-green-400">
                  Login Now
                </button>
              </p>
            ) : (
              <p className="mt-10 text-center text-sm/6 text-gray-500">
                Not a member?{' '}
                <button onClick={() => { set_new_user(true); set_runtime_error(null) }} className="font-semibold text-black hover:text-green-400">
                  Register Now
                </button>
              </p>
            )}

            <p className="text-sm text-gray-700 my-4">By clicking continue, you agree to our Terms of Service and Privacy Policy</p>
            
          </div>
          <div className="bg-white px-6 py-5 shadow-sm sm:rounded-lg sm:px-12 mt-6">
            <h2 className="font-bold text-center text-red-500">🧪 Dev Zone</h2>
            <p>Current User: {user?.email}, {user?.uid}</p>
            <Logout set_runtime_error={set_runtime_error} />
          </div>
        </div>
      </div>
    </div>
  )
}