import { type FormEvent, type ReactNode, useEffect, useState } from "react"

const navItems = [
  { label: "HOME", href: "#top" },
  { label: "ABOUT", href: "#about" },
  { label: "DESTINATION", href: "#destination" },
  { label: "EXPERIENCES", href: "#experiences" },
  { label: "GALLERY", href: "#gallery" },
  { label: "CONTACT", href: "#contact" },
]

const instagramUrl = "https://www.instagram.com/ghoot.jedi/"

const experiences = [
  {
    title: "DESERT LANDSCAPES",
    description: "Discover the remarkable beauty of the Algerian Sahara and its unforgettable natural scenery.",
    image: "/herosection/background.png",
    href: "#destination",
  },
  {
    title: "SAHARA CULTURE",
    description: "Explore the traditions, heritage, and everyday beauty connected to desert life.",
    image: "/outdoors/01.png",
    href: "#heritage",
  },
  {
    title: "DESERT HOSPITALITY",
    description: "Experience the warmth, welcome, and spirit that shape authentic desert journeys.",
    image: "/herosection/background.png",
    href: "#about",
  },
  {
    title: "NATURE & DISCOVERY",
    description: "Connect with the natural world through landscapes, light, and quiet exploration.",
    image: "/outdoors/01.png",
    href: "#gallery",
  },
]

const galleryImages = [
  { src: "/herosection/background.png", alt: "Sahara desert landscape at golden light", caption: "Desert light" },
  { src: "/outdoors/01.png", alt: "Authentic outdoor desert surroundings", caption: "Authentic surroundings" },
  { src: "/herosection/background.png", alt: "Expansive Algerian Sahara scenery", caption: "Open landscapes" },
  { src: "/outdoors/01.png", alt: "Natural desert environment", caption: "Natural beauty" },
  { src: "/herosection/background.png", alt: "Desert horizon at sunset", caption: "Desert horizon" },
]

function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      className={className}
      src="/LOGO.png"
      alt="GHOOT JEDI | غوط جدي"
      width={786}
      height={981}
      draggable={false}
    />
  )
}

function SplitText({ text, className = "" }: { text: string; className?: string }) {
  let index = 0
  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">
        {text.split(" ").map((word, wordIndex) => (
          <span className="gj-word" key={`${word}-${wordIndex}`}>
            {word.split("").map((character) => {
              const delay = 900 + index * 42
              index += 1
              return (
                <span className="gj-char" key={`${character}-${delay}`} style={{ animationDelay: `${delay}ms` }}>
                  {character}
                </span>
              )
            })}
          </span>
        ))}
      </span>
    </span>
  )
}

function Reveal({
  as: Tag = "div",
  children,
  className = "",
  delay = 0,
  lang,
  dir,
}: {
  as?: "div" | "p" | "h2" | "h3" | "section" | "article"
  children: ReactNode
  className?: string
  delay?: number
  lang?: string
  dir?: "ltr" | "rtl"
}) {
  return (
    <Tag className={className} data-reveal lang={lang} dir={dir} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  )
}

function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: string
  children?: ReactNode
}) {
  return (
    <div className="gj-section-heading">
      <Reveal as="p" className="gj-eyebrow" delay={0}>
        {eyebrow}
      </Reveal>
      <Reveal as="h2" className="gj-section-title" delay={90}>
        <SplitText text={title} />
      </Reveal>
      {children ? (
        <Reveal as="p" className="gj-section-copy" delay={180}>
          {children}
        </Reveal>
      ) : null}
    </div>
  )
}

function Preloader({ stage }: { stage: "visible" | "hidden" | "gone" }) {
  if (stage === "gone") return null
  return (
    <div className={`gj-preloader ${stage === "hidden" ? "is-hidden" : ""}`} aria-hidden="true">
      <div className="gj-preloader__glow" />
      <div className="gj-preloader__logo">
        <Logo />
      </div>
    </div>
  )
}

