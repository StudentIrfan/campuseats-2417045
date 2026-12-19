import { useEffect, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router'
import VendorCard from '../components/VendorCard.jsx'
import SpecialBanner from '../components/SpecialBanner.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { useVendors } from '../hooks/useVendors.js'
import { useAuth } from '../hooks/useAuth.js'

function VendorSpecialCard({ vendor }) {
    const [menu, setMenu] = useState([])

    useEffect(() => {
        let active = true
        let unsubscribe = () => {}

        import('../services/vendors.js')
            .then(({ subscribeToMenu }) => {
                if (!active) return
                unsubscribe = subscribeToMenu(
                    vendor.id,
                    setMenu,
                    () => setMenu([]),
                )
            })
            .catch(() => {
                if (active) setMenu([])
            })

        return () => {
            active = false
            unsubscribe?.()
        }
    }, [vendor.id])

    const items = vendor.menu ?? menu
    const specialItem = items.find((item) => item.special === true)
    const specialEndsAt =
        specialItem?.specialEndsAt ??
        vendor.specialEndsAt ??
        vendor.dailySpecial?.endTime

    if (!specialItem || !specialEndsAt) {
        return null
    }

    return (
        <SpecialBanner
            item={specialItem}
            vendorName={vendor.name}
            specialEndsAt={specialEndsAt}
            to={`/vendor/${vendor.id}`}
        />
    )
}

function HomePage() {
    const { vendors, loading, error, reload } = useVendors()
    const { user, loading: authLoading } = useAuth()
    const location = useLocation()
    const [params, setParams] = useSearchParams()
    const showOnlySpecial = params.get('view') === 'special'
    const displayName = user?.displayName || user?.email

    return (
        <>
            <p className="muted">
                Browse IIUM campus food stalls, check today’s specials, and track your pickup order live.
            </p>

            <section id="today-special">
                <div className="row">
                    <h2 className="section-title">
                        {user ? `Today’s special for ${displayName}` : "Today's Specials"}
                    </h2>
                    {showOnlySpecial && (
                        <button
                            type="button"
                            className="btn btn-outline btn-small"
                            onClick={() => setParams({})}
                        >
                            Show all vendors
                        </button>
                    )}
                </div>

                {authLoading ? (
                    <div className="card row specials-card" aria-busy="true">
                        <p className="muted">Checking today’s special…</p>
                    </div>
                ) : user ? (
                    loading ? (
                        <Loading />
                    ) : (
                        <div className="grid">
                            {vendors.map((vendor) => (
                                <VendorSpecialCard
                                    key={vendor.id}
                                    vendor={vendor}
                                />
                            ))}
                        </div>
                    )
                ) : (
                    <div className="card row specials-card">
                        <p className="muted">Log in to see today’s special</p>
                        <Link
                            to="/login"
                            state={{ from: location.pathname + location.search }}
                            className="btn btn-small"
                        >
                            Log in
                        </Link>
                    </div>
                )}
            </section>

            {!showOnlySpecial && (
                <section>
                    <h2 className="section-title">Choose a vendor</h2>

                    {loading ? (
                        <Loading />
                    ) : error ? (
                        <ErrorMessage message={error} onRetry={reload} />
                    ) : vendors.length === 0 ? (
                        <p className="muted">No vendors are available right now.</p>
                    ) : (
                        <div className="vendor-grid">
                            {vendors.map((vendor) => (
                                <VendorCard
                                    key={vendor.id}
                                    vendor={vendor}
                                />
                            ))}
                        </div>
                    )}
                </section>
            )}
        </>
    )
}

export default HomePage
