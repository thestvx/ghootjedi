import styles from "./styles.module.css"

export default function MenuTab2({ slots = [] }: { slots?: string[] }) {
  return (
      <button className={styles["variant-1-28"]}>
        <div className={styles["label-3"]}>
          <div className={styles["p-57"]}>
            <span className={styles["span-70"]}>{slots[0] ?? "Desserts"}</span>
          </div>
        </div>
        <div className={styles["underline-3"]} />
      </button>
  )
}
