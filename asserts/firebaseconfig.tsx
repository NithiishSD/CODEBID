
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCuozK6sBwx8rUonQoJz98QQGD-x15ZzH8",
  authDomain: "finalcode-48285.firebaseapp.com",
  projectId: "finalcode-48285",
  storageBucket: "finalcode-48285.firebasestorage.app",
  messagingSenderId: "763897352367",
  appId: "1:763897352367:web:b2d64c79f0e2f206d4c45a",
  measurementId: "G-6HWVEMRSKT"
};
// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const database =getFirestore(app);

