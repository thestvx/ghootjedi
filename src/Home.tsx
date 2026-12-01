import styles from "./styles.module.css"
import States from "./States"
import RevealWatcher from "./RevealWatcher"
import { SvgGraphic } from "./RichText"
import HeroDivider from "./HeroDivider"
import MapPin from "./MapPin"
import ChevronDown from "./ChevronDown"
import Divider from "./Divider"
import Sparkle from "./Sparkle"
import DecorRing from "./DecorRing"
import DecorRing2 from "./DecorRing2"
import PatternPanel from "./PatternPanel"
import Eyebrow from "./Eyebrow"
import SectionHeading from "./SectionHeading"
import Button from "./Button"
import DecorRing3 from "./DecorRing3"
import DecorRing4 from "./DecorRing4"
import Eyebrow2 from "./Eyebrow2"
import Button2 from "./Button2"
import PatternPanel2 from "./PatternPanel2"
import PatternBand from "./PatternBand"
import Eyebrow3 from "./Eyebrow3"
import SectionHeading2 from "./SectionHeading2"
import TitleLine from "./TitleLine"
import MenuRow from "./MenuRow"
import DecorRing5 from "./DecorRing5"
import DecorRing6 from "./DecorRing6"
import DecorRing7 from "./DecorRing7"
import DecorRing8 from "./DecorRing8"
import Button3 from "./Button3"
import DecorRing9 from "./DecorRing9"
import DecorRing10 from "./DecorRing10"
import Eyebrow4 from "./Eyebrow4"
import ReviewCard from "./ReviewCard"
import ReservationsSection from "./ReservationsSection"
import SectionHeading3 from "./SectionHeading3"
import Button4 from "./Button4"
import Footer from "./Footer"
import Lapel from "./Lapel"
import Logo from "./Logo"
import SocialIcon from "./SocialIcon"
import Instagram from "./Instagram"
import Facebook from "./Facebook"
import SiteHeader from "./SiteHeader"
import Logo2 from "./Logo2"
import RemixButton from "./RemixButton"
import MainLayout2 from "./MainLayout2"
import Framer from "./Framer"
import Text from "./Text"
import PatternPanel3 from "./PatternPanel3"
import Eyebrow5 from "./Eyebrow5"
import SectionHeading4 from "./SectionHeading4"
import SectionHeading5 from "./SectionHeading5"
import TeamMemberLuxe from "./TeamMemberLuxe"
import TwinkleStar from "./TwinkleStar"
import Eyebrow6 from "./Eyebrow6"
import SectionHeading6 from "./SectionHeading6"
import DecorRing11 from "./DecorRing11"
import SectionHeading7 from "./SectionHeading7"
import PatternPanel4 from "./PatternPanel4"
import InfoColumn from "./InfoColumn"
import InfoColumn2 from "./InfoColumn2"
import MenuTab from "./MenuTab"
import MenuTab2 from "./MenuTab2"
import MenuTab3 from "./MenuTab3"
import MenuItem from "./MenuItem"
import DietaryLegend from "./DietaryLegend"

