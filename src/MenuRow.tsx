import styles from "./styles.module.css"

export default function MenuRow({ slots = [] }: { slots?: string[] }) {
  return (
      <a className={styles["style-1"]} href="./menus#dinner">
        <div className={styles["panel"]}>
          <div className={styles["thumb"]}>
            <div className={styles["image"] + " " + styles["rv-5"]} data-reveal style={{ transitionDelay: "1728ms" }}>
              <div className={styles["div-14"]}>
                <img className={styles["img-4"]} src={slots[0] ?? "https://framerusercontent.com/images/pyCv2aEHs9UOqAfZ2n6r1dpvW9s.jpg?scale-down-to=1024&width=876&height=1500"} alt="" />
              </div>
            </div>
            <div className={styles["reveal-cover"] + " " + styles["rv-6"]} data-reveal style={{ transitionDelay: "1728ms" }} />
          </div>
        </div>
        <div className={styles["photo"]}>
          <div className={styles["image-2"]}>
            <div className={styles["div-15"]}>
              <img className={styles["img-5"]} src={slots[1] ?? "https://framerusercontent.com/images/d09itwYi7Y8PyP2YGKaNcFwfZj0.jpg?scale-down-to=1024&width=1500&height=1500"} alt="" />
            </div>
          </div>
          <div className={styles["shade"]} />
        </div>
        <div className={styles["ring-1"]} />
        <div className={styles["ring-2"]} />
        <div className={styles["title-overlay"]}>
          <div className={styles["title-wrap"]}>
            <div className={styles["title-3"]}>
              <h3 className={styles["h3"]}>
                <span className={styles["span-6"]}>{slots[2] ?? "À LA CARTE"}</span>
              </h3>
            </div>
            <div className={styles["underline"]}>
              <div className={styles["div-16"]}>
                <div className={styles["div-17"]} />
              </div>
            </div>
          </div>
        </div>
        <div className={styles["numeral"]}>
          <div className={styles["p-8"]}>
            <span className={styles["span-7"]}>{slots[3] ?? "I"}</span>
          </div>
        </div>
        <div className={styles["view-menu"]}>
          <div className={styles["p-9"]}>
            <span className={styles["span-8"]}>{slots[4] ?? "VIEW MENU"}</span>
          </div>
        </div>
      </a>
  )
}
