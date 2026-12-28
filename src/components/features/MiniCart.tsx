import { useEffect, useState, type MouseEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { loadEcwid } from '../../lib/ecwid'

const CONTAINER_ID = 'ecwid-minicart'
const CART_HASH = '#!/~/cart'

export function MiniCart() {
  const [count, setCount] = useState(0)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const onProducts = pathname === '/products'

  useEffect(() => {
    let cancelled = false
    loadEcwid().then(() => {
      if (cancelled) return
      window.xMinicart?.('style=', 'layout=Mini', `id=${CONTAINER_ID}`)
      window.Ecwid?.OnAPILoaded.add(() => {
        window.Ecwid?.Cart.get((cart) => !cancelled && setCount(cart.productsQuantity))
        window.Ecwid?.OnCartChanged.add((cart) => !cancelled && setCount(cart.productsQuantity))
      })
    })
    return () => {
      cancelled = true
    }
  }, [])

  // The cart lives inside the store, so open it on the products page from anywhere else.
  const openCart = (e: MouseEvent) => {
    if (onProducts || !(e.target as HTMLElement).closest('a')) return
    e.preventDefault()
    navigate(`/products${CART_HASH}`)
  }

  const visible = onProducts || count > 0
  return (
    <div
      id={CONTAINER_ID}
      aria-label="Shopping cart"
      hidden={!visible}
      onClickCapture={openCart}
      className="min-w-12"
    />
  )
}
