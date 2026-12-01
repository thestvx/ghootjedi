import styles from "./styles.module.css"

export default function SectionHeading3({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["left-2"]}>
        <div className={styles["script-3"] + " " + styles["rv-4"]} data-reveal>
          <div className={styles["p-16"]}>
            <span className={styles["span-2"]}>{slots[0] ?? "Good evening"}</span>
          </div>
        </div>
        <div className={styles["title-4"] + " " + styles["rv-4"]} data-reveal style={{ transitionDelay: "80ms" }}>
          <h2 className={styles["h2-3"]}>
            <span className={styles["span-3"]}>{slots[1] ?? "Reserve your evening"}</span>
          </h2>
        </div>
      </div>
  )
}
