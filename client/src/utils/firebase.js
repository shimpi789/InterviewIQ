
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-199bd.firebaseapp.com",
  projectId: "interviewiq-199bd",
  storageBucket: "interviewiq-199bd.firebasestorage.app",
  messagingSenderId: "568889639654",
  appId: "1:568889639654:web:80f271925af56a00bcb127"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}