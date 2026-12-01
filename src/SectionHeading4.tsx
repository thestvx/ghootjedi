import styles from "./styles.module.css"

export default function SectionHeading4({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["left-4"]}>
        <div className={styles["script-4"]}>
          <div className={styles["p-42"]}>
            <span className={styles["span-2"]}>{slots[0] ?? "Our chef"}</span>
          </div>
        </div>
        <div className={styles["title-5"]}>
          <h2 className={styles["h2-4"]}>
            <span className={styles["span-3"]}>{slots[1] ?? "Matteo Rossi"}</span>
          </h2>
        </div>
      </div>
  )
}
