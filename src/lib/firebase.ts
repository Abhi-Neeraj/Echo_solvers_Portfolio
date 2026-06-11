import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Client-provided Firebase Web Configuration
const firebaseConfig = {
  apiKey: "AIzaSyBUPEyt2xaNWL1uONcDP2qSiwbUtZazwcw",
  authDomain: "echosolvers.firebaseapp.com",
  projectId: "echosolvers",
  storageBucket: "echosolvers.firebasestorage.app",
  messagingSenderId: "955240462226",
  appId: "1:955240462226:web:061899e19f2eff7c1af34b",
  measurementId: "G-5H2RLGBFW9"
};

// Initialize Firebase (safeguarded against multiple initializations)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// Safe check: Google Analytics requires a client-side browser context (window)
let analytics = null;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

export { app, db, auth, googleProvider, analytics };
