import styles from "./styles.module.css"

export default function Button({ slots = [] }: { slots?: string[] }) {
  return (
      <a className={styles["outline"]} href="./about">
        <div className={styles["fill"]} />
        <div className={styles["div-10"]}>
          <p className={styles["p-3"]}>{slots[0] ?? "Discover Our Story"}</p>
        </div>
      </a>
  )
}
