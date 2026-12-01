import styles from "./styles.module.css"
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

export default function Menus({ slots = [] }: { slots?: string[] }) {
  return (
    <>
      <RevealWatcher />
      <div className={styles["div-166"]}>
        <div className={styles["div-167"]}>
          <div className={styles["div-168"]}>
            <main className={styles["main-3"]}>
              <section className={styles["hero"]}>
                <div className={styles["hero-photo"]}>
                  <div className={styles["div-73"]}>
                    <div className={styles["div-74"]}>
                      <img className={styles["img-24"]} src={slots[0] ?? "https://framerusercontent.com/images/qt4meQq5FjVCIzW71bth8Njkilw.jpg?scale-down-to=2048&width=5853&height=3892"} alt="" />
                    </div>
                  </div>
                </div>
                <div className={styles["hero-shade"]} />
                <div className={styles["hero-content"]}>
                  <div className={styles["hero-title"]}>
                    <div className={styles["hero-title-text-3"]}>
                      <h1 className={styles["h1-3"]}>
                        <div className={styles["div-169"]}>{slots[1] ?? "The"}</div>
                        <div className={styles["div-170"]}>
                          <span className={styles["span-83"]}>{slots[2] ?? "M"}</span>
                          <span className={styles["span-103"]}>{slots[3] ?? "E"}</span>
                          <span className={styles["span-78"]}>{slots[4] ?? "N"}</span>
                          <span className={styles["span-78"]}>{slots[5] ?? "U"}</span>
                          <span className={styles["span-101"]}>{slots[6] ?? "S"}</span>
                        </div>
                      </h1>
                    </div>
                  </div>
                  <div className={styles["divider-and-label"]}>
                    <div className={styles["div-78"]}>
                      <HeroDivider slots={[]} />
                    </div>
                    <div className={styles["div-171"]}>
                      <p className={styles["p-88"]}>{slots[7] ?? "Seasonal Italian · Dinner & Wine"}</p>
                    </div>
                  </div>
                </div>
                <div className={styles["hero-address"]}>
                  <MapPin slots={[]} />
                  <div className={styles["div-80"]}>
                    <p className={styles["p-67"]}>{slots[8] ?? "14 Mayfair Passage, London"}</p>
                  </div>
                </div>
                <a className={styles["scroll-cue-3"]} href="./#menu-tabs">
                  <ChevronDown slots={[]} />
                </a>
              </section>
              <div className={styles["intro-3"]}>
                <div className={styles["glow-5"]} />
                <div className={styles["decor-ring"]}>
                  <DecorRing11 slots={[]} />
                </div>
                <div className={styles["twinkle-star-2"]}>
                  <TwinkleStar slots={["https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"]} />
                </div>
                <div className={styles["content-9"]}>
                  <div className={styles["div-172"]}>
                    <div className={styles["div-173"]}>
                      <div className={styles["ornament-burst"]}>
                        <div className={styles["div-81"]}>
                          <img className={styles["img-25"]} src={slots[9] ?? "https://framerusercontent.com/images/DY8llbRdwQu7sUJEZtImlfwNm6Y.png?width=270&height=135"} alt="" />
                        </div>
                      </div>
                      <div className={styles["div-174"]}>
                        <div className={styles["section-heading-4"]}>
                          <SectionHeading7 slots={["Cooked with","the market"]} />
                        </div>
                        <div className={styles["intro-text"]}>
                          <div className={styles["p-89"]}>
                            <span className={styles["span-110"]}>{slots[10] ?? "What the market brings in the morning is on the pass by evening. Our menus follow the seasons, and so do we."}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={styles["photo-14"]}>
                      <div className={styles["pattern-crop"]}>
                        <div className={styles["pattern-panel-5"]}>
                          <PatternPanel4 slots={["https://framerusercontent.com/images/8RhuxH3m7ayZlykPcX4IxdY7hTE.png?width=624&height=780"]} />
                        </div>
                        <div className={styles["pattern-panel-6"]}>
                          <PatternPanel4 slots={["https://framerusercontent.com/images/8RhuxH3m7ayZlykPcX4IxdY7hTE.png?width=624&height=780"]} />
                        </div>
                      </div>
                      <div className={styles["clip-2"]}>
                        <div className={styles["photo-15"]}>
                          <div className={styles["div-175"]}>
                            <div className={styles["div-176"]}>
                              <img className={styles["img-44"]} src={slots[11] ?? "https://framerusercontent.com/images/rQ1trRJEgC8JxvBNsK0ElE9l7BI.jpg?scale-down-to=1024&width=5053&height=3369"} alt="" />
                            </div>
                          </div>
                        </div>
                        <div className={styles["tone-2"]} />
                      </div>
                    </div>
                  </div>
                  <div className={styles["columns-2"]}>
                    <div className={styles["div-177"]}>
                      <InfoColumn slots={["I","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","DRESS CODE","Smart, never stiff","Jackets are welcome but not required. We ask for smart attire; no sportswear or beachwear in the dining room."]} />
                    </div>
                    <div className={styles["divider-3"]} />
                    <div className={styles["info-column"]}>
                      <InfoColumn slots={["II","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","SEASONALITY","Led by the market","The menu is reviewed every week and fully refreshed four times a year. Some dishes may be unavailable on the day."]} />
                    </div>
                    <div className={styles["divider-3"]} />
                    <div className={styles["info-column-2"]}>
                      <InfoColumn2 slots={["III","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","THE KITCHEN","Cooked to order","Every dish is prepared when you order it, shared if you wish, and never rushed. Allergies are listed with each menu."]} />
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles["menu-area"]}>
                <div className={styles["glow-6"]} />
                <div className={styles["glow-7"]} />
                <div className={styles["decor-ring-2"]}>
                  <DecorRing11 slots={[]} />
                </div>
                <div className={styles["decor-ring-3"]}>
                  <DecorRing2 slots={[]} />
                </div>
                <div className={styles["twinkle-star-3"]}>
                  <TwinkleStar slots={["https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"]} />
                </div>
                <div className={styles["twinkle-star-4"]}>
                  <TwinkleStar slots={["https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"]} />
                </div>
                <div className={styles["twinkle-star-5"]}>
                  <TwinkleStar slots={["https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"]} />
                </div>
                <div className={styles["menu-tabs"]}>
                  <div className={styles["heading-block-2"]}>
                    <div className={styles["eyebrow-7"]}>
                      <Eyebrow4 slots={["THE MENUS"]} />
                    </div>
                    <div className={styles["section-heading-2"]}>
                      <SectionHeading5 slots={["Our menus","From our kitchen"]} />
                    </div>
                    <div className={styles["title-line"]}>
                      <TitleLine slots={[]} />
                    </div>
                  </div>
                  <div className={styles["tabs"]}>
                    <div className={styles["menu-tab"]}>
                      <MenuTab slots={["Dinner"]} />
                    </div>
                    <div className={styles["menu-tab-2"]}>
                      <MenuTab slots={["Lunch"]} />
                    </div>
                    <div className={styles["menu-tab-3"]}>
                      <MenuTab2 slots={["Desserts"]} />
                    </div>
                    <div className={styles["menu-tab-4"]}>
                      <MenuTab3 slots={["Wine"]} />
                    </div>
                  </div>
                  <div className={styles["anchor-dinner"]} />
                  <div className={styles["anchor-dinner"]} />
                  <div className={styles["anchor-dinner"]} />
                  <div className={styles["anchor-dinner"]} />
                </div>
                <div className={styles["menu-content"]}>
                  <div className={styles["content-10"]}>
                    <div className={styles["columns-3"]}>
                      <div className={styles["left-5"]}>
                        <div className={styles["entry"]}>
                          <div className={styles["course-starters"]}>
                            <div className={styles["numeral-4"]}>
                              <div className={styles["p-90"]}>
                                <span className={styles["span-63"]}>{slots[12] ?? "I"}</span>
                              </div>
                            </div>
                            <div className={styles["line-7"]} />
                            <div className={styles["title-12"]}>
                              <div className={styles["p-91"]}>
                                <span className={styles["span"]}>{slots[13] ?? "STARTERS"}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles["entry-2"]}>
                          <div className={styles["menu-item"]}>
                            <MenuItem slots={["Burrata with heritage tomatoes","£16","Basil oil, aged balsamic and warm focaccia.","V"]} />
                          </div>
                        </div>
                        <div className={styles["entry-2"]}>
                          <div className={styles["menu-item"]}>
                            <MenuItem slots={["Beef carpaccio","£19","Rocket, shaved Parmigiano and lemon.","GF · D"]} />
                          </div>
                        </div>
                        <div className={styles["entry-2"]}>
                          <div className={styles["menu-item"]}>
                            <MenuItem slots={["Seared scallops","£22","Cauliflower purée, brown butter and capers.","GF · D"]} />
                          </div>
                        </div>
                        <div className={styles["entry-2"]}>
                          <div className={styles["menu-item"]}>
                            <MenuItem slots={["Wood-fired octopus","£21","Chickpeas, ’nduja and charred lemon.","GF"]} />
                          </div>
                        </div>
                        <div className={styles["entry-3"]}>
                          <div className={styles["entry-3"]}>
                            <div className={styles["photo-oval"]}>
                              <div className={styles["photo-16"]}>
                                <div className={styles["clip-3"]}>
                                  <div className={styles["photo-17"]}>
                                    <div className={styles["div-178"]}>
                                      <div className={styles["div-179"]}>
                                        <img className={styles["img-45"]} src={slots[14] ?? "https://framerusercontent.com/images/bM30USrS5yoa2Raj3SruVISnw.jpg?scale-down-to=2048&width=4672&height=7008"} alt="" />
                                      </div>
                                    </div>
                                  </div>
                                  <div className={styles["tone-3"]} />
                                </div>
                                <div className={styles["outline-5"]} />
                                <div className={styles["twinkle-star-6"]}>
                                  <TwinkleStar slots={["https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"]} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles["entry"]}>
                          <div className={styles["course-starters"]}>
                            <div className={styles["numeral-3"]}>
                              <div className={styles["p-92"]}>
                                <span className={styles["span-63"]}>{slots[15] ?? "III"}</span>
                              </div>
                            </div>
                            <div className={styles["line-7"]} />
                            <div className={styles["title-13"]}>
                              <div className={styles["p-93"]}>
                                <span className={styles["span"]}>{slots[16] ?? "MAINS"}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles["entry-2"]}>
                          <div className={styles["menu-item"]}>
                            <MenuItem slots={["Dry-aged sirloin","£46","Bone-marrow jus, charred shallots.","GF"]} />
                          </div>
                        </div>
                        <div className={styles["entry-2"]}>
                          <div className={styles["menu-item"]}>
                            <MenuItem slots={["Roasted turbot","£44","Clams, fennel and white wine broth.","GF · D"]} />
                          </div>
                        </div>
                      </div>
                      <div className={styles["divider-line"]} />
                      <div className={styles["right-2"]}>
                        <div className={styles["entry"]}>
                          <div className={styles["course-starters"]}>
                            <div className={styles["numeral-5"]}>
                              <div className={styles["p-94"]}>
                                <span className={styles["span-63"]}>{slots[17] ?? "II"}</span>
                              </div>
                            </div>
                            <div className={styles["line-7"]} />
                            <div className={styles["title-14"]}>
                              <div className={styles["p-95"]}>
                                <span className={styles["span"]}>{slots[18] ?? "PASTA & RISOTTO"}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles["entry-2"]}>
                          <div className={styles["menu-item"]}>
                            <MenuItem slots={["Tagliatelle al tartufo","£34","Fresh egg pasta, butter and white truffle.","V · D"]} />
                          </div>
                        </div>
                        <div className={styles["entry-2"]}>
                          <div className={styles["menu-item"]}>
                            <MenuItem slots={["Rigatoni all’Amatriciana","£24","Guanciale, San Marzano tomato and pecorino.","D"]} />
                          </div>
                        </div>
                        <div className={styles["entry-3"]}>
                          <div className={styles["entry-3"]}>
                            <div className={styles["photo-circle"]}>
                              <div className={styles["photo-16"]}>
                                <div className={styles["clip-4"]}>
                                  <div className={styles["photo-17"]}>
                                    <div className={styles["div-178"]}>
                                      <div className={styles["div-179"]}>
                                        <img className={styles["img-45"]} src={slots[19] ?? "https://framerusercontent.com/images/bjfUxBVRRPEdTjBB61Axwobb0U.jpg?scale-down-to=1024&width=5472&height=3648"} alt="" />
                                      </div>
                                    </div>
                                  </div>
                                  <div className={styles["tone-3"]} />
                                </div>
                                <div className={styles["outline-6"]} />
                                <div className={styles["twinkle-star-7"]}>
                                  <TwinkleStar slots={["https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"]} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles["entry-2"]}>
                          <div className={styles["menu-item"]}>
                            <MenuItem slots={["Risotto allo zafferano","£28","Carnaroli rice, saffron and bone marrow.","GF · D"]} />
                          </div>
                        </div>
                        <div className={styles["entry-2"]}>
                          <div className={styles["menu-item"]}>
                            <MenuItem slots={["Ravioli di ricotta","£25","Spinach, sage butter and toasted hazelnuts.","V · N · D"]} />
                          </div>
                        </div>
                        <div className={styles["entry"]}>
                          <div className={styles["course-starters"]}>
                            <div className={styles["numeral-6"]}>
                              <div className={styles["p-96"]}>
                                <span className={styles["span-63"]}>{slots[20] ?? "IV"}</span>
                              </div>
                            </div>
                            <div className={styles["line-7"]} />
                            <div className={styles["title-15"]}>
                              <div className={styles["p-97"]}>
                                <span className={styles["span"]}>{slots[21] ?? "SIDES"}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles["entry-2"]}>
                          <div className={styles["menu-item"]}>
                            <MenuItem slots={["Roast potatoes","£7","Rosemary, sea salt and garlic.","VG · GF"]} />
                          </div>
                        </div>
                        <div className={styles["entry-2"]}>
                          <div className={styles["menu-item"]}>
                            <MenuItem slots={["Tenderstem broccoli","£7","Chilli, lemon and toasted almonds.","VG · GF · N"]} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={styles["dietary-legend"]}>
                      <DietaryLegend slots={["Dietary notes & allergens","V vegetarian   ·   VG vegan   ·   GF gluten-free   ·   N contains nuts   ·   D contains dairy","Please tell your waiter about any allergy or intolerance. Our kitchen handles nuts, gluten, dairy, shellfish and celery, and we will gladly adapt a dish for you."]} />
                    </div>
                  </div>
                </div>
                <div className={styles["section-end"]}>
                  <div className={styles["divider-2"]}>
                    <Divider slots={[]} />
                  </div>
                  <div className={styles["bridge"]}>
                    <div className={styles["p-98"]}>
                      <span className={styles["span-13"]}>{slots[22] ?? "YOUR TABLE IS WAITING"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </main>
          </div>
          <div className={styles["div-132"]} />
          <div className={styles["div-165"]} />
          <div className={styles["reservations-2"]}>
            <ReservationsSection slots={["https://framerusercontent.com/images/GXErEY95PmQyfAD3GcWZaHGz0.jpg?width=982&height=1500","https://framerusercontent.com/images/8RhuxH3m7ayZlykPcX4IxdY7hTE.png?width=624&height=780","https://framerusercontent.com/images/RcsZ2ZgJ0XWmHFFQjVi6vvfPs.jpg?width=876&height=1500","Reservations","Good evening","Reserve your evening","Date","Time","12:00","13:30","18:00","19:30","20:00","21:30","Guests","1","2","3","4","5","6","7+","Email","Request table","Confirmed by email. Free cancellation up to 24 hours before. Prefer to talk? Call +44 20 7946 0321.","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130","https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"]} />
          </div>
          <div className={styles["div-134"]}>
            <Footer slots={["https://framerusercontent.com/images/BmlPwsbbvIak4UzoRUtHaSeO0fk.png?width=480&height=480","https://framerusercontent.com/images/0zioPpBzvT7rOCH474Xd8WY5QSs.png?width=1440&height=900","Contact","info@bordo.com","+44 20 7946 0321","Follow Us","Visit","14 Mayfair Passage, London W1K 4QB, United Kingdom","Opening hours","Tuesday – Saturday: 12:00 – 22:00","Sunday: 12:00 – 21:00","Explore","S","t","o","r","y","S","t","o","r","y","M","e","n","u","s","M","e","n","u","s","G","a","l","l","e","r","y","G","a","l","l","e","r","y","J","o","u","r","n","a","l","J","o","u","r","n","a","l","R","e","s","e","r","v","a","t","i","o","n","s","R","e","s","e","r","v","a","t","i","o","n","s","C","o","n","t","a","c","t","C","o","n","t","a","c","t","© 2026 Bordo Ristorante","Made in Framer","by Slava Burian","Privacy","Terms"]} />
          </div>
          <div className={styles["site-header"]}>
            <SiteHeader slots={["Menu","020 7946 0321","Make a booking","https://framerusercontent.com/images/0zioPpBzvT7rOCH474Xd8WY5QSs.png?width=1440&height=900","H","O","M","E","H","O","M","E","O","U","R","S","T","O","R","Y","O","U","R","S","T","O","R","Y","M","E","N","U","S","M","E","N","U","S","G","A","L","L","E","R","Y","G","A","L","L","E","R","Y","J","O","U","R","N","A","L","J","O","U","R","N","A","L","R","E","S","E","R","V","A","T","I","O","N","S","R","E","S","E","R","V","A","T","I","O","N","S","C","O","N","T","A","C","T","C","O","N","T","A","C","T","T: 020 7946 0321","E: info@bordo.com","https://framerusercontent.com/images/7SJukYKWFJuRzYOwHD250RfqILg.jpg?scale-down-to=512&width=1500&height=1130","https://framerusercontent.com/images/W7LqTz63hVV468mUthmeHHfDxQ.jpg?scale-down-to=1024&width=840&height=1500","https://framerusercontent.com/images/RcsZ2ZgJ0XWmHFFQjVi6vvfPs.jpg?width=876&height=1500","https://framerusercontent.com/images/pyCv2aEHs9UOqAfZ2n6r1dpvW9s.jpg?scale-down-to=1024&width=876&height=1500","https://framerusercontent.com/images/faqbR2JTtrj4w9QziDTb1bNZ8s.jpg?scale-down-to=512&width=1500&height=850","https://framerusercontent.com/images/GXErEY95PmQyfAD3GcWZaHGz0.jpg?width=982&height=1500"]} />
          </div>
          <div className={styles["smoke-cursor"]}>
            <div className={styles["canvas"]} />
          </div>
          <div className={styles["div-135"]}>
            <RemixButton slots={["Remix template"]} />
          </div>
          <div className={styles["smooth-scroll-3"]}>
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
        <SvgGraphic className={styles["svg-15"]} html={"<svg display=\"block\" role=\"presentation\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" id=\"1847681232\" data-f2c-idx=\"1125\"><path d=\"M 16 8 C 16 12.993 10.461 18.193 8.601 19.799 C 8.245 20.067 7.755 20.067 7.399 19.799 C 5.539 18.193 0 12.993 0 8 C 0 3.582 3.582 0 8 0 C 12.418 0 16 3.582 16 8\" fill=\"transparent\" height=\"19.999750977479486px\" id=\"zACEDTd3v\" stroke-dasharray=\"\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"var(--js9iwy, 2)\" stroke=\"var(--1m973uw, rgb(0,0,0))\" transform=\"translate(4 2)\" width=\"16px\" data-f2c-idx=\"1126\"></path><path d=\"M 0 3 C 0 1.343 1.343 0 3 0 C 4.657 0 6 1.343 6 3 C 6 4.657 4.657 6 3 6 C 1.343 6 0 4.657 0 3 Z\" fill=\"transparent\" height=\"6px\" id=\"GafTI4h6_\" stroke-dasharray=\"\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"var(--js9iwy, 2)\" stroke=\"var(--1m973uw, rgb(0,0,0))\" transform=\"translate(9 7)\" width=\"6px\" data-f2c-idx=\"1127\"></path></svg>"} />
        <SvgGraphic className={styles["svg-15"]} html={"<svg display=\"block\" role=\"presentation\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" id=\"4024583230\" data-f2c-idx=\"1128\"><path d=\"M 0 0 L 6 6 L 12 0\" fill=\"transparent\" height=\"6px\" id=\"HLE2KBXxw\" stroke-dasharray=\"\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"var(--js9iwy, 2)\" stroke=\"var(--1m973uw, rgb(0,0,0))\" transform=\"translate(6 9)\" width=\"12px\" data-f2c-idx=\"1129\"></path></svg>"} />
        <SvgGraphic className={styles["svg-15"]} html={"<svg display=\"block\" role=\"presentation\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" id=\"1954469862\" data-f2c-idx=\"1130\"><path d=\"M 9.019 0.816 C 9.108 0.343 9.521 0 10.002 0 C 10.484 0 10.897 0.343 10.985 0.816 L 12.036 6.374 C 12.189 7.183 12.822 7.816 13.63 7.968 L 19.188 9.019 C 19.662 9.108 20.005 9.521 20.005 10.002 C 20.005 10.484 19.662 10.897 19.188 10.985 L 13.63 12.036 C 12.822 12.189 12.189 12.822 12.036 13.63 L 10.985 19.188 C 10.897 19.662 10.484 20.005 10.002 20.005 C 9.521 20.005 9.108 19.662 9.019 19.188 L 7.968 13.63 C 7.816 12.822 7.183 12.189 6.374 12.036 L 0.816 10.985 C 0.343 10.897 0 10.484 0 10.002 C 0 9.521 0.343 9.108 0.816 9.019 L 6.374 7.968 C 7.183 7.816 7.816 7.183 7.968 6.374 Z\" fill=\"transparent\" height=\"20.004788889056996px\" id=\"lRa5aMIvl\" stroke-dasharray=\"\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"var(--js9iwy, 2)\" stroke=\"var(--1m973uw, rgb(0,0,0))\" transform=\"translate(1.998 1.998)\" width=\"20.004788889056993px\" data-f2c-idx=\"1131\"></path></svg>"} />
        <SvgGraphic className={styles["svg-12"]} html={"<svg viewBox=\"-130 -960 4590 1000\" width=\"152\" height=\"32\" id=\"svg-535995889_4315\" data-f2c-idx=\"1132\"><path fill=\"#F4E4D6\" d=\"M312.3 -501.8 L453.1 -893.4 L506.9 -893.4 Q579.8 -893.4 619.5 -853.1 Q659.2 -812.8 659.2 -747.5 Q659.2 -689.9 642.6 -643.8 Q625.9 -597.8 595.2 -566.4 Q564.5 -535.0 522.9 -518.4 Q481.3 -501.8 431.4 -501.8 Z M139.5 -19.2 L304.6 -483.8 L369.9 -483.8 Q409.6 -483.8 435.8 -480.6 Q462.1 -477.4 487.7 -464.6 Q501.8 -458.2 515.8 -446.1 Q529.9 -433.9 542.1 -416.6 Q554.2 -399.4 561.9 -375.0 Q569.6 -350.7 569.6 -318.7 Q569.6 -271.4 551.0 -217.0 Q532.5 -162.6 493.4 -117.8 Q454.4 -73.0 394.9 -42.9 Q335.4 -12.8 252.2 -12.8 Q224.0 -12.8 195.8 -14.7 Q167.7 -16.6 139.5 -19.2 Z M337.9 -893.4 L21.8 -17.9 L-107.5 -17.9 L-112.6 -0.0 L73.0 -0.0 Q121.6 -0.0 167.0 1.9 Q212.5 3.8 259.8 3.8 Q335.4 3.8 411.5 -13.4 Q487.7 -30.7 548.5 -65.3 Q609.3 -99.8 647.0 -151.0 Q684.8 -202.2 684.8 -268.8 Q684.8 -327.7 657.3 -368.0 Q629.8 -408.3 593.3 -433.3 Q556.8 -458.2 521.0 -471.0 Q485.1 -483.8 468.5 -487.7 L471.0 -490.2 Q489.0 -490.2 519.0 -494.7 Q549.1 -499.2 583.0 -509.4 Q617.0 -519.7 652.2 -536.3 Q687.4 -553.0 715.5 -577.9 Q743.7 -602.9 761.6 -636.8 Q779.5 -670.7 779.5 -714.2 Q779.5 -762.9 757.1 -800.0 Q734.7 -837.1 695.7 -862.1 Q656.6 -887.0 602.2 -899.2 Q547.8 -911.4 482.6 -911.4 L194.6 -911.4 L189.4 -893.4 Z M990.7 -335.4 Q990.7 -488.8 1093.2 -581.5 Q1195.8 -674.3 1349.1 -674.3 Q1503.9 -674.3 1607.7 -582.5 Q1711.4 -490.7 1711.4 -332.0 Q1711.4 -178.2 1612.0 -83.0 Q1512.7 12.2 1350.6 12.2 Q1192.9 12.2 1091.8 -83.0 Q990.7 -178.2 990.7 -335.4 Z M1102.5 -332.0 Q1102.5 -172.4 1166.2 -92.3 Q1230.0 -12.2 1357.4 -12.2 Q1469.2 -12.2 1534.2 -92.3 Q1599.1 -172.4 1599.1 -331.1 Q1599.1 -485.4 1535.1 -567.6 Q1471.2 -649.9 1349.6 -649.9 Q1230.0 -649.9 1166.2 -569.6 Q1102.5 -489.3 1102.5 -332.0 Z M2599.2 -0.0 L2421.0 -0.0 Q2373.7 -33.2 2276.0 -173.8 Q2244.8 -218.8 2211.1 -260.0 Q2177.4 -301.3 2164.7 -310.3 Q2152.0 -319.3 2125.1 -319.3 L2098.8 -319.3 L2098.8 -172.4 Q2098.8 -94.2 2102.4 -70.1 Q2106.1 -45.9 2121.9 -34.2 Q2137.8 -22.5 2182.7 -22.5 L2214.5 -22.5 L2214.5 -0.0 L1897.6 -0.0 L1897.6 -22.5 L1919.1 -22.5 Q1961.5 -22.5 1977.9 -33.2 Q1994.3 -43.9 1998.7 -66.7 Q2003.1 -89.4 2003.1 -172.4 L2003.1 -497.1 Q2003.1 -576.2 1998.7 -599.1 Q1994.3 -622.1 1979.1 -630.9 Q1964.0 -639.6 1913.7 -639.6 L1902.5 -639.6 L1902.5 -662.1 L1997.2 -667.0 Q2091.9 -671.4 2147.6 -671.4 Q2242.3 -671.4 2301.6 -653.8 Q2361.0 -636.2 2397.6 -596.2 Q2434.2 -556.2 2434.2 -500.5 Q2434.2 -435.5 2386.4 -389.6 Q2338.5 -343.8 2245.7 -332.5 Q2287.2 -312.5 2379.5 -188.0 Q2454.7 -86.9 2497.7 -55.7 Q2540.7 -24.4 2599.2 -22.5 Z M2098.8 -341.8 Q2135.4 -342.8 2174.4 -344.7 Q2213.5 -346.7 2242.3 -355.5 Q2271.1 -364.3 2288.9 -381.1 Q2306.8 -397.9 2317.0 -425.3 Q2327.3 -452.6 2327.3 -492.7 Q2327.3 -562.5 2292.4 -604.5 Q2257.4 -646.5 2140.3 -646.5 Q2122.2 -646.5 2098.8 -644.5 Z M2734.6 -656.7 L2843.5 -662.1 Q2979.8 -668.9 3027.1 -668.9 Q3174.6 -668.9 3257.1 -624.0 Q3339.6 -579.1 3379.9 -502.2 Q3420.2 -425.3 3420.2 -324.7 Q3420.2 -252.0 3398.2 -191.7 Q3376.2 -131.3 3337.9 -91.6 Q3299.6 -51.8 3249.0 -31.0 Q3198.5 -10.3 3153.1 -5.1 Q3107.7 -0.0 3025.2 -0.0 L2731.7 -0.0 L2731.7 -22.5 L2759.0 -22.5 Q2801.5 -22.5 2817.9 -33.2 Q2834.2 -43.9 2838.9 -66.7 Q2843.5 -89.4 2843.5 -172.4 L2843.5 -491.7 Q2843.5 -570.8 2838.9 -594.0 Q2834.2 -617.2 2819.4 -625.7 Q2804.5 -634.3 2754.2 -634.3 L2734.6 -634.3 Z M2938.7 -643.1 L2938.7 -200.7 Q2938.7 -102.5 2942.4 -74.2 Q2946.1 -45.9 2964.4 -34.4 Q2982.7 -22.9 3041.8 -22.9 Q3128.2 -22.9 3183.9 -46.6 Q3239.5 -70.3 3276.9 -139.9 Q3314.2 -209.5 3314.2 -317.4 Q3314.2 -401.4 3292.5 -467.3 Q3270.8 -533.2 3230.2 -574.5 Q3189.7 -615.7 3140.4 -630.6 Q3091.1 -645.5 3013.9 -645.5 Q2976.8 -645.5 2938.7 -643.1 Z M3632.7 -335.4 Q3632.7 -488.8 3735.3 -581.5 Q3837.8 -674.3 3991.1 -674.3 Q4145.9 -674.3 4249.7 -582.5 Q4353.4 -490.7 4353.4 -332.0 Q4353.4 -178.2 4254.1 -83.0 Q4154.7 12.2 3992.6 12.2 Q3834.9 12.2 3733.8 -83.0 Q3632.7 -178.2 3632.7 -335.4 Z M3744.5 -332.0 Q3744.5 -172.4 3808.3 -92.3 Q3872.0 -12.2 3999.4 -12.2 Q4111.2 -12.2 4176.2 -92.3 Q4241.1 -172.4 4241.1 -331.1 Q4241.1 -485.4 4177.2 -567.6 Q4113.2 -649.9 3991.6 -649.9 Q3872.0 -649.9 3808.3 -569.6 Q3744.5 -489.3 3744.5 -332.0 Z \" data-f2c-idx=\"1133\"></path><path fill=\"#E0B070\" d=\"M3857.8 -915 Q4002.8 -850 4102.8 -750 L4042.8 -715 Q3932.8 -800 3867.8 -860 Z\" data-f2c-idx=\"1134\"></path></svg>"} />
        <SvgGraphic className={styles["svg-13"]} html={"<svg viewBox=\"0 0 24 24\" width=\"11\" height=\"11\" fill=\"none\" stroke=\"#f4e4d6\" stroke-width=\"0.9\" id=\"svg1838871508_205\" data-f2c-idx=\"1135\"><path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z\" data-f2c-idx=\"1136\"></path></svg>"} />
        <SvgGraphic className={styles["svg-14"]} html={"<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"rgba(244,228,214,0.82)\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" id=\"svg457320116_345\" data-f2c-idx=\"1137\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\" data-f2c-idx=\"1138\"></rect><circle cx=\"12\" cy=\"12\" r=\"4\" data-f2c-idx=\"1139\"></circle><circle cx=\"17.5\" cy=\"6.5\" r=\"0.6\" fill=\"rgba(244,228,214,0.82)\" data-f2c-idx=\"1140\"></circle></svg>"} />
        <SvgGraphic className={styles["svg-14"]} html={"<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"rgba(244,228,214,0.82)\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" id=\"svg1623447689_276\" data-f2c-idx=\"1141\"><path d=\"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z\" data-f2c-idx=\"1142\"></path></svg>"} />
        <SvgGraphic className={styles["svg-14"]} html={"<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"rgba(244,228,214,0.82)\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" id=\"svg-1076859790_411\" data-f2c-idx=\"1143\"><path d=\"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17\" data-f2c-idx=\"1144\"></path><path d=\"m10 15 5-3-5-3z\" data-f2c-idx=\"1145\"></path></svg>"} />
      </div>
      <div className={styles["div-140"]}>
        <span className={styles["span-100"]}>{slots[0] ?? "Edit Content"}</span>
        <button className={styles["button-3"]}>
          <SvgGraphic className={styles["svg-16"]} html={"<svg role=\"presentation\" xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" fill=\"none\" data-f2c-idx=\"1149\"><path d=\"M1 9.414a1 1 0 0 1 .293-.707l7.469-7.469a1.75 1.75 0 0 1 2.476 0l1.524 1.524a1.75 1.75 0 0 1 0 2.476l-7.469 7.469a1 1 0 0 1-.707.293H2a1 1 0 0 1-1-1zM11.5 6.5l-4-4\" fill=\"transparent\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" data-f2c-idx=\"1150\"></path></svg>"} />
        </button>
      </div>
      <div className={styles["iframe"]} />
    </>
  )
}
