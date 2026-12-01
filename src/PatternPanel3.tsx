import styles from "./styles.module.css"

export default function PatternPanel3({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["variant-1-20"]}>
        <div className={styles["div-64"]}>
          <img className={styles["img-19"]} src={slots[0] ?? "https://framerusercontent.com/images/8RhuxH3m7ayZlykPcX4IxdY7hTE.png?width=624&height=780"} alt="" />
        </div>
      </div>
  )
}
