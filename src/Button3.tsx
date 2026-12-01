import styles from "./styles.module.css"

export default function Button3({ slots = [] }: { slots?: string[] }) {
  return (
      <a className={styles["outline-3"]} href="./#gallery">
        <div className={styles["fill-3"]} />
        <div className={styles["div-18"]}>
          <p className={styles["p-10"]}>{slots[0] ?? "Step into the dining room"}</p>
        </div>
      </a>
  )
}