export default function Home({ slots = [] }: { slots?: string[] }) {
  return (
    <div data-bordo-app>
      <RevealWatcher />
      <div className={styles["div-70"]} data-site-shell>
        <div className={styles["div-71"]}>
          <div className={styles["div-72"]}>
            <main className={styles["main"]}>
              <section className={styles["hero"]}>
                <div className={styles["hero-photo"]}>
                  <div className={styles["div-73"]}>
                    <div className={styles["div-74"]} data-hero-parallax>
                      <img className={styles["img-24"]} src={slots[0] ?? "https://framerusercontent.com/images/7SJukYKWFJuRzYOwHD250RfqILg.jpg?width=1500&height=1130"} alt="" />
                    </div>
                  </div>
                </div>
                <div className={styles["hero-shade"]} />
                <div className={styles["hero-content"]}>
                  <div className={styles["hero-title"]}>
                    <div className={styles["hero-title-text"]}>
                      <h1 className={styles["h1"]} data-hero-title>
                        <div className={styles["div-75"]} data-hero-script>{slots[1] ?? "Pure"}</div>
                        <div className={styles["div-76"]} data-hero-letters>
                          <span className={styles["span-76"]}>{slots[2] ?? "I"}</span>
                          <span className={styles["span-77"]}>{slots[3] ?? "T"}</span>
                          <span className={styles["span-78"]}>{slots[4] ?? "A"}</span>
                          <span className={styles["span-79"]}>{slots[5] ?? "L"}</span>
                          <span className={styles["span-76"]}>{slots[6] ?? "I"}</span>
                          <span className={styles["span-78"]}>{slots[7] ?? "A"}</span>
                          <span className={styles["span-78"]}>{slots[8] ?? "N"}</span>
                          <div className={styles["span-80"]} />
                          <span className={styles["span-81"]}>{slots[9] ?? "C"}</span>
                          <span className={styles["span-82"]}>{slots[10] ?? "H"}</span>
                          <span className={styles["span-78"]}>{slots[11] ?? "A"}</span>
                          <span className={styles["span-78"]}>{slots[12] ?? "R"}</span>
                          <span className={styles["span-83"]}>{slots[13] ?? "M"}</span>
                        </div>
                      </h1>
                    </div>
                  </div>
                  <div className={styles["divider-and-label"]}>
                    <div className={styles["div-77"]}>
                      <div className={styles["div-78"]}>
                        <HeroDivider slots={[]} />
                      </div>
                    </div>
                    <div className={styles["div-79"]} data-hero-label>
                      <p className={styles["p-66"]}>{slots[14] ?? "Italian Restaurant · Mayfair"}</p>
                    </div>
                  </div>
                </div>
                <div className={styles["hero-address"]} data-hero-address>
                  <MapPin slots={[]} />
                  <div className={styles["div-80"]}>
                    <p className={styles["p-67"]}>{slots[15] ?? "14 Mayfair Passage, London"}</p>
                  </div>
                </div>
                <a className={styles["scroll-cue"]} href="./#story" data-scroll-cue>
                  <ChevronDown slots={[]} />
                </a>
              </section>
              <section className={styles["intro"]}>
                <div className={styles["intro-content"]}>
                  <div className={styles["ornament-6"]}>
                    <div className={styles["div-81"]}>
                      <img className={styles["img-25"]} src={slots[16] ?? "https://framerusercontent.com/images/DY8llbRdwQu7sUJEZtImlfwNm6Y.png?width=270&height=135"} alt="" />
                    </div>
                  </div>
                  <div className={styles["intro-lead"]}>
                    <div className={styles["div-77"]}>
                      <div className={styles["div-82"]}>
                        <div className={styles["span-84"]}>
                          <span className={styles["span-85"] + " " + styles["rv-7"]} data-reveal style={{ transitionDelay: "106ms" }}>{slots[17] ?? "Come and immerse yourself in the opulent"}</span>
                        </div>
                        <div className={styles["span-84"]}>
                          <span className={styles["span-85"] + " " + styles["rv-7"]} data-reveal style={{ transitionDelay: "136ms" }}>{slots[18] ?? "atmosphere of Bordo, where every meal is a"}</span>
                        </div>
                        <div className={styles["span-84"]}>
                          <span className={styles["span-85"] + " " + styles["rv-7"]} data-reveal style={{ transitionDelay: "215ms" }}>{slots[19] ?? "testament to the rich heritage and impeccable"}</span>
                        </div>
                        <div className={styles["span-84"]}>
                          <span className={styles["span-85"] + " " + styles["rv-7"]} data-reveal style={{ transitionDelay: "271ms" }}>{slots[20] ?? "flavours of Italy. Join us in savouring the exquisite"}</span>
                        </div>
                        <div className={styles["span-84"]}>
                          <span className={styles["span-85"] + " " + styles["rv-7"]} data-reveal style={{ transitionDelay: "350ms" }}>{slots[21] ?? "moments, as we invite you to partake in the culinary"}</span>
                        </div>
                        <div className={styles["span-84"]}>
                          <span className={styles["span-85"] + " " + styles["rv-7"]} data-reveal style={{ transitionDelay: "414ms" }}>{slots[22] ?? "symphony that defines our commitment to"}</span>
                        </div>
                        <div className={styles["span-84"]}>
                          <span className={styles["span-85"] + " " + styles["rv-7"]} data-reveal style={{ transitionDelay: "498ms" }}>{slots[23] ?? "excellence."}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={styles["div-77"]}>
                    <div className={styles["divider-2"]}>
                      <Divider slots={[]} />
                    </div>
                  </div>
                </div>
                <div className={styles["photo-6"]}>
                  <div className={styles["photo-7"]}>
                    <div className={styles["div-83"]}>
                      <div className={styles["div-84"]}>
                        <img className={styles["img-26"] + " " + styles["rv-5"]} data-reveal style={{ transitionDelay: "643ms" }} src={slots[24] ?? "https://framerusercontent.com/images/W7LqTz63hVV468mUthmeHHfDxQ.jpg?width=840&height=1500"} alt="" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles["ornament-7"]}>
                  <div className={styles["div-85"]}>
                    <img className={styles["img-27"]} src={slots[25] ?? "https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"} alt="" />
                  </div>
                </div>
                <div className={styles["ornament-8"]}>
                  <div className={styles["div-36"]}>
                    <img className={styles["img-11"]} src={slots[26] ?? "https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"} alt="" />
                  </div>
                </div>
                <a className={styles["seal"]} href="./">
                  <div className={styles["ring"]} data-ring-loop>
                    <div className={styles["div-86"]}>
                      <img className={styles["img-28"]} src={slots[27] ?? "https://framerusercontent.com/images/e4ACrIoo38w7XmD1Uqz1KXmGLs.png?width=480&height=480"} alt="" />
                    </div>
                  </div>
                  <div className={styles["monogram-2"]}>
                    <div className={styles["div-87"]}>
                      <img className={styles["img-29"]} src={slots[28] ?? "https://framerusercontent.com/images/KkESFZUbKJT92mQdLmnSA5bmffQ.png?width=480&height=480"} alt="" />
                    </div>
                  </div>
                </a>
              </section>
              <section className={styles["concept"]}>
                <div className={styles["div-77"]}>
                  <div className={styles["decor-ring-top-left"]}>
                    <DecorRing slots={[]} />
                  </div>
                </div>
                <div className={styles["div-77"]}>
                  <div className={styles["decor-ring-bottom-right"]}>
                    <DecorRing2 slots={[]} />
                  </div>
                </div>
                <div className={styles["glow-right"]} />
                <div className={styles["concept-content"]}>
                  <div className={styles["media-2"]}>
                    <div className={styles["photo-with-pattern-2"]}>
                      <div className={styles["photo-8"]}>
                        <div className={styles["photo-9"]}>
                          <div className={styles["variant-1-5"]}>
                            <div className={styles["div-88"]}>
                              <img className={styles["img-30"] + " " + styles["rv-5"]} data-reveal style={{ transitionDelay: "26ms" }} src={slots[29] ?? "https://framerusercontent.com/images/HWQhPLWenE7Z150aYbotZmkYCk.jpg?scale-down-to=2048&width=3755&height=5632"} alt="" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={styles["div-77"]}>
                        <div className={styles["pattern-panel-2"]}>
                          <PatternPanel slots={["https://framerusercontent.com/images/8RhuxH3m7ayZlykPcX4IxdY7hTE.png?width=624&height=780"]} />
                        </div>
                      </div>
                      <div className={styles["photo-10"]}>
                        <div className={styles["div-77"]}>
                          <div className={styles["div-89"]}>
                            <div className={styles["div-90"]}>
                              <img className={styles["img-31"] + " " + styles["rv-5"]} data-reveal src={slots[30] ?? "https://framerusercontent.com/images/GXErEY95PmQyfAD3GcWZaHGz0.jpg?width=982&height=1500"} alt="" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={styles["ornament-9"]}>
                      <div className={styles["div-91"]}>
                        <img className={styles["img-32"]} src={slots[31] ?? "https://framerusercontent.com/images/KkESFZUbKJT92mQdLmnSA5bmffQ.png?width=480&height=480"} alt="" />
                      </div>
                    </div>
                  </div>
                  <div className={styles["text-6"] + " " + styles["rv-8"]} data-reveal>
                    <div className={styles["content"]}>
                      <div className={styles["title-block"]}>
                        <div className={styles["div-77"]}>
                          <div className={styles["eyebrow"]}>
                            <Eyebrow slots={["Our Philosophy"]} />
                          </div>
                        </div>
                        <div className={styles["heading-2"] + " " + styles["rv-3"]} data-reveal>
                          <div className={styles["div-77"]}>
                            <div className={styles["div-92"]}>
                              <SectionHeading slots={["Good food","And good wine"]} />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={styles["concept-text"]}>
                        <div className={styles["div-93"]}>
                          <div className={styles["span-86"]}>
                            <span className={styles["span-87"] + " " + styles["rv-9"]} data-reveal style={{ transitionDelay: "53ms" }}>{slots[32] ?? "Elevate your dining experience with us and indulge in the"}</span>
                          </div>
                          <div className={styles["span-86"]}>
                            <span className={styles["span-87"] + " " + styles["rv-9"]} data-reveal style={{ transitionDelay: "106ms" }}>{slots[33] ?? "timeless allure of Italian cuisine, where every plate tells a"}</span>
                          </div>
                          <div className={styles["span-86"]}>
                            <span className={styles["span-87"] + " " + styles["rv-9"]} data-reveal style={{ transitionDelay: "185ms" }}>{slots[34] ?? "story of tradition, passion and culinary finesse. Here, every"}</span>
                          </div>
                          <div className={styles["span-86"]}>
                            <span className={styles["span-87"] + " " + styles["rv-9"]} data-reveal style={{ transitionDelay: "265ms" }}>{slots[35] ?? "meal is a manifestation of divine perfection."}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={styles["div-77"]}>
                      <div className={styles["div-94"] + " " + styles["rv-1"]} data-reveal style={{ transitionDelay: "106ms" }}>
                        <Button slots={["Discover Our Story"]} />
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <div className={styles["marquee"]} data-marquee>
                <div className={styles["div-77"]}>
                  <div className={styles["ticker"]} data-marquee-track>
                    <div className={styles["div-95"]}>
                      <div className={styles["p-68"]}>
                        <span className={styles["span-88"]}>{slots[36] ?? "Starters"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-96"]}>
                      <div className={styles["p-69"]}>
                        <span className={styles["span-88"]}>{slots[37] ?? "First Courses"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-97"]}>
                      <div className={styles["p-70"]}>
                        <span className={styles["span-88"]}>{slots[38] ?? "Mains"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-98"]}>
                      <div className={styles["p-71"]}>
                        <span className={styles["span-88"]}>{slots[39] ?? "Cheese"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-99"]}>
                      <div className={styles["p-72"]}>
                        <span className={styles["span-88"]}>{slots[40] ?? "Desserts"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-100"]}>
                      <div className={styles["p-73"]}>
                        <span className={styles["span-88"]}>{slots[41] ?? "Coffee"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-101"]}>
                      <div className={styles["p-74"]}>
                        <span className={styles["span-88"]}>{slots[42] ?? "Wine"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-102"]}>
                      <div className={styles["p-75"]}>
                        <span className={styles["span-88"]}>{slots[43] ?? "Digestivi"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-95"]}>
                      <div className={styles["p-68"]}>
                        <span className={styles["span-88"]}>{slots[44] ?? "Starters"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-96"]}>
                      <div className={styles["p-69"]}>
                        <span className={styles["span-88"]}>{slots[45] ?? "First Courses"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-97"]}>
                      <div className={styles["p-70"]}>
                        <span className={styles["span-88"]}>{slots[46] ?? "Mains"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-98"]}>
                      <div className={styles["p-71"]}>
                        <span className={styles["span-88"]}>{slots[47] ?? "Cheese"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-99"]}>
                      <div className={styles["p-72"]}>
                        <span className={styles["span-88"]}>{slots[48] ?? "Desserts"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-100"]}>
                      <div className={styles["p-73"]}>
                        <span className={styles["span-88"]}>{slots[49] ?? "Coffee"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-101"]}>
                      <div className={styles["p-74"]}>
                        <span className={styles["span-88"]}>{slots[50] ?? "Wine"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-102"]}>
                      <div className={styles["p-75"]}>
                        <span className={styles["span-88"]}>{slots[51] ?? "Digestivi"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-95"]}>
                      <div className={styles["p-68"]}>
                        <span className={styles["span-88"]}>{slots[52] ?? "Starters"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-96"]}>
                      <div className={styles["p-69"]}>
                        <span className={styles["span-88"]}>{slots[53] ?? "First Courses"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-97"]}>
                      <div className={styles["p-70"]}>
                        <span className={styles["span-88"]}>{slots[54] ?? "Mains"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-98"]}>
                      <div className={styles["p-71"]}>
                        <span className={styles["span-88"]}>{slots[55] ?? "Cheese"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-99"]}>
                      <div className={styles["p-72"]}>
                        <span className={styles["span-88"]}>{slots[56] ?? "Desserts"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-100"]}>
                      <div className={styles["p-73"]}>
                        <span className={styles["span-88"]}>{slots[57] ?? "Coffee"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-101"]}>
                      <div className={styles["p-74"]}>
                        <span className={styles["span-88"]}>{slots[58] ?? "Wine"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                    <div className={styles["div-102"]}>
                      <div className={styles["p-75"]}>
                        <span className={styles["span-88"]}>{slots[59] ?? "Digestivi"}</span>
                      </div>
                    </div>
                    <Sparkle slots={[]} />
                  </div>
                </div>
              </div>
              <section className={styles["the-cellar"]}>
                <div className={styles["div-77"]}>
                  <div className={styles["decor-ring-bottom"]}>
                    <DecorRing3 slots={[]} />
                  </div>
                </div>
                <div className={styles["div-77"]}>
                  <div className={styles["decor-ring-left"]}>
                    <DecorRing4 slots={[]} />
                  </div>
                </div>
                <div className={styles["glow-bottom-left"]} />
                <div className={styles["cellar-content"]}>
                  <div className={styles["text-7"] + " " + styles["rv-8"]} data-reveal>
                    <div className={styles["content-2"]}>
                      <div className={styles["title-block-2"]}>
                        <div className={styles["div-77"]}>
                          <div className={styles["eyebrow-2"]}>
                            <Eyebrow2 slots={["The Craft"]} />
                          </div>
                        </div>
                        <div className={styles["heading-3"] + " " + styles["rv-3"]} data-reveal>
                          <div className={styles["div-77"]}>
                            <div className={styles["div-92"]}>
                              <SectionHeading slots={["Mastery","Tradition, reimagined."]} />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={styles["cellar-text"]}>
                        <div className={styles["div-103"]}>
                          <div className={styles["span-89"]}>
                            <span className={styles["span-90"] + " " + styles["rv-9"]} data-reveal style={{ transitionDelay: "81ms" }}>{slots[60] ?? "Our chef takes the classics of Italian cooking and turns them"}</span>
                          </div>
                          <div className={styles["span-89"]}>
                            <span className={styles["span-90"] + " " + styles["rv-9"]} data-reveal style={{ transitionDelay: "107ms" }}>{slots[61] ?? "quietly avant-garde, playing with texture, temperature and"}</span>
                          </div>
                          <div className={styles["span-89"]}>
                            <span className={styles["span-90"] + " " + styles["rv-9"]} data-reveal style={{ transitionDelay: "187ms" }}>{slots[62] ?? "form. Every plate begins with tradition and ends with a small"}</span>
                          </div>
                          <div className={styles["span-89"]}>
                            <span className={styles["span-90"] + " " + styles["rv-9"]} data-reveal style={{ transitionDelay: "266ms" }}>{slots[63] ?? "surprise, placed by hand with a jeweller’s precision."}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={styles["div-77"]}>
                      <div className={styles["div-104"] + " " + styles["rv-1"]} data-reveal style={{ transitionDelay: "81ms" }}>
                        <Button2 slots={["Meet the chef"]} />
                      </div>
                    </div>
                  </div>
                  <div className={styles["media-3"]}>
                    <div className={styles["photo-with-pattern-3"]}>
                      <div className={styles["photo-11"]}>
                        <div className={styles["photo-12"]}>
                          <div className={styles["variant-1-8"]}>
                            <div className={styles["div-105"]}>
                              <img className={styles["img-33"] + " " + styles["rv-5"]} data-reveal style={{ transitionDelay: "53ms" }} src={slots[64] ?? "https://framerusercontent.com/images/wVXSzXVtsQyIedmXGqccbSBGgHk.jpg?scale-down-to=1024&width=4056&height=5331"} alt="" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={styles["div-77"]}>
                        <div className={styles["pattern-panel-3"]}>
                          <PatternPanel2 slots={["https://framerusercontent.com/images/8RhuxH3m7ayZlykPcX4IxdY7hTE.png?width=624&height=780"]} />
                        </div>
                      </div>
                      <div className={styles["photo-13"]}>
                        <div className={styles["div-77"]}>
                          <div className={styles["div-106"]}>
                            <div className={styles["div-107"]}>
                              <img className={styles["img-34"] + " " + styles["rv-5"]} data-reveal src={slots[65] ?? "https://framerusercontent.com/images/KOuiKleh8z1vEnteYAchRMRYkeU.jpg?width=840&height=1500"} alt="" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section className={styles["gallery-quote"]}>
                <div className={styles["hero-photo"]}>
                  <div className={styles["div-73"]}>
                    <div className={styles["div-108"]}>
                      <img className={styles["img-35"]} src={slots[66] ?? "https://framerusercontent.com/images/090prrqeyUv29zUo4Cwgw0PyU.jpg?scale-down-to=1024&width=9858&height=4929"} alt="" />
                    </div>
                  </div>
                </div>
                <div className={styles["shade-2"]} />
                <div className={styles["quote"]}>
                  <div className={styles["quote-group"]}>
                    <div className={styles["quote-script"] + " " + styles["rv-4"]} data-reveal>
                      <div className={styles["p-76"]}>
                        <span className={styles["span-91"]}>{slots[67] ?? "Benvenuti"}</span>
                      </div>
                    </div>
                    <div className={styles["quote-2"] + " " + styles["rv-4"]} data-reveal style={{ transitionDelay: "78ms" }}>
                      <div className={styles["p-77"]}>
                        <span className={styles["span-92"]}>{slots[68] ?? "“Every table at Bordo is set with care.”"}</span>
                      </div>
                    </div>
                  </div>
                  <div className={styles["div-109"] + " " + styles["rv-1"]} data-reveal style={{ transitionDelay: "104ms" }}>
                    <p className={styles["p-78"]}>{slots[69] ?? "— The Bordo promise"}</p>
                  </div>
                </div>
              </section>
              <section className={styles["menus-2"]}>
                <div className={styles["menus-intro"]}>
                  <div className={styles["div-77"]}>
                    <div className={styles["pattern-band"]}>
                      <PatternBand slots={["https://framerusercontent.com/images/O7mKgZVlsCYlMrTf49I1oS9zQUc.png?width=1440&height=659"]} />
                    </div>
                  </div>
                  <div className={styles["div-77"]}>
                    <div className={styles["eyebrow-3"]}>
                      <Eyebrow3 slots={["Menus"]} />
                    </div>
                  </div>
                  <div className={styles["heading-4"] + " " + styles["rv-3"]} data-reveal style={{ transitionDelay: "557ms" }}>
                    <div className={styles["div-77"]}>
                      <div className={styles["div-110"]}>
                        <SectionHeading2 slots={["Enjoy","Our menus"]} />
                      </div>
                    </div>
                    <div className={styles["div-77"]}>
                      <div className={styles["title-line"]}>
                        <TitleLine slots={[]} />
                      </div>
                    </div>
                  </div>
                  <div className={styles["menus-lead"]}>
                    <div className={styles["div-111"]}>
                      <div className={styles["span-93"]}>
                        <span className={styles["span-94"] + " " + styles["rv-10"]} data-reveal style={{ transitionDelay: "1215ms" }}>{slots[70] ?? "Indulge in nourishment for the soul. Our dedication to Italian cuisine is"}</span>
                      </div>
                      <div className={styles["span-93"]}>
                        <span className={styles["span-94"] + " " + styles["rv-10"]} data-reveal style={{ transitionDelay: "1267ms" }}>{slots[71] ?? "unwavering, ensuring that only the finest offerings grace your palate."}</span>
                      </div>
                      <div className={styles["span-93"]}>
                        <span className={styles["span-94"] + " " + styles["rv-10"]} data-reveal style={{ transitionDelay: "1319ms" }}>{slots[72] ?? "Explore our meticulously curated menus below."}</span>
                      </div>
                    </div>
                  </div>
                  <div className={styles["div-77"]}>
                    <div className={styles["divider-2"]}>
                      <Divider slots={[]} />
                    </div>
                  </div>
                </div>
                <div className={styles["div-77"]}>
                  <div className={styles["alla-carta"]}>
                    <MenuRow slots={["https://framerusercontent.com/images/pyCv2aEHs9UOqAfZ2n6r1dpvW9s.jpg?scale-down-to=1024&width=876&height=1500","https://framerusercontent.com/images/d09itwYi7Y8PyP2YGKaNcFwfZj0.jpg?scale-down-to=1024&width=1500&height=1500","À LA CARTE","I","VIEW MENU"]} />
                  </div>
                </div>
                <div className={styles["div-77"]}>
                  <div className={styles["alla-carta"]}>
                    <MenuRow slots={["https://framerusercontent.com/images/EIfAm2NrwBNv5dn9Q4SbCwIiJI.jpg?scale-down-to=512&width=1500&height=1500","https://framerusercontent.com/images/usfAevqPeugZkIstvVfO4uaCng.jpg?scale-down-to=2048&width=2000&height=2997","LUNCH","II","VIEW MENU"]} />
                  </div>
                </div>
                <div className={styles["div-77"]}>
                  <div className={styles["alla-carta"]}>
                    <MenuRow slots={["https://framerusercontent.com/images/GXErEY95PmQyfAD3GcWZaHGz0.jpg?scale-down-to=1024&width=982&height=1500","https://framerusercontent.com/images/KQEDzCHJyyEPjIJvxXV3uEeI234.jpg?scale-down-to=2048&width=1400&height=2101","WINE List","III","VIEW MENU"]} />
                  </div>
                </div>
                <div className={styles["div-77"]}>
                  <div className={styles["alla-carta"]}>
                    <MenuRow slots={["https://framerusercontent.com/images/5Yc7sVtPO1hgKw1UzWrhYimudpc.jpg?scale-down-to=1024&width=1120&height=1500","https://framerusercontent.com/images/nRU7I69G3ybF1HdWq2IfZ2R2Y.jpg?scale-down-to=1024&width=1130&height=1500","DESSERTS","IV","VIEW MENU"]} />
                  </div>
                </div>
              </section>
              <section className={styles["note-from-the-kitchen"]}>
                <div className={styles["div-77"]}>
                  <div className={styles["decor-ring-bottom-left"]}>
                    <DecorRing5 slots={[]} />
                  </div>
                </div>
                <div className={styles["div-77"]}>
                  <div className={styles["decor-ring-right"]}>
                    <DecorRing6 slots={[]} />
                  </div>
                </div>
                <div className={styles["glow-top-left"]} />
                <div className={styles["photo-wrap"]}>
                  <div className={styles["shade-3"]} />
                  <div className={styles["kitchen-photo"]}>
                    <div className={styles["div-112"]}>
                      <div className={styles["div-113"]}>
                        <img className={styles["img-36"]} src={slots[73] ?? "https://framerusercontent.com/images/fbLCQbE8t7q012sWue0zl5RXMXY.jpg?scale-down-to=1024&width=2200&height=1504"} alt="" />
                      </div>
                    </div>
                  </div>
                  <div className={styles["card"] + " " + styles["rv-1"]} data-reveal>
                    <div className={styles["div-77"]}>
                      <div className={styles["cartouche-shape"]}>
                        <div className={styles["div-114"]}>
                          <img className={styles["img-37"]} src={slots[74] ?? "https://framerusercontent.com/images/WY37fYPPrRifVzNMPQt2fExqBWM.png?scale-down-to=1024&width=1000&height=1280"} alt="" />
                        </div>
                      </div>
                    </div>
                    <div className={styles["content-3"]}>
                      <div className={styles["heading-and-text"]}>
                        <div className={styles["div-115"]}>
                          <div className={styles["p-79"]}>
                            {"A note from"}
                            <br className={styles["br"]} />
                            {"our kitchen"}
                          </div>
                        </div>
                        <div className={styles["div-116"]}>
                          <p className={styles["p-80"]}>{slots[75] ?? "Somewhere between the first glass and the last spoonful, the evening takes over. We cook slowly, the way it is done at home, and we never watch the clock."}</p>
                        </div>
                      </div>
                      <div className={styles["handwriting"]}>
                        <div className={styles["div-117"]}>
                          <p className={styles["p-81"]}>{slots[76] ?? "— What shall we have?"}</p>
                        </div>
                        <div className={styles["div-117"]}>
                          <p className={styles["p-82"]}>{slots[77] ?? "— Surprise us."}</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles["div-118"]}>
                      <p className={styles["p-83"]}>{slots[78] ?? "It is the question we hear most, and our favourite to answer."}</p>
                    </div>
                  </div>
                </div>
                <div className={styles["note-outro"]}>
                  <div className={styles["div-77"]}>
                    <div className={styles["decor-ring-right-2"]}>
                      <DecorRing7 slots={[]} />
                    </div>
                  </div>
                  <div className={styles["div-77"]}>
                    <div className={styles["decor-ring-left-2"]}>
                      <DecorRing8 slots={[]} />
                    </div>
                  </div>
                  <div className={styles["glow-bottom-right"]} />
                  <div className={styles["glow-left"]} />
                  <div className={styles["outro-title"] + " " + styles["rv-11"]} data-reveal style={{ transitionDelay: "476ms" }}>
                    <h2 className={styles["h2-8"]}>
                      <span className={styles["span-95"]}>{slots[79] ?? "An evening, quietly taken care of"}</span>
                    </h2>
                  </div>
                  <div className={styles["outro-text"]}>
                    <div className={styles["div-119"]}>
                      <div className={styles["span-96"]}>
                        <span className={styles["span-97"] + " " + styles["rv-9"]} data-reveal>{slots[80] ?? "We handle the details, so the table is simply yours: the first glass,"}</span>
                      </div>
                      <div className={styles["span-96"]}>
                        <span className={styles["span-97"] + " " + styles["rv-9"]} data-reveal style={{ transitionDelay: "52ms" }}>{slots[81] ?? "the unhurried courses, the last spoonful. Tell us when you would"}</span>
                      </div>
                      <div className={styles["span-96"]}>
                        <span className={styles["span-97"] + " " + styles["rv-9"]} data-reveal style={{ transitionDelay: "134ms" }}>{slots[82] ?? "like to come, and we will take care of the rest."}</span>
                      </div>
                    </div>
                  </div>
                  <div className={styles["div-77"]}>
                    <div className={styles["outro-button"] + " " + styles["rv-11"]} data-reveal style={{ transitionDelay: "52ms" }}>
                      <Button3 slots={["Step into the dining room"]} />
                    </div>
                  </div>
                </div>
              </section>
              <section className={styles["reviews"]}>
                <div className={styles["div-77"]}>
                  <div className={styles["decor-ring-bottom-right-2"]}>
                    <DecorRing9 slots={[]} />
                  </div>
                </div>
                <div className={styles["div-77"]}>
                  <div className={styles["decor-ring-left-3"]}>
                    <DecorRing10 slots={[]} />
                  </div>
                </div>
                <div className={styles["glow-top-right"]} />
                <div className={styles["heading-5"] + " " + styles["rv-3"]} data-reveal style={{ transitionDelay: "351ms" }}>
                  <div className={styles["div-77"]}>
                    <div className={styles["eyebrow-4"]}>
                      <Eyebrow4 slots={["Guest Book"]} />
                    </div>
                  </div>
                  <div className={styles["div-77"]}>
                    <div className={styles["div-110"]}>
                      <SectionHeading2 slots={["Kind words","Guest reviews"]} />
                    </div>
                  </div>
                  <div className={styles["div-77"]}>
                    <div className={styles["title-line"]}>
                      <TitleLine slots={[]} />
                    </div>
                  </div>
                </div>
                <div className={styles["reviews-slider"]} data-reviews>
                  <div className={styles["div-120"]}>
                    <div className={styles["div-121"]} data-review-track>
                      <div className={styles["div-122"]} data-review-rail>
                        <div className={styles["div-123"]}>
                          <div className={styles["div-124"]}>
                            <div className={styles["div-125"]}>
                              <div className={styles["div-126"]}>
                                <ReviewCard slots={["I","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","The kind of evening you replay for weeks. The room glows, the pasta is perfect, and nobody ever rushes you.","Charlotte H."]} />
                              </div>
                            </div>
                            <div className={styles["div-125"]}>
                              <div className={styles["div-126"]}>
                                <ReviewCard slots={["II","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","Quietly extraordinary. Every plate arrived like a small painting, and the Barolo they suggested was a revelation.","James & Olivia W."]} />
                              </div>
                            </div>
                            <div className={styles["div-125"]}>
                              <div className={styles["div-126"]}>
                                <ReviewCard slots={["III","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","Unhurried, softly lit and genuinely warm. The tagliatelle alone is worth the detour, and the wine list is a pleasure to wander through.","Marco B."]} />
                              </div>
                            </div>
                            <div className={styles["div-127"]}>
                              <div className={styles["div-126"]}>
                                <ReviewCard slots={["IV","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","Italy without the airfare. The service is graceful, the cellar is serious and the dessert is worth the trip alone.","Eleanor S."]} />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles["div-123"]}>
                          <div className={styles["div-124"]}>
                            <div className={styles["div-127"]}>
                              <div className={styles["div-126"]}>
                                <ReviewCard slots={["I","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","The kind of evening you replay for weeks. The room glows, the pasta is perfect, and nobody ever rushes you.","Charlotte H."]} />
                              </div>
                            </div>
                            <div className={styles["div-127"]}>
                              <div className={styles["div-126"]}>
                                <ReviewCard slots={["II","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","Quietly extraordinary. Every plate arrived like a small painting, and the Barolo they suggested was a revelation.","James & Olivia W."]} />
                              </div>
                            </div>
                            <div className={styles["div-125"]}>
                              <div className={styles["div-126"]}>
                                <ReviewCard slots={["III","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","Unhurried, softly lit and genuinely warm. The tagliatelle alone is worth the detour, and the wine list is a pleasure to wander through.","Marco B."]} />
                              </div>
                            </div>
                            <div className={styles["div-125"]}>
                              <div className={styles["div-126"]}>
                                <ReviewCard slots={["IV","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","Italy without the airfare. The service is graceful, the cellar is serious and the dessert is worth the trip alone.","Eleanor S."]} />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles["div-123"]}>
                          <div className={styles["div-124"]}>
                            <div className={styles["div-125"]}>
                              <div className={styles["div-126"]}>
                                <ReviewCard slots={["I","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","The kind of evening you replay for weeks. The room glows, the pasta is perfect, and nobody ever rushes you.","Charlotte H."]} />
                              </div>
                            </div>
                            <div className={styles["div-125"]}>
                              <div className={styles["div-126"]}>
                                <ReviewCard slots={["II","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","Quietly extraordinary. Every plate arrived like a small painting, and the Barolo they suggested was a revelation.","James & Olivia W."]} />
                              </div>
                            </div>
                            <div className={styles["div-125"]}>
                              <div className={styles["div-126"]}>
                                <ReviewCard slots={["III","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","Unhurried, softly lit and genuinely warm. The tagliatelle alone is worth the detour, and the wine list is a pleasure to wander through.","Marco B."]} />
                              </div>
                            </div>
                            <div className={styles["div-125"]}>
                              <div className={styles["div-126"]}>
                                <ReviewCard slots={["IV","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","Italy without the airfare. The service is graceful, the cellar is serious and the dessert is worth the trip alone.","Eleanor S."]} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <States
                      a={<>
                        <div className={styles["div-128"]}>
                          <button className={styles["button"]} data-review-prev aria-label="Previous review">
                            <SvgGraphic className={styles["svg-8"]} html={"<svg viewBox=\"0 0 40 10\" width=\"34\" height=\"9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" data-f2c-idx=\"1000\"><path d=\"M40 5H2M7 1 2 5l5 4\" data-f2c-idx=\"1001\"></path></svg>"} />
                          </button>
                          <div className={styles["span-98"]} data-review-count>
                            <b className={styles["b"]}>{"01"}</b>
                            {" / "}
                            {"04"}
                          </div>
                          <button className={styles["button"]} data-review-next aria-label="Next review">
                            <SvgGraphic className={styles["svg-8"]} html={"<svg viewBox=\"0 0 40 10\" width=\"34\" height=\"9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" data-f2c-idx=\"1005\"><path d=\"M0 5h38M33 1l5 4-5 4\" data-f2c-idx=\"1006\"></path></svg>"} />
                          </button>
                        </div>
                      </>}
                      b={<>
                        <div className={styles["div-128"]}>
                          <button className={styles["button-2"]} data-review-prev aria-label="Previous review">
                            <SvgGraphic className={styles["svg-9"]} html={"<svg viewBox=\"0 0 40 10\" width=\"34\" height=\"9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" data-f2c-idx=\"1000\"><path d=\"M40 5H2M7 1 2 5l5 4\" data-f2c-idx=\"1001\"></path></svg>"} />
                          </button>
                          <div className={styles["span-99"]} data-review-count>
                            <b className={styles["b"]}>{"04"}</b>
                            {" / "}
                            {"04"}
                          </div>
                          <button className={styles["button"]} data-review-next aria-label="Next review">
                            <SvgGraphic className={styles["svg-10"]} html={"<svg viewBox=\"0 0 40 10\" width=\"34\" height=\"9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" data-f2c-idx=\"1005\"><path d=\"M0 5h38M33 1l5 4-5 4\" data-f2c-idx=\"1006\"></path></svg>"} />
                          </button>
                        </div>
                      </>}
                    />
                  </div>
                </div>
                <div className={styles["ornament-10"]}>
                  <div className={styles["div-85"]}>
                    <img className={styles["img-27"]} src={slots[83] ?? "https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"} alt="" />
                  </div>
                </div>
                <div className={styles["ornament-11"]}>
                  <div className={styles["div-36"]}>
                    <img className={styles["img-11"]} src={slots[84] ?? "https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"} alt="" />
                  </div>
                </div>
              </section>
            </main>
            <div className={styles["preloader"]} data-preloader>
              <div className={styles["div-129"]} data-preloader-panel>
                <div className={styles["div-130"]} data-preloader-mark>
                  <SvgGraphic className={styles["svg-11"]} html={"<svg viewBox=\"0 0 100 100\" data-f2c-idx=\"1017\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\".8\" data-f2c-idx=\"1018\"><circle cx=\"50\" cy=\"50\" r=\"46\" data-f2c-idx=\"1019\"></circle><circle cx=\"50\" cy=\"50\" r=\"40\" data-f2c-idx=\"1020\"></circle><g stroke-linecap=\"round\" data-f2c-idx=\"1021\"><path d=\"M50 4v8M50 88v8M4 50h8M88 50h8M17.5 17.5l5.6 5.6M76.9 76.9l5.6 5.6M82.5 17.5l-5.6 5.6M23.1 76.9l-5.6 5.6\" data-f2c-idx=\"1022\"></path></g></g><text x=\"50\" y=\"66\" text-anchor=\"middle\" font-family=\"Della Respira, serif\" font-style=\"italic\" font-size=\"40\" fill=\"currentColor\" data-f2c-idx=\"1023\" style=\"font-family:&quot;Della Respira&quot;, serif;font-size:40px;font-weight:400;color:rgb(230, 192, 141);text-align:start;\">B</text></svg>"} />
                </div>
                <div className={styles["div-131"]} data-preloader-word>{slots[85] ?? "Bordò"}</div>
              </div>
            </div>
          </div>
          <div className={styles["div-132"]} />
          <div className={styles["div-133"]} />
          <div className={styles["reservations-2"]}>
            <div className={styles["div-77"]}>
              <ReservationsSection slots={["https://framerusercontent.com/images/GXErEY95PmQyfAD3GcWZaHGz0.jpg?width=982&height=1500","https://framerusercontent.com/images/8RhuxH3m7ayZlykPcX4IxdY7hTE.png?width=624&height=780","https://framerusercontent.com/images/RcsZ2ZgJ0XWmHFFQjVi6vvfPs.jpg?width=876&height=1500","Reservations","Good evening","Reserve your evening","Date","Time","12:00","13:30","18:00","19:30","20:00","21:30","Guests","1","2","3","4","5","6","7+","Email","Request table","Confirmed by email. Free cancellation up to 24 hours before. Prefer to talk? Call +44 20 7946 0321.","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"]} />
            </div>
          </div>
          <div className={styles["div-134"]}>
            <div className={styles["div-77"]}>
              <Footer slots={["https://framerusercontent.com/images/BmlPwsbbvIak4UzoRUtHaSeO0fk.png?width=480&height=480","https://framerusercontent.com/images/0zioPpBzvT7rOCH474Xd8WY5QSs.png?width=1440&height=900","Contact","info@bordo.com","+44 20 7946 0321","Follow Us","Visit","14 Mayfair Passage, London W1K 4QB, United Kingdom","Opening hours","Tuesday – Saturday: 12:00 – 22:00","Sunday: 12:00 – 21:00","Explore","S","t","o","r","y","S","t","o","r","y","M","e","n","u","s","M","e","n","u","s","G","a","l","l","e","r","y","G","a","l","l","e","r","y","J","o","u","r","n","a","l","J","o","u","r","n","a","l","R","e","s","e","r","v","a","t","i","o","n","s","R","e","s","e","r","v","a","t","i","o","n","s","C","o","n","t","a","c","t","C","o","n","t","a","c","t","© 2026 Bordo Ristorante","Made in Framer","by Slava Burian","Privacy","Terms"]} />
            </div>
          </div>
          <div className={styles["site-header"]}>
            <div className={styles["div-77"]}>
              <SiteHeader slots={["Menu","020 7946 0321","Make a booking","https://framerusercontent.com/images/0zioPpBzvT7rOCH474Xd8WY5QSs.png?width=1440&height=900","H","O","M","E","H","O","M","E","O","U","R","S","T","O","R","Y","O","U","R","S","T","O","R","Y","M","E","N","U","S","M","E","N","U","S","G","A","L","L","E","R","Y","G","A","L","L","E","R","Y","J","O","U","R","N","A","L","J","O","U","R","N","A","L","R","E","S","E","R","V","A","T","I","O","N","S","R","E","S","E","R","V","A","T","I","O","N","S","C","O","N","T","A","C","T","C","O","N","T","A","C","T","T: 020 7946 0321","E: info@bordo.com","https://framerusercontent.com/images/7SJukYKWFJuRzYOwHD250RfqILg.jpg?width=1500&height=1130","https://framerusercontent.com/images/W7LqTz63hVV468mUthmeHHfDxQ.jpg?width=840&height=1500","https://framerusercontent.com/images/RcsZ2ZgJ0XWmHFFQjVi6vvfPs.jpg?scale-down-to=1024&width=876&height=1500","https://framerusercontent.com/images/pyCv2aEHs9UOqAfZ2n6r1dpvW9s.jpg?scale-down-to=1024&width=876&height=1500","https://framerusercontent.com/images/faqbR2JTtrj4w9QziDTb1bNZ8s.jpg?scale-down-to=512&width=1500&height=850","https://framerusercontent.com/images/GXErEY95PmQyfAD3GcWZaHGz0.jpg?width=982&height=1500"]} />
            </div>
          </div>
          <div className={styles["smoke-cursor"]}>
            <div className={styles["canvas"]} data-smoke-canvas />
          </div>
          <div className={styles["div-135"]}>
            <RemixButton slots={["Remix template"]} />
          </div>
          <div className={styles["smooth-scroll"]}>
            <div className={styles["div-136"]} />
          </div>
        </div>
        <MainLayout2 slots={[]} />
      </div>
      <div className={styles["div-137"]}>
        <a className={styles["light"]} href="https://www.framer.com">
          <div className={styles["backdrop"]} />
          <div className={styles["content-4"]}>
            <div className={styles["div-138"]}>
              <Framer slots={[]} />
            </div>
            <p className={styles["p-84"]}>{slots[0] ?? "Create a free website with Framer, the website builder loved by startups, designers and agencies."}</p>
            <Text slots={[]} />
          </div>
          <div className={styles["bottom"]} />
          <div className={styles["border"]} />
        </a>
      </div>
      <div className={styles["div-139"]}>
        <SvgGraphic className={styles["svg-12"]} html={"<svg viewBox=\"-130 -960 4590 1000\" width=\"152\" height=\"32\" id=\"svg-535995889_4315\" data-f2c-idx=\"1644\"><path fill=\"#F4E4D6\" d=\"M312.3 -501.8 L453.1 -893.4 L506.9 -893.4 Q579.8 -893.4 619.5 -853.1 Q659.2 -812.8 659.2 -747.5 Q659.2 -689.9 642.6 -643.8 Q625.9 -597.8 595.2 -566.4 Q564.5 -535.0 522.9 -518.4 Q481.3 -501.8 431.4 -501.8 Z M139.5 -19.2 L304.6 -483.8 L369.9 -483.8 Q409.6 -483.8 435.8 -480.6 Q462.1 -477.4 487.7 -464.6 Q501.8 -458.2 515.8 -446.1 Q529.9 -433.9 542.1 -416.6 Q554.2 -399.4 561.9 -375.0 Q569.6 -350.7 569.6 -318.7 Q569.6 -271.4 551.0 -217.0 Q532.5 -162.6 493.4 -117.8 Q454.4 -73.0 394.9 -42.9 Q335.4 -12.8 252.2 -12.8 Q224.0 -12.8 195.8 -14.7 Q167.7 -16.6 139.5 -19.2 Z M337.9 -893.4 L21.8 -17.9 L-107.5 -17.9 L-112.6 -0.0 L73.0 -0.0 Q121.6 -0.0 167.0 1.9 Q212.5 3.8 259.8 3.8 Q335.4 3.8 411.5 -13.4 Q487.7 -30.7 548.5 -65.3 Q609.3 -99.8 647.0 -151.0 Q684.8 -202.2 684.8 -268.8 Q684.8 -327.7 657.3 -368.0 Q629.8 -408.3 593.3 -433.3 Q556.8 -458.2 521.0 -471.0 Q485.1 -483.8 468.5 -487.7 L471.0 -490.2 Q489.0 -490.2 519.0 -494.7 Q549.1 -499.2 583.0 -509.4 Q617.0 -519.7 652.2 -536.3 Q687.4 -553.0 715.5 -577.9 Q743.7 -602.9 761.6 -636.8 Q779.5 -670.7 779.5 -714.2 Q779.5 -762.9 757.1 -800.0 Q734.7 -837.1 695.7 -862.1 Q656.6 -887.0 602.2 -899.2 Q547.8 -911.4 482.6 -911.4 L194.6 -911.4 L189.4 -893.4 Z M990.7 -335.4 Q990.7 -488.8 1093.2 -581.5 Q1195.8 -674.3 1349.1 -674.3 Q1503.9 -674.3 1607.7 -582.5 Q1711.4 -490.7 1711.4 -332.0 Q1711.4 -178.2 1612.0 -83.0 Q1512.7 12.2 1350.6 12.2 Q1192.9 12.2 1091.8 -83.0 Q990.7 -178.2 990.7 -335.4 Z M1102.5 -332.0 Q1102.5 -172.4 1166.2 -92.3 Q1230.0 -12.2 1357.4 -12.2 Q1469.2 -12.2 1534.2 -92.3 Q1599.1 -172.4 1599.1 -331.1 Q1599.1 -485.4 1535.1 -567.6 Q1471.2 -649.9 1349.6 -649.9 Q1230.0 -649.9 1166.2 -569.6 Q1102.5 -489.3 1102.5 -332.0 Z M2599.2 -0.0 L2421.0 -0.0 Q2373.7 -33.2 2276.0 -173.8 Q2244.8 -218.8 2211.1 -260.0 Q2177.4 -301.3 2164.7 -310.3 Q2152.0 -319.3 2125.1 -319.3 L2098.8 -319.3 L2098.8 -172.4 Q2098.8 -94.2 2102.4 -70.1 Q2106.1 -45.9 2121.9 -34.2 Q2137.8 -22.5 2182.7 -22.5 L2214.5 -22.5 L2214.5 -0.0 L1897.6 -0.0 L1897.6 -22.5 L1919.1 -22.5 Q1961.5 -22.5 1977.9 -33.2 Q1994.3 -43.9 1998.7 -66.7 Q2003.1 -89.4 2003.1 -172.4 L2003.1 -497.1 Q2003.1 -576.2 1998.7 -599.1 Q1994.3 -622.1 1979.1 -630.9 Q1964.0 -639.6 1913.7 -639.6 L1902.5 -639.6 L1902.5 -662.1 L1997.2 -667.0 Q2091.9 -671.4 2147.6 -671.4 Q2242.3 -671.4 2301.6 -653.8 Q2361.0 -636.2 2397.6 -596.2 Q2434.2 -556.2 2434.2 -500.5 Q2434.2 -435.5 2386.4 -389.6 Q2338.5 -343.8 2245.7 -332.5 Q2287.2 -312.5 2379.5 -188.0 Q2454.7 -86.9 2497.7 -55.7 Q2540.7 -24.4 2599.2 -22.5 Z M2098.8 -341.8 Q2135.4 -342.8 2174.4 -344.7 Q2213.5 -346.7 2242.3 -355.5 Q2271.1 -364.3 2288.9 -381.1 Q2306.8 -397.9 2317.0 -425.3 Q2327.3 -452.6 2327.3 -492.7 Q2327.3 -562.5 2292.4 -604.5 Q2257.4 -646.5 2140.3 -646.5 Q2122.2 -646.5 2098.8 -644.5 Z M2734.6 -656.7 L2843.5 -662.1 Q2979.8 -668.9 3027.1 -668.9 Q3174.6 -668.9 3257.1 -624.0 Q3339.6 -579.1 3379.9 -502.2 Q3420.2 -425.3 3420.2 -324.7 Q3420.2 -252.0 3398.2 -191.7 Q3376.2 -131.3 3337.9 -91.6 Q3299.6 -51.8 3249.0 -31.0 Q3198.5 -10.3 3153.1 -5.1 Q3107.7 -0.0 3025.2 -0.0 L2731.7 -0.0 L2731.7 -22.5 L2759.0 -22.5 Q2801.5 -22.5 2817.9 -33.2 Q2834.2 -43.9 2838.9 -66.7 Q2843.5 -89.4 2843.5 -172.4 L2843.5 -491.7 Q2843.5 -570.8 2838.9 -594.0 Q2834.2 -617.2 2819.4 -625.7 Q2804.5 -634.3 2754.2 -634.3 L2734.6 -634.3 Z M2938.7 -643.1 L2938.7 -200.7 Q2938.7 -102.5 2942.4 -74.2 Q2946.1 -45.9 2964.4 -34.4 Q2982.7 -22.9 3041.8 -22.9 Q3128.2 -22.9 3183.9 -46.6 Q3239.5 -70.3 3276.9 -139.9 Q3314.2 -209.5 3314.2 -317.4 Q3314.2 -401.4 3292.5 -467.3 Q3270.8 -533.2 3230.2 -574.5 Q3189.7 -615.7 3140.4 -630.6 Q3091.1 -645.5 3013.9 -645.5 Q2976.8 -645.5 2938.7 -643.1 Z M3632.7 -335.4 Q3632.7 -488.8 3735.3 -581.5 Q3837.8 -674.3 3991.1 -674.3 Q4145.9 -674.3 4249.7 -582.5 Q4353.4 -490.7 4353.4 -332.0 Q4353.4 -178.2 4254.1 -83.0 Q4154.7 12.2 3992.6 12.2 Q3834.9 12.2 3733.8 -83.0 Q3632.7 -178.2 3632.7 -335.4 Z M3744.5 -332.0 Q3744.5 -172.4 3808.3 -92.3 Q3872.0 -12.2 3999.4 -12.2 Q4111.2 -12.2 4176.2 -92.3 Q4241.1 -172.4 4241.1 -331.1 Q4241.1 -485.4 4177.2 -567.6 Q4113.2 -649.9 3991.6 -649.9 Q3872.0 -649.9 3808.3 -569.6 Q3744.5 -489.3 3744.5 -332.0 Z \" data-f2c-idx=\"1645\"></path><path fill=\"#E0B070\" d=\"M3857.8 -915 Q4002.8 -850 4102.8 -750 L4042.8 -715 Q3932.8 -800 3867.8 -860 Z\" data-f2c-idx=\"1646\"></path></svg>"} />
        <SvgGraphic className={styles["svg-13"]} html={"<svg viewBox=\"0 0 24 24\" width=\"11\" height=\"11\" fill=\"none\" stroke=\"#f4e4d6\" stroke-width=\"0.9\" id=\"svg1838871508_205\" data-f2c-idx=\"1647\"><path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z\" data-f2c-idx=\"1648\"></path></svg>"} />
        <SvgGraphic className={styles["svg-14"]} html={"<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"rgba(244,228,214,0.82)\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" id=\"svg457320116_345\" data-f2c-idx=\"1649\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\" data-f2c-idx=\"1650\"></rect><circle cx=\"12\" cy=\"12\" r=\"4\" data-f2c-idx=\"1651\"></circle><circle cx=\"17.5\" cy=\"6.5\" r=\"0.6\" fill=\"rgba(244,228,214,0.82)\" data-f2c-idx=\"1652\"></circle></svg>"} />
        <SvgGraphic className={styles["svg-14"]} html={"<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"rgba(244,228,214,0.82)\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" id=\"svg1623447689_276\" data-f2c-idx=\"1653\"><path d=\"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z\" data-f2c-idx=\"1654\"></path></svg>"} />
        <SvgGraphic className={styles["svg-14"]} html={"<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"rgba(244,228,214,0.82)\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" id=\"svg-1076859790_411\" data-f2c-idx=\"1655\"><path d=\"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17\" data-f2c-idx=\"1656\"></path><path d=\"m10 15 5-3-5-3z\" data-f2c-idx=\"1657\"></path></svg>"} />
        <SvgGraphic className={styles["svg-15"]} html={"<svg id=\"1847681232\" display=\"block\" role=\"presentation\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" data-f2c-idx=\"1658\"><path d=\"M 16 8 C 16 12.993 10.461 18.193 8.601 19.799 C 8.245 20.067 7.755 20.067 7.399 19.799 C 5.539 18.193 0 12.993 0 8 C 0 3.582 3.582 0 8 0 C 12.418 0 16 3.582 16 8\" fill=\"transparent\" height=\"19.999750977479486px\" id=\"zACEDTd3v\" stroke-dasharray=\"\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"var(--js9iwy, 2)\" stroke=\"var(--1m973uw, rgb(0,0,0))\" transform=\"translate(4 2)\" width=\"16px\" data-f2c-idx=\"1659\"></path><path d=\"M 0 3 C 0 1.343 1.343 0 3 0 C 4.657 0 6 1.343 6 3 C 6 4.657 4.657 6 3 6 C 1.343 6 0 4.657 0 3 Z\" fill=\"transparent\" height=\"6px\" id=\"GafTI4h6_\" stroke-dasharray=\"\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"var(--js9iwy, 2)\" stroke=\"var(--1m973uw, rgb(0,0,0))\" transform=\"translate(9 7)\" width=\"6px\" data-f2c-idx=\"1660\"></path></svg>"} />
        <SvgGraphic className={styles["svg-15"]} html={"<svg id=\"4024583230\" display=\"block\" role=\"presentation\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" data-f2c-idx=\"1661\"><path d=\"M 0 0 L 6 6 L 12 0\" fill=\"transparent\" height=\"6px\" id=\"HLE2KBXxw\" stroke-dasharray=\"\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"var(--js9iwy, 2)\" stroke=\"var(--1m973uw, rgb(0,0,0))\" transform=\"translate(6 9)\" width=\"12px\" data-f2c-idx=\"1662\"></path></svg>"} />
        <SvgGraphic className={styles["svg-15"]} html={"<svg id=\"1954469862\" display=\"block\" role=\"presentation\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" data-f2c-idx=\"1663\"><path d=\"M 9.019 0.816 C 9.108 0.343 9.521 0 10.002 0 C 10.484 0 10.897 0.343 10.985 0.816 L 12.036 6.374 C 12.189 7.183 12.822 7.816 13.63 7.968 L 19.188 9.019 C 19.662 9.108 20.005 9.521 20.005 10.002 C 20.005 10.484 19.662 10.897 19.188 10.985 L 13.63 12.036 C 12.822 12.189 12.189 12.822 12.036 13.63 L 10.985 19.188 C 10.897 19.662 10.484 20.005 10.002 20.005 C 9.521 20.005 9.108 19.662 9.019 19.188 L 7.968 13.63 C 7.816 12.822 7.183 12.189 6.374 12.036 L 0.816 10.985 C 0.343 10.897 0 10.484 0 10.002 C 0 9.521 0.343 9.108 0.816 9.019 L 6.374 7.968 C 7.183 7.816 7.816 7.183 7.968 6.374 Z\" fill=\"transparent\" height=\"20.004788889056996px\" id=\"lRa5aMIvl\" stroke-dasharray=\"\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"var(--js9iwy, 2)\" stroke=\"var(--1m973uw, rgb(0,0,0))\" transform=\"translate(1.998 1.998)\" width=\"20.004788889056993px\" data-f2c-idx=\"1664\"></path></svg>"} />
      </div>
      <div className={styles["div-140"]}>
        <span className={styles["span-100"]}>{slots[0] ?? "Edit Content"}</span>
        <button className={styles["button-3"]}>
          <SvgGraphic className={styles["svg-16"]} html={"<svg role=\"presentation\" xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" fill=\"none\" data-f2c-idx=\"1668\"><path d=\"M1 9.414a1 1 0 0 1 .293-.707l7.469-7.469a1.75 1.75 0 0 1 2.476 0l1.524 1.524a1.75 1.75 0 0 1 0 2.476l-7.469 7.469a1 1 0 0 1-.707.293H2a1 1 0 0 1-1-1zM11.5 6.5l-4-4\" fill=\"transparent\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" data-f2c-idx=\"1669\"></path></svg>"} />
        </button>
      </div>
      <div className={styles["iframe"]} />
    </div>
  )
}
