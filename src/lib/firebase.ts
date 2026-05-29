import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import firebaseConfig from "../firebase-applet-config.json";

let app;
let auth: any = null;
let db: any = null;
let isFirebaseEnabled = false;

// Only initialize Firebase if apiKey is configured and non-empty
if (firebaseConfig && firebaseConfig.apiKey && firebaseConfig.apiKey !== "") {
  try {
    if (!getApps().length) {
      app = initializeApp(firebaseConfig);
    } else {
      app = getApp();
    }
    
    auth = getAuth(app);
    // Explicitly handle firestoreDatabaseId if provided, else use default
    db = getFirestore(app, firebaseConfig.firestoreDatabaseId || undefined);
    isFirebaseEnabled = true;
    console.log("🔥 Firebase successfully initialized with target config:", firebaseConfig.projectId);
  } catch (error) {
    console.warn("⚠️ Firebase failed to initialize. Falling back to Guest Local storage.", error);
  }
} else {
  console.log("ℹ️ Running in Local Guest mode (localStorage). Firebase config is currently unpopulated.");
}

export { auth, db, isFirebaseEnabled };
