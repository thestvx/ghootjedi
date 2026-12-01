import styles from "./styles.module.css"

export default function PatternPanel({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["variant-1-5"] + " " + styles["rv-3"]} data-reveal>
        <div className={styles["div-7"]}>
          <img className={styles["img"]} src={slots[0] ?? "https://framerusercontent.com/images/8RhuxH3m7ayZlykPcX4IxdY7hTE.png?width=624&height=780"} alt="" />
        </div>
      </div>
  )
}
