import { motion, useReducedMotion } from 'motion/react';
import type { CSSProperties } from 'react';
import { CASE_STUDIES } from './data/siteData';
import type { WorkSlug } from './routes';
import styles from './styles.module.css';
import RevealWatcher from './RevealWatcher';
import MenuDots from './MenuDots';
import ArrowUpRight from './ArrowUpRight';
import Footer from './Footer';
import Template2 from './Template2';
import NarrativeReveal from './NarrativeReveal';
import { asyncRevealProps } from './asyncReveal';
import { useTextAnimation } from './TextAnimationContext';
import { getHeroMotionProps } from './textAnimations';

export default function WorkCaseStudy({ slug }: { slug: WorkSlug }) {
  const study = CASE_STUDIES[slug];
  const { heroPreset, replayVersion } = useTextAnimation();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const titleMotion = getHeroMotionProps(heroPreset, 0, prefersReducedMotion);

  return (
    <>
      <RevealWatcher routeKey={slug} />
      <div className={styles['div-75']}>
        <div className={styles['div-76']}>
          <div className={styles['navigation']}>
            <div className={styles['div-42']}>
              <nav className={styles['desktop-5']}>
                <nav className={styles['container']}>
                  <div className={styles['contents']}>
                    <div className={styles['left']}>
                      <a className={styles['logo-2']} href="../">
                        <div className={styles['div-43']}>
                          <h4 className={styles['h4-10']}>MAGI ®</h4>
                        </div>
                      </a>
                      <div className={styles['content-2']} />
                    </div>
                    <div className={styles['right']}>
                      <div className={styles['div-44']}>
                        <MenuDots slots={[]} />
                      </div>
                    </div>
                  </div>
                </nav>
              </nav>
            </div>
          </div>

          <div className={styles['div-74']}>
            <div className={styles['case-study-content']}>
              <div className={styles['cover']}>
                <motion.div
                  className={styles['div-77']}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.9, ease: [0.44, 0, 0.15, 1] }}
                >
                  <img
                    className={styles['img-13']}
                    src={study.heroImage}
                    alt={study.title}
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <div className={styles['cover-overlay']} />
                <motion.div
                  key={`case-hero-${slug}-${heroPreset.id}-${replayVersion}`}
                  className={styles['project-title-group']}
                  initial={titleMotion.initial}
                  animate={titleMotion.animate}
                  transition={titleMotion.transition}
                >
                  <div className={styles['project-title-6']}>
                    <h1 className={styles['h1-3']}>{study.title}</h1>
                  </div>
                  <div className={styles['project-meta']}>
                    <div className={styles['services-6']}>
                      <p className={styles['p-20']}>{study.services}</p>
                    </div>
                    <div className={styles['year']}>
                      <p className={styles['p-21']}>{study.year}</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className={styles['project-narrative']} data-reveal-group="">
                <div className={styles['section-label-7']}>
                  <p className={styles['p-22']} {...asyncRevealProps(0)}>Project</p>
                  <p className={styles['p-22']} {...asyncRevealProps(1)}>Overview</p>
                </div>
                <div className={styles['div-78']} />
                <div className={styles['narrative-copy']}>
                  <div className={styles['problem']}>
                    <div className={styles['problem-label']} {...asyncRevealProps(0, { baseMs: 60 })}>
                      <h2 className={styles['h2-7']}>Problem</h2>
                    </div>
                    <div className={styles['problem-copy']}>
                      <NarrativeReveal text={study.problem} />
                    </div>
                  </div>
                  <div className={styles['problem']}>
                    <div className={styles['problem-label']} {...asyncRevealProps(1, { baseMs: 80 })}>
                      <h2 className={styles['h2-7']}>Solution</h2>
                    </div>
                    <div className={styles['problem-copy']}>
                      <NarrativeReveal text={study.solution} delayBase={320} />
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles['project-images']}>
                {study.galleryLayout === 'single-16-9' ? (
                  study.galleryImages.map((src, index) => (
                    <div key={`${src}-${index}`} className={styles['div-42']}>
                      <div
                        className={`${styles['image-3']} ${styles['image-single-16-9']} ${study.galleryContainIndices?.includes(index) ? styles['image-single-contain'] : ''} ${styles['rv-2']}`}
                        data-reveal
                      >
                        <div className={styles['div-80']}>
                          <img
                            className={`${styles['img-15']} ${study.galleryTopAlignedIndices?.includes(index) ? styles['img-15-top'] : ''} ${study.galleryContainIndices?.includes(index) ? styles['img-15-contain'] : ''} ${study.galleryCenterIndices?.includes(index) ? styles['img-15-centered'] : ''}`}
                            src={src}
                            alt=""
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <>
                    <div className={styles['div-42']}>
                      <div className={`${styles['image']} ${styles['rv-2']}`} data-reveal>
                        <div className={styles['image-1']}>
                          <div className={styles['div-79']}>
                            <img
                              className={`${styles['img-14']} ${study.galleryTopAlignedIndices?.includes(0) ? styles['img-14-top'] : ''}`}
                              src={study.galleryImages[0]}
                              alt=""
                            />
                          </div>
                        </div>
                        <div className={styles['image-1']}>
                          <div className={styles['div-79']}>
                            <img
                              className={`${styles['img-14']} ${study.galleryTopAlignedIndices?.includes(1) ? styles['img-14-top'] : ''}`}
                              src={study.galleryImages[1]}
                              alt=""
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={styles['div-42']}>
                      <div className={`${styles['image-3']} ${styles['rv-2']}`} data-reveal>
                        <div className={styles['div-80']}>
                          <img className={styles['img-15']} src={study.galleryImages[2]} alt="" />
                        </div>
                      </div>
                    </div>
                    <div className={styles['div-42']}>
                      <div className={`${styles['image-2']} ${styles['rv-2']}`} data-reveal>
                        <div className={styles['image-4']}>
                          <div className={styles['div-81']}>
                            <img
                              className={`${styles['img-16']} ${study.galleryTopAlignedIndices?.includes(3) ? styles['img-16-top'] : ''}`}
                              src={study.galleryImages[3]}
                              alt=""
                            />
                          </div>
                        </div>
                        <div className={styles['image-5']}>
                          <div className={styles['div-81']}>
                            <img
                              className={`${styles['img-16']} ${study.galleryTopAlignedIndices?.includes(4) ? styles['img-16-top'] : ''}`}
                              src={study.galleryImages[4]}
                              alt=""
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    {study.galleryImages.length >= 7 && (
                      <div className={styles['div-42']}>
                        <div className={`${styles['image-2']} ${styles['rv-2']}`} data-reveal>
                          <div className={styles['image-4']}>
                            <div className={styles['div-81']}>
                              <img
                                className={`${styles['img-16']} ${study.galleryTopAlignedIndices?.includes(5) ? styles['img-16-top'] : ''}`}
                                src={study.galleryImages[5]}
                                alt=""
                              />
                            </div>
                          </div>
                          <div className={styles['image-5']}>
                            <div className={styles['div-81']}>
                              <img
                                className={`${styles['img-16']} ${study.galleryTopAlignedIndices?.includes(6) ? styles['img-16-top'] : ''}`}
                                src={study.galleryImages[6]}
                                alt=""
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className={styles['next-project']}>
                <div className={styles['next-2']} data-reveal-group="">
                  <div className={styles['next-project-header']}>
                    <div className={styles['next-project-label']} {...asyncRevealProps(0)}>
                      <p className={styles['p-24']}>Next Project</p>
                    </div>
                  </div>
                  <div className={styles['div-82']}>
                    <div className={styles['next-project-content']}>
                      <a
                        className={`${styles['next-project-link']} kudi-project-card`}
                        href={study.nextHref ?? `./${study.nextSlug}`}
                      >
                        <div className={styles['div-52']}>
                          <div
                            className={`${styles['next-project-thumbnail']} ${styles['rv-2']}`}
                            data-reveal=""
                            style={{ '--async-delay': '45ms' } as CSSProperties}
                          >
                            <div className={styles['div-83']}>
                              <img className={styles['img-17']} src={study.nextImage} alt={study.nextTitle} />
                            </div>
                          </div>
                        </div>
                        <div className={styles['div-84']} {...asyncRevealProps(1, { stepMs: 90 })}>
                          <div className={styles['next-project-title']}>
                            <h1 className={styles['h1-4']}>{study.nextTitle}</h1>
                          </div>
                          <ArrowUpRight slots={[]} />
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles['div-64']} />
            </div>
          </div>

          <div className={styles['div-65']} />
          <div className={styles['div-66']} />
          <div className={styles['div-67']}>
            <div className={styles['div-42']}>
              <Footer
                slots={[
                  '/Nav',
                  'Home',
                  'Work',
                  'Studio',
                  'Contact',
                  '/Social',
                  'X (Twitter)',
                  'Linkedin',
                  'Instagram',
                  'Behance',
                  'Designed by',
                  'https://framerusercontent.com/images/uNMWjq9rMQXg01hjnRX0T6EoV8.png?scale-down-to=512&width=1080&height=1080',
                  'Akinbinu Akintayo',
                  'Back to top',
                ]}
              />
            </div>
          </div>
        </div>
        <Template2 slots={[]} />
        <div className={styles['variant-1-2']} />
      </div>
      <div className={styles['iframe']} />
    </>
  );
}
