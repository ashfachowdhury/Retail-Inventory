import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBzsV6XPCoML8IOaT4hwQrQpnc2c2MdKzA",
  authDomain: "inventory-management-sys-86fe2.firebaseapp.com",
  projectId: "inventory-management-sys-86fe2",
  storageBucket: "inventory-management-sys-86fe2.firebasestorage.app",
  messagingSenderId: "399489674372",
  appId: "G-HKDRBLY454"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// EXPORT these so other files can use them
export const auth = getAuth(app);
export const db = getFirestore(app);