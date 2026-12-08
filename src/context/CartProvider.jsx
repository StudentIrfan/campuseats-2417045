import { useCallback, useMemo } from 'react'
import CartContext from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

// Ignore legacy cart items saved before Firestore added vendorId/vendorName.
const hasVendor = (line) => Boolean(line?.item?.vendorId && line?.item?.vendorName)

export function CartProvider({ children }) {
    const [storedCart, setStoredCart] = useLocalStorage('campuseats-cart', [])
    const cart = useMemo(() => storedCart.filter(hasVendor), [storedCart])

    // useCallback: the SAME function every render, so memo(MenuItemCard) can skip work.
    const addToCart = useCallback((item) => {
        setStoredCart((prev) => {
            const valid = prev.filter(hasVendor)
            const existing = valid.find((line) => line.item.id === item.id)
            if (existing) {
                return valid.map((line) =>
                    line.item.id === item.id ? { ...line, item, qty: line.qty + 1 } : line
                )
            }
            return [...valid, { item, qty: 1 }]
        })
    }, [setStoredCart])

    const changeQty = useCallback((itemId, delta) => {
        setStoredCart((prev) =>
            prev
                .filter(hasVendor)
                .map((line) => (line.item.id === itemId ? { ...line, qty: line.qty + delta } : line))
                .filter((line) => line.qty > 0)
        )
    }, [setStoredCart])

    const removeFromCart = useCallback((itemId) => {
        setStoredCart((prev) => prev.filter(hasVendor).filter((line) => line.item.id !== itemId))
    }, [setStoredCart])

    const clearCart = useCallback(() => {
        setStoredCart([])
    }, [setStoredCart])

    // useMemo: a new value object only when the cart changes.
    const value = useMemo(() => {
        const count = cart.reduce((sum, line) => sum + line.qty, 0)
        const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)
        return { cart, count, total, addToCart, changeQty, removeFromCart, clearCart }
    }, [cart, addToCart, changeQty, removeFromCart, clearCart])

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider