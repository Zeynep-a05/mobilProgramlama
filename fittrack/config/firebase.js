import {
  initializeApp,
  getApp,
  getApps,
} from 'firebase/app';

import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
} from 'firebase/auth';

import { getFirestore } from 'firebase/firestore';

import AsyncStorage from
  '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyDKYdpCZAmwlEijholR7MoAa4Uh53T6iGc",
  authDomain: "fittrack-833d8.firebaseapp.com",
  projectId: "fittrack-833d8",
  storageBucket: "fittrack-833d8.firebasestorage.app",
  messagingSenderId: "881647000053",
  appId: "1:881647000053:web:595c917f103b4a2e0968bc"
};

const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

let auth;

try {
  auth = initializeAuth(app, {
    persistence:
      getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  if (error.code === 'auth/already-initialized') {
    auth = getAuth(app);
  } else {
    throw error;
  }
}

const db = getFirestore(app);

export { auth, db };
