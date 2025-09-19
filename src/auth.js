import { auth } from "./firebase";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { useAuth } from "./contexts/authContext";

export const doSignInWithEmailAndPassword = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
};

export const doSignOut = () => {
    return signOut(auth);
};