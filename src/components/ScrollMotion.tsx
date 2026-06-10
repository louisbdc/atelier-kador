import { useEffect } from 'react'

// Moteur d'animation de la page.
// Desktop : GSAP (reveals, parallax, étapes pinnées, scrollytelling) chargé à la demande.
// Mobile / mouvement réduit : aucune animation lourde, GSAP n'est même pas téléchargé.
export default function ScrollMotion() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobile = window.matchMedia('(max-width: 900px)').matches
    const body = document.body
    body.classList.remove('no-gsap')

    const cleanups: Array<() => void> = []

    // HERO — reflet réactif au pointeur (desktop uniquement).
    const heroKd = document.getElementById('heroKd')
    if (heroKd && !reduce && !mobile) {
      const onPointer = (e: PointerEvent) => {
        const r = heroKd.getBoundingClientRect()
        const x = ((e.clientX - r.left) / r.width) * 100
        heroKd.style.setProperty('--bp', `${38 + (x - 50) * 0.16}%`)
      }
      heroKd.addEventListener('pointermove', onPointer, { passive: true })
      cleanups.push(() => heroKd.removeEventListener('pointermove', onPointer))
    }

    // Mode léger : mobile ou mouvement réduit → tout visible, pas de GSAP.
    if (reduce || mobile) {
      document.querySelector('.story')?.classList.add('static')
      document.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
        el.style.opacity = '1'
        el.style.transform = 'none'
      })
      document
        .querySelectorAll<HTMLElement>('.hero .rise > span')
        .forEach((s) => (s.style.transform = 'none'))
      return () => cleanups.forEach((fn) => fn())
    }

    // Desktop : chargement dynamique de GSAP + ScrollTrigger.
    let active = true
    let ctx: { revert: () => void } | undefined

    ;(async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])
      if (!active) return
      gsap.registerPlugin(ScrollTrigger)

      // PARALLAX manuel sur les médias marqués [data-parallax].
      const pEls = [...document.querySelectorAll<HTMLElement>('[data-parallax]')].map(
        (el) => ({
          node: (el.querySelector('img') as HTMLElement) || el,
          amt: parseFloat(el.dataset.parallax || '') || 0.08,
        })
      )
      let ticking = false
      const parallax = () => {
        const vh = window.innerHeight
        for (const { node, amt } of pEls) {
          const r = node.getBoundingClientRect()
          const center = r.top + r.height / 2
          const off = (center - vh / 2) / vh
          const y = -off * amt * 200
          node.style.transform = `translate3d(0,${y.toFixed(1)}px,0) scale(1.14)`
        }
        ticking = false
      }
      const reqParallax = () => {
        if (!ticking) {
          ticking = true
          requestAnimationFrame(parallax)
        }
      }
      if (pEls.length) {
        parallax()
        window.addEventListener('scroll', reqParallax, { passive: true })
        window.addEventListener('resize', reqParallax)
        cleanups.push(() => {
          window.removeEventListener('scroll', reqParallax)
          window.removeEventListener('resize', reqParallax)
        })
      }

      ctx = gsap.context(() => {
        // Hero — les lettres de la marque montent depuis un clip.
        gsap.from('.hero .rise > span', {
          yPercent: 120,
          duration: 1.35,
          ease: 'expo.out',
          stagger: 0.14,
          delay: 0.2,
        })

        // Révélations génériques au scroll.
        gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          })
        })

        // Titres-messages — léger tirage de l'espacement.
        gsap.utils.toArray<HTMLElement>('.feature-body h2').forEach((h) => {
          gsap.from(h, {
            scrollTrigger: { trigger: h, start: 'top 85%' },
            letterSpacing: '0.06em',
            opacity: 0,
            y: 26,
            duration: 1.1,
            ease: 'power3.out',
          })
        })

        // « 7 étapes » — défilement horizontal pinné.
        const track = document.getElementById('stepsTrack')
        const stepsPin = document.querySelector<HTMLElement>('.steps-pin')
        if (track && stepsPin) {
          const getDist = () =>
            Math.max(0, track.scrollWidth - window.innerWidth + 56)
          gsap.to(track, {
            x: () => -getDist(),
            ease: 'none',
            scrollTrigger: {
              trigger: '.steps',
              start: 'top top',
              end: () => `+=${getDist()}`,
              scrub: 1,
              pin: stepsPin,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })
        }

        // Histoire — scrollytelling pinné, une phrase à la fois.
        const story = document.querySelector<HTMLElement>('.story')
        const lines = gsap.utils.toArray<HTMLElement>('.story-line')
        if (story && lines.length) {
          gsap.set(lines, { autoAlpha: 0, y: 80, filter: 'blur(18px)' })
          const cue = story.querySelector<HTMLElement>('.story-cue')
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: story,
              start: 'top top',
              end: () =>
                `+=${Math.round(lines.length * 0.92 * window.innerHeight)}`,
              scrub: 0.6,
              pin: '.story-stage',
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (cue)
                  cue.style.setProperty('--p', `${(self.progress * 100).toFixed(1)}%`)
              },
            },
          })
          lines.forEach((ln, i) => {
            tl.to(ln, {
              autoAlpha: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.5,
              ease: 'power2.out',
            })
            if (i < lines.length - 1)
              tl.to(
                ln,
                {
                  autoAlpha: 0,
                  y: -80,
                  filter: 'blur(18px)',
                  duration: 0.5,
                  ease: 'power2.in',
                },
                '+=0.55'
              )
          })
        }
      })

      // Recale la mise en page une fois les images/fonts arrivées.
      const refresh = () => ScrollTrigger.refresh()
      window.addEventListener('load', refresh)
      cleanups.push(() => window.removeEventListener('load', refresh))
      document.querySelectorAll('img').forEach((img) => {
        if (!img.complete) img.addEventListener('load', refresh, { once: true })
      })
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh)
    })()

    cleanups.push(() => {
      active = false
      ctx?.revert()
    })

    return () => cleanups.forEach((fn) => fn())
  }, [])

  return null
}
