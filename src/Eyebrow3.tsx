import styles from "./styles.module.css"

export default function Eyebrow3({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["centered"]}>
        <div className={styles["eyebrow-text-3"]}>
          <div className={styles["p-6"]}>
            <span className={styles["span"]}>{slots[0] ?? "Menus"}</span>
          </div>
        </div>
      </div>
  )
}
