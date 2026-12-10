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
    const section = main.querySelector(".framer-O79nR .framer-1p5w87x")
    if (!section) return false
    if (section.querySelector("[data-ghoot-about-video]")) return true

    const wrapper = document.createElement("section")
    wrapper.setAttribute("data-ghoot-about-video", "")
    wrapper.style.cssText = "width:min(460px,72vw);margin:72px auto 24px;text-align:center;position:relative;z-index:3"

    const eyebrow = document.createElement("p")
    eyebrow.textContent = "IN MOTION"
    eyebrow.style.cssText = "margin:0 0 10px;color:#e0b070;font-family:Inter,sans-serif;font-size:11px;letter-spacing:.28em"

    const title = document.createElement("h2")
    title.textContent = "A story in motion"
    title.style.cssText = "margin:0 0 24px;color:#f4e4d6;font-family:'Della Respira',serif;font-size:clamp(24px,3vw,36px);font-weight:400;line-height:1.2"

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
    video.style.cssText = "display:block;width:100%;aspect-ratio:9/16;object-fit:cover;border-radius:18px;border:1px solid rgba(224,176,112,.35);box-shadow:0 18px 60px rgba(0,0,0,.45);background:#140304"

    wrapper.appendChild(eyebrow)
    wrapper.appendChild(title)
    wrapper.appendChild(video)
    section.appendChild(wrapper)
    video.play().catch(() => {})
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
      if (currentPath() !== appliedPath) applyCurrentRoute()
    })
  }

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
      if (href === './journal' || href === '/journal' || href.includes('/journal')) {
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
