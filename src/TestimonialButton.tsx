import styles from "./styles.module.css"
import { SvgGraphic } from "./RichText"

export default function TestimonialButton({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["desktop"]}>
        <div className={styles["arrow"]}>
          <div className={styles["div-11"]}>
            <SvgGraphic className={styles["svg-3"]} html={"<svg style=\"width:100%;height:100%;\" viewBox=\"0 0 18 15\" preserveAspectRatio=\"none\" width=\"100%\" height=\"100%\" data-f2c-idx=\"230\"><use href=\"#svg234486179_507\" data-f2c-idx=\"231\"></use></svg>"} />
          </div>
        </div>
      </div>
  )
}
