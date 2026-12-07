import { useContext } from 'react'
import VendorsContext from '../context/vendors-context.js'
import { useEffect, useState } from 'react'
import { subscribeToVendors, subscribeToMenu } from '../services/vendors.js'

export function useVendors() {
    const context = useContext(VendorsContext)
    const [vendors, setVendors] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [reloadKey, setReloadKey] = useState(0)

    if (!context) {
        throw new Error('useVendors must be used within a VendorsProvider')
    }

    useEffect(() => {
        setLoading(true)
        setError(null)
        const unsubscribe = subscribeToVendors(
            (data) => { setVendors(data); setLoading(false) },
            (err) => { setError(err.message); setLoading(false) },
        )
        return unsubscribe // stop listening when the component unmounts
    }, [reloadKey])

    return { vendors, loading, error, reload: () => setReloadKey((k) => k + 1) }
}

export default useVendors;