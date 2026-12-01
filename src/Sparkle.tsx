import styles from "./styles.module.css"
import { SvgGraphic } from "./RichText"

export default function Sparkle({ slots = [] }: { slots?: string[] }) {
  return (
      <SvgGraphic className={styles["svg-3"]} html={"<svg class=\"framer-0KIoe framer-1gezh1\" role=\"presentation\" viewBox=\"0 0 24 24\" style=\"--1m973uw: var(--token-41bfb934-f5f5-4528-a44d-5fef547534aa); --js9iwy: 1.5; opacity: 1;\" data-f2c-idx=\"81\"><use href=\"#1954469862\" data-f2c-idx=\"82\"></use></svg>"} />
  )
}
