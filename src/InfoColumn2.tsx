import styles from "./styles.module.css"

export default function InfoColumn2({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["variant-1-27"]}>
        <div className={styles["numeral-3"]}>
          <div className={styles["p-53"]}>
            <span className={styles["span-67"]}>{slots[0] ?? "III"}</span>
          </div>
        </div>
        <div className={styles["diamond-2"]}>
          <div className={styles["variant-1-26"]}>
            <div className={styles["div-69"]}>
              <img className={styles["img-23"]} src={slots[1] ?? "https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"} alt="" />
            </div>
          </div>
        </div>
        <div className={styles["label-2"]}>
          <div className={styles["p-54"]}>
            <span className={styles["span-13"]}>{slots[2] ?? "THE KITCHEN"}</span>
          </div>
        </div>
        <div className={styles["title-10"]}>
          <h3 className={styles["h3-3"]}>
            <span className={styles["span-64"]}>{slots[3] ?? "Cooked to order"}</span>
          </h3>
        </div>
        <div className={styles["text-5"]}>
          <div className={styles["p-55"]}>
            <span className={styles["span-68"]}>{slots[4] ?? "Every dish is prepared when you order it, shared if you wish, and never rushed. Allergies are listed with each menu."}</span>
          </div>
        </div>
      </div>
  )
}
