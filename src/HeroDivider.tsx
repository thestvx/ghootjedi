import styles from "./styles.module.css"

export default function HeroDivider({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["variant-1"]} data-hero-divider>
        <div className={styles["line-left"]}>
          <div className={styles["div"]}>
            <div className={styles["div-2"]} data-divider-left />
          </div>
        </div>
        <div className={styles["ornament"]} data-divider-ornament />
        <div className={styles["line-left"]}>
          <div className={styles["div"]}>
            <div className={styles["div-3"]} data-divider-right />
          </div>
        </div>
      </div>
  )
}
