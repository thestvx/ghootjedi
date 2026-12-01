import styles from "./styles.module.css"

export default function Eyebrow2({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["default-2"]}>
        <div className={styles["line"]}>
          <div className={styles["div-8"]}>
            <div className={styles["div-9"] + " " + styles["rv-2"]} data-reveal />
          </div>
        </div>
        <div className={styles["eyebrow-text-2"]}>
          <div className={styles["p-4"]}>
            <span className={styles["span"]}>{slots[0] ?? "The Craft"}</span>
          </div>
        </div>
      </div>
  )
}
