import styles from "./styles.module.css"

export default function Eyebrow5({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["default-3"]}>
        <div className={styles["line"]}>
          <div className={styles["div-8"]}>
            <div className={styles["div-9"]} />
          </div>
        </div>
        <div className={styles["eyebrow-text-5"]}>
          <div className={styles["p-41"]}>
            <span className={styles["span"]}>{slots[0] ?? "Chef"}</span>
          </div>
        </div>
      </div>
  )
}
