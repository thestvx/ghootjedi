import styles from "./styles.module.css"

export default function TitleLine({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["variant-1-10"]}>
        <div className={styles["line-2"]} />
      </div>
  )
}
