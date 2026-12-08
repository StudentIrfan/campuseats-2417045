import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { formatEndTime, getSpecialCountdown, toEndMillis } from '../features.js'

function SpecialBanner({ item, vendorName, specialEndsAt, onAdd, to }) {
    const { user, loading } = useAuth()
    const location = useLocation()
    const endMs = toEndMillis(specialEndsAt)
    const [nowMs, setNowMs] = useState(() => Date.now())

    useEffect(() => {
        if (!user || endMs === null) return

        const intervalId = setInterval(() => {
            setNowMs(Date.now())
        }, 1000)

        return () => clearInterval(intervalId)
    }, [endMs, user])

    if (loading) {
        return null
    }

    if (!user) {
        return (
            <article className="card row daily-special">
                <p className="muted">Log in to see today’s special</p>
                <Link
                    to="/login"
                    state={{ from: location.pathname }}
                    className="btn btn-small"
                >
                    Log in
                </Link>
            </article>
        )
    }

    if (!item || endMs === null) {
        return <p className="muted">The daily special is not configured correctly.</p>
    }

    const { isExpired, label: countdownLabel } = getSpecialCountdown(specialEndsAt, nowMs)

    const bannerContent = (
        <>
            <div className="daily-special-top">
                <span className="tag">TODAY'S SPECIAL</span>
                <p
                    className={isExpired ? 'daily-special-countdown expired' : 'daily-special-countdown'}
                    role="timer"
                >
                    {countdownLabel}
                </p>
            </div>

            <div className="daily-special-content">
                <div className="thumb" aria-hidden="true">
                    {item.name.charAt(0)}
                </div>

                <div className="daily-special-details">
                    <h3>{item.name}</h3>
                    <p className="muted">From {vendorName}</p>
                    <p className="muted">Available until {formatEndTime(endMs)}</p>
                    <p className="muted">{item.description}</p>
                    <p className="price">RM {item.price.toFixed(2)}</p>

                    {onAdd && (
                        <button
                            type="button"
                            className="btn"
                            disabled={!item.available || isExpired}
                            onClick={() => onAdd(item)}
                        >
                            {!item.available
                                ? 'Sold out'
                                : isExpired
                                    ? 'Special ended'
                                    : 'Add special to cart'}
                        </button>
                    )}
                </div>
            </div>
        </>
    )

    if (to) {
        return (
            <Link to={to} className="card daily-special">
                {bannerContent}
            </Link>
        )
    }

    return (
        <article className="card daily-special">
            {bannerContent}
        </article>
    )
}

export default SpecialBanner