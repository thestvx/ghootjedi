import styles from "./styles.module.css"

export default function TwinkleStar({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["variant-1-22"]}>
        <div className={styles["div-65"]}>
          <img className={styles["img-20"]} src={slots[0] ?? "https://framerusercontent.com/images/IQE9YMauCyuz5nezUYaQzkLw.png?width=130&height=130"} alt="" />
        </div>
      </div>
  )
}
