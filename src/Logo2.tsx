import styles from "./styles.module.css"
import { SvgGraphic } from "./RichText"

export default function Logo2({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["logo-4"]}>
        <div className={styles["logo-mark-3"]}>
          <div className={styles["div-58"]}>
            <SvgGraphic className={styles["svg-5"]} html={"<svg style=\"width:100%;height:100%;\" viewBox=\"0 0 152 32\" preserveAspectRatio=\"none\" width=\"100%\" height=\"100%\" data-f2c-idx=\"1365\"><use href=\"#svg-535995889_4315\" data-f2c-idx=\"1366\"></use></svg>"} />
          </div>
        </div>
      </div>
  )
}
