import styles from "./styles.module.css"
import { SvgGraphic } from "./RichText"

export default function Footer({ slots = [] }: { slots?: string[] }) {
  return (
      <footer className={styles["desktop-2"]}>
        <div className={styles["div-37"]}>
          <div className={styles["div-38"]}>
            <a className={styles["variant-1-18"]} href="./#top">
              <div className={styles["monogram"]}>
                <div className={styles["div-39"]}>
                  <img className={styles["img-12"]} src={slots[0] ?? "https://framerusercontent.com/images/BmlPwsbbvIak4UzoRUtHaSeO0fk.png?width=480&height=480"} alt="" />
                </div>
              </div>
            </a>
          </div>
        </div>
        <div className={styles["glows"]}>
          <div className={styles["glow"]} />
          <div className={styles["glow-2"]} />
          <div className={styles["glow-3"]} />
          <div className={styles["glow-4"]} />
        </div>
        <div className={styles["pattern"]}>
          <div className={styles["div-40"]}>
            <img className={styles["img-13"]} src={slots[1] ?? "https://framerusercontent.com/images/0zioPpBzvT7rOCH474Xd8WY5QSs.png?width=1440&height=900"} alt="" />
          </div>
        </div>
        <div className={styles["footer-hero"]}>
          <div className={styles["logo"]}>
            <div className={styles["logo-2"]}>
              <div className={styles["logo-mark"]}>
                <div className={styles["div-41"]}>
                  <SvgGraphic className={styles["svg-4"]} html={"<svg style=\"width:100%;height:100%;\" viewBox=\"0 0 152 32\" preserveAspectRatio=\"none\" width=\"100%\" height=\"100%\" data-f2c-idx=\"1150\"><use href=\"#svg-535995889_4315\" data-f2c-idx=\"1151\"></use></svg>"} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles["footer-columns"]}>
          <div className={styles["ornament-5"]}>
            <div className={styles["line-3"]} />
            <div className={styles["diamond"]} />
            <div className={styles["line-3"]} />
          </div>
          <div className={styles["info-row"]}>
            <div className={styles["visit"]}>
              <div className={styles["div-42"]}>
                <div className={styles["visit-label"]}>
                  <p className={styles["p-22"]}>{slots[2] ?? "Contact"}</p>
                </div>
                <div className={styles["div-43"]}>
                  <div className={styles["div-44"]}>
                    <div className={styles["p-23"]}>
                      <a className={styles["a"]} href="mailto:info@bordo.com">{slots[3] ?? "info@bordo.com"}</a>
                    </div>
                  </div>
                  <div className={styles["div-44"]}>
                    <div className={styles["p-23"]}>
                      <a className={styles["a"]} href="tel:+442079460321">{slots[4] ?? "+44 20 7946 0321"}</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles["rule"]} />
              <div className={styles["follow-us"]}>
                <div className={styles["hours-label"]}>
                  <p className={styles["p-24"]}>{slots[5] ?? "Follow Us"}</p>
                </div>
                <div className={styles["social"]}>
                  <div className={styles["div-45"]}>
                    <div className={styles["variant-1-19"]}>
                      <div className={styles["div-46"]} />
                    </div>
                  </div>
                  <div className={styles["div-45"]}>
                    <div className={styles["variant-1-19"]}>
                      <div className={styles["div-46"]} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles["visit-col"]}>
              <div className={styles["div-47"]}>
                <div className={styles["visit-label-2"]}>
                  <p className={styles["p-25"]}>{slots[6] ?? "Visit"}</p>
                </div>
                <div className={styles["div-48"]}>
                  <p className={styles["p-26"]}>{slots[7] ?? "14 Mayfair Passage, London W1K 4QB, United Kingdom"}</p>
                </div>
              </div>
              <div className={styles["rule-2"]} />
              <div className={styles["opening-hours"]}>
                <div className={styles["hours-label-2"]}>
                  <p className={styles["p-27"]}>{slots[8] ?? "Opening hours"}</p>
                </div>
                <div className={styles["div-49"]}>
                  <div className={styles["hours-line"]}>
                    <p className={styles["p-28"]}>{slots[9] ?? "Tuesday – Saturday: 12:00 – 22:00"}</p>
                  </div>
                  <div className={styles["hours-line"]}>
                    <p className={styles["p-28"]}>{slots[10] ?? "Sunday: 12:00 – 21:00"}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles["explore"]}>
              <div className={styles["explore-label"]}>
                <div className={styles["p-29"]}>
                  <span className={styles["span-13"]}>{slots[11] ?? "Explore"}</span>
                </div>
              </div>
              <div className={styles["links"]}>
                <a className={styles["link-wrap"]} href="./about">
                  <div className={styles["story"] + " " + styles["rv-3"]} data-reveal>
                    <div className={styles["span-14"]}>
                      <div className={styles["span-15"]}>
                        <div className={styles["span-16"]}>
                          <i className={styles["i"]}>{slots[12] ?? "S"}</i>
                          <i className={styles["i-2"]}>{slots[13] ?? "t"}</i>
                          <i className={styles["i-3"]}>{slots[14] ?? "o"}</i>
                          <i className={styles["i-4"]}>{slots[15] ?? "r"}</i>
                          <i className={styles["i"]}>{slots[16] ?? "y"}</i>
                        </div>
                        <div className={styles["span-17"]}>
                          <i className={styles["i-5"]}>{slots[17] ?? "S"}</i>
                          <i className={styles["i-6"]}>{slots[18] ?? "t"}</i>
                          <i className={styles["i-7"]}>{slots[19] ?? "o"}</i>
                          <i className={styles["i-8"]}>{slots[20] ?? "r"}</i>
                          <i className={styles["i-5"]}>{slots[21] ?? "y"}</i>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
                <a className={styles["link-wrap-2"]} href="./menus">
                  <div className={styles["menus"] + " " + styles["rv-3"]} data-reveal style={{ transitionDelay: "164ms" }}>
                    <div className={styles["span-18"]}>
                      <div className={styles["span-19"]}>
                        <div className={styles["span-20"]}>
                          <i className={styles["i-9"]}>{slots[22] ?? "M"}</i>
                          <i className={styles["i"]}>{slots[23] ?? "e"}</i>
                          <i className={styles["i-10"]}>{slots[24] ?? "n"}</i>
                          <i className={styles["i-10"]}>{slots[25] ?? "u"}</i>
                          <i className={styles["i-4"]}>{slots[26] ?? "s"}</i>
                        </div>
                        <div className={styles["span-21"]}>
                          <i className={styles["i-11"]}>{slots[27] ?? "M"}</i>
                          <i className={styles["i-5"]}>{slots[28] ?? "e"}</i>
                          <i className={styles["i-12"]}>{slots[29] ?? "n"}</i>
                          <i className={styles["i-12"]}>{slots[30] ?? "u"}</i>
                          <i className={styles["i-8"]}>{slots[31] ?? "s"}</i>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
                <a className={styles["link-wrap-3"]} href="./gallery">
                  <div className={styles["gallery"] + " " + styles["rv-3"]} data-reveal style={{ transitionDelay: "242ms" }}>
                    <div className={styles["span-22"]}>
                      <div className={styles["span-23"]}>
                        <div className={styles["span-24"]}>
                          <i className={styles["i-13"]}>{slots[32] ?? "G"}</i>
                          <i className={styles["i-3"]}>{slots[33] ?? "a"}</i>
                          <i className={styles["i-2"]}>{slots[34] ?? "l"}</i>
                          <i className={styles["i-2"]}>{slots[35] ?? "l"}</i>
                          <i className={styles["i"]}>{slots[36] ?? "e"}</i>
                          <i className={styles["i-4"]}>{slots[37] ?? "r"}</i>
                          <i className={styles["i"]}>{slots[38] ?? "y"}</i>
                        </div>
                        <div className={styles["span-25"]}>
                          <i className={styles["i-14"]}>{slots[39] ?? "G"}</i>
                          <i className={styles["i-7"]}>{slots[40] ?? "a"}</i>
                          <i className={styles["i-6"]}>{slots[41] ?? "l"}</i>
                          <i className={styles["i-6"]}>{slots[42] ?? "l"}</i>
                          <i className={styles["i-5"]}>{slots[43] ?? "e"}</i>
                          <i className={styles["i-8"]}>{slots[44] ?? "r"}</i>
                          <i className={styles["i-5"]}>{slots[45] ?? "y"}</i>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
                <a className={styles["link-wrap-2"]} href="./journal">
                  <div className={styles["menus"] + " " + styles["rv-3"]} data-reveal style={{ transitionDelay: "242ms" }}>
                    <div className={styles["span-18"]}>
                      <div className={styles["span-19"]}>
                        <div className={styles["span-20"]}>
                          <i className={styles["i-2"]}>{slots[46] ?? "J"}</i>
                          <i className={styles["i-3"]}>{slots[47] ?? "o"}</i>
                          <i className={styles["i-10"]}>{slots[48] ?? "u"}</i>
                          <i className={styles["i-4"]}>{slots[49] ?? "r"}</i>
                          <i className={styles["i-10"]}>{slots[50] ?? "n"}</i>
                          <i className={styles["i-3"]}>{slots[51] ?? "a"}</i>
                          <i className={styles["i-2"]}>{slots[52] ?? "l"}</i>
                        </div>
                        <div className={styles["span-21"]}>
                          <i className={styles["i-6"]}>{slots[53] ?? "J"}</i>
                          <i className={styles["i-7"]}>{slots[54] ?? "o"}</i>
                          <i className={styles["i-12"]}>{slots[55] ?? "u"}</i>
                          <i className={styles["i-8"]}>{slots[56] ?? "r"}</i>
                          <i className={styles["i-12"]}>{slots[57] ?? "n"}</i>
                          <i className={styles["i-7"]}>{slots[58] ?? "a"}</i>
                          <i className={styles["i-6"]}>{slots[59] ?? "l"}</i>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
                <a className={styles["link-wrap-4"]} href="./reservations">
                  <div className={styles["reservations"] + " " + styles["rv-3"]} data-reveal style={{ transitionDelay: "324ms" }}>
                    <div className={styles["span-26"]}>
                      <div className={styles["span-27"]}>
                        <div className={styles["span-28"]}>
                          <i className={styles["i-15"]}>{slots[60] ?? "R"}</i>
                          <i className={styles["i"]}>{slots[61] ?? "e"}</i>
                          <i className={styles["i-4"]}>{slots[62] ?? "s"}</i>
                          <i className={styles["i"]}>{slots[63] ?? "e"}</i>
                          <i className={styles["i-4"]}>{slots[64] ?? "r"}</i>
                          <i className={styles["i"]}>{slots[65] ?? "v"}</i>
                          <i className={styles["i-3"]}>{slots[66] ?? "a"}</i>
                          <i className={styles["i-2"]}>{slots[67] ?? "t"}</i>
                          <i className={styles["i-2"]}>{slots[68] ?? "i"}</i>
                          <i className={styles["i-3"]}>{slots[69] ?? "o"}</i>
                          <i className={styles["i-10"]}>{slots[70] ?? "n"}</i>
                          <i className={styles["i-4"]}>{slots[71] ?? "s"}</i>
                        </div>
                        <div className={styles["span-29"]}>
                          <i className={styles["i-16"]}>{slots[72] ?? "R"}</i>
                          <i className={styles["i-5"]}>{slots[73] ?? "e"}</i>
                          <i className={styles["i-8"]}>{slots[74] ?? "s"}</i>
                          <i className={styles["i-5"]}>{slots[75] ?? "e"}</i>
                          <i className={styles["i-8"]}>{slots[76] ?? "r"}</i>
                          <i className={styles["i-5"]}>{slots[77] ?? "v"}</i>
                          <i className={styles["i-7"]}>{slots[78] ?? "a"}</i>
                          <i className={styles["i-6"]}>{slots[79] ?? "t"}</i>
                          <i className={styles["i-6"]}>{slots[80] ?? "i"}</i>
                          <i className={styles["i-7"]}>{slots[81] ?? "o"}</i>
                          <i className={styles["i-12"]}>{slots[82] ?? "n"}</i>
                          <i className={styles["i-8"]}>{slots[83] ?? "s"}</i>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
                <a className={styles["contact"]} href="./contact">
                  <div className={styles["contact-2"] + " " + styles["rv-3"]} data-reveal style={{ transitionDelay: "324ms" }}>
                    <div className={styles["span-30"]}>
                      <div className={styles["span-31"]}>
                        <div className={styles["span-32"]}>
                          <i className={styles["i-17"]}>{slots[84] ?? "C"}</i>
                          <i className={styles["i-3"]}>{slots[85] ?? "o"}</i>
                          <i className={styles["i-10"]}>{slots[86] ?? "n"}</i>
                          <i className={styles["i-2"]}>{slots[87] ?? "t"}</i>
                          <i className={styles["i-3"]}>{slots[88] ?? "a"}</i>
                          <i className={styles["i"]}>{slots[89] ?? "c"}</i>
                          <i className={styles["i-2"]}>{slots[90] ?? "t"}</i>
                        </div>
                        <div className={styles["span-33"]}>
                          <i className={styles["i-18"]}>{slots[91] ?? "C"}</i>
                          <i className={styles["i-7"]}>{slots[92] ?? "o"}</i>
                          <i className={styles["i-12"]}>{slots[93] ?? "n"}</i>
                          <i className={styles["i-6"]}>{slots[94] ?? "t"}</i>
                          <i className={styles["i-7"]}>{slots[95] ?? "a"}</i>
                          <i className={styles["i-5"]}>{slots[96] ?? "c"}</i>
                          <i className={styles["i-6"]}>{slots[97] ?? "t"}</i>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className={styles["legal"]}>
          <div className={styles["div-50"]}>
            <p className={styles["p-30"]}>{slots[98] ?? "© 2026 Bordo Ristorante"}</p>
          </div>
          <div className={styles["div-51"]}>
            <div className={styles["div-52"]}>
              <div className={styles["p-31"]}>
                <a className={styles["a-2"]} href="https://framer.link/vebn_">{slots[99] ?? "Made in Framer"}</a>
              </div>
            </div>
            <div className={styles["div-53"]} />
            <div className={styles["div-54"]}>
              <div className={styles["p-32"]}>
                <a className={styles["a-2"]} href="https://slavaburian.com/">{slots[100] ?? "by Slava Burian"}</a>
              </div>
            </div>
          </div>
          <div className={styles["div-55"]}>
            <div className={styles["div-56"]}>
              <div className={styles["p-33"]}>
                <a className={styles["a-3"]} href="./legal/privacy-policy">{slots[101] ?? "Privacy"}</a>
              </div>
            </div>
            <div className={styles["div-57"]}>
              <div className={styles["p-34"]}>
                <a className={styles["a-3"]} href="./legal/terms-of-use">{slots[102] ?? "Terms"}</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
  )
}
