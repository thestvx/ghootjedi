import styles from "./styles.module.css"

export default function SectionHeading2({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["center"]}>
        <div className={styles["script-2"] + " " + styles["rv-4"]} data-reveal style={{ transitionDelay: "715ms" }}>
          <div className={styles["p-7"]}>
            <span className={styles["span-4"]}>{slots[0] ?? "Enjoy"}</span>
          </div>
        </div>
        <div className={styles["title-2"] + " " + styles["rv-4"]} data-reveal style={{ transitionDelay: "1215ms" }}>
          <h2 className={styles["h2-2"]}>
            <span className={styles["span-5"]}>{slots[1] ?? "Our menus"}</span>
          </h2>
        </div>
      </div>
  )
}
