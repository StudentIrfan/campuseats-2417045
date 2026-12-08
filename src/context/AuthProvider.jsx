import { useEffect, useState } from 'react'
import {
    createUserWithEmailAndPassword, signInWithEmailAndPassword,
    signInWithPopup, GoogleAuthProvider, browserPopupRedirectResolver, signOut,
    onAuthStateChanged, updateProfile, sendPasswordResetEmail,
} from 'firebase/auth'
import { auth } from '../firebase-auth.js'
import { AuthContext } from './auth-context.js'

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true) // true until Firebase answers
    const [profile, setProfile] = useState(null)

    // Listen, don't ask: runs once on load and on every sign-in / sign-out.
    useEffect(() => {
        let active = true
        let stopProfile = () => {}
        const stopAuth = onAuthStateChanged(auth, async (firebaseUser) => {
            stopProfile()
            stopProfile = () => {}
            setUser(firebaseUser)
            if (!firebaseUser) { setProfile(null); setLoading(false); return }
            setLoading(true) // wait for the role before showing role-based pages
            const { ensureUserProfile, subscribeToProfile } = await import('../services/users.js')
            if (!active) return
            try { await ensureUserProfile(firebaseUser) } catch (err) { console.error(err) }
            if (!active) return
            stopProfile = subscribeToProfile(
                firebaseUser.uid,
                (p) => { setProfile(p); setLoading(false) },
                () => setLoading(false),
            )
        })
        return () => { active = false; stopAuth(); stopProfile() }
    }, [])

    async function register(name, email, password) {
        const [{ ensureUserProfile }, credential] = await Promise.all([
            import('../services/users.js'),
            createUserWithEmailAndPassword(auth, email, password),
        ])
        await updateProfile(credential.user, { displayName: name })
        await ensureUserProfile(credential.user, name)
        setUser({ ...credential.user, displayName: name }) // show the name at once
    }

    function login(email, password) {
        return signInWithEmailAndPassword(auth, email, password)
    }

    function loginWithGoogle() {
        return signInWithPopup(auth, new GoogleAuthProvider(), browserPopupRedirectResolver)
    }

    function logout() {
        return signOut(auth)
    }

    function resetPassword(email) {
        return sendPasswordResetEmail(auth, email)
    }

    const role = profile?.role ?? null
    const value = { user, profile, role, loading, register, login, loginWithGoogle, logout, resetPassword }
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
