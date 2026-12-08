import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToMenu, setDailySpecial, clearDailySpecial } from '../services/vendors.js'

function toDateTimeLocal(ts) {
    if (!ts) return ''
    const date = typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts)
    if (Number.isNaN(date.getTime())) return ''
    const pad = (n) => String(n).padStart(2, '0')
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function formatSpecialEnd(ts) {
    if (!ts) return ''
    const date = typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts)
    if (Number.isNaN(date.getTime())) return ''
    return date.toLocaleString('en-MY', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    })
}

function SpecialManager({ vendorId }) {
    const { data: menu } = useSubscription(subscribeToMenu, [vendorId], [])
    const [selectedItemId, setSelectedItemId] = useState('')
    const [endsAt, setEndsAt] = useState('')
    const [error, setError] = useState('')
    const [status, setStatus] = useState('')
    const [busy, setBusy] = useState(false)

    const currentSpecial = menu.find((item) => item.special === true) ?? null
    const activeItemId = selectedItemId || currentSpecial?.id || menu[0]?.id || ''
    const activeEndsAt = endsAt || toDateTimeLocal(currentSpecial?.specialEndsAt)

    async function handleSave(e) {
        e.preventDefault()
        setError('')
        setStatus('')

        if (!activeItemId) {
            setError('Choose a menu item for today’s special.')
            return
        }
        if (!activeEndsAt) {
            setError('Choose an end time for today’s special.')
            return
        }

        const endDate = new Date(activeEndsAt)
        if (Number.isNaN(endDate.getTime()) || endDate.getTime() <= Date.now()) {
            setError('End time must be in the future.')
            return
        }

        setBusy(true)
        try {
            await setDailySpecial(vendorId, menu, activeItemId, endDate)
            setSelectedItemId('')
            setEndsAt('')
            setStatus('Daily special updated.')
        } catch (err) {
            setError(`Could not save daily special: ${err.message}`)
        } finally {
            setBusy(false)
        }
    }

    async function handleClear() {
        setError('')
        setStatus('')
        setBusy(true)
        try {
            await clearDailySpecial(vendorId, menu)
            setSelectedItemId('')
            setEndsAt('')
            setStatus('Daily special removed.')
        } catch (err) {
            setError(`Could not remove daily special: ${err.message}`)
        } finally {
            setBusy(false)
        }
    }

    return (
        <section className="card form" style={{ marginTop: '1rem' }}>
            <h3>Today’s special</h3>
            {currentSpecial ? (
                <p className="muted">
                    Current special: <strong>{currentSpecial.name}</strong>
                    {currentSpecial.specialEndsAt && ` (ends ${formatSpecialEnd(currentSpecial.specialEndsAt)})`}
                </p>
            ) : (
                <p className="muted">No daily special set yet.</p>
            )}

            {menu.length === 0 ? (
                <p className="muted">Add a menu item below first to set today’s special.</p>
            ) : (
                <form className="form" onSubmit={handleSave}>
                    <label htmlFor="special-item">Special item</label>
                    <select
                        id="special-item"
                        value={activeItemId}
                        onChange={(e) => setSelectedItemId(e.target.value)}
                    >
                        {menu.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.name} (RM {Number(item.price).toFixed(2)})
                            </option>
                        ))}
                    </select>

                    <label htmlFor="special-ends-at">Ends at</label>
                    <input
                        id="special-ends-at"
                        type="datetime-local"
                        value={activeEndsAt}
                        onChange={(e) => setEndsAt(e.target.value)}
                    />

                    {error && <p className="field-error" role="alert">{error}</p>}
                    {status && <p className="field-success" role="status">{status}</p>}

                    <div className="row">
                        <button type="submit" className="btn btn-small" disabled={busy}>
                            {busy ? 'Saving…' : 'Save special'}
                        </button>
                        {currentSpecial && (
                            <button
                                type="button"
                                className="link danger"
                                onClick={handleClear}
                                disabled={busy}
                            >
                                Remove special
                            </button>
                        )}
                    </div>
                </form>
            )}
        </section>
    )
}

export default SpecialManager
