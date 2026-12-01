import styles from "./styles.module.css"
import { SvgGraphic } from "./RichText"

export default function Logo({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["logo-2"]}>
        <div className={styles["logo-mark"]}>
          <div className={styles["div-41"]}>
            <SvgGraphic className={styles["svg-4"]} html={"<svg style=\"width:100%;height:100%;\" viewBox=\"0 0 152 32\" preserveAspectRatio=\"none\" width=\"100%\" height=\"100%\" data-f2c-idx=\"1150\"><use href=\"#svg-535995889_4315\" data-f2c-idx=\"1151\"></use></svg>"} />
          </div>
        </div>
      </div>
  )
}
