import styles from "./styles.module.css"

export default function Button4({ slots = [] }: { slots?: string[] }) {
  return (
      <a className={styles["solid"]} href="./reservations">
        <div className={styles["fill-4"]} />
        <div className={styles["div-34"]}>
          <p className={styles["p-20"]}>{slots[0] ?? "Request table"}</p>
        </div>
      </a>
  )
}
