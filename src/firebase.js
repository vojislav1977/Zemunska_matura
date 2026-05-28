
import { initializeApp } from 'firebase/app'

import { getFirestore } from 'firebase/firestore'

import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyAhgoaUr7aNWYxpqvAMmK7LFJoh5GQ7Wm8",
  authDomain: "matura-e9b7a.firebaseapp.com",
  projectId: "matura-e9b7a",
  storageBucket: "matura-e9b7a.firebasestorage.app",
  messagingSenderId: "644975497981",
  appId: "1:644975497981:web:6fcc39d0952d2942e76494",
  measurementId: "G-ZYL5K61E1D"
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)

export const storage = getStorage(app)