import styles from "./styles.module.css"

export default function InfoColumn({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["variant-1-25"]}>
        <div className={styles["numeral-2"]}>
          <div className={styles["p-50"]}>
            <span className={styles["span-67"]}>{slots[0] ?? "I"}</span>
          </div>
        </div>
        <div className={styles["diamond-2"]}>
          <div className={styles["variant-1-26"]}>
            <div className={styles["div-69"]}>
              <img className={styles["img-23"]} src={slots[1] ?? "https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"} alt="" />
            </div>
          </div>
        </div>
        <div className={styles["label"]}>
          <div className={styles["p-51"]}>
            <span className={styles["span-13"]}>{slots[2] ?? "DRESS CODE"}</span>
          </div>
        </div>
        <div className={styles["title-9"]}>
          <h3 className={styles["h3-2"]}>
            <span className={styles["span-64"]}>{slots[3] ?? "Smart, never stiff"}</span>
          </h3>
        </div>
        <div className={styles["text-4"]}>
          <div className={styles["p-52"]}>
            <span className={styles["span-68"]}>{slots[4] ?? "Jackets are welcome but not required. We ask for smart attire; no sportswear or beachwear in the dining room."}</span>
          </div>
        </div>
      </div>
  )
}
