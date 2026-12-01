import styles from "./styles.module.css"

export default function ReviewCard({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["variant-1-17"]}>
        <div className={styles["inner"]}>
          <div className={styles["number"]}>
            <div className={styles["p-12"]}>
              <span className={styles["span-9"]}>{slots[0] ?? "I"}</span>
            </div>
          </div>
          <div className={styles["stars"]}>
            <div className={styles["ornament-2"]}>
              <div className={styles["div-19"]}>
                <img className={styles["img-6"]} src={slots[1] ?? "https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"} alt="" />
              </div>
            </div>
            <div className={styles["ornament-2"]}>
              <div className={styles["div-19"]}>
                <img className={styles["img-6"]} src={slots[2] ?? "https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"} alt="" />
              </div>
            </div>
            <div className={styles["ornament-2"]}>
              <div className={styles["div-19"]}>
                <img className={styles["img-6"]} src={slots[3] ?? "https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"} alt="" />
              </div>
            </div>
            <div className={styles["ornament-2"]}>
              <div className={styles["div-19"]}>
                <img className={styles["img-6"]} src={slots[4] ?? "https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"} alt="" />
              </div>
            </div>
            <div className={styles["ornament-2"]}>
              <div className={styles["div-19"]}>
                <img className={styles["img-6"]} src={slots[5] ?? "https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"} alt="" />
              </div>
            </div>
          </div>
          <div className={styles["text"]}>
            <div className={styles["p-13"]}>
              <span className={styles["span-10"]}>{slots[6] ?? "The kind of evening you replay for weeks. The room glows, the pasta is perfect, and nobody ever rushes you."}</span>
            </div>
          </div>
          <div className={styles["hairline"]} />
          <div className={styles["author"]}>
            <div className={styles["p-14"]}>
              <span className={styles["span-11"]}>{slots[7] ?? "Charlotte H."}</span>
            </div>
          </div>
        </div>
      </div>
  )
}
