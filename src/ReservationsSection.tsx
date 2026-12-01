import styles from "./styles.module.css"

export default function ReservationsSection({ slots = [] }: { slots?: string[] }) {
  return (
      <section className={styles["desktop"]}>
        <div className={styles["glow-right-corner"]} />
        <div className={styles["decor-arch"]} />
        <div className={styles["decor-arch-2"]} />
        <div className={styles["reservation-content"]}>
          <div className={styles["media"]}>
            <div className={styles["photo-with-pattern"]}>
              <div className={styles["photo-2"]}>
                <div className={styles["photo-3"]}>
                  <div className={styles["div-20"]}>
                    <div className={styles["div-21"]}>
                      <img className={styles["img-7"] + " " + styles["rv-5"]} data-reveal src={slots[0] ?? "https://framerusercontent.com/images/GXErEY95PmQyfAD3GcWZaHGz0.jpg?width=982&height=1500"} alt="" />
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles["pattern-panel"]}>
                <div className={styles["div-22"]}>
                  <img className={styles["img-8"]} src={slots[1] ?? "https://framerusercontent.com/images/8RhuxH3m7ayZlykPcX4IxdY7hTE.png?width=624&height=780"} alt="" />
                </div>
              </div>
              <div className={styles["photo-4"]}>
                <div className={styles["div-23"]}>
                  <div className={styles["div-24"]}>
                    <img className={styles["img-9"] + " " + styles["rv-5"]} data-reveal src={slots[2] ?? "https://framerusercontent.com/images/RcsZ2ZgJ0XWmHFFQjVi6vvfPs.jpg?width=876&height=1500"} alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles["body"]}>
            <div className={styles["div-25"] + " " + styles["rv-1"]} data-reveal style={{ transitionDelay: "80ms" }}>
              <div className={styles["line"]}>
                <div className={styles["div-8"]}>
                  <div className={styles["div-9"] + " " + styles["rv-2"]} data-reveal />
                </div>
              </div>
              <div className={styles["div-26"]}>
                <p className={styles["p-15"]}>{slots[3] ?? "Reservations"}</p>
              </div>
            </div>
            <div className={styles["heading"] + " " + styles["rv-3"]} data-reveal>
              <div className={styles["div-27"]}>
                <div className={styles["left-2"]}>
                  <div className={styles["script-3"] + " " + styles["rv-4"]} data-reveal>
                    <div className={styles["p-16"]}>
                      <span className={styles["span-2"]}>{slots[4] ?? "Good evening"}</span>
                    </div>
                  </div>
                  <div className={styles["title-4"] + " " + styles["rv-4"]} data-reveal style={{ transitionDelay: "80ms" }}>
                    <h2 className={styles["h2-3"]}>
                      <span className={styles["span-3"]}>{slots[5] ?? "Reserve your evening"}</span>
                    </h2>
                  </div>
                </div>
              </div>
            </div>
            <form className={styles["form"] + " " + styles["rv-1"]} data-reveal style={{ transitionDelay: "80ms" }}>
              <div className={styles["div-28"]}>
                <label className={styles["date"]}>
                  <div className={styles["div-29"]}>
                    <p className={styles["p-17"]}>{slots[6] ?? "Date"}</p>
                  </div>
                  <div className={styles["div-30"]}>
                    <div className={styles["input"]} />
                  </div>
                </label>
                <label className={styles["date"]}>
                  <div className={styles["div-29"]}>
                    <p className={styles["p-17"]}>{slots[7] ?? "Time"}</p>
                  </div>
                  <div className={styles["div-31"]}>
                    <div className={styles["select"]}>
                      <option className={styles["option"]}>{slots[8] ?? "12:00"}</option>
                      <option className={styles["option"]}>{slots[9] ?? "13:30"}</option>
                      <option className={styles["option"]}>{slots[10] ?? "18:00"}</option>
                      <option className={styles["option"]}>{slots[11] ?? "19:30"}</option>
                      <option className={styles["option"]}>{slots[12] ?? "20:00"}</option>
                      <option className={styles["option"]}>{slots[13] ?? "21:30"}</option>
                    </div>
                  </div>
                </label>
              </div>
              <div className={styles["div-28"]}>
                <label className={styles["date"]}>
                  <div className={styles["div-32"]}>
                    <p className={styles["p-18"]}>{slots[14] ?? "Guests"}</p>
                  </div>
                  <div className={styles["div-31"]}>
                    <div className={styles["select"]}>
                      <option className={styles["option"]}>{slots[15] ?? "1"}</option>
                      <option className={styles["option"]}>{slots[16] ?? "2"}</option>
                      <option className={styles["option"]}>{slots[17] ?? "3"}</option>
                      <option className={styles["option"]}>{slots[18] ?? "4"}</option>
                      <option className={styles["option"]}>{slots[19] ?? "5"}</option>
                      <option className={styles["option"]}>{slots[20] ?? "6"}</option>
                      <option className={styles["option"]}>{slots[21] ?? "7+"}</option>
                    </div>
                  </div>
                </label>
                <label className={styles["date"]}>
                  <div className={styles["div-33"]}>
                    <p className={styles["p-19"]}>{slots[22] ?? "Email"}</p>
                  </div>
                  <div className={styles["div-30"]}>
                    <div className={styles["input-2"]} />
                  </div>
                </label>
              </div>
              <div className={styles["request-table"]}>
                <a className={styles["solid"]} href="./reservations">
                  <div className={styles["fill-4"]} />
                  <div className={styles["div-34"]}>
                    <p className={styles["p-20"]}>{slots[23] ?? "Request table"}</p>
                  </div>
                </a>
              </div>
              <div className={styles["input-3"]} />
              <div className={styles["input-3"]} />
              <div className={styles["input-3"]} />
              <div className={styles["input-3"]} />
              <div className={styles["input-3"]} />
              <div className={styles["input-3"]} />
              <div className={styles["input-3"]} />
              <div className={styles["input-3"]} />
              <div className={styles["input-3"]} />
              <div className={styles["input-3"]} />
              <div className={styles["input-3"]} />
            </form>
            <div className={styles["booking-policy"]}>
              <div className={styles["policy-text"]}>
                <div className={styles["p-21"]}>
                  <span className={styles["span-12"]}>{slots[24] ?? "Confirmed by email. Free cancellation up to 24 hours before. Prefer to talk? Call +44 20 7946 0321."}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles["ornament-3"]}>
          <div className={styles["div-35"]}>
            <img className={styles["img-10"]} src={slots[25] ?? "https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"} alt="" />
          </div>
        </div>
        <div className={styles["ornament-4"]}>
          <div className={styles["div-36"]}>
            <img className={styles["img-11"]} src={slots[26] ?? "https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"} alt="" />
          </div>
        </div>
      </section>
  )
}
