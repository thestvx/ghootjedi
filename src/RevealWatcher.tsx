import { useEffect } from "react"

type Cleanup = () => void

function getTransformX(element: HTMLElement): number {
  const transform = window.getComputedStyle(element).transform
  if (!transform || transform === "none") return 0
  const match = transform.match(/matrix\(([^)]+)\)/)
  if (!match) return 0
  const values = match[1].split(",").map((value) => Number.parseFloat(value.trim()))
  return Number.isFinite(values[4]) ? values[4] : 0
}

export default function RevealWatcher() {
  useEffect(() => {
    const cleanups: Cleanup[] = []
    const timers: number[] = []
    const body = document.body
    const root = document.documentElement
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const later = (callback: () => void, delay: number) => {
      const id = window.setTimeout(callback, delay)
      timers.push(id)
      return id
    }

    const app = document.querySelector<HTMLElement>("[data-bordo-app]")
    const shell = document.querySelector<HTMLElement>("[data-site-shell]")

    if (app && shell) {
      const fit = () => {
        const scale = Math.min(1, window.innerWidth / 1440)
        shell.style.transformOrigin = "top left"
        shell.style.transform = `scale(${scale})`
        app.style.width = `${1440 * scale}px`
        app.style.height = `${shell.scrollHeight * scale}px`
      }
      fit()
      window.addEventListener("resize", fit)
      cleanups.push(() => window.removeEventListener("resize", fit))
    }

    const revealElements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))

    const startReveals = () => {
      if (reduced || !("IntersectionObserver" in window)) {
        revealElements.forEach((element) => {
          element.dataset.in = "true"
        })
        return
      }
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            const element = entry.target as HTMLElement
            element.dataset.in = "true"
            observer.unobserve(element)
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      )
      revealElements.forEach((element) => observer.observe(element))
      cleanups.push(() => observer.disconnect())
    }

    const heroTitle = document.querySelector<HTMLElement>("[data-hero-title]")
    if (heroTitle) {
      const script = heroTitle.querySelector<HTMLElement>("[data-hero-script]")
      const letters = heroTitle.querySelector<HTMLElement>("[data-hero-letters]")
      const scriptText = script?.textContent?.trim() ?? ""
      const titleText = letters?.textContent?.trim() ?? ""
      heroTitle.setAttribute("aria-label", `${scriptText} ${titleText}`.trim())
      letters?.querySelectorAll<HTMLElement>("span").forEach((span, index) => {
        span.style.setProperty("--letter-index", String(index))
      })
    }

    let started = false
    const startPage = () => {
      if (started) return
      started = true
      body.dataset.preloaderDone = "true"
      root.dataset.preloaderDone = "true"
      if (heroTitle) heroTitle.dataset.heroReady = "true"
      startReveals()
    }

    const preloader = document.querySelector<HTMLElement>("[data-preloader]")
    if (!preloader || reduced) {
      preloader?.remove()
      startPage()
    } else {
      const began = performance.now()
      const finish = () => {
        later(() => {
          preloader.dataset.done = "true"
          startPage()
          later(() => preloader.remove(), 1100)
        }, Math.max(0, 900 - (performance.now() - began)))
      }
      if (document.readyState === "complete") {
        finish()
      } else {
        window.addEventListener("load", finish, { once: true })
        cleanups.push(() => window.removeEventListener("load", finish))
      }
    }

    const marquee = document.querySelector<HTMLElement>("[data-marquee]")
    if (marquee && !reduced && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            marquee.dataset.marqueeRunning = entry.isIntersecting ? "true" : "false"
          }
        },
        { threshold: 0 },
      )
      observer.observe(marquee)
      cleanups.push(() => observer.disconnect())
    }

    const header = document.querySelector<HTMLElement>("[data-site-header]")
    const menuToggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]")
    const menuDrawer = document.querySelector<HTMLElement>("[data-menu-drawer]")

    if (header && menuToggle && menuDrawer) {
      const setMenu = (open: boolean) => {
        header.dataset.menuOpen = open ? "true" : "false"
        menuToggle.setAttribute("aria-expanded", String(open))
        body.style.overflow = open ? "hidden" : ""
      }
      const onToggle = (event: MouseEvent) => {
        event.stopPropagation()
        setMenu(header.dataset.menuOpen !== "true")
      }
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") setMenu(false)
      }
      const onDrawerClick = () => setMenu(false)
      menuToggle.addEventListener("click", onToggle)
      document.addEventListener("keydown", onKeyDown)
      menuDrawer.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
        link.addEventListener("click", onDrawerClick)
      })
      cleanups.push(() => {
        menuToggle.removeEventListener("click", onToggle)
        document.removeEventListener("keydown", onKeyDown)
        menuDrawer.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
          link.removeEventListener("click", onDrawerClick)
        })
        body.style.overflow = ""
      })
    }

    const rail = document.querySelector<HTMLElement>("[data-review-rail]")
    const track = document.querySelector<HTMLElement>("[data-review-track]")
    if (rail && track) {
      const step = 463.99
      const base = getTransformX(rail)
      const counts = Array.from(document.querySelectorAll<HTMLElement>("[data-review-count]"))
      let index = 0

      const render = (animate: boolean) => {
        rail.style.transition = animate && !reduced ? "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)" : "none"
        rail.style.transform = `translate3d(${base - index * step}px, 0, 0)`
        counts.forEach((count) => {
          count.innerHTML = `<b>${String(index + 1).padStart(2, "0")}</b> / 04`
        })
      }

      const move = (delta: number) => {
        index = Math.min(3, Math.max(0, index + delta))
        render(true)
      }

      const prevButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-review-prev]"))
      const nextButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-review-next]"))
      const onPrev = (event: MouseEvent) => {
        event.preventDefault()
        event.stopPropagation()
        move(-1)
      }
      const onNext = (event: MouseEvent) => {
        event.preventDefault()
        event.stopPropagation()
        move(1)
      }
      prevButtons.forEach((button) => button.addEventListener("click", onPrev))
      nextButtons.forEach((button) => button.addEventListener("click", onNext))

      let dragging = false
      let startX = 0
      let startXPosition = base

      const onPointerDown = (event: PointerEvent) => {
        dragging = true
        startX = event.clientX
        startXPosition = base - index * step
        track.dataset.dragging = "true"
        track.setPointerCapture(event.pointerId)
        event.stopPropagation()
      }
      const onPointerMove = (event: PointerEvent) => {
        if (!dragging) return
        rail.style.transition = "none"
        rail.style.transform = `translate3d(${startXPosition + event.clientX - startX}px, 0, 0)`
      }
      const onPointerUp = (event: PointerEvent) => {
        if (!dragging) return
        dragging = false
        track.dataset.dragging = "false"
        if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId)
        const delta = event.clientX - startX
        if (Math.abs(delta) > 40) move(delta < 0 ? 1 : -1)
        else render(true)
      }
      const onClickCapture = (event: MouseEvent) => event.stopPropagation()

      track.addEventListener("pointerdown", onPointerDown)
      track.addEventListener("pointermove", onPointerMove)
      track.addEventListener("pointerup", onPointerUp)
      track.addEventListener("pointercancel", onPointerUp)
      track.addEventListener("click", onClickCapture, true)

      cleanups.push(() => {
        prevButtons.forEach((button) => button.removeEventListener("click", onPrev))
        nextButtons.forEach((button) => button.removeEventListener("click", onNext))
        track.removeEventListener("pointerdown", onPointerDown)
        track.removeEventListener("pointermove", onPointerMove)
        track.removeEventListener("pointerup", onPointerUp)
        track.removeEventListener("pointercancel", onPointerUp)
        track.removeEventListener("click", onClickCapture, true)
      })
    }

    const parallax = document.querySelector<HTMLElement>("[data-hero-parallax]")
    if (parallax && !reduced) {
      let ticking = false
      const update = () => {
        parallax.style.transform = `translate3d(0, ${Math.min(window.scrollY, 900) * 0.18}px, 0)`
        ticking = false
      }
      const onScroll = () => {
        if (ticking) return
        ticking = true
        window.requestAnimationFrame(update)
      }
      update()
      window.addEventListener("scroll", onScroll, { passive: true })
      cleanups.push(() => window.removeEventListener("scroll", onScroll))
    }

    const smokeHost = document.querySelector<HTMLElement>("[data-smoke-canvas]")
    if (smokeHost && !reduced) {
      const canvas = document.createElement("canvas")
      canvas.width = 1440
      canvas.height = 900
      canvas.setAttribute("aria-hidden", "true")
      smokeHost.replaceChildren(canvas)
      const context = canvas.getContext("2d")
      if (context) {
        type Particle = { x: number; y: number; vx: number; vy: number; life: number; size: number }
        const particles: Particle[] = []
        const onPointerMove = (event: PointerEvent) => {
          for (let i = 0; i < 2; i += 1) {
            particles.push({
              x: event.clientX + (Math.random() - 0.5) * 8,
              y: event.clientY + (Math.random() - 0.5) * 8,
              vx: (Math.random() - 0.5) * 0.7,
              vy: -0.25 - Math.random() * 0.55,
              life: 1,
              size: 10 + Math.random() * 18,
            })
          }
        }
        window.addEventListener("pointermove", onPointerMove, { passive: true })
        let frame = 0
        const draw = () => {
          context.clearRect(0, 0, canvas.width, canvas.height)
          for (let i = particles.length - 1; i >= 0; i -= 1) {
            const particle = particles[i]
            particle.x += particle.vx
            particle.y += particle.vy
            particle.life -= 0.012
            particle.size += 0.22
            if (particle.life <= 0) {
              particles.splice(i, 1)
              continue
            }
            context.beginPath()
            context.fillStyle = `rgba(224, 176, 112, ${particle.life * 0.09})`
            context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
            context.fill()
          }
          frame = window.requestAnimationFrame(draw)
        }
        draw()
        cleanups.push(() => {
          window.removeEventListener("pointermove", onPointerMove)
          window.cancelAnimationFrame(frame)
        })
      }
    }

    document.querySelectorAll<HTMLAnchorElement>('a[href^="./#"], a[href^="#"]').forEach((anchor) => {
      const onClick = (event: MouseEvent) => {
        const hash = anchor.getAttribute("href")?.split("#")[1]
        if (!hash) return
        const target = document.getElementById(hash)
        if (!target) return
        event.preventDefault()
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" })
        window.history.replaceState(null, "", `#${hash}`)
      }
      anchor.addEventListener("click", onClick)
      cleanups.push(() => anchor.removeEventListener("click", onClick))
    })

    return () => {
      timers.forEach((id) => window.clearTimeout(id))
      cleanups.forEach((cleanup) => cleanup())
    }
  }, [])

  return null
}
