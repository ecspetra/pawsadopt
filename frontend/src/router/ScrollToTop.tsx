import { useEffect } from 'react'
import { useLocation } from 'react-router'

// BrowserRouter keeps the scroll position between pages, so reset it on every path change
const ScrollToTop = () => {
    const { pathname } = useLocation()

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }, [pathname])

    return null
}

export default ScrollToTop
