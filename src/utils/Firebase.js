
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from "firebase/app";
// Importamos lo necesario para la autenticación y persistencia
import { getReactNativePersistence, initializeAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA3AZxfy_MLEBpRQocJm6zc1iVzpoO5jJs",
  authDomain: "tenedores-b1959.firebaseapp.com",
  projectId: "tenedores-b1959",
  storageBucket: "tenedores-b1959.firebasestorage.app",
  messagingSenderId: "581544908470",
  appId: "1:581544908470:web:81bd5547763a582d5b7817"
};

// Initialize Firebase
export const initFirebase = initializeApp(firebaseConfig);

export const auth = initializeAuth(initFirebase, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});