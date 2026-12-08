import {
    collection, doc, onSnapshot, query, where, addDoc, setDoc, updateDoc,
    deleteDoc, deleteField, writeBatch, serverTimestamp, Timestamp,
} from 'firebase/firestore'
import { db } from '../firebase.js'

const list = (s) => s.docs.map((d) => ({ id: d.id, ...d.data() }))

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

// Students only see approved stalls (and the rules only allow that query).
export function subscribeToVendors(onData, onError) {
    const q = query(collection(db, 'vendors'), where('approved', '==', true))
    return onSnapshot(q, (s) => onData(list(s)), onError)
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

export function subscribeToMyVendor(uid, onData, onError) {
    const q = query(collection(db, 'vendors'), where('ownerUid', '==', uid))
    return onSnapshot(q, (s) => onData(list(s)[0] ?? null), onError)
}

export function subscribeToPendingVendors(onData, onError) {
    const q = query(collection(db, 'vendors'), where('approved', '==', false))
    return onSnapshot(q, (s) => onData(list(s)), onError)
}

export function applyAsVendor(user, { name, location, openHours }) {
    return addDoc(collection(db, 'vendors'), {
        name, location, openHours, isOpen: false,
        approved: false, ownerUid: user.uid, createdAt: serverTimestamp(),
    })
}

// Approve the stall AND make its owner a vendor: both or neither.
export async function approveVendor(vendor) {
    const batch = writeBatch(db)
    batch.update(doc(db, 'vendors', vendor.id), { approved: true })
    batch.update(doc(db, 'users', vendor.ownerUid), { role: 'vendor' })
    await batch.commit()
}

export const setVendorOpen = (vendorId, isOpen) => updateDoc(doc(db, 'vendors', vendorId), { isOpen })

export async function addMenuItem(vendorId, item) {
    const ref = doc(collection(db, 'vendors', vendorId, 'menu'))
    await setDoc(ref, { ...item, photoUrl: item.photoUrl || null, available: true })
}

export const setItemAvailable = (vendorId, itemId, available) =>
    updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), { available })

export const deleteMenuItem = (vendorId, itemId) => deleteDoc(doc(db, 'vendors', vendorId, 'menu', itemId))

export async function setDailySpecial(vendorId, menu, itemId, endsAt) {
    const batch = writeBatch(db)
    for (const item of menu) {
        if (item.id !== itemId && (item.special || item.specialEndsAt)) {
            batch.update(doc(db, 'vendors', vendorId, 'menu', item.id), {
                special: false,
                specialEndsAt: deleteField(),
            })
        }
    }
    batch.update(doc(db, 'vendors', vendorId, 'menu', itemId), {
        special: true,
        specialEndsAt: Timestamp.fromDate(endsAt),
    })
    await batch.commit()
}

export async function clearDailySpecial(vendorId, menu) {
    const batch = writeBatch(db)
    for (const item of menu) {
        if (item.special || item.specialEndsAt) {
            batch.update(doc(db, 'vendors', vendorId, 'menu', item.id), {
                special: false,
                specialEndsAt: deleteField(),
            })
        }
    }
    await batch.commit()
}

// One-off: copy public/api/vendors.json into Firestore. A batch writes all or nothing.
export async function seedDemoData(vendors) {
    const batch = writeBatch(db)
    for (const { menu, id, ...vendor } of vendors) {
        batch.set(doc(db, 'vendors', id), { ...vendor, approved: true, ownerUid: null })
        for (const { id: itemId, specialEndsAt, ...item } of menu) {
            const endsAt = toTimestamp(specialEndsAt)
            const docData = endsAt ? { ...item, specialEndsAt: endsAt } : item
            batch.set(doc(db, 'vendors', id, 'menu', itemId), docData)
        }
    }
    await batch.commit()
}