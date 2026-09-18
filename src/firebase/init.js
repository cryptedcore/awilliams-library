import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyBq8-nZnUVkpehCMe6Nx3yvgh3I8NTlHd4',
  authDomain: 'fit5032-library-xiaoran.firebaseapp.com',
  projectId: 'fit5032-library-xiaoran',
  storageBucket: 'fit5032-library-xiaoran.firebasestorage.app',
  messagingSenderId: '742674501961',
  appId: '1:742674501961:web:110379ee8da06bd7184a98',
  measurementId: 'G-2HL1GEKY16'
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getFirestore(app)

export { app, auth, db }
export default db