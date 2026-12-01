import styles from "./styles.module.css"

export default function Eyebrow6({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["centered-3"]}>
        <div className={styles["explore-label"]}>
          <div className={styles["p-48"]}>
            <span className={styles["span"]}>{slots[0] ?? "Gallery"}</span>
          </div>
        </div>
      </div>
  )
}
