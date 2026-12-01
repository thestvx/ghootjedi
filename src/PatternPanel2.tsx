import styles from "./styles.module.css"

export default function PatternPanel2({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["variant-1-8"] + " " + styles["rv-3"]} data-reveal>
        <div className={styles["div-12"]}>
          <img className={styles["img-2"]} src={slots[0] ?? "https://framerusercontent.com/images/8RhuxH3m7ayZlykPcX4IxdY7hTE.png?width=624&height=780"} alt="" />
        </div>
      </div>
  )
}
