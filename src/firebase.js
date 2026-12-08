import { getFirestore } from 'firebase/firestore'
import { app, auth } from './firebase-auth.js'

export { app, auth }
export const db = getFirestore(app)
