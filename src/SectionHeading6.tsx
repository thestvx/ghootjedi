import styles from "./styles.module.css"

export default function SectionHeading6({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["center-3"]}>
        <div className={styles["script-6"]}>
          <div className={styles["p-49"]}>
            <span className={styles["span-4"]}>{slots[0] ?? "The room"}</span>
          </div>
        </div>
        <div className={styles["title-7"]}>
          <h2 className={styles["h2-6"]}>
            <span className={styles["span-5"]}>{slots[1] ?? "A glimpse of Bordo"}</span>
          </h2>
        </div>
      </div>
  )
}
