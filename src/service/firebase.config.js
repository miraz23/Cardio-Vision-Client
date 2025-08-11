// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBXPaHmTJNu8x2WkI026N4loC8zAUYUr44",
  authDomain: "cardio-vision.firebaseapp.com",
  projectId: "cardio-vision",
  storageBucket: "cardio-vision.firebasestorage.app",
  messagingSenderId: "959599102879",
  appId: "1:959599102879:web:018c6da35fe5bcc7d40baa",
  measurementId: "G-C54GDK6PD4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);