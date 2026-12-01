import styles from "./styles.module.css"

export default function Lapel({ slots = [] }: { slots?: string[] }) {
  return (
      <a className={styles["variant-1-18"]} href="./#top">
        <div className={styles["monogram"]}>
          <div className={styles["div-39"]}>
            <img className={styles["img-12"]} src={slots[0] ?? "https://framerusercontent.com/images/BmlPwsbbvIak4UzoRUtHaSeO0fk.png?width=480&height=480"} alt="" />
          </div>
        </div>
      </a>
  )
}
