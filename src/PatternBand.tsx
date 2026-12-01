import styles from "./styles.module.css"

export default function PatternBand({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["variant-1-9"]}>
        <div className={styles["div-13"]}>
          <img className={styles["img-3"]} src={slots[0] ?? "https://framerusercontent.com/images/O7mKgZVlsCYlMrTf49I1oS9zQUc.png?width=1440&height=659"} alt="" />
        </div>
      </div>
  )
}
