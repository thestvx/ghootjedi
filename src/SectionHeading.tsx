import styles from "./styles.module.css"

export default function SectionHeading({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["left"]}>
        <div className={styles["script"] + " " + styles["rv-4"]} data-reveal>
          <div className={styles["p-2"]}>
            <span className={styles["span-2"]}>{slots[0] ?? "Good food"}</span>
          </div>
        </div>
        <div className={styles["title"] + " " + styles["rv-4"]} data-reveal style={{ transitionDelay: "106ms" }}>
          <h2 className={styles["h2"]}>
            <span className={styles["span-3"]}>{slots[1] ?? "And good wine"}</span>
          </h2>
        </div>
      </div>
  )
}
