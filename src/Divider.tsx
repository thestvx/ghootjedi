import styles from "./styles.module.css"
import { SvgGraphic } from "./RichText"

export default function Divider({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["variant-1-2"] + " " + styles["rv-1"]} data-reveal style={{ transitionDelay: "728ms" }}>
        <div className={styles["line-left-2"]}>
          <div className={styles["div-4"]}>
            <div className={styles["div-5"] + " " + styles["rv-2"]} data-reveal />
          </div>
        </div>
        <SvgGraphic className={styles["svg-3"]} html={"<svg class=\"framer-0KIoe framer-1gezh1\" role=\"presentation\" viewBox=\"0 0 24 24\" style=\"--1m973uw: var(--token-41bfb934-f5f5-4528-a44d-5fef547534aa); --js9iwy: 1.5; opacity: 1;\" data-f2c-idx=\"81\"><use href=\"#1954469862\" data-f2c-idx=\"82\"></use></svg>"} />
        <div className={styles["line-left-2"]}>
          <div className={styles["div-4"]}>
            <div className={styles["div-6"] + " " + styles["rv-2"]} data-reveal />
          </div>
        </div>
      </div>
  )
}
