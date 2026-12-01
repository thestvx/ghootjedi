import styles from "./styles.module.css"

export default function TeamMemberLuxe({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["variant-1-21"]}>
        <div className={styles["arch"]}>
          <div className={styles["twinkle-star"]}>
            <div className={styles["variant-1-22"]}>
              <div className={styles["div-65"]}>
                <img className={styles["img-20"]} src={slots[0] ?? "https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"} alt="" />
              </div>
            </div>
          </div>
          <div className={styles["photo-crop"]}>
            <div className={styles["clip"]}>
              <div className={styles["photo-5"]}>
                <div className={styles["div-66"]}>
                  <div className={styles["div-67"]}>
                    <img className={styles["img-21"]} src={slots[1] ?? "https://framerusercontent.com/images/wRGL3Tg17NwYTEUWJwbahQJsU.png?width=960&height=1200"} alt="" />
                  </div>
                </div>
              </div>
              <div className={styles["tone"]} />
            </div>
          </div>
          <div className={styles["outline-crop"]}>
            <div className={styles["outline-4"]} />
          </div>
        </div>
        <div className={styles["info-2"]}>
          <div className={styles["numeral-row"]}>
            <div className={styles["line-5"]} />
            <div className={styles["numeral-2"]}>
              <div className={styles["p-44"]}>
                <span className={styles["span-63"]}>{slots[2] ?? "I"}</span>
              </div>
            </div>
            <div className={styles["line-5"]} />
          </div>
          <div className={styles["caption"]}>
            <div className={styles["name-and-role"]}>
              <div className={styles["name"]}>
                <div className={styles["p-45"]}>
                  <span className={styles["span-64"]}>{slots[3] ?? "Elena Marchetti"}</span>
                </div>
              </div>
              <div className={styles["role"]}>
                <div className={styles["p-46"]}>
                  <span className={styles["span-65"]}>{slots[4] ?? "Head Sommelier"}</span>
                </div>
              </div>
            </div>
            <div className={styles["text-3"]}>
              <div className={styles["p-47"]}>
                <span className={styles["span-66"]}>{slots[5] ?? "Six hundred bottles, each chosen by hand. She pours what she would drink at home."}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}
