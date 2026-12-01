import styles from "./styles.module.css"

export default function RemixButton({ slots = [] }: { slots?: string[] }) {
  return (
      <a className={styles["desktop-3"]} href="https://framer.link/uePv0il">
        <div className={styles["div-62"]}>
          <div className={styles["p-40"]}>
            <span className={styles["span-62"]}>{slots[0] ?? "Remix template"}</span>
          </div>
        </div>
      </a>
  )
}
