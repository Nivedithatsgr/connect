import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBipcjc_lz5ZlmfIkT4Hjul1RAlEIEiq_8",
    authDomain: "hercircle-ecf36.firebaseapp.com",
    databaseURL: "https://hercircle-ecf36.firebaseio.com",
    projectId: "hercircle-ecf36",
    storageBucket: "hercircle-ecf36.appspot.com",
    messagingSenderId: "862041035359",
    appId: "1:862041035359:web:89a029f593d1b00e8e01ea",
    measurementId: "G-525355464"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
