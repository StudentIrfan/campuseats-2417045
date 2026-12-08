export function toEndMillis(specialEndsAt) {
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

export function formatEndTime(endMs) {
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

export function formatCountdown(remainingMs) {
    const safeMs = Math.max(0, remainingMs)
    const totalSeconds = Math.floor(safeMs / 1000)
    const days = Math.floor(totalSeconds / 86400)
    const hours = Math.floor((totalSeconds % 86400) / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60

    const time = [hours, minutes, seconds]
        .map((value) => String(value).padStart(2, '0'))
        .join(':')

    return days > 0 ? `${days}d ${time}` : time
}

export function getSpecialCountdown(specialEndsAt, nowMs = Date.now()) {
    const endMs = toEndMillis(specialEndsAt)
    if (endMs === null) {
        return {
            endMs: null,
            remainingMs: 0,
            isExpired: true,
            label: "Today's special has ended",
        }
    }

    const remainingMs = Math.max(0, endMs - nowMs)
    const isExpired = remainingMs <= 0
    const label = isExpired
        ? "Today's special has ended"
        : `Ends in ${formatCountdown(remainingMs)}`

    return { endMs, remainingMs, isExpired, label }
}
