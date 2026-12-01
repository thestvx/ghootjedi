import styles from "./styles.module.css"

export default function Button2({ slots = [] }: { slots?: string[] }) {
  return (
      <a className={styles["outline-2"]} href="./about#chef">
        <div className={styles["fill-2"]} />
        <div className={styles["div-11"]}>
          <p className={styles["p-5"]}>{slots[0] ?? "Meet the chef"}</p>
        </div>
      </a>
  )
}
