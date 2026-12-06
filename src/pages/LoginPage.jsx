import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { authErrorMessage } from '../authErrors.js'

function LoginPage() {
    const { login, loginWithGoogle, resetPassword } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const goTo = location.state?.from ?? '/' // where the guest was going
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')
    const [busy, setBusy] = useState(false)
    const [resetting, setResetting] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()
        setError('')
        setMessage('')
        setBusy(true)
        try {
            // TODO 3: await login(email, password), then navigate(goTo, { replace: true })
            await login(email, password)
            navigate(goTo, { replace: true })
        } catch (err) {
            setError(authErrorMessage(err))
        } finally {
            setBusy(false)
        }
    }

    async function handleGoogle() {
        setError('')
        setMessage('')
        try {
            // TODO 4: same as TODO 3, but await loginWithGoogle()
            await loginWithGoogle()
            navigate(goTo, { replace: true })
        } catch (err) {
            setError(authErrorMessage(err))
        }
    }

    async function handleForgotPassword() {
        const trimmedEmail = email.trim()
        setError('')
        setMessage('')
        if (!trimmedEmail) {
            setError('Enter your email address first to reset your password.')
            return
        }
        setResetting(true)
        try {
            await resetPassword(trimmedEmail)
            setMessage(`Password reset email sent to ${trimmedEmail}. Check your inbox.`)
        } catch (err) {
            setError(authErrorMessage(err))
        } finally {
            setResetting(false)
        }
    }

    return (
        <section className="auth-page">
            <form className="card form" onSubmit={handleSubmit}>
                <h2>Log in</h2>
                <label htmlFor="email">Email</label>
                <input id="email" type="email" value={email}
                    onChange={(e) => setEmail(e.target.value)} required />
                <label htmlFor="password">Password</label>
                <input id="password" type="password" value={password}
                    onChange={(e) => setPassword(e.target.value)} required />
                <button
                    type="button"
                    className="forgot-link"
                    onClick={handleForgotPassword}
                    disabled={busy || resetting}
                >
                    {resetting ? 'Sending reset email…' : 'Forgot password?'}
                </button>
                {error && <p className="field-error" role="alert">{error}</p>}
                {message && <p className="field-success" role="status">{message}</p>}
                <button type="submit" className="btn" disabled={busy || resetting}>
                    {busy ? 'Logging in…' : 'Log in'}
                </button>
                <button type="button" className="btn btn-outline" onClick={handleGoogle} disabled={busy || resetting}>
                    Continue with Google
                </button>
                <p className="muted">No account? <Link to="/register" state={location.state}>Register</Link></p>
            </form>
        </section>
    )
}

export default LoginPage