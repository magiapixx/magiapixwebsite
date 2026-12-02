import styles from "./styles.module.css"

export default function Image({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["variant-1"]}>
        <div className={styles["div-7"]}>
          <img className={styles["img"]} src={slots[0] ?? "https://framerusercontent.com/images/BCLLeDwONRFMBaVwU97i3beBdk.jpg?scale-down-to=1024&width=978&height=1200"} alt="" />
        </div>
      </div>
  )
}
