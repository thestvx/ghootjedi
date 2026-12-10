(() => {
  const galleryPhotos = [
    "/gallery/gallery-01.jpg",
    "/gallery/IMG_E7224.JPG.jpeg",
    "/gallery/gallery-02.jpg",
    "/gallery/IMG_E7225.JPG.jpeg",
    "/gallery/gallery-03.jpg",
    "/gallery/IMG_E7226.JPG.jpeg",
    "/gallery/gallery-04.jpg",
    "/gallery/IMG_E7227.JPG.jpeg",
    "/gallery/gallery-01.jpg",
    "/gallery/gallery-03.jpg",
  ]

  const oldBrandMark = "KkESFZUbKJT92mQdLmnSA5bmffQ.png"
  let appliedPath = ""
  let scheduled = false

  const currentPath = () => {
    const path = decodeURIComponent(window.location.pathname).replace(/\/+$/, "")
    return path || "/"
  }

  const setImageSource = (image, source, alt) => {
    if (image.getAttribute("src") !== source) image.setAttribute("src", source)
    image.removeAttribute("srcset")
    image.removeAttribute("sizes")
    if (alt) image.alt = alt
  }

  const replaceLeafText = (root, replacements) => {
    const leaves = root.querySelectorAll("p, span, h1, h2, h3, h4, label, div")
    for (const element of leaves) {
      if (element.children.length) continue
      const text = element.textContent.replace(/\s+/g, " ").trim()
      if (Object.prototype.hasOwnProperty.call(replacements, text)) {
        element.textContent = replacements[text]
      }
    }
  }

  const replaceBrandMarks = (root) => {
    for (const image of root.querySelectorAll(`img[src*="${oldBrandMark}"]`)) {
      setImageSource(image, "/minilogo03.png", "Ghoot Jedi")
    }
  }

  const enhanceGallery = (main) => {
    const hero = main.querySelector('[data-framer-name="Gallery hero"]')
    const grid = main.querySelector('[data-framer-name="Gallery grid"]')
    if (!hero || !grid) return false
    if (grid.dataset.ghootGalleryEnhanced === "true") return true

    const photos = Array.from(grid.querySelectorAll("img")).filter((image) => {
      const source = image.getAttribute("src") || ""
      return /framerusercontent\.com\/images\/.*\.(?:jpe?g)(?:[?#]|$)/i.test(source)
    })
    if (photos.length < 8) return false

    const heroPhoto = hero.querySelector("img")
    if (heroPhoto) {
      setImageSource(heroPhoto, "/gallery/gallery-03.jpg", "Palm oasis and desert path in Oued Souf")
    }

    photos.forEach((image, index) => {
      setImageSource(image, galleryPhotos[index % galleryPhotos.length], `Ghoot Jedi desert photo ${index + 1}`)
    })

    replaceBrandMarks(main)
    replaceLeafText(main, {
      "MAYFAIR · LONDON": "OUED SOUF · ALGERIA",
    })
    document.title = "Gallery | Ghoot Jedi, Oued Souf, Algeria"
    grid.dataset.ghootGalleryEnhanced = "true"
    return true
  }

  const enhanceReservations = (main) => {
    const hero = main.querySelector('[data-framer-name="Reservations hero"]')
    const inquiry = main.querySelector('[data-framer-name="Inquiry"]')
    if (!hero || !inquiry) return false
    if (main.dataset.ghootReservationsEnhanced === "true") return true

    const heroPhoto = hero.querySelector("img")
    if (heroPhoto) {
      setImageSource(heroPhoto, "/desert/desert-03.jpg", "Sunset over the Sahara near Oued Souf")
    }

    const supportingPhoto = Array.from(main.querySelectorAll("img")).find((image) => {
      const source = image.getAttribute("src") || ""
      return source.includes("7SJukYKWFJuRzYOwHD250RfqILg.jpg")
    })
    if (supportingPhoto) {
      setImageSource(supportingPhoto, "/desert/desert-18.jpg", "Camel caravan in the Sahara")
    }

    replaceBrandMarks(main)
    replaceLeafText(main, {
      "Choose a date, your group size, and the experience you are interested in. We will confirm your visit details by email.":
        "Choose your preferred date and group size. Our team will reply by email to plan your desert visit.",
      "DESERT EXPERIENCES · DETAILS CONFIRMED BY EMAIL":
        "DESERT EXPERIENCES · DETAILS CONFIRMED BY EMAIL",
      House: "Your visit",
      POLICIES: "GOOD TO KNOW",
      "Flexible changes": "A visit at your pace",
      "Cancel or change your inquiry up to 48 hours before, free of charge. After that we may charge £30 per guest.":
        "Share your preferred date and group size. Our team will help shape a visit that suits you.",
      "Clear confirmation": "Personal confirmation",
      "Once your inquiry is received, we confirm £20 per guest on your card. It is deducted from your bill on the night.":
        "We will review your request and contact you by email to confirm availability and the details of your visit.",
      "Nine or more": "Groups & families",
      "Please contact us for groups of nine or more. We will arrange an itinerary and experience that suits the whole group.":
        "Let us know how many guests are joining. We will help plan a comfortable experience for everyone.",
    })
    document.title = "Plan Your Visit | Ghoot Jedi, Oued Souf, Algeria"
    main.dataset.ghootReservationsEnhanced = "true"
    return true
  }

  const enhanceContact = (main) => {
    const hero = main.querySelector('[data-framer-name="Contact hero"]')
    if (!hero || main.dataset.ghootContactEnhanced === "true") return !!main.dataset.ghootContactEnhanced

    const heroPhoto = hero.querySelector("img")
    if (heroPhoto) {
      setImageSource(heroPhoto, "/gallery/gallery-03.jpg", "Desert road near Oued Souf")
    }

    const images = Array.from(main.querySelectorAll("img"))
    const pattern = images.find((image) => (image.getAttribute("src") || "").includes("8RhuxH3m7ayZlykPcX4IxdY7hTE.png"))
    if (pattern) {
      setImageSource(pattern, "/gallery/gallery-01.jpg", "Palm oasis in Oued Souf")
    }

    const smallPhoto = images.find((image) => (image.getAttribute("src") || "").includes("desert-11.jpg"))
    if (smallPhoto) {
      setImageSource(smallPhoto, "/gallery/gallery-04.jpg", "Saharan dunes")
    }

    replaceBrandMarks(main)
    replaceLeafText(main, {
      "MAYFAIR · LONDON": "OUED SOUF · ALGERIA",
      "+44 20 7946 0321": "+213795666361",
    })

    if (!main.querySelector("[data-ghoot-contact-strip]")) {
      const strip = document.createElement("div")
      strip.setAttribute("data-ghoot-contact-strip", "")
      strip.style.cssText = "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;width:min(900px,86vw);margin:0 auto 56px;padding:0 16px"
      for (const source of ["/gallery/gallery-01.jpg", "/gallery/gallery-02.jpg", "/gallery/gallery-04.jpg"]) {
        const image = document.createElement("img")
        image.src = source
        image.alt = "Ghoot Jedi desert gallery"
        image.loading = "lazy"
        image.style.cssText = "display:block;width:100%;height:220px;object-fit:cover;border:1px solid rgba(224,176,112,.28);border-radius:14px"
        strip.appendChild(image)
      }
      const anchor = main.querySelector('[data-framer-name="Find us"]')
      if (anchor && anchor.parentElement) {
        anchor.parentElement.insertBefore(strip, anchor.nextSibling)
      }
    }

    document.title = "Contact | Ghoot Jedi, Oued Souf, Algeria"
    main.dataset.ghootContactEnhanced = "true"
    return true
  }

  const enhanceAboutGalleryVideo = (main) => {
    const oldWrapper = main.querySelector("[data-ghoot-about-video]")
    if (oldWrapper) oldWrapper.remove()

    const track = main.querySelector(".framer-1p5w87x .au-ps__track")
    if (!track || track.querySelector("[data-ghoot-video-slide]")) return !!track

    const video = document.createElement("video")
    video.src = "/video/ghootjedi-video1.mp4"
    video.poster = "/gallery/gallery-01.jpg"
    video.controls = true
    video.autoplay = true
    video.loop = true
    video.muted = true
    video.playsInline = true
    video.preload = "metadata"
    video.setAttribute("aria-label", "Ghoot Jedi desert film")
    video.style.cssText = "display:block;width:100%;height:100%;object-fit:cover;pointer-events:auto"

    const inner = document.createElement("div")
    inner.className = "au-ps__in"
    inner.appendChild(video)

    const slide = document.createElement("div")
    slide.className = "au-ps__slide"
    slide.setAttribute("data-ghoot-video-slide", "")
    slide.appendChild(inner)
    track.appendChild(slide)

    const count = main.querySelector(".au-ps__count")
    const fixCount = () => {
      if (count && !count.textContent.includes("05")) {
        count.innerHTML = count.innerHTML.replace("/ 04", "/ 05").replace("/ 4", "/ 05")
      }
    }
    if (count) {
      new MutationObserver(fixCount).observe(count, { childList: true, subtree: true, characterData: true })
      fixCount()
    }

    const next = main.querySelector(".au-ps__btn--n")
    if (next && next.dataset.ghootVideoNav !== "true") {
      next.dataset.ghootVideoNav = "true"
      next.addEventListener(
        "click",
        (event) => {
          const active = track.querySelector(".au-ps__slide.is-on") || track.children[0]
          const videoSlide = track.querySelector("[data-ghoot-video-slide]")
          if (!videoSlide || track.children.length < 5) return
          if (active === videoSlide) {
            track.children[0].scrollIntoView({ behavior: "smooth", inline: "center" })
          } else if (active === track.children[track.children.length - 2]) {
            videoSlide.scrollIntoView({ behavior: "smooth", inline: "center" })
          } else {
            return
          }
          event.preventDefault()
          event.stopImmediatePropagation()
        },
        true
      )
    }

    const syncVideoSlide = () => {
      const center = track.scrollLeft + track.clientWidth / 2
      const videoCenter = slide.offsetLeft + slide.offsetWidth / 2
      const isOn = Math.abs(videoCenter - center) < slide.offsetWidth / 2
      slide.classList.toggle("is-on", isOn)
      slide.style.opacity = isOn ? "1" : "0.38"
      slide.style.transform = isOn ? "scale(1)" : "scale(.94)"
    }
    track.addEventListener("scroll", syncVideoSlide, { passive: true })
    window.addEventListener("resize", syncVideoSlide)
    syncVideoSlide()

    video.play().catch(() => {})
    return true
  }

  const enhanceHome = (main) => {
    if (main.dataset.ghootHomeEnhanced === "true") return true
    for (const anchor of main.querySelectorAll('a[href="./about#chef"], a[href="/about#chef"]')) {
      anchor.style.setProperty("display", "none", "important")
    }

    const setRollLabel = (anchor, oldLabel, label) => {
      const letters = Array.from(label)
      for (const span of anchor.querySelectorAll(".au-rl__a, .au-rl__b")) {
        span.innerHTML = letters
          .map((letter, index) => `<i class="au-rl__ch" style="--i:${index}">${letter === " " ? "&nbsp;" : letter}</i>`)
          .join("")
      }
      for (const span of anchor.querySelectorAll("span.framer-text")) {
        if (span.textContent.trim() === oldLabel) span.textContent = label
      }
    }

    const cards = [
      ["Alla Carta", "GALLERY", "GALLERY", "/gallery"],
      ["Pranzo", "CULTURE", "CULTURE", "/about"],
      ["Vino", "CAMPFIRE", "SELECTION", "/menus"],
      ["Dolci", "STARGAZING", "RESERVATIONS", "/reservations"],
    ]
    for (const [name, oldLabel, label, href] of cards) {
      for (const anchor of main.querySelectorAll(`a[name="${name}"]`)) {
        anchor.setAttribute("href", href)
        setRollLabel(anchor, oldLabel, label)
      }
    }
    main.dataset.ghootHomeEnhanced = "true"
    return true
  }

  const applyCurrentRoute = () => {
    const path = currentPath()
    if (path === "/journal" || path.startsWith("/journal/")) {
      window.location.replace("/")
      return
    }

    const main = document.querySelector("#main main") || document.querySelector("main")
    if (!main) return

    document.documentElement.dataset.ghootPage = path

    if (path === "/") {
      if (enhanceHome(main)) appliedPath = path
      return
    }

    if (path === "/gallery") {
      if (enhanceGallery(main)) appliedPath = path
      return
    }

    if (path === "/reservations") {
      if (enhanceReservations(main)) appliedPath = path
      return
    }

    if (path === "/about") {
      if (enhanceAboutGalleryVideo(main)) appliedPath = path
      return
    }

    if (path === "/contact") {
      if (enhanceContact(main)) appliedPath = path
      return
    }

    appliedPath = path
  }

  const scheduleRouteEnhancement = () => {
    if (scheduled) return
    scheduled = true
    window.requestAnimationFrame(() => {
      scheduled = false
      applyCurrentRoute()
    })
  }

  window.addEventListener(
    "click",
    (event) => {
      if (!(event.target instanceof Element) || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = event.target.closest("a[href]")
      if (!anchor || anchor.target && anchor.target !== "_self") return
      const href = anchor.getAttribute("href") || ""
      if (!/^\.?\//.test(href) || href.startsWith("//")) return
      const url = new URL(href, window.location.href)
      if (url.origin !== window.location.origin) return
      if (typeof window.ghootShowOverlay === "function") window.ghootShowOverlay()
      event.preventDefault()
      event.stopImmediatePropagation()
      window.location.assign(url.href)
    },
    true
  )

  document.addEventListener("framer:pageview", () => {
    appliedPath = ""
    scheduleRouteEnhancement()
  })
  window.addEventListener("popstate", () => {
    appliedPath = ""
    scheduleRouteEnhancement()
  })

  
  // Remove Journal navigation entries from the rendered Framer UI.
  for (const anchor of document.querySelectorAll('a')) {
    const href = anchor.getAttribute('href') || ''
    if (href === './journal' || href === '/journal' || href.includes('/journal')) {
      anchor.setAttribute('data-ghoot-journal-link', 'true')
      anchor.style.display = 'none'
    }
  }

  // Hide Journal navigation entries.
  const removeJournalLinks = () => {
    for (const anchor of document.querySelectorAll('a')) {
      const href = anchor.getAttribute('href') || ''
      const isJournal = href === './journal' || href === '/journal' || href.includes('/journal')
      const isMeetHost = (anchor.textContent || '').toUpperCase().includes('MEET THE HOST')
      if ((isJournal || isMeetHost) && anchor.dataset.ghootHiddenLink !== 'true') {
        anchor.dataset.ghootHiddenLink = 'true'
        anchor.style.setProperty('display', 'none', 'important')
        anchor.style.setProperty('visibility', 'hidden', 'important')
        anchor.style.setProperty('width', '0', 'important')
        anchor.style.setProperty('height', '0', 'important')
        anchor.style.setProperty('overflow', 'hidden', 'important')
        anchor.style.setProperty('pointer-events', 'none', 'important')
      }
    }
  }
  removeJournalLinks()
  const routeObserver = new MutationObserver(() => { scheduleRouteEnhancement(); removeJournalLinks() })
  routeObserver.observe(document.documentElement, { childList: true, subtree: true })

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scheduleRouteEnhancement, { once: true })
  } else {
    scheduleRouteEnhancement()
  }
  window.setTimeout(scheduleRouteEnhancement, 300)
})();
