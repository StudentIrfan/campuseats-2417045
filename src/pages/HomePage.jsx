import { Link, useLocation } from 'react-router'
import VendorCard from '../components/VendorCard.jsx'
import SpecialBanner from '../components/SpecialBanner.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { useVendors } from '../hooks/useVendors.js'
import { useAuth } from '../hooks/useAuth.js'

function HomePage() {
    const { vendors, loading, error, reload } = useVendors()
    const { user, loading: authLoading } = useAuth()
    const location = useLocation()
    const displayName = user?.displayName || user?.email

    const specialVendors = vendors.filter((vendor) => {
        const specialItem = vendor.menu.find((item) => item.special === true)
        return Boolean(specialItem && vendor.dailySpecial)
    })

    let content

    if (loading || authLoading) {
        content = <Loading />
    } else if (error) {
        content = <ErrorMessage message={error} onRetry={reload} />
    } else if (vendors.length === 0) {
        content = <p className="muted">No vendors are available right now.</p>
    } else {
        content = (
            <>
                {specialVendors.length > 0 && (
                    <section>
                        <h2 className="section-title">
                            {user ? `Today’s special for ${displayName}` : "Today's Specials"}
                        </h2>

                        {user ? (
                            <div className="grid">
                                {specialVendors.map((vendor) => {
                                    const specialItem = vendor.menu.find(
                                        (item) => item.special === true
                                    )

                                    return (
                                        <SpecialBanner
                                            key={vendor.id}
                                            item={specialItem}
                                            vendorName={vendor.name}
                                            endTime={vendor.dailySpecial.endTime}
                                            to={`/vendor/${vendor.id}`}
                                        />
                                    )
                                })}
                            </div>
                        ) : (
                            <div className="card row">
                                <p className="muted">Log in to see today’s special</p>
                                <Link
                                    to="/login"
                                    state={{ from: location.pathname }}
                                    className="btn btn-small"
                                >
                                    Log in
                                </Link>
                            </div>
                        )}
                    </section>
                )}

                <section>
                    <h2 className="section-title">Choose a vendor</h2>

                    <div className="vendor-grid">
                        {vendors.map((vendor) => (
                            <VendorCard
                                key={vendor.id}
                                vendor={vendor}
                            />
                        ))}
                    </div>
                </section>
            </>
        )
    }

    return (
        <main className="container">
            {content}
        </main>
    )
}

export default HomePage