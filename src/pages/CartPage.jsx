import { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import CartItem from '../components/CartItem.jsx'
import CheckoutForm from '../components/CheckoutForm.jsx'
import useCart from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { placeOrders } from '../services/orders.js'

function CartPage() {
    const { cart, total, changeQty, removeFromCart, clearCart } = useCart()
    const { user } = useAuth()
    const navigate = useNavigate()
    const [error, setError] = useState('')

    async function handlePlaceOrder(details) {
        setError('')
        try {
            await placeOrders(user, cart, details)
            clearCart()
            navigate('/orders')
        } catch (err) {
            setError(`Could not place the order: ${err.message}`)
        }
    }

    if (cart.length === 0) {
        return (
            <main className="container">
                <section className="card">
                    <h2 className="section-title">Your Cart</h2>
                    <p className="muted">
                        Your cart is currently empty. Pick something from a menu first!
                    </p>
                    <Link to="/" className="btn">
                        Browse Menus
                    </Link>
                </section>
            </main>
        )
    }

    return (
        <main className="container">
            {error && <p className="field-error" role="alert">{error}</p>}
            <div className="cart-layout">
                <div className="card">
                    <ul className="cart-list">
                        {cart.map((line) => (
                            <CartItem key={line.item.id} line={line}
                                onChangeQty={changeQty} onRemove={removeFromCart} />
                        ))}
                    </ul>
                    <p className="cart-total">Total: RM {total.toFixed(2)}</p>
                </div>
                <CheckoutForm defaultName={user?.displayName ?? ''} onPlaceOrder={handlePlaceOrder} />
            </div>
        </main>
    )
}

export default CartPage