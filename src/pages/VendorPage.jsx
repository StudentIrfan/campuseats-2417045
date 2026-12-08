import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import MenuList from '../components/MenuList.jsx'
import SpecialBanner from '../components/SpecialBanner.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import useCart from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'

function VendorPage() {
    const { id } = useParams()
    const { vendor, menu, loading, error } = useVendor(id)
    const { addToCart } = useCart()
    const { user, loading: authLoading } = useAuth()
    const displayName = user?.displayName || user?.email

    // Each cart line must know its vendor, so orders can be split per vendor.
    // Memoized so memo(MenuItemCard) keeps stable item references across cart updates.
    const items = useMemo(
        () => (vendor
            ? menu.map((item) => ({
                ...item,
                vendorId: vendor.id,
                vendorName: vendor.name,
                vendorOwnerUid: vendor.ownerUid ?? null,
            }))
            : []),
        [menu, vendor],
    )

    if (loading || authLoading) return <Loading />
    if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    if (!vendor) return <p>Vendor not found. <Link to="/">Back to vendors</Link></p>

    const specialItem = items.find((item) => item.special === true)
    const specialEndsAt =
        specialItem?.specialEndsAt ??
        vendor.specialEndsAt ??
        vendor.dailySpecial?.endTime

    return (
        <section>
            <p><Link to="/">← All vendors</Link></p>
            <h2 className="section-title">{vendor.name}</h2>
            <p className="muted">{vendor.location} · {vendor.openHours}</p>
            <span className={vendor.isOpen ? 'status open' : 'status closed'}>
                {vendor.isOpen ? 'Open now' : 'Closed'}
            </span>

            {specialItem && specialEndsAt && (
                <section>
                    <h2 className="section-title">
                        {user ? `Today’s special for ${displayName}` : "Today's Special"}
                    </h2>

                    <SpecialBanner
                        item={specialItem}
                        vendorName={vendor.name}
                        specialEndsAt={specialEndsAt}
                        onAdd={addToCart}
                    />
                </section>
            )}

            <h2 className="section-title">Menu: {vendor.name}</h2>
            <MenuList items={items} />
        </section>
    )
}

export default VendorPage