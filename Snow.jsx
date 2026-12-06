import { useEffect, useState } from 'react'

export default function Snow() {
  const [flakes, setFlakes] = useState([])

  useEffect(() => {
    const createFlakes = () => {
      const newFlakes = Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 0.8 + 0.4,
        duration: Math.random() * 8 + 6,
        delay: Math.random() * 5,
        char: ['❄', '❅', '❆', '•'][Math.floor(Math.random() * 4)]
      }))
      setFlakes(newFlakes)
    }
    createFlakes()
  }, [])

  return (
    <div className="snow-container">
      {flakes.map(flake => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            fontSize: `${flake.size}rem`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
          }}
        >
          {flake.char}
        </div>
      ))}
    </div>
  )
}
