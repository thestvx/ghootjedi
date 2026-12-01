import styles from "./styles.module.css"

export default function SectionHeading5({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["center-2"]}>
        <div className={styles["script-5"]}>
          <div className={styles["p-43"]}>
            <span className={styles["span-4"]}>{slots[0] ?? "Our team"}</span>
          </div>
        </div>
        <div className={styles["title-6"]}>
          <h2 className={styles["h2-5"]}>
            <span className={styles["span-5"]}>{slots[1] ?? "The people at the pass"}</span>
          </h2>
        </div>
      </div>
  )
}
