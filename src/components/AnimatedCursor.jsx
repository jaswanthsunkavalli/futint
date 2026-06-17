import { useEffect, useState } from 'react'

export default function AnimatedCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [active, setActive] = useState(false)

  useEffect(() => {
    const moveCursor = (event) => {
      setPosition({ x: event.clientX, y: event.clientY })
    }
    const downCursor = () => setActive(true)
    const upCursor = () => setActive(false)

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mousedown', downCursor)
    window.addEventListener('mouseup', upCursor)
    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mousedown', downCursor)
      window.removeEventListener('mouseup', upCursor)
    }
  }, [])

  return (
    <div
      className={`cursor-dot ${active ? 'active' : ''}`}
      style={{ left: position.x, top: position.y }}
      aria-hidden="true"
    />
  )
}
