import { useEffect, useRef } from 'react'
import { services } from '../data/content'

export default function ServicesIndex() {
  const indexRef = useRef<HTMLDivElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const index = indexRef.current
    const preview = previewRef.current
    const img = imgRef.current
    if (!index || !preview || !img) return
    if (!window.matchMedia('(hover:hover) and (min-width:900px)').matches) return

    // Aperçu qui suit le curseur avec une inertie douce.
    let px = 0
    let py = 0
    let tx = 0
    let ty = 0
    let raf: number | null = null

    const loop = () => {
      px += (tx - px) * 0.13
      py += (ty - py) * 0.13
      preview.style.left = `${px}px`
      preview.style.top = `${py}px`
      raf =
        Math.abs(tx - px) > 0.3 || Math.abs(ty - py) > 0.3
          ? requestAnimationFrame(loop)
          : null
    }

    const onMove = (e: PointerEvent) => {
      tx = Math.min(e.clientX + 28, window.innerWidth - preview.offsetWidth - 20)
      ty = e.clientY - preview.offsetHeight / 2
      if (!raf) raf = requestAnimationFrame(loop)
    }

    const onLeave = () => preview.classList.remove('on')

    index.addEventListener('pointermove', onMove, { passive: true })
    index.addEventListener('pointerleave', onLeave)

    return () => {
      index.removeEventListener('pointermove', onMove)
      index.removeEventListener('pointerleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const showPreview = (src: string) => {
    const preview = previewRef.current
    const img = imgRef.current
    if (!preview || !img) return
    img.src = src
    preview.classList.add('on')
  }

  return (
    <div className="svc-index" id="svcIndex" ref={indexRef}>
      {services.map((service) => (
        <a
          key={service.name}
          className="svc-row reveal"
          href="#contact"
          onPointerEnter={() => showPreview(service.img)}
        >
          <span className="svc-name">{service.name}</span>
          <span className="svc-desc">{service.desc}</span>
        </a>
      ))}
      <div className="svc-preview" aria-hidden="true" ref={previewRef}>
        <img alt="" ref={imgRef} />
      </div>
    </div>
  )
}
