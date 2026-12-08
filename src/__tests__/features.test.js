import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { getSpecialCountdown } from '../features.js'

describe('getSpecialCountdown', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date('2026-12-08T12:00:00Z'))
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('formats 2 h 5 min remaining accurately', () => {
        const endsAt = new Date('2026-12-08T14:05:00Z')
        const result = getSpecialCountdown(endsAt)

        expect(result.isExpired).toBe(false)
        expect(result.label).toBe('Ends in 02:05:00')
    })

    it('formats under 1 min remaining accurately', () => {
        const endsAt = new Date('2026-12-08T12:00:45Z')
        const result = getSpecialCountdown(endsAt)

        expect(result.isExpired).toBe(false)
        expect(result.label).toBe('Ends in 00:00:45')
    })

    it('reports when the daily special has already ended', () => {
        const endsAt = new Date('2026-12-08T11:30:00Z')
        const result = getSpecialCountdown(endsAt)

        expect(result.isExpired).toBe(true)
        expect(result.remainingMs).toBe(0)
        expect(result.label).toBe("Today's special has ended")
    })

    it('supports Firestore-style Timestamp objects with toMillis()', () => {
        const firestoreTimestamp = {
            toMillis: () => Date.parse('2026-12-08T14:05:30Z'),
        }
        const result = getSpecialCountdown(firestoreTimestamp)

        expect(result.isExpired).toBe(false)
        expect(result.label).toBe('Ends in 02:05:30')
    })
})
