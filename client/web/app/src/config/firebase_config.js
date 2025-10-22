// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, OAuthProvider } from "firebase/auth";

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

// Setup Authentication providers. These could be set in an env file
export const auth = getAuth(app);
export const google_provider = new GoogleAuthProvider();
export const apple_provider = new OAuthProvider("apple.com");