import { Link } from 'react-router'
import { useMyOrders } from '../hooks/useMyOrders.js'
import OrderStatus from '../components/OrderStatus.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import OrderActions from '../components/OrderActions.jsx'

function OrdersPage() {
    const { orders, loading, error } = useMyOrders()

    let content

    if (loading) {
        content = <Loading />
    } else if (error) {
        content = <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    } else if (orders.length === 0) {
        content = (
            <section className="card">
                <h3>No orders yet</h3>
                <p className="muted">You haven't placed any orders yet.</p>
                <Link to="/" className="btn">Browse menus</Link>
            </section>
        )
    } else {
        content = (
            <ul className="order-list">
                {orders.map((order) => (
                    <li key={order.id} className="card">
                        <p className="cart-name">{order.vendorName} · pickup {order.pickupTime}</p>
                        <p className="muted">{order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}</p>
                        <p className="muted">Placed {order.createdAt ? order.createdAt.toDate().toLocaleString('en-MY') : 'just now'}</p>
                        <p className="price">RM {order.total.toFixed(2)}</p>
                        <OrderStatus status={order.status} />
                        {order.status === 'Received' && <OrderActions order={order} />}
                    </li>
                ))}
            </ul>
        )
    }

    return (
        <section>
            <h2 className="section-title">Order History</h2>
            {content}
        </section>
    )
}

export default OrdersPage