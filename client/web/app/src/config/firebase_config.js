// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, OAuthProvider, connectAuthEmulator } from "firebase/auth";
import { connectorConfig } from "@dataconnect/generated";
import { connectDataConnectEmulator, getDataConnect } from "firebase/data-connect";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAd9P5SllmiqrWKwnxwx31F2ZJzrjfkg8A",
  authDomain: "volunteer-management-sys-36160.firebaseapp.com",
  projectId: "volunteer-management-sys-36160",
  storageBucket: "volunteer-management-sys-36160.firebasestorage.app",
  messagingSenderId: "227637751445",
  appId: "1:227637751445:web:956f3f9cc7a488da8a359c",
  measurementId: "G-D7TK3R9RGZ"
};

// Initialise Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const dataconnect = getDataConnect(app, connectorConfig);

// Setup Authentication providers.
export const auth = getAuth(app);
export const google_provider = new GoogleAuthProvider();
export const apple_provider = new OAuthProvider("apple.com");

// Setup a Development environment so we don't affect the deployed services
if (process.env.NODE_ENV === "development") {
  connectDataConnectEmulator(dataconnect, "127.0.0.1", 9399, false);
  connectAuthEmulator(auth, "http://localhost:9099");
  const backend_route = "http://127.0.0.1:5001/";
  // TODO: Raise a database error in the utils file and handle it in the authentication page
  // TODO: Add an env file to change the start of the backend routes - to separate local development and deployed
}

/**
 * Returns the URI used to access the backend depending on the environment (development or production).
 * 
 * @returns {string} A String representing the scheme, host and first part of the path for the backend URI. 
 * Prefaced with a forward slash (/), you will need to add the last part of the route yourslef to specify
 * which resource you want access to.
 */
export function backend_URI() {
  if (process.env.NODE_ENV === "development") {
    return "http://127.0.0.1:5001/volunteer-management-sys-36160/us-central1";
  } else
    return "/";
}