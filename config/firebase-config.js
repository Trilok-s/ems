import { getFirestore } from "firebase/firestore";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyANaNnVkXH9VpVz5Oumc3wq5VzI6mU72ok",
  authDomain: "ems-project-1743d.firebaseapp.com",
  projectId: "ems-project-1743d",
  storageBucket: "ems-project-1743d.firebasestorage.app",
  messagingSenderId: "675484417042",
  appId: "1:675484417042:web:6b9e8d741be2340d876ccb"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);


// we are connecting our application with database

export const db = getFirestore(app)