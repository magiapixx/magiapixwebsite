import styles from "./styles.module.css"

export default function DesignedBy47({ slots = [] }: { slots?: string[] }) {
  return (
      <div className={styles["desktop-4"]}>
        <div className={styles["div-32"]}>
          <p className={styles["p-7"]}>{slots[0] ?? "Designed by"}</p>
        </div>
        <div className={styles["div-33"]}>
          <div className={styles["div-34"]}>
            <img className={styles["img-3"]} src={slots[1] ?? "https://framerusercontent.com/images/uNMWjq9rMQXg01hjnRX0T6EoV8.png?scale-down-to=512&width=1080&height=1080"} alt="" />
          </div>
        </div>
        <div className={styles["div-35"]}>
          <div className={styles["p-8"]}>
            <a className={styles["a-2"]} href="https://x.com/47thegreat_">{slots[2] ?? "Akinbinu Akintayo"}</a>
          </div>
        </div>
      </div>
  )
}
