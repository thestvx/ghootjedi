import styles from "./styles.module.css"

export default function SectionHeading7({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["center-4"]}>
        <div className={styles["script-6"]}>
          <div className={styles["p-49"]}>
            <span className={styles["span-4"]}>{slots[0] ?? "Cooked with"}</span>
          </div>
        </div>
        <div className={styles["title-8"]}>
          <h2 className={styles["h2-7"]}>
            <span className={styles["span-5"]}>{slots[1] ?? "the market"}</span>
          </h2>
        </div>
      </div>
  )
}
