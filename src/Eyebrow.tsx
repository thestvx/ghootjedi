import styles from "./styles.module.css"

export default function Eyebrow({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["default"]}>
        <div className={styles["line"]}>
          <div className={styles["div-8"]}>
            <div className={styles["div-9"] + " " + styles["rv-2"]} data-reveal />
          </div>
        </div>
        <div className={styles["eyebrow-text"]}>
          <div className={styles["p"]}>
            <span className={styles["span"]}>{slots[0] ?? "Our Philosophy"}</span>
          </div>
        </div>
      </div>
  )
}
