import styles from "./styles.module.css"

export default function HeroDivider({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["variant-1"]}>
        <div className={styles["line-left"]}>
          <div className={styles["div"]}>
            <div className={styles["div-2"]} />
          </div>
        </div>
        <div className={styles["ornament"]} />
        <div className={styles["line-left"]}>
          <div className={styles["div"]}>
            <div className={styles["div-3"]} />
          </div>
        </div>
      </div>
  )
}
