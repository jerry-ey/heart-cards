import { useEffect } from 'react'
import { STORE_ID, loadEcwid } from '../../lib/ecwid'

const CONTAINER_ID = `my-store-${STORE_ID}`

export function EcwidStore() {
  useEffect(() => {
    let cancelled = false
    loadEcwid().then(() => {
      if (cancelled) return
      window.xProductBrowser?.(
        'categoriesPerRow=3',
        'views=grid(20,3) list(60) table(60)',
        'categoryView=grid',
        'searchView=list',
        `id=${CONTAINER_ID}`,
      )
    })
    return () => {
      cancelled = true
    }
  }, [])

  return <div id={CONTAINER_ID} className="min-h-96" />
}
