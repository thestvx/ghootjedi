import styles from "./styles.module.css"
import { SvgGraphic } from "./RichText"

export default function MapPin({ slots = [] }: { slots?: string[] }) {
  return (
      <SvgGraphic className={styles["svg"]} html={"<svg class=\"framer-ngdy3 framer-1lqjdzf\" role=\"presentation\" viewBox=\"0 0 24 24\" data-f2c-idx=\"46\"><use href=\"#1847681232\" data-f2c-idx=\"47\"></use></svg>"} />
  )
}
