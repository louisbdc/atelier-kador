import { useEffect, useRef, useState } from 'react'
import { testimonials } from '../data/content'

export default function Testimonial() {
  const [index, setIndex] = useState(0)
  const [fading, setFading] = useState(false)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || testimonials.length < 2) return

    const interval = window.setInterval(() => {
      setFading(true)
      const swap = window.setTimeout(() => {
        setIndex((i) => (i + 1) % testimonials.length)
        setFading(false)
      }, 750)
      timers.current.push(swap)
    }, 7000)

    return () => {
      window.clearInterval(interval)
      timers.current.forEach(window.clearTimeout)
    }
  }, [])

  const current = testimonials[index]

  return (
    <figure className={`temoin reveal${fading ? ' fading' : ''}`} id="temoin">
      <blockquote>
        <p>{current.quote}</p>
      </blockquote>
      <figcaption>
        <span>{current.who}</span>
      </figcaption>
    </figure>
  )
}
