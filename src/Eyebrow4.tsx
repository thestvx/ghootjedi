import styles from "./styles.module.css"

export default function Eyebrow4({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["centered-2"]}>
        <div className={styles["eyebrow-text-4"]}>
          <div className={styles["p-11"]}>
            <span className={styles["span"]}>{slots[0] ?? "Guest Book"}</span>
          </div>
        </div>
      </div>
  )
}
