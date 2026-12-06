import { motion, useReducedMotion } from "motion/react"
import styles from "./styles.module.css"
import RevealWatcher from "./RevealWatcher"
import { SvgGraphic } from "./RichText"
import MenuDots from "./MenuDots"
import UniversalButton from "./UniversalButton"
import ArrowForward from "./ArrowForward"
import ArrowUpRight from "./ArrowUpRight"
import AllWorksLink from "./AllWorksLink"
import TestimonialSection from "./TestimonialSection"
import Image from "./Image"
import TestimonialButton from "./TestimonialButton"
import EndSection from "./EndSection"
import UniversalButton2 from "./UniversalButton2"
import Footer from "./Footer"
import DesignedBy47 from "./DesignedBy47"
import ArrowUpward from "./ArrowUpward"
import Template2 from "./Template2"
import { asyncRevealProps } from "./asyncReveal"
import { useTextAnimation } from "./TextAnimationContext"
import { getHeroMotionProps } from "./textAnimations"
import { CASE_STUDIES } from "./data/siteData"

export default function Work({ slots = [] }: { slots?: string[] }) {
  const { heroPreset, replayVersion } = useTextAnimation()
  const prefersReducedMotion = useReducedMotion() ?? false
  const heroMotion = getHeroMotionProps(heroPreset, 0, prefersReducedMotion)

  return (
    <>
      <RevealWatcher routeKey="work" />
      <div className={styles["div-72"]}>
        <div className={styles["div-73"]}>
          <div className={styles["navigation"]}>
            <div className={styles["div-42"]}>
              <nav className={styles["desktop-5"]}>
                <nav className={styles["container"]}>
                  <div className={styles["contents"]}>
                    <div className={styles["left"]}>
                      <a className={styles["logo-2"]} href="./">
                        <div className={styles["div-43"]}>
                          <h4 className={styles["h4-10"]}>{slots[0] ?? "MAGI ®"}</h4>
                        </div>
                      </a>
                      <div className={styles["content-2"]} />
                    </div>
                    <div className={styles["right"]}>
                      <div className={styles["div-44"]}>
                        <MenuDots slots={[]} />
                      </div>
                    </div>
                  </div>
                </nav>
              </nav>
            </div>
          </div>
          <div className={styles["div-74"]}>
            <div className={styles["case-studies-index-2"]}>
              <div className={styles["top-2"]}>
                <motion.div
                  key={`work-hero-${heroPreset.id}-${replayVersion}`}
                  className={styles["section-label-6"]}
                  initial={heroMotion.initial}
                  animate={heroMotion.animate}
                  transition={heroMotion.transition}
                >
                  <h2 className={styles["h2-6"]}>
                    {"A SELECTION OF WORK BUILT "}
                    <br className={styles["br-3"]} />
                    {"WITH CLARITY AND PURPOSE."}
                  </h2>
                </motion.div>
              </div>
              <div className={styles["projects"]}>
                <div className={styles["projects-one-and-two"]}>
                  <div className={styles["case-study-one"]}>
                    <a className={`${styles["project-card"]} kudi-project-card`} href="./work/lukaku">
                      <div className={`${styles["cover-image-window"]} ${styles["rv-2"]}`} data-reveal>
                        <div className={styles["div-52"]}>
                          <div className={styles["div-53"]}>
                            <div className={styles["div-54"]}>
                              <img className={styles["img-6"]} src={slots[1] ?? "https://framerusercontent.com/images/7xyjTn8YysfhPejOiQ6Sf11E0o.webp?scale-down-to=1024&width=1600&height=1280"} alt="Lukaku case study cover" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={styles["project-details"]}>
                        <div className={styles["project-title-row"]} {...asyncRevealProps(0, { baseMs: 70 })}>
                          <div className={styles["project-title"]}>
                            <h2 className={styles["h3"]}>{slots[2] ?? "Lukaku"}</h2>
                          </div>
                          <ArrowUpRight slots={[]} />
                        </div>
                        <div className={styles["services"]} {...asyncRevealProps(1, { baseMs: 70 })}>
                          <p className={styles["p-14"]}>{slots[3] ?? "Brand Strategy, Art Direction"}</p>
                        </div>
                      </div>
                    </a>
                  </div>
                  <div className={styles["div-42"]}>
                    <div className={styles["case-study-two"]}>
                      <a className={`${styles["project-card-2"]} kudi-project-card`} href="./work/makanaki">
                        <div className={`${styles["cover-image-window-2"]} ${styles["rv-2"]}`} data-reveal>
                          <div className={styles["div-52"]}>
                            <div className={styles["div-55"]}>
                              <div className={styles["div-56"]}>
                                <img className={styles["img-7"]} src={slots[4] ?? "https://framerusercontent.com/images/OMznM0uU7q4JaOGfTmA5N2ZCI.png?scale-down-to=512&width=2000&height=1500"} alt="Makanaki case study cover" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles["project-details-2"]}>
                          <div className={styles["project-title-row-2"]} {...asyncRevealProps(0, { baseMs: 140 })}>
                            <div className={styles["project-title-2"]}>
                              <h2 className={styles["h3-2"]}>{slots[5] ?? "Makanaki"}</h2>
                            </div>
                            <ArrowUpRight slots={[]} />
                          </div>
                          <div className={styles["services-2"]} {...asyncRevealProps(1, { baseMs: 140 })}>
                            <p className={styles["p-15"]}>{slots[6] ?? "Digital Product, Design"}</p>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={styles["case-study-three"]}>
                  <a className={`${styles["project-card-3"]} kudi-project-card`} href="./work/zanku">
                    <div className={`${styles["cover-image-window-3"]} ${styles["rv-2"]}`} data-reveal>
                      <div className={styles["div-52"]}>
                        <div className={styles["div-57"]}>
                          <div className={styles["div-58"]}>
                            <img className={styles["img-8"]} src={slots[7] ?? "https://framerusercontent.com/images/JQAdNqgnteiL0ZsVQnkjvbxTLk.jpg?width=1800&height=1200"} alt="Zanku case study cover" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={styles["project-details-3"]}>
                      <div className={styles["project-title-3"]} {...asyncRevealProps(0, { baseMs: 70 })}>
                        <h2 className={styles["h3-3"]}>{slots[8] ?? "Zanku"}</h2>
                      </div>
                      <div className={styles["service-details"]} {...asyncRevealProps(1, { baseMs: 70 })}>
                        <div className={styles["services-3"]}>
                          <p className={styles["p-16"]}>{slots[9] ?? "Identity, Packaging"}</p>
                        </div>
                        <ArrowUpRight slots={[]} />
                      </div>
                    </div>
                  </a>
                </div>
                <div className={styles["projects-one-and-two"]}>
                  <div className={styles["div-42"]}>
                    <div className={styles["case-study-two"]}>
                      <a className={`${styles["project-card-2"]} kudi-project-card`} href="./work/kikiski">
                        <div className={`${styles["cover-image-window-2"]} ${styles["rv-2"]}`} data-reveal>
                          <div className={styles["div-52"]}>
                            <div className={styles["div-55"]}>
                              <div className={styles["div-56"]}>
                                <img
                                  className={styles["img-9"]}
                                  src={slots[10] ?? CASE_STUDIES.kikiski.galleryImages[2]}
                                  alt="JavaHeat case study cover"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles["project-details-2"]}>
                          <div className={styles["project-title-row-2"]} {...asyncRevealProps(0, { baseMs: 70 })}>
                            <div className={styles["project-title-4"]}>
                              <h2 className={styles["h3-4"]}>{slots[11] ?? "JavaHeat"}</h2>
                            </div>
                            <ArrowUpRight slots={[]} />
                          </div>
                          <div className={styles["services-2"]} {...asyncRevealProps(1, { baseMs: 70 })}>
                            <p className={styles["p-15"]}>{slots[12] ?? "Packaging, Art Direction"}</p>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                  <div className={styles["div-42"]}>
                    <div className={styles["case-study-one"]}>
                      <a className={`${styles["project-card"]} kudi-project-card`} href="./work/veloura">
                        <div className={`${styles["cover-image-window"]} ${styles["rv-2"]}`} data-reveal>
                          <div className={styles["div-52"]}>
                            <div className={styles["div-53"]}>
                              <div className={styles["div-54"]}>
                                <img className={styles["img-10"]} src={slots[13] ?? "/assets/aistudio/veloura-red-lip-collection.webp"} alt="Veloura case study cover" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles["project-details"]}>
                          <div className={styles["project-title-row"]} {...asyncRevealProps(0, { baseMs: 140 })}>
                            <div className={styles["project-title"]}>
                              <h2 className={styles["h3-5"]}>{slots[14] ?? "Veloura"}</h2>
                            </div>
                            <ArrowUpRight slots={[]} />
                          </div>
                          <div className={styles["services"]} {...asyncRevealProps(1, { baseMs: 140 })}>
                            <p className={styles["p-14"]}>{slots[15] ?? "Packaging, Art Direction"}</p>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles["div-64"]} />
            </div>
          </div>
          <div className={styles["div-65"]} />
          <div className={styles["div-66"]} />
          <div className={styles["div-67"]}>
            <div className={styles["div-42"]}>
              <Footer slots={["/Nav","Home","Work","Studio","Contact","/Social","X (Twitter)","Linkedin","Instagram","Behance","Designed by","https://framerusercontent.com/images/uNMWjq9rMQXg01hjnRX0T6EoV8.png?scale-down-to=512&width=1080&height=1080","Akinbinu Akintayo","Back to top"]} />
            </div>
          </div>
        </div>
        <Template2 slots={[]} />
        <div className={styles["variant-1-2"]} />
      </div>
      <div className={styles["div-70"]}>
        <SvgGraphic className={styles["svg-8"]} html={"<svg id=\"1475982494\" display=\"block\" role=\"presentation\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" data-f2c-idx=\"207\"><path d=\"M 0 0 L 10 0 L 10 10\" fill=\"transparent\" height=\"10px\" id=\"eMA3WLRa2\" stroke-dasharray=\"\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"var(--js9iwy, 2)\" stroke=\"var(--1m973uw, rgb(0,0,0))\" transform=\"translate(7 7)\" width=\"10px\" data-f2c-idx=\"208\"></path><path d=\"M 0 10 L 10 0\" fill=\"transparent\" height=\"10px\" id=\"GBl_xBBAR\" stroke-dasharray=\"\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"var(--js9iwy, 2)\" stroke=\"var(--1m973uw, rgb(0,0,0))\" transform=\"translate(7 7)\" width=\"10px\" data-f2c-idx=\"209\"></path></svg>"} />
      </div>
      <div className={styles["iframe"]} />
    </>
  )
}
