export const STORE_ID = '12880354'
const SCRIPT_SRC = `https://app.ecwid.com/script.js?${STORE_ID}&data_platform=code&data_date=2026-12-27`

declare global {
  interface Window {
    xProductBrowser?: (...args: string[]) => void
    xMinicart?: (...args: string[]) => void
    Ecwid?: {
      OnAPILoaded: { add: (cb: () => void) => void }
      OnCartChanged: { add: (cb: (cart: { productsQuantity: number }) => void) => void }
      Cart: { get: (cb: (cart: { productsQuantity: number }) => void) => void }
    }
  }
}

let loading: Promise<void> | undefined

export function loadEcwid(): Promise<void> {
  if (window.xProductBrowser) return Promise.resolve()
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SCRIPT_SRC
    script.charset = 'utf-8'
    script.dataset.cfasync = 'false'
    script.onload = () => resolve()
    script.onerror = () => {
      loading = undefined
      reject(new Error('Failed to load Ecwid'))
    }
    document.body.appendChild(script)
  })
  return loading
}
