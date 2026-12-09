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
      "FREE CANCELLATION UP TO 48 HOURS · £20 CONFIRMATION PER GROUP":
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
      if (!main.querySelector(".framer-O79nR .framer-1p5w87x")) return
      appliedPath = path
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
