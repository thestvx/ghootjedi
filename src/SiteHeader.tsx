import styles from "./styles.module.css"
import { SvgGraphic } from "./RichText"

export default function SiteHeader({ slots = [] }: { slots?: string[] }) {
  return (
      <header className={styles["closed"]} data-site-header>
        <div className={styles["bar"]}>
          <div className={styles["space-l"]} />
          <div className={styles["bar-row"]}>
            <div className={styles["left-3"]}>
              <button className={styles["menu-button"]} data-menu-toggle aria-expanded="false">
                <div className={styles["plus"]} data-menu-plus>
                  <div className={styles["line-h"]} />
                  <div className={styles["line-v"]} />
                </div>
                <div className={styles["menu-label"]}>
                  <div className={styles["p-35"]}>
                    <span className={styles["span-8"]}>{slots[0] ?? "Menu"}</span>
                  </div>
                </div>
              </button>
            </div>
            <a className={styles["logo-3"]} href="./#top">
              <div className={styles["logo-mark-2"]}>
                <div className={styles["logo-4"]}>
                  <div className={styles["logo-mark-3"]}>
                    <div className={styles["div-58"]}>
                      <SvgGraphic className={styles["svg-5"]} html={"<svg style=\"width:100%;height:100%;\" viewBox=\"0 0 152 32\" preserveAspectRatio=\"none\" width=\"100%\" height=\"100%\" data-f2c-idx=\"1365\"><use href=\"#svg-535995889_4315\" data-f2c-idx=\"1366\"></use></svg>"} />
                    </div>
                  </div>
                </div>
              </div>
            </a>
            <div className={styles["right"]}>
              <a className={styles["phone"]} href="tel:+442079460321">
                <div className={styles["phone-icon"]}>
                  <div className={styles["div-59"]}>
                    <SvgGraphic className={styles["svg-6"]} html={"<svg style=\"width:100%;height:100%;\" viewBox=\"0 0 11 11\" preserveAspectRatio=\"none\" width=\"100%\" height=\"100%\" data-f2c-idx=\"1371\"><use href=\"#svg1838871508_205\" data-f2c-idx=\"1372\"></use></svg>"} />
                  </div>
                </div>
                <div className={styles["phone-text"]}>
                  <div className={styles["p-36"]}>
                    <span className={styles["span-8"]}>{slots[1] ?? "020 7946 0321"}</span>
                  </div>
                </div>
              </a>
              <a className={styles["booking"]} href="./reservations">
                <div className={styles["booking-text"]}>
                  <div className={styles["p-37"]}>
                    <span className={styles["span-8"]}>{slots[2] ?? "Make a booking"}</span>
                  </div>
                </div>
                <div className={styles["divider"]} />
              </a>
            </div>
          </div>
          <div className={styles["space-l"]} />
        </div>
        <div className={styles["drawer"]} data-menu-drawer>
          <div className={styles["space-56"]} />
          <div className={styles["pattern-2"]} data-menu-pattern>
            <div className={styles["div-40"]}>
              <img className={styles["img-13"]} src={slots[3] ?? "https://framerusercontent.com/images/0zioPpBzvT7rOCH474Xd8WY5QSs.png?width=1440&height=900"} alt="" />
            </div>
          </div>
          <div className={styles["drawer-inner"]}>
            <div className={styles["links-2"]}>
              <div className={styles["mask-01"]}>
                <a className={styles["row-01"]} href="./">
                  <div className={styles["link-01"]}>
                    <div className={styles["span-34"]}>
                      <div className={styles["span-35"]}>
                        <div className={styles["span-36"]}>
                          <i className={styles["i-19"]}>{slots[4] ?? "H"}</i>
                          <i className={styles["i-20"]}>{slots[5] ?? "O"}</i>
                          <i className={styles["i-21"]}>{slots[6] ?? "M"}</i>
                          <i className={styles["i-22"]}>{slots[7] ?? "E"}</i>
                        </div>
                        <div className={styles["span-37"]}>
                          <i className={styles["i-23"]}>{slots[8] ?? "H"}</i>
                          <i className={styles["i-24"]}>{slots[9] ?? "O"}</i>
                          <i className={styles["i-25"]}>{slots[10] ?? "M"}</i>
                          <i className={styles["i-26"]}>{slots[11] ?? "E"}</i>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
              <div className={styles["mask-02"]}>
                <a className={styles["row-02"]} href="./about">
                  <div className={styles["link-02"]}>
                    <div className={styles["span-38"]}>
                      <div className={styles["span-39"]}>
                        <div className={styles["span-40"]}>
                          <i className={styles["i-20"]}>{slots[12] ?? "O"}</i>
                          <i className={styles["i-27"]}>{slots[13] ?? "U"}</i>
                          <i className={styles["i-28"]}>{slots[14] ?? "R"}</i>
                          <div className={styles["i-29"]} />
                          <i className={styles["i-30"]}>{slots[15] ?? "S"}</i>
                          <i className={styles["i-31"]}>{slots[16] ?? "T"}</i>
                          <i className={styles["i-20"]}>{slots[17] ?? "O"}</i>
                          <i className={styles["i-28"]}>{slots[18] ?? "R"}</i>
                          <i className={styles["i-32"]}>{slots[19] ?? "Y"}</i>
                        </div>
                        <div className={styles["span-41"]}>
                          <i className={styles["i-24"]}>{slots[20] ?? "O"}</i>
                          <i className={styles["i-33"]}>{slots[21] ?? "U"}</i>
                          <i className={styles["i-34"]}>{slots[22] ?? "R"}</i>
                          <div className={styles["i-35"]} />
                          <i className={styles["i-36"]}>{slots[23] ?? "S"}</i>
                          <i className={styles["i-37"]}>{slots[24] ?? "T"}</i>
                          <i className={styles["i-24"]}>{slots[25] ?? "O"}</i>
                          <i className={styles["i-34"]}>{slots[26] ?? "R"}</i>
                          <i className={styles["i-38"]}>{slots[27] ?? "Y"}</i>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
              <div className={styles["mask-03"]}>
                <a className={styles["row-04"]} href="./menus">
                  <div className={styles["link-04"]}>
                    <div className={styles["span-42"]}>
                      <div className={styles["span-43"]}>
                        <div className={styles["span-44"]}>
                          <i className={styles["i-21"]}>{slots[28] ?? "M"}</i>
                          <i className={styles["i-22"]}>{slots[29] ?? "E"}</i>
                          <i className={styles["i-19"]}>{slots[30] ?? "N"}</i>
                          <i className={styles["i-27"]}>{slots[31] ?? "U"}</i>
                          <i className={styles["i-30"]}>{slots[32] ?? "S"}</i>
                        </div>
                        <div className={styles["span-45"]}>
                          <i className={styles["i-25"]}>{slots[33] ?? "M"}</i>
                          <i className={styles["i-26"]}>{slots[34] ?? "E"}</i>
                          <i className={styles["i-23"]}>{slots[35] ?? "N"}</i>
                          <i className={styles["i-33"]}>{slots[36] ?? "U"}</i>
                          <i className={styles["i-36"]}>{slots[37] ?? "S"}</i>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
              <div className={styles["mask-04"]}>
                <a className={styles["row-05"]} href="./gallery">
                  <div className={styles["link-05"]}>
                    <div className={styles["span-46"]}>
                      <div className={styles["span-47"]}>
                        <div className={styles["span-48"]}>
                          <i className={styles["i-32"]}>{slots[38] ?? "G"}</i>
                          <i className={styles["i-39"]}>{slots[39] ?? "A"}</i>
                          <i className={styles["i-40"]}>{slots[40] ?? "L"}</i>
                          <i className={styles["i-40"]}>{slots[41] ?? "L"}</i>
                          <i className={styles["i-22"]}>{slots[42] ?? "E"}</i>
                          <i className={styles["i-28"]}>{slots[43] ?? "R"}</i>
                          <i className={styles["i-32"]}>{slots[44] ?? "Y"}</i>
                        </div>
                        <div className={styles["span-49"]}>
                          <i className={styles["i-38"]}>{slots[45] ?? "G"}</i>
                          <i className={styles["i-41"]}>{slots[46] ?? "A"}</i>
                          <i className={styles["i-42"]}>{slots[47] ?? "L"}</i>
                          <i className={styles["i-42"]}>{slots[48] ?? "L"}</i>
                          <i className={styles["i-26"]}>{slots[49] ?? "E"}</i>
                          <i className={styles["i-34"]}>{slots[50] ?? "R"}</i>
                          <i className={styles["i-38"]}>{slots[51] ?? "Y"}</i>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
              <div className={styles["mask-05"]}>
                <a className={styles["row-05-2"]} href="./journal">
                  <div className={styles["link-05-2"]}>
                    <div className={styles["span-50"]}>
                      <div className={styles["span-51"]}>
                        <div className={styles["span-52"]}>
                          <i className={styles["i-29"]}>{slots[52] ?? "J"}</i>
                          <i className={styles["i-20"]}>{slots[53] ?? "O"}</i>
                          <i className={styles["i-27"]}>{slots[54] ?? "U"}</i>
                          <i className={styles["i-28"]}>{slots[55] ?? "R"}</i>
                          <i className={styles["i-19"]}>{slots[56] ?? "N"}</i>
                          <i className={styles["i-39"]}>{slots[57] ?? "A"}</i>
                          <i className={styles["i-40"]}>{slots[58] ?? "L"}</i>
                        </div>
                        <div className={styles["span-53"]}>
                          <i className={styles["i-35"]}>{slots[59] ?? "J"}</i>
                          <i className={styles["i-24"]}>{slots[60] ?? "O"}</i>
                          <i className={styles["i-33"]}>{slots[61] ?? "U"}</i>
                          <i className={styles["i-34"]}>{slots[62] ?? "R"}</i>
                          <i className={styles["i-23"]}>{slots[63] ?? "N"}</i>
                          <i className={styles["i-41"]}>{slots[64] ?? "A"}</i>
                          <i className={styles["i-42"]}>{slots[65] ?? "L"}</i>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
              <div className={styles["mask-06"]}>
                <a className={styles["row-06"]} href="./reservations">
                  <div className={styles["link-06"]}>
                    <div className={styles["span-54"]}>
                      <div className={styles["span-55"]}>
                        <div className={styles["span-56"]}>
                          <i className={styles["i-28"]}>{slots[66] ?? "R"}</i>
                          <i className={styles["i-22"]}>{slots[67] ?? "E"}</i>
                          <i className={styles["i-30"]}>{slots[68] ?? "S"}</i>
                          <i className={styles["i-22"]}>{slots[69] ?? "E"}</i>
                          <i className={styles["i-28"]}>{slots[70] ?? "R"}</i>
                          <i className={styles["i-39"]}>{slots[71] ?? "V"}</i>
                          <i className={styles["i-39"]}>{slots[72] ?? "A"}</i>
                          <i className={styles["i-31"]}>{slots[73] ?? "T"}</i>
                          <i className={styles["i-43"]}>{slots[74] ?? "I"}</i>
                          <i className={styles["i-20"]}>{slots[75] ?? "O"}</i>
                          <i className={styles["i-19"]}>{slots[76] ?? "N"}</i>
                          <i className={styles["i-30"]}>{slots[77] ?? "S"}</i>
                        </div>
                        <div className={styles["span-57"]}>
                          <i className={styles["i-34"]}>{slots[78] ?? "R"}</i>
                          <i className={styles["i-26"]}>{slots[79] ?? "E"}</i>
                          <i className={styles["i-36"]}>{slots[80] ?? "S"}</i>
                          <i className={styles["i-26"]}>{slots[81] ?? "E"}</i>
                          <i className={styles["i-34"]}>{slots[82] ?? "R"}</i>
                          <i className={styles["i-41"]}>{slots[83] ?? "V"}</i>
                          <i className={styles["i-41"]}>{slots[84] ?? "A"}</i>
                          <i className={styles["i-37"]}>{slots[85] ?? "T"}</i>
                          <i className={styles["i-44"]}>{slots[86] ?? "I"}</i>
                          <i className={styles["i-24"]}>{slots[87] ?? "O"}</i>
                          <i className={styles["i-23"]}>{slots[88] ?? "N"}</i>
                          <i className={styles["i-36"]}>{slots[89] ?? "S"}</i>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
              <div className={styles["mask-07"]}>
                <a className={styles["row-07"]} href="./contact">
                  <div className={styles["link-07"]}>
                    <div className={styles["span-58"]}>
                      <div className={styles["span-59"]}>
                        <div className={styles["span-60"]}>
                          <i className={styles["i-27"]}>{slots[90] ?? "C"}</i>
                          <i className={styles["i-20"]}>{slots[91] ?? "O"}</i>
                          <i className={styles["i-19"]}>{slots[92] ?? "N"}</i>
                          <i className={styles["i-31"]}>{slots[93] ?? "T"}</i>
                          <i className={styles["i-39"]}>{slots[94] ?? "A"}</i>
                          <i className={styles["i-27"]}>{slots[95] ?? "C"}</i>
                          <i className={styles["i-31"]}>{slots[96] ?? "T"}</i>
                        </div>
                        <div className={styles["span-61"]}>
                          <i className={styles["i-33"]}>{slots[97] ?? "C"}</i>
                          <i className={styles["i-24"]}>{slots[98] ?? "O"}</i>
                          <i className={styles["i-23"]}>{slots[99] ?? "N"}</i>
                          <i className={styles["i-37"]}>{slots[100] ?? "T"}</i>
                          <i className={styles["i-41"]}>{slots[101] ?? "A"}</i>
                          <i className={styles["i-33"]}>{slots[102] ?? "C"}</i>
                          <i className={styles["i-37"]}>{slots[103] ?? "T"}</i>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
              <div className={styles["info"]}>
                <div className={styles["gold-line"]} />
                <div className={styles["spacer"]} />
                <div className={styles["phone-2"]}>
                  <div className={styles["p-38"]}>
                    <a className={styles["a-4"]} href="tel:+442079460321">
                      <span className={styles["a-4"]}>{slots[104] ?? "T: 020 7946 0321"}</span>
                    </a>
                  </div>
                </div>
                <div className={styles["email"]}>
                  <div className={styles["p-39"]}>
                    <a className={styles["a-5"]} href="mailto:info@bordo.com">
                      <span className={styles["a-5"]}>{slots[105] ?? "E: info@bordo.com"}</span>
                    </a>
                  </div>
                </div>
                <div className={styles["socials"]}>
                  <a className={styles["instagram-link"]} href="https://www.instagram.com/bordo">
                    <div className={styles["instagram"]}>
                      <div className={styles["div-60"]}>
                        <SvgGraphic className={styles["svg-7"]} html={"<svg style=\"width:100%;height:100%;\" viewBox=\"0 0 20 20\" preserveAspectRatio=\"none\" width=\"100%\" height=\"100%\" data-f2c-idx=\"1562\"><use href=\"#svg457320116_345\" data-f2c-idx=\"1563\"></use></svg>"} />
                      </div>
                    </div>
                  </a>
                  <a className={styles["instagram-link"]} href="https://www.facebook.com/bordo">
                    <div className={styles["instagram"]}>
                      <div className={styles["div-60"]}>
                        <SvgGraphic className={styles["svg-7"]} html={"<svg style=\"width:100%;height:100%;\" viewBox=\"0 0 20 20\" preserveAspectRatio=\"none\" width=\"100%\" height=\"100%\" data-f2c-idx=\"1567\"><use href=\"#svg1623447689_276\" data-f2c-idx=\"1568\"></use></svg>"} />
                      </div>
                    </div>
                  </a>
                  <a className={styles["instagram-link"]} href="https://www.youtube.com/@bordo">
                    <div className={styles["instagram"]}>
                      <div className={styles["div-60"]}>
                        <SvgGraphic className={styles["svg-7"]} html={"<svg style=\"width:100%;height:100%;\" viewBox=\"0 0 20 20\" preserveAspectRatio=\"none\" width=\"100%\" height=\"100%\" data-f2c-idx=\"1572\"><use href=\"#svg-1076859790_411\" data-f2c-idx=\"1573\"></use></svg>"} />
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div className={styles["center-divider"]}>
              <div className={styles["ornament"]} />
              <div className={styles["line-4"]} />
            </div>
            <div className={styles["preview-slot"]}>
              <div className={styles["preview"]}>
                <div className={styles["img-1"]}>
                  <div className={styles["div-61"]}>
                    <img className={styles["img-14"]} src={slots[106] ?? "https://framerusercontent.com/images/7SJukYKWFJuRzYOwHD250RfqILg.jpg?width=1500&height=1130"} alt="" />
                  </div>
                </div>
                <div className={styles["img-2"]}>
                  <div className={styles["div-61"]}>
                    <img className={styles["img-15"]} src={slots[107] ?? "https://framerusercontent.com/images/W7LqTz63hVV468mUthmeHHfDxQ.jpg?width=840&height=1500"} alt="" />
                  </div>
                </div>
                <div className={styles["img-2"]}>
                  <div className={styles["div-61"]}>
                    <img className={styles["img-16"]} src={slots[108] ?? "https://framerusercontent.com/images/RcsZ2ZgJ0XWmHFFQjVi6vvfPs.jpg?scale-down-to=1024&width=876&height=1500"} alt="" />
                  </div>
                </div>
                <div className={styles["img-2"]}>
                  <div className={styles["div-61"]}>
                    <img className={styles["img-16"]} src={slots[109] ?? "https://framerusercontent.com/images/pyCv2aEHs9UOqAfZ2n6r1dpvW9s.jpg?scale-down-to=1024&width=876&height=1500"} alt="" />
                  </div>
                </div>
                <div className={styles["img-2"]}>
                  <div className={styles["div-61"]}>
                    <img className={styles["img-17"]} src={slots[110] ?? "https://framerusercontent.com/images/faqbR2JTtrj4w9QziDTb1bNZ8s.jpg?scale-down-to=512&width=1500&height=850"} alt="" />
                  </div>
                </div>
                <div className={styles["img-2"]}>
                  <div className={styles["div-61"]}>
                    <img className={styles["img-18"]} src={slots[111] ?? "https://framerusercontent.com/images/GXErEY95PmQyfAD3GcWZaHGz0.jpg?width=982&height=1500"} alt="" />
                  </div>
                </div>
                <div className={styles["curtain"]} />
              </div>
            </div>
          </div>
          <div className={styles["space-56"]} />
        </div>
      </header>
  )
}
