import { useEffect } from 'react'

export default function Toast({ msg, type = 'success', onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded shadow-lg text-white text-sm
        ${type === 'error' ? 'bg-red-500' : 'bg-green-500'}`}
    >
      {msg}
    </div>
  )
}