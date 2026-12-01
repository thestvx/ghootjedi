import styles from "./styles.module.css"

export default function DietaryLegend({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["variant-1-31"]}>
        <div className={styles["line-6"]} />
        <div className={styles["title-11"]}>
          <div className={styles["p-63"]}>
            <span className={styles["span-74"]}>{slots[0] ?? "Dietary notes & allergens"}</span>
          </div>
        </div>
        <div className={styles["marks-2"]}>
          <div className={styles["p-64"]}>
            <span className={styles["span-75"]}>{slots[1] ?? "V vegetarian   ·   VG vegan   ·   GF gluten-free   ·   N contains nuts   ·   D contains dairy"}</span>
          </div>
        </div>
        <div className={styles["note"]}>
          <div className={styles["p-65"]}>
            <span className={styles["span-75"]}>{slots[2] ?? "Please tell your waiter about any allergy or intolerance. Our kitchen handles nuts, gluten, dairy, shellfish and celery, and we will gladly adapt a dish for you."}</span>
          </div>
        </div>
      </div>
  )
}
