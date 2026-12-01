import styles from "./styles.module.css"

export default function MenuItem({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["variant-1-30"]}>
        <div className={styles["row"]}>
          <div className={styles["name-and-leader"]}>
            <div className={styles["name-2"]}>
              <div className={styles["p-59"]}>
                <span className={styles["span-71"]}>{slots[0] ?? "Burrata with heritage tomatoes"}</span>
              </div>
            </div>
            <div className={styles["leader"]} />
          </div>
          <div className={styles["price"]}>
            <div className={styles["p-60"]}>
              <span className={styles["span-72"]}>{slots[1] ?? "£16"}</span>
            </div>
          </div>
        </div>
        <div className={styles["description"]}>
          <div className={styles["p-61"]}>
            <span className={styles["span-73"]}>{slots[2] ?? "Basil oil, aged balsamic and warm focaccia."}</span>
          </div>
        </div>
        <div className={styles["marks"]}>
          <div className={styles["p-62"]}>
            <span className={styles["span"]}>{slots[3] ?? "V"}</span>
          </div>
        </div>
      </div>
  )
}
