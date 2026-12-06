import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import styles from "./styles.module.css"
import RevealWatcher from "./RevealWatcher"
import { SvgGraphic } from "./RichText"
import MenuDots from "./MenuDots"
import UniversalButton from "./UniversalButton"
import ArrowUpRight from "./ArrowUpRight"
import AllWorksLink from "./AllWorksLink"
import TestimonialSection from "./TestimonialSection"
import ServicesShowcase from "./ServicesShowcase"
import EndSection from "./EndSection"
import Footer from "./Footer"
import Template2 from "./Template2"
import NarrativeReveal from "./NarrativeReveal"
import { asyncRevealProps } from "./asyncReveal"
import { useTextAnimation } from "./TextAnimationContext"
import { getHeroMotionProps } from "./textAnimations"
import { CASE_STUDIES } from "./data/siteData"

export default function Home({ slots = [] }: { slots?: string[] }) {
  const { heroPreset, replayVersion } = useTextAnimation()
  const prefersReducedMotion = useReducedMotion() ?? false
  const heroMotion = getHeroMotionProps(heroPreset, 0, prefersReducedMotion)
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })
  const heroImageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, -36])

  return (
    <>
      <RevealWatcher />
      <div className={styles["div-40"]}>
        <div className={styles["div-41"]}>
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
          <div className={styles["div-45"]}>
            <div ref={heroRef} className={styles["hero"]}>
              <div className={styles["hero-details"]}>
                <div className={styles["div-42"]}>
                  <div className={styles["hero-image"]}>
                    <motion.div
                      className={styles["div-46"]}
                      initial={{ opacity: 0, scale: 1.08 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 1.0, ease: [0.44, 0, 0.15, 1] }}
                      style={{ scale: heroImageScale, y: heroImageY }}
                    >
                      <img className={styles["img-4"]} src={slots[1] ?? "https://framerusercontent.com/images/72d4Fh1D0GiColoi2KroVYzZ8.png?scale-down-to=1024&width=1440&height=1736"} alt="" />
                    </motion.div>
                  </div>
                </div>
                <motion.div
                  key={`home-hero-${heroPreset.id}-${replayVersion}`}
                  className={styles["div-47"]}
                  initial={heroMotion.initial}
                  animate={heroMotion.animate}
                  transition={heroMotion.transition}
                >
                  <SvgGraphic className={styles["svg-5"]} html={"<svg viewBox=\"0 0 1185 196\" style=\"opacity: 1; transform: none; will-change: transform;\"><foreignObject width=\"100%\" height=\"100%\" transform=\"scale(1)\" style=\"overflow:visible;transform-origin:center center;font-family:sans-serif;font-size:12px;font-weight:400;color:rgb(0, 0, 0);text-align:start;\"><p dir=\"auto\" style=\"font-family:Inter, sans-serif;font-size:245.498px;font-weight:900;letter-spacing:-14.7299px;line-height:196.399px;color:rgb(255, 255, 255);text-align:start;white-space:nowrap;\">MAGIAPIX</p></foreignObject></svg>"} />
                </motion.div>
              </div>
            </div>
            <div className={styles["about"]}>
              <div className={styles["container-2"]}>
                <div className={styles["big-text"]} {...asyncRevealProps(0)}>
                  <h2 className={styles["h2-2"]}>{slots[2] ?? "Magiapix is a creative studio driven by curiosity, creativity, and purposeful design. Our work blends visual expression and function to create experiences that feel distinctive, intuitive, beautiful, and intentional."}</h2>
                </div>
                <div className={styles["bottom"]}>
                  <div className={styles["div-42"]}>
                    <div className={styles["div-48"]}>
                      <div className={styles["div-49"]}>
                        <img className={styles["img-5"]} src={slots[3] ?? "https://framerusercontent.com/images/GEHFKoIbxvW6LCNPGzsSiPssY.jpg?width=718&height=895"} alt="" />
                      </div>
                    </div>
                  </div>
                  <div className={styles["space"]} />
                  <div className={styles["div-42"]}>
                    <div className={styles["text-card-wrapper"]}>
                      <div className={styles["div-50"]}>
                        <NarrativeReveal
                          className={styles["p-10"]}
                          text={slots[4] ?? "With a considered eye for detail and a passion for purposeful creative work, Magiapix approaches every project with the belief that design should do more than look beautiful, it should communicate clearly and leave a lasting impression."}
                        />
                        <div className={styles["p-11"]}>
                          <br className={styles["br-2"]} />
                        </div>
                        <NarrativeReveal
                          className={styles["p-12"]}
                          delayBase={420}
                          text={slots[5] ?? "For Magiapix, design is a way of giving ideas form. Our practice is grounded in curiosity, experimentation, and a continual search for new and solid relevant ways to communicate."}
                        />
                      </div>
                    </div>
                  </div>
                  <div className={styles["button-wrapper"]}>
                    <div className={styles["div-42"]}>
                      <div className={styles["div-51"]} {...asyncRevealProps(2, { baseMs: 85 })}>
                        <UniversalButton slots={["Read more"]} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles["case-studies-index"]}>
              <div className={styles["works-header"]}>
                <div className={styles["section-label"]} {...asyncRevealProps(0)}>
                  <h2 className={styles["h2-3"]}>{slots[6] ?? "WORKS"}</h2>
                </div>
                <div className={styles["section-label-2"]} {...asyncRevealProps(1, { stepMs: 90 })}>
                  <p className={styles["p-13"]}>{slots[7] ?? "©2026"}</p>
                </div>
              </div>
              <div className={styles["projects"]}>
                <div className={styles["projects-one-and-two"]}>
                  <div className={styles["case-study-one"]}>
                    <a className={`${styles["project-card"]} kudi-project-card`} href="./work/lukaku">
                      <div className={`${styles["cover-image-window"]} ${styles["rv-2"]}`} data-reveal>
                        <div className={styles["div-52"]}>
                          <div className={styles["div-53"]}>
                            <div className={styles["div-54"]}>
                              <img className={styles["img-6"]} src={slots[8] ?? "https://framerusercontent.com/images/7xyjTn8YysfhPejOiQ6Sf11E0o.webp?scale-down-to=1024&width=1600&height=1280"} alt="Lukaku case study cover" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={styles["project-details"]}>
                        <div className={styles["project-title-row"]} {...asyncRevealProps(0, { baseMs: 70 })}>
                          <div className={styles["project-title"]}>
                            <h3 className={styles["h3"]}>{slots[9] ?? "Lukaku"}</h3>
                          </div>
                          <ArrowUpRight slots={[]} />
                        </div>
                        <div className={styles["services"]} {...asyncRevealProps(1, { baseMs: 70 })}>
                          <p className={styles["p-14"]}>{slots[10] ?? "Brand Strategy, Art Direction"}</p>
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
                                <img className={styles["img-7"]} src={slots[11] ?? "https://framerusercontent.com/images/OMznM0uU7q4JaOGfTmA5N2ZCI.png?scale-down-to=512&width=2000&height=1500"} alt="Makanaki case study cover" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles["project-details-2"]}>
                          <div className={styles["project-title-row-2"]} {...asyncRevealProps(0, { baseMs: 140 })}>
                            <div className={styles["project-title-2"]}>
                              <h3 className={styles["h3-2"]}>{slots[12] ?? "Makanaki"}</h3>
                            </div>
                            <ArrowUpRight slots={[]} />
                          </div>
                          <div className={styles["services-2"]} {...asyncRevealProps(1, { baseMs: 140 })}>
                            <p className={styles["p-15"]}>{slots[13] ?? "Digital Product, Design"}</p>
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
                            <img className={styles["img-8"]} src={slots[14] ?? "https://framerusercontent.com/images/JQAdNqgnteiL0ZsVQnkjvbxTLk.jpg?width=1800&height=1200"} alt="Zanku case study cover" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={styles["project-details-3"]}>
                      <div className={styles["project-title-3"]} {...asyncRevealProps(0, { baseMs: 70 })}>
                        <h3 className={styles["h3-3"]}>{slots[15] ?? "Zanku"}</h3>
                      </div>
                      <div className={styles["service-details"]} {...asyncRevealProps(1, { baseMs: 70 })}>
                        <div className={styles["services-3"]}>
                          <p className={styles["p-16"]}>{slots[16] ?? "Identity, Packaging"}</p>
                        </div>
                        <ArrowUpRight slots={[]} />
                      </div>
                    </div>
                  </a>
                </div>
                <div className={styles["projects-one-and-two"]}>
                  <div className={styles["case-study-two"]}>
                    <a className={`${styles["project-card-2"]} kudi-project-card`} href="./work/kikiski">
                      <div className={`${styles["cover-image-window-2"]} ${styles["rv-2"]}`} data-reveal>
                        <div className={styles["div-52"]}>
                          <div className={styles["div-55"]}>
                            <div className={styles["div-56"]}>
                              <img
                                className={styles["img-9"]}
                                src={slots[17] ?? CASE_STUDIES.kikiski.galleryImages[2]}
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
                            <h3 className={styles["h3-4"]}>{slots[18] ?? "JavaHeat"}</h3>
                          </div>
                          <ArrowUpRight slots={[]} />
                        </div>
                        <div className={styles["services-2"]} {...asyncRevealProps(1, { baseMs: 70 })}>
                          <p className={styles["p-15"]}>{slots[19] ?? "Packaging, Art Direction"}</p>
                        </div>
                      </div>
                    </a>
                  </div>
                  <div className={styles["div-42"]}>
                    <div className={styles["case-study-one"]}>
                      <a className={`${styles["project-card"]} kudi-project-card`} href="./work/veloura">
                        <div className={`${styles["cover-image-window"]} ${styles["rv-2"]}`} data-reveal>
                          <div className={styles["div-52"]}>
                            <div className={styles["div-53"]}>
                              <div className={styles["div-54"]}>
                                <img className={styles["img-10"]} src={slots[20] ?? "/assets/aistudio/veloura-red-lip-collection.webp"} alt="Veloura case study cover" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles["project-details"]}>
                          <div className={styles["project-title-row"]} {...asyncRevealProps(0, { baseMs: 140 })}>
                            <div className={styles["project-title-5"]}>
                              <h3 className={styles["h3-5"]}>{slots[21] ?? "Veloura"}</h3>
                            </div>
                            <ArrowUpRight slots={[]} />
                          </div>
                          <div className={styles["services"]} {...asyncRevealProps(1, { baseMs: 140 })}>
                            <p className={styles["p-14"]}>{slots[22] ?? "Packaging, Art Direction"}</p>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles["cta"]}>
                <div className={styles["div-42"]}>
                  <div className={styles["all-works-cta"]} {...asyncRevealProps(0, { baseMs: 90 })}>
                    <AllWorksLink slots={["View all works"]} />
                  </div>
                </div>
              </div>
            </div>
            <div id="serviceS" className={styles["services-4"]}>
              <div className={styles["works-header"]}>
                <div className={styles["section-label-3"]} {...asyncRevealProps(0)}>
                  <h2 className={styles["h2-4"]}>{slots[23] ?? "SERVICES"}</h2>
                </div>
                <div className={styles["section-label-2"]} {...asyncRevealProps(1, { stepMs: 90 })}>
                  <p className={styles["p-17"]}>{slots[24] ?? "©2026"}</p>
                </div>
              </div>
              <div className={styles["services-5"]}>
                <div className={styles["section-label-4"]} {...asyncRevealProps(1, { stepMs: 90 })}>
                  <p className={styles["p-18"]}>{slots[25] ?? "(WHAT WE DO)"}</p>
                </div>
                <div className={styles["content-3"]}>
                  <div className={styles["services-hover"]}>
                    <div className={styles["div-42"]}>
                      <ServicesShowcase />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles["testimonials"]}>
              <div className={styles["works-header"]}>
                <div className={styles["section-label-5"]} {...asyncRevealProps(0)}>
                  <h2 className={styles["h2-5"]}>{slots[36] ?? "TESTIMONIALS"}</h2>
                </div>
                <div className={styles["section-label-2"]} {...asyncRevealProps(1, { stepMs: 90 })}>
                  <p className={styles["p-13"]}>{slots[37] ?? "©2026"}</p>
                </div>
              </div>
              <div className={styles["testimonial"]}>
                <div className={styles["div-42"]}>
                  <div className={styles["div-63"]}>
                    <TestimonialSection slots={["https://framerusercontent.com/images/BCLLeDwONRFMBaVwU97i3beBdk.jpg?scale-down-to=1024&width=978&height=1200","“","She understood our vision perfectly and brought it to life with creativity and care. The final result exceeded our expectations.","Yinka Arowolo","Founder"]} />
                  </div>
                </div>
              </div>
            </div>
            <div className={styles["div-42"]}>
              <div className={styles["cta-2"]}>
                <EndSection slots={["https://framerusercontent.com/images/fvT0A89RhnCfnSYibgGlHM2MzI.png?width=1280&height=1699","LET’S CREATE","SOMETHING","MEANINGFUL","Contact"]} />
              </div>
            </div>
            <div className={styles["div-64"]} />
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
        <SvgGraphic className={styles["svg-6"]} html={"<svg viewBox=\"0 0 48 48\" overflow=\"visible\" id=\"svg-1978258402_347\" data-f2c-idx=\"358\"><path d=\"M 24 0 L 19.77 4.23 L 36.51 21 L 0 21 L 0 27 L 36.51 27 L 19.77 43.77 L 24 48 L 48 24 Z\" fill=\"var(--token-98c033b4-8840-4088-9f4c-0240bbeb56ac, rgb(0, 0, 0)) /* {&quot;name&quot;:&quot;Black&quot;} */\" data-f2c-idx=\"359\"></path></svg>"} />
        <SvgGraphic className={styles["svg-6"]} html={"<svg viewBox=\"0 0 28 28\" overflow=\"visible\" id=\"svg1807372990_365\" data-f2c-idx=\"360\"><path d=\"M 14 0 L 11.532 2.468 L 21.298 12.25 L 0 12.25 L 0 15.75 L 21.298 15.75 L 11.532 25.532 L 14 28 L 28 14 Z\" fill=\"var(--token-98c033b4-8840-4088-9f4c-0240bbeb56ac, rgb(0, 0, 0)) /* {&quot;name&quot;:&quot;Black&quot;} */\" data-f2c-idx=\"361\"></path></svg>"} />
        <SvgGraphic className={styles["svg-7"]} html={"<svg width=\"18\" height=\"15\" viewBox=\"0 0 18 15\" fill=\"none\" id=\"svg234486179_507\" data-f2c-idx=\"362\">\n<path d=\"M17.7071 8.07088C18.0976 7.68035 18.0976 7.04719 17.7071 6.65666L11.3431 0.292702C10.9526 -0.0978227 10.3195 -0.0978227 9.92893 0.292702C9.53841 0.683226 9.53841 1.31639 9.92893 1.70692L15.5858 7.36377L9.92893 13.0206C9.53841 13.4111 9.53841 14.0443 9.92893 14.4348C10.3195 14.8254 10.9526 14.8254 11.3431 14.4348L17.7071 8.07088ZM0 7.36377V8.36377H17V7.36377V6.36377H0V7.36377Z\" fill=\"white\" data-f2c-idx=\"363\"></path>\n</svg>"} />
        <SvgGraphic className={styles["svg-8"]} html={"<svg id=\"1475982494\" display=\"block\" role=\"presentation\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" data-f2c-idx=\"364\"><path d=\"M 0 0 L 10 0 L 10 10\" fill=\"transparent\" height=\"10px\" id=\"eMA3WLRa2\" stroke-dasharray=\"\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"var(--js9iwy, 2)\" stroke=\"var(--1m973uw, rgb(0,0,0))\" transform=\"translate(7 7)\" width=\"10px\" data-f2c-idx=\"365\"></path><path d=\"M 0 10 L 10 0\" fill=\"transparent\" height=\"10px\" id=\"GBl_xBBAR\" stroke-dasharray=\"\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"var(--js9iwy, 2)\" stroke=\"var(--1m973uw, rgb(0,0,0))\" transform=\"translate(7 7)\" width=\"10px\" data-f2c-idx=\"366\"></path></svg>"} />
      </div>
      <div className={styles["iframe"]} />
    </>
  )
}
