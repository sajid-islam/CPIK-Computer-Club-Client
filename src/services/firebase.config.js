// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyACfTywI4hVxTDixcTgPEoGS1kzPMBVpOE",
  authDomain: "cpik-computer-club.firebaseapp.com",
  projectId: "cpik-computer-club",
  storageBucket: "cpik-computer-club.appspot.com",
  messagingSenderId: "862534570780",
  appId: "1:862534570780:web:48f5f729f88a1cf8f7a0d9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;