function Header({ active }: { active: string }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle("gj-menu-open", open)
    return () => document.body.classList.remove("gj-menu-open")
  }, [open])

  return (
    <header className={`gj-header ${scrolled ? "is-scrolled" : ""}`}>
      <a className="gj-header__logo" href="#top" aria-label="GHOOT JEDI — home" onClick={() => setOpen(false)}>
        <Logo />
      </a>
      <nav className="gj-header__nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a className={active === item.href.slice(1) ? "is-active" : ""} href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="gj-button gj-button--small gj-header__cta" href="#contact">
        PLAN YOUR JOURNEY
      </a>
      <button
        className={`gj-menu-toggle ${open ? "is-open" : ""}`}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="gj-mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>
      <div className={`gj-mobile-menu ${open ? "is-open" : ""}`} id="gj-mobile-menu" aria-hidden={!open}>
        <nav aria-label="Mobile navigation">
          {navItems.map((item, index) => (
            <a
              className={active === item.href.slice(1) ? "is-active" : ""}
              href={item.href}
              key={item.href}
              style={{ transitionDelay: `${open ? 80 + index * 45 : 0}ms` }}
              onClick={() => setOpen(false)}
            >
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
        <a className="gj-button" href="#contact" onClick={() => setOpen(false)}>
          PLAN YOUR JOURNEY
        </a>
      </div>
    </header>
  )
}

function Hero({ scrollY }: { scrollY: number }) {
  const offset = Math.min(scrollY * 0.16, 180)
  return (
    <section className="gj-hero" id="top">
      <div className="gj-hero__media" style={{ transform: `translate3d(0, ${offset}px, 0) scale(1.06)` }}>
        <img src="/herosection/background.png" alt="" fetchPriority="high" draggable={false} />
      </div>
      <div className="gj-hero__shade" />
      <div className="gj-hero__content">
        <Reveal as="p" className="gj-hero__eyebrow" delay={120}>
          ALGERIAN DESERT TOURISM & AUTHENTIC SAHARA EXPERIENCES
        </Reveal>
        <div className="gj-hero__brand" data-reveal style={{ transitionDelay: "220ms" }}>
          <Logo className="gj-hero__logo" />
        </div>
        <h1 className="gj-hero__title">
          <SplitText text="DISCOVER THE SOUL OF THE SAHARA" />
        </h1>
        <Reveal as="p" className="gj-hero__arabic" lang="ar" dir="rtl" delay={1050}>
          اكتشف سحر الصحراء الجزائرية
        </Reveal>
        <Reveal as="p" className="gj-hero__description" delay={1160}>
          An invitation to explore the authentic beauty of the Algerian Sahara, discover its remarkable landscapes, and experience the traditions and spirit of the desert.
        </Reveal>
        <Reveal as="p" className="gj-hero__description gj-hero__description--ar" lang="ar" dir="rtl" delay={1260}>
          رحلة لاكتشاف جمال الصحراء الجزائرية، مناظرها الساحرة، تراثها الأصيل وتجاربها التي لا تُنسى.
        </Reveal>
        <Reveal className="gj-hero__actions" delay={1360}>
          <a className="gj-button" href="#experiences">
            EXPLORE EXPERIENCES
          </a>
          <a className="gj-button gj-button--ghost" href="#about">
            DISCOVER GHOOT JEDI
          </a>
        </Reveal>
      </div>
      <a className="gj-scroll-cue" href="#about">
        <span>DISCOVER MORE</span>
        <i />
      </a>
    </section>
  )
}

function About() {
  return (
    <section className="gj-section gj-about" id="about">
      <div className="gj-section__inner gj-about__grid">
        <div className="gj-about__visual">
          <Reveal className="gj-image-reveal gj-about__image">
            <img src="/outdoors/01.png" alt="Authentic desert surroundings" loading="lazy" />
          </Reveal>
          <Reveal className="gj-about__badge" delay={180}>
            <Logo />
          </Reveal>
        </div>
        <div className="gj-about__content">
          <SectionHeading eyebrow="01 — ABOUT GHOOT JEDI" title="MORE THAN A DESTINATION">
            GHOOT JEDI represents an invitation to discover the authentic spirit of the Algerian Sahara.
            A place where natural landscapes, local heritage, and the beauty of desert life come together to create memorable experiences.
          </SectionHeading>
          <Reveal as="p" className="gj-subtitle" delay={260}>
            A JOURNEY INTO AUTHENTICITY.
          </Reveal>
          <Reveal className="gj-text-links" delay={340}>
            <a href="#destination">EXPLORE THE DESTINATION</a>
            <a href="#heritage">OUR CONNECTION TO THE SAHARA</a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Destination() {
  return (
    <section className="gj-section gj-destination" id="destination">
      <div className="gj-section__inner">
        <SectionHeading eyebrow="02 — THE DESTINATION" title="THE BEAUTY OF THE SAHARA">
          Discover remarkable landscapes, desert light, natural formations, and the quiet beauty of authentic Sahara surroundings.
        </SectionHeading>
        <div className="gj-destination__grid">
          <Reveal className="gj-photo gj-photo--large">
            <img src="/herosection/background.png" alt="Expansive Sahara landscape" loading="lazy" />
            <span>DESERT LANDSCAPES</span>
          </Reveal>
          <Reveal className="gj-photo" delay={120}>
            <img src="/outdoors/01.png" alt="Natural desert environment" loading="lazy" />
            <span>NATURAL SURROUNDINGS</span>
          </Reveal>
          <Reveal className="gj-photo" delay={240}>
            <img src="/herosection/background.png" alt="Sahara horizon" loading="lazy" />
            <span>DESERT LIGHT</span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Experiences() {
  return (
    <section className="gj-section gj-experiences" id="experiences">
      <div className="gj-section__inner">
        <SectionHeading eyebrow="03 — EXPERIENCES" title="EXPERIENCE THE DESERT">
          Explore the themes that define the spirit of GHOOT JEDI and the beauty of the Algerian Sahara.
        </SectionHeading>
        <div className="gj-cards">
          {experiences.map((experience, index) => (
            <Reveal as="article" className="gj-card" delay={index * 90} key={experience.title}>
              <a href={experience.href} aria-label={`Discover more about ${experience.title}`}>
                <div className="gj-card__image">
                  <img src={experience.image} alt="" loading="lazy" />
                </div>
                <div className="gj-card__body">
                  <span className="gj-card__number">0{index + 1}</span>
                  <h3>{experience.title}</h3>
                  <p>{experience.description}</p>
                  <span className="gj-card__link">DISCOVER MORE <i>↗</i></span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Heritage() {
  return (
    <section className="gj-section gj-heritage" id="heritage">
      <div className="gj-section__inner gj-heritage__grid">
        <div className="gj-heritage__content">
          <SectionHeading eyebrow="04 — OUR STORY & HERITAGE" title="ROOTED IN THE SAHARA">
            GHOOT JEDI is shaped by the relationship between the destination, its environment, and the people connected to it.
          </SectionHeading>
          <div className="gj-heritage__values">
            {[
              "LOCAL TRADITIONS",
              "DESERT HOSPITALITY",
              "CULTURAL HERITAGE",
              "AUTHENTIC EXPERIENCES",
              "RESPECT FOR NATURE",
              "COMMUNITY CONNECTION",
            ].map((value, index) => (
              <Reveal as="p" key={value} delay={index * 60}>
                {value}
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="gj-heritage__visual" delay={140}>
          <img src="/outdoors/01.png" alt="Desert heritage and surroundings" loading="lazy" />
          <div className="gj-heritage__mark">
            <Logo />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  useEffect(() => {
    if (activeIndex === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null)
      if (event.key === "ArrowRight") setActiveIndex((value) => (value === null ? null : (value + 1) % galleryImages.length))
      if (event.key === "ArrowLeft") setActiveIndex((value) => (value === null ? null : (value - 1 + galleryImages.length) % galleryImages.length))
    }
    document.body.classList.add("gj-lightbox-open")
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.classList.remove("gj-lightbox-open")
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [activeIndex])

  return (
    <section className="gj-section gj-gallery" id="gallery">
      <div className="gj-section__inner">
        <SectionHeading eyebrow="05 — PHOTO GALLERY" title="MOMENTS FROM THE SAHARA">
          An editorial view of the landscapes, light, and surroundings that inspire GHOOT JEDI.
        </SectionHeading>
        <div className="gj-gallery__grid">
          {galleryImages.map((image, index) => (
            <Reveal className={`gj-gallery__item gj-gallery__item--${index + 1}`} delay={index * 70} key={`${image.src}-${index}`}>
              <button type="button" onClick={() => setActiveIndex(index)} aria-label={`View image: ${image.caption}`}>
                <img src={image.src} alt={image.alt} loading="lazy" />
                <span>{image.caption}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      {activeIndex !== null ? (
        <div className="gj-lightbox" role="dialog" aria-modal="true" aria-label="Sahara image viewer" onClick={() => setActiveIndex(null)}>
          <button className="gj-lightbox__close" type="button" aria-label="Close image viewer" onClick={() => setActiveIndex(null)}>
            ×
          </button>
          <button
            className="gj-lightbox__nav gj-lightbox__nav--prev"
            type="button"
            aria-label="Previous image"
            onClick={(event) => {
              event.stopPropagation()
              setActiveIndex((value) => (value === null ? null : (value - 1 + galleryImages.length) % galleryImages.length))
            }}
          >
            ‹
          </button>
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={galleryImages[activeIndex].src} alt={galleryImages[activeIndex].alt} />
            <figcaption>{galleryImages[activeIndex].caption}</figcaption>
          </figure>
          <button
            className="gj-lightbox__nav gj-lightbox__nav--next"
            type="button"
            aria-label="Next image"
            onClick={(event) => {
              event.stopPropagation()
              setActiveIndex((value) => (value === null ? null : (value + 1) % galleryImages.length))
            }}
          >
            ›
          </button>
        </div>
      ) : null}
    </section>
  )
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="gj-section gj-contact" id="contact">
      <div className="gj-section__inner gj-contact__grid">
        <div>
          <SectionHeading eyebrow="06 — BOOKING & CONTACT" title="YOUR JOURNEY STARTS HERE">
            Tell us about the journey you have in mind. An inquiry service can be connected once one is configured for GHOOT JEDI.
          </SectionHeading>
          <Reveal className="gj-contact__instagram" delay={240}>
            <p>Follow and message the brand directly on Instagram.</p>
            <a className="gj-button" href={instagramUrl} target="_blank" rel="noreferrer">
              @GHOOT.JEDI
            </a>
          </Reveal>
        </div>
        <Reveal className="gj-form-wrap" delay={160}>
          <form className="gj-form" onSubmit={onSubmit}>
            <label>
              <span>FULL NAME</span>
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              <span>EMAIL ADDRESS</span>
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              <span>WHATSAPP NUMBER</span>
              <input name="whatsapp" type="tel" autoComplete="tel" />
            </label>
            <label>
              <span>PREFERRED EXPERIENCE</span>
              <input name="experience" type="text" />
            </label>
            <label>
              <span>NUMBER OF VISITORS</span>
              <input name="visitors" type="number" min="1" />
            </label>
            <label>
              <span>PREFERRED DATE</span>
              <input name="date" type="date" />
            </label>
            <label className="gj-form__full">
              <span>ADDITIONAL MESSAGE</span>
              <textarea name="message" rows={4} />
            </label>
            <div className="gj-form__full gj-form__actions">
              <button className="gj-button" type="submit">
                SEND YOUR INQUIRY
              </button>
              {submitted ? (
                <p className="gj-form__notice" role="status">
                  No inquiry service is configured yet. Please contact GHOOT JEDI on Instagram.
                </p>
              ) : null}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Instagram() {
  return (
    <section className="gj-section gj-instagram" id="instagram">
      <div className="gj-section__inner">
        <SectionHeading eyebrow="07 — INSTAGRAM" title="FOLLOW THE JOURNEY">
          Follow @ghoot.jedi for the visual story of the Algerian Sahara.
        </SectionHeading>
        <div className="gj-instagram__grid">
          <Reveal className="gj-instagram__image">
            <img src="/outdoors/01.png" alt="GHOOT JEDI desert visual" loading="lazy" />
          </Reveal>
          <Reveal className="gj-instagram__image" delay={100}>
            <img src="/herosection/background.png" alt="GHOOT JEDI Sahara visual" loading="lazy" />
          </Reveal>
          <Reveal className="gj-instagram__image" delay={200}>
            <img src="/outdoors/01.png" alt="GHOOT JEDI landscape visual" loading="lazy" />
          </Reveal>
        </div>
        <Reveal className="gj-instagram__cta" delay={260}>
          <a className="gj-button" href={instagramUrl} target="_blank" rel="noreferrer">
            FOLLOW US ON INSTAGRAM
          </a>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="gj-footer">
      <div className="gj-section__inner gj-footer__grid">
        <div className="gj-footer__brand">
          <Logo className="gj-footer__logo" />
          <p>GHOOT JEDI — an invitation to discover the authentic beauty, landscapes, culture, and spirit of the Algerian Sahara.</p>
        </div>
        <div className="gj-footer__column">
          <h3>EXPLORE</h3>
          {navItems.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <div className="gj-footer__column">
          <h3>CONNECT</h3>
          <a href={instagramUrl} target="_blank" rel="noreferrer">
            INSTAGRAM — @GHOOT.JEDI
          </a>
          <a href="#contact">SEND AN INQUIRY</a>
        </div>
      </div>
      <div className="gj-section__inner gj-footer__bottom">
        <span>© 2026 GHOOT JEDI</span>
        <span>غوط جدي</span>
      </div>
    </footer>
  )
}

export default function GhootJedi() {
  const [stage, setStage] = useState<"visible" | "hidden" | "gone">("visible")
  const [active, setActive] = useState("top")
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    let hiddenTimer = 0
    let goneTimer = 0
    let loadTimer = 0
    const start = Date.now()
    const finish = () => {
      loadTimer = window.setTimeout(() => {
        const remaining = Math.max(0, 1500 - (Date.now() - start))
        hiddenTimer = window.setTimeout(() => {
          setStage("hidden")
          goneTimer = window.setTimeout(() => setStage("gone"), 900)
        }, remaining)
      }, 0)
    }
    if (document.readyState === "complete") finish()
    else window.addEventListener("load", finish, { once: true })
    return () => {
      window.clearTimeout(loadTimer)
      window.clearTimeout(hiddenTimer)
      window.clearTimeout(goneTimer)
      window.removeEventListener("load", finish)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    )
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]")
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        setScrollY(window.scrollY)
        frame = 0
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <Preloader stage={stage} />
      <Header active={active} />
      <main>
        <Hero scrollY={scrollY} />
        <About />
        <Destination />
        <Experiences />
        <Heritage />
        <Gallery />
        <Contact />
        <Instagram />
      </main>
      <Footer />
    </>
  )
}
