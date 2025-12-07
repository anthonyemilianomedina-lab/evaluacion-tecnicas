import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBWMTPdadKJZSSKNSpBdx8j-mYnGPDPbac",
  authDomain: "evaluacion-tecnicas.firebaseapp.com",
  databaseURL: "https://evaluacion-tecnicas-default-rtdb.firebaseio.com",
  projectId: "evaluacion-tecnicas",
  storageBucket: "evaluacion-tecnicas.firebasestorage.app",
  messagingSenderId: "1004773818426",
  appId: "1:1004773818426:web:2ecac59116a40231ea7503",
  measurementId: "G-4GYKVFFFBC"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);

export default app;
