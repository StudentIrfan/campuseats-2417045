import { collection, doc, onSnapshot, Timestamp, writeBatch } from 'firebase/firestore'
import { db } from '../firebase.js'

function toTimestamp(value) {
    if (!value) return null
    if (value instanceof Timestamp) return value
    if (typeof value === 'string') {
        const hhmm = /^(\d{1,2}):(\d{2})$/.exec(value)
        if (hhmm) {
            const end = new Date()
            end.setHours(Number(hhmm[1]), Number(hhmm[2]), 0, 0)
            if (end.getTime() <= Date.now()) {
                end.setDate(end.getDate() + 1)
            }
            return Timestamp.fromDate(end)
        }
        const parsed = new Date(value)
        if (!Number.isNaN(parsed.getTime())) {
            return Timestamp.fromDate(parsed)
        }
    }
    return null
}

// Every subscribe function returns an unsubscribe function for useEffect cleanup.
export function subscribeToVendors(onData, onError) {
    return onSnapshot(
        collection(db, 'vendors'),
        (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
        onError,
    )
}

export function subscribeToVendor(vendorId, onData, onError) {
    return onSnapshot(
        doc(db, 'vendors', vendorId),
        (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
        onError,
    )
}

// Menus are a subcollection: vendors/{vendorId}/menu/{itemId}
export function subscribeToMenu(vendorId, onData, onError) {
    return onSnapshot(
        collection(db, 'vendors', vendorId, 'menu'),
        (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, vendorId, ...d.data() }))),
        onError,
    )
}

// One-off: copy public/api/vendors.json into Firestore. A batch writes all or nothing.
export async function seedDemoData(vendors) {
    const batch = writeBatch(db)
    for (const { menu, id, ...vendor } of vendors) {
        batch.set(doc(db, 'vendors', id), vendor)
        for (const { id: itemId, specialEndsAt, ...item } of menu) {
            const endsAt = toTimestamp(specialEndsAt)
            const docData = endsAt ? { ...item, specialEndsAt: endsAt } : item
            batch.set(doc(db, 'vendors', id, 'menu', itemId), docData)
        }
    }
    await batch.commit()
}