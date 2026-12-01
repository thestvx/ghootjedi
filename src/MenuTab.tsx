import styles from "./styles.module.css"

export default function MenuTab({ slots = [] }: { slots?: string[] }) {
  return (
      <button className={styles["active"]}>
        <div className={styles["label-active"]}>
          <div className={styles["p-56"]}>
            <span className={styles["span-69"]}>{slots[0] ?? "Dinner"}</span>
          </div>
        </div>
        <div className={styles["underline-2"]} />
      </button>
  )
}
