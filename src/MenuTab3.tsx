import styles from "./styles.module.css"

export default function MenuTab3({ slots = [] }: { slots?: string[] }) {
  return (
      <button className={styles["variant-1-29"]}>
        <div className={styles["label-4"]}>
          <div className={styles["p-58"]}>
            <span className={styles["span-70"]}>{slots[0] ?? "Wine"}</span>
          </div>
        </div>
        <div className={styles["underline-4"]} />
      </button>
  )
}
