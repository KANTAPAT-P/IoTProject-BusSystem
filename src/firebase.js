// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyADZlfHgGH0eiykW8ITzQxCJcb4ba-MipY",
  authDomain: "bussystem-iotproject.firebaseapp.com",
  databaseURL: "https://bussystem-iotproject-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "bussystem-iotproject",
  storageBucket: "bussystem-iotproject.firebasestorage.app",
  messagingSenderId: "763238274786",
  appId: "1:763238274786:web:19d8561f8045b2034870bb",
  measurementId: "G-7R5429F354"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getDatabase(app);