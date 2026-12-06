import styles from "./styles.module.css"
import { SvgGraphic } from "./RichText"
import ArrowUpward from "./ArrowUpward"
import { asyncRevealProps } from "./asyncReveal"
import { useSmoothScroll } from "./SmoothScrollContext"

export default function Footer({ slots = [] }: { slots?: string[] }) {
  const { scrollToTop } = useSmoothScroll()
  const backToTopReveal = asyncRevealProps(2, { stepMs: 70, baseMs: 160 })

  return (
      <footer className={styles["desktop-3"]}>
        <div className={styles["wrapper"]}>
          <div className={styles["info"]}>
            <div className={styles["div-17"]}>
              <div className={styles["menu"]}>
                <div className={styles["div-18"]} {...asyncRevealProps(0, { stepMs: 65 })}>
                  <p className={styles["p-5"]}>{slots[0] ?? "/Nav"}</p>
                </div>
                <div className={styles["div-19"]}>
                  <div className={styles["div-20"]} {...asyncRevealProps(1, { stepMs: 65 })}>
                    <h4 className={styles["h4-2"]}>
                      <a className={styles["a"]} href="./">{slots[1] ?? "Home"}</a>
                    </h4>
                  </div>
                  <div className={styles["div-21"]} {...asyncRevealProps(2, { stepMs: 65 })}>
                    <h4 className={styles["h4-3"]}>
                      <a className={styles["a"]} href="./work">{slots[2] ?? "Work"}</a>
                    </h4>
                  </div>
                  <div className={styles["div-22"]} {...asyncRevealProps(3, { stepMs: 65 })}>
                    <h4 className={styles["h4-4"]}>
                      <a className={styles["a"]} href="./about">{slots[3] ?? "Studio"}</a>
                    </h4>
                  </div>
                  <div className={styles["div-23"]} {...asyncRevealProps(4, { stepMs: 65 })}>
                    <h4 className={styles["h4-5"]}>
                      <a className={styles["a"]} href="./contact">{slots[4] ?? "Contact"}</a>
                    </h4>
                  </div>
                </div>
              </div>
              <div className={styles["menu"]}>
                <div className={styles["div-24"]} {...asyncRevealProps(0, { stepMs: 65, baseMs: 85 })}>
                  <p className={styles["p-6"]}>{slots[5] ?? "/Social"}</p>
                </div>
                <div className={styles["div-25"]}>
                  <div className={styles["div-26"]} {...asyncRevealProps(1, { stepMs: 65, baseMs: 85 })}>
                    <h4 className={styles["h4-6"]}>
                      <a className={styles["a"]} href="https://x.com/47thegreat_">{slots[6] ?? "X (Twitter)"}</a>
                    </h4>
                  </div>
                  <div className={styles["div-27"]} {...asyncRevealProps(2, { stepMs: 65, baseMs: 85 })}>
                    <h4 className={styles["h4-7"]}>
                      <a className={styles["a"]} href="https://www.linkedin.com/in/akinbinuakintayo/">{slots[7] ?? "Linkedin"}</a>
                    </h4>
                  </div>
                  <div className={styles["div-28"]} {...asyncRevealProps(3, { stepMs: 65, baseMs: 85 })}>
                    <h4 className={styles["h4-8"]}>
                      <a className={styles["a"]} href="https://www.instagram.com/47thegreat">{slots[8] ?? "Instagram"}</a>
                    </h4>
                  </div>
                  <div className={styles["div-29"]} {...asyncRevealProps(4, { stepMs: 65, baseMs: 85 })}>
                    <h4 className={styles["h4-9"]}>
                      <a className={styles["a"]} href="https://www.behance.net/creative47">{slots[9] ?? "Behance"}</a>
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles["name"]}>
            <div className={styles["div-30"]} {...asyncRevealProps(0, { baseMs: 140 })}>
              <SvgGraphic className={styles["svg-4"]} html={"<svg viewBox=\"0 0 1205 208\" style=\"transform: none; opacity: 1;\"><foreignObject width=\"100%\" height=\"100%\" transform=\"scale(1)\" style=\"overflow:visible;transform-origin:center center;font-family:sans-serif;font-size:12px;font-weight:400;color:rgb(0, 0, 0);text-align:start;\"><h1 dir=\"auto\" style=\"font-family:Inter, sans-serif;font-size:260px;font-weight:800;letter-spacing:-18.2px;line-height:208px;color:rgb(0, 0, 0);text-align:start;white-space:nowrap;\">MAGIAPIX</h1></foreignObject></svg>"} />
            </div>
          </div>
          <div className={styles["name-2"]}>
            <div className={styles["div-31"]}>
              <div className={styles["desktop-4"]}>
                <div className={styles["div-32"]} {...asyncRevealProps(0, { stepMs: 70, baseMs: 160 })}>
                  <p className={styles["p-7"]}>{slots[10] ?? "Designed by"}</p>
                </div>
                <div className={styles["div-33"]}>
                  <div className={styles["div-34"]}>
                    <img className={styles["img-3"]} src={slots[11] ?? "https://framerusercontent.com/images/uNMWjq9rMQXg01hjnRX0T6EoV8.png?scale-down-to=512&width=1080&height=1080"} alt="" />
                  </div>
                </div>
                <div className={styles["div-35"]} {...asyncRevealProps(1, { stepMs: 70, baseMs: 160 })}>
                  <div className={styles["p-8"]}>
                    <a className={styles["a-2"]} href="https://x.com/47thegreat_">{slots[12] ?? "Akinbinu Akintayo"}</a>
                  </div>
                </div>
              </div>
            </div>
            <a
              className={`${styles["div-36"]} kudi-up-link`}
              href="./"
              onClick={(e) => {
                e.preventDefault()
                scrollToTop()
              }}
              data-async-reveal={backToTopReveal["data-async-reveal"]}
              style={{ ...backToTopReveal.style, cursor: "pointer", textDecoration: "none" }}
            >
              <div className={styles["div-37"]}>
                <div className={styles["p-9"]}>
                  <span className={styles["a-3"]}>{slots[13] ?? "Back to top"}</span>
                </div>
              </div>
              <div className="kudi-up-icon">
                <ArrowUpward />
              </div>
            </a>
          </div>
        </div>
      </footer>
  )
}
