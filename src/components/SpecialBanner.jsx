import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

function toEndMillis(specialEndsAt) {
    if (!specialEndsAt) return null
    if (typeof specialEndsAt.toMillis === 'function') {
        return specialEndsAt.toMillis()
    }
    if (specialEndsAt instanceof Date) {
        return specialEndsAt.getTime()
    }
    if (typeof specialEndsAt === 'number') {
        return specialEndsAt
    }
    if (typeof specialEndsAt === 'string') {
        const hhmm = /^(\d{1,2}):(\d{2})$/.exec(specialEndsAt)
        if (hhmm) {
            const end = new Date()
            end.setHours(Number(hhmm[1]), Number(hhmm[2]), 0, 0)
            return end.getTime()
        }
        const parsed = Date.parse(specialEndsAt)
        return Number.isNaN(parsed) ? null : parsed
    }
    return null
}

function formatEndTime(endMs) {
    const end = new Date(endMs)
    const now = new Date()
    const sameDay =
        end.getFullYear() === now.getFullYear() &&
        end.getMonth() === now.getMonth() &&
        end.getDate() === now.getDate()

    if (sameDay) {
        return end.toLocaleTimeString([], {
            hour: 'numeric',
            minute: '2-digit',
        })
    }

    return end.toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    })
}

function formatCountdown(remainingMs) {
    const totalSeconds = Math.floor(remainingMs / 1000)
    const days = Math.floor(totalSeconds / 86400)
    const hours = Math.floor((totalSeconds % 86400) / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60

    const time = [hours, minutes, seconds]
        .map((value) => String(value).padStart(2, '0'))
        .join(':')

    return days > 0 ? `${days}d ${time}` : time
}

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

    const remainingMs = Math.max(0, endMs - nowMs)
    const isExpired = remainingMs <= 0

    const countdownLabel = isExpired
        ? "Today's special has ended"
        : `Ends in ${formatCountdown(remainingMs)}`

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