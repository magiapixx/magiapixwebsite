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

export default function WorkLukaku({ slots = [] }: { slots?: string[] }) {
  return (
    <>
      <RevealWatcher />
      <div className={styles["div-75"]}>
        <div className={styles["div-76"]}>
          <div className={styles["navigation"]}>
            <div className={styles["div-42"]}>
              <nav className={styles["desktop-5"]}>
                <nav className={styles["container"]}>
                  <div className={styles["contents"]}>
                    <div className={styles["left"]}>
                      <a className={styles["logo-2"]} href="../">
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
            <div className={styles["case-study-content"]}>
              <div className={styles["cover"]}>
                <div className={styles["div-77"]}>
                  <img className={styles["img-13"]} src={slots[1] ?? "https://framerusercontent.com/images/7xyjTn8YysfhPejOiQ6Sf11E0o.webp?width=1600&height=1280"} alt="" />
                </div>
                <div className={styles["cover-overlay"]} />
                <div className={styles["project-title-group"]}>
                  <div className={styles["project-title-6"]}>
                    <h1 className={styles["h1-3"]}>{slots[2] ?? "Lukaku"}</h1>
                  </div>
                  <div className={styles["project-meta"]}>
                    <div className={styles["services-6"]}>
                      <p className={styles["p-20"]}>{slots[3] ?? "Brand Strategy, Art Direction"}</p>
                    </div>
                    <div className={styles["year"]}>
                      <p className={styles["p-21"]}>{slots[4] ?? "2024"}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles["project-narrative"]}>
                <div className={styles["section-label-7"]}>
                  <p className={styles["p-22"]}>{slots[5] ?? "Project"}</p>
                  <p className={styles["p-22"]}>{slots[6] ?? "Overview"}</p>
                </div>
                <div className={styles["div-78"]} />
                <div className={styles["narrative-copy"]}>
                  <div className={styles["problem"]}>
                    <div className={styles["problem-label"]}>
                      <h2 className={styles["h2-7"]}>{slots[7] ?? "Problem"}</h2>
                    </div>
                    <div className={styles["problem-copy"]}>
                      <div className={styles["p-23"]}>
                        <div className={styles["span-5"]}>
                          <span className={styles["span-6"]}>{slots[8] ?? "A"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-7"]}>{slots[9] ?? "g"}</span>
                          <span className={styles["span-8"]}>{slots[10] ?? "r"}</span>
                          <span className={styles["span-7"]}>{slots[11] ?? "o"}</span>
                          <span className={styles["span-9"]}>{slots[12] ?? "w"}</span>
                          <span className={styles["span-10"]}>{slots[13] ?? "i"}</span>
                          <span className={styles["span-7"]}>{slots[14] ?? "n"}</span>
                          <span className={styles["span-7"]}>{slots[15] ?? "g"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-11"]}>{slots[16] ?? "c"}</span>
                          <span className={styles["span-11"]}>{slots[17] ?? "u"}</span>
                          <span className={styles["span-10"]}>{slots[18] ?? "l"}</span>
                          <span className={styles["span-8"]}>{slots[19] ?? "t"}</span>
                          <span className={styles["span-11"]}>{slots[20] ?? "u"}</span>
                          <span className={styles["span-8"]}>{slots[21] ?? "r"}</span>
                          <span className={styles["span-7"]}>{slots[22] ?? "a"}</span>
                          <span className={styles["span-10"]}>{slots[23] ?? "l"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-7"]}>{slots[24] ?? "p"}</span>
                          <span className={styles["span-10"]}>{slots[25] ?? "l"}</span>
                          <span className={styles["span-7"]}>{slots[26] ?? "a"}</span>
                          <span className={styles["span-8"]}>{slots[27] ?? "t"}</span>
                          <span className={styles["span-12"]}>{slots[28] ?? "f"}</span>
                          <span className={styles["span-7"]}>{slots[29] ?? "o"}</span>
                          <span className={styles["span-8"]}>{slots[30] ?? "r"}</span>
                          <span className={styles["span-13"]}>{slots[31] ?? "m"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-7"]}>{slots[32] ?? "n"}</span>
                          <span className={styles["span-11"]}>{slots[33] ?? "e"}</span>
                          <span className={styles["span-11"]}>{slots[34] ?? "e"}</span>
                          <span className={styles["span-7"]}>{slots[35] ?? "d"}</span>
                          <span className={styles["span-11"]}>{slots[36] ?? "e"}</span>
                          <span className={styles["span-7"]}>{slots[37] ?? "d"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-7"]}>{slots[38] ?? "a"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-11"]}>{slots[39] ?? "v"}</span>
                          <span className={styles["span-10"]}>{slots[40] ?? "i"}</span>
                          <span className={styles["span-14"]}>{slots[41] ?? "s"}</span>
                          <span className={styles["span-11"]}>{slots[42] ?? "u"}</span>
                          <span className={styles["span-7"]}>{slots[43] ?? "a"}</span>
                          <span className={styles["span-10"]}>{slots[44] ?? "l"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-10"]}>{slots[45] ?? "i"}</span>
                          <span className={styles["span-7"]}>{slots[46] ?? "d"}</span>
                          <span className={styles["span-11"]}>{slots[47] ?? "e"}</span>
                          <span className={styles["span-7"]}>{slots[48] ?? "n"}</span>
                          <span className={styles["span-8"]}>{slots[49] ?? "t"}</span>
                          <span className={styles["span-10"]}>{slots[50] ?? "i"}</span>
                          <span className={styles["span-8"]}>{slots[51] ?? "t"}</span>
                          <span className={styles["span-11"]}>{slots[52] ?? "y"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[53] ?? "t"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[54] ?? "h"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[55] ?? "a"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[56] ?? "t"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[57] ?? "c"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[58] ?? "o"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[59] ?? "u"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[60] ?? "l"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[61] ?? "d"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-12"] + " " + styles["rv-6"]} data-reveal>{slots[62] ?? "f"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[63] ?? "e"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[64] ?? "e"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[65] ?? "l"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[66] ?? "c"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[67] ?? "o"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[68] ?? "n"}</span>
                          <span className={styles["span-12"] + " " + styles["rv-6"]} data-reveal>{slots[69] ?? "f"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[70] ?? "i"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[71] ?? "d"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[72] ?? "e"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[73] ?? "n"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[74] ?? "t"}</span>
                          <span className={styles["span-15"] + " " + styles["rv-6"]} data-reveal>{slots[75] ?? ","}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-12"] + " " + styles["rv-6"]} data-reveal>{slots[76] ?? "f"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[77] ?? "l"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[78] ?? "u"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[79] ?? "i"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[80] ?? "d"}</span>
                          <span className={styles["span-15"] + " " + styles["rv-6"]} data-reveal>{slots[81] ?? ","}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[82] ?? "a"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[83] ?? "n"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[84] ?? "d"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[85] ?? "d"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[86] ?? "e"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[87] ?? "e"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[88] ?? "p"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[89] ?? "l"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[90] ?? "y"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[91] ?? "h"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[92] ?? "u"}</span>
                          <span className={styles["span-13"] + " " + styles["rv-6"]} data-reveal>{slots[93] ?? "m"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[94] ?? "a"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[95] ?? "n"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[96] ?? "a"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[97] ?? "c"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[98] ?? "r"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[99] ?? "o"}</span>
                          <span className={styles["span-14"] + " " + styles["rv-6"]} data-reveal>{slots[100] ?? "s"}</span>
                          <span className={styles["span-14"] + " " + styles["rv-6"]} data-reveal>{slots[101] ?? "s"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[102] ?? "e"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[103] ?? "v"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[104] ?? "e"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[105] ?? "r"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[106] ?? "y"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[107] ?? "t"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[108] ?? "o"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[109] ?? "u"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[110] ?? "c"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[111] ?? "h"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[112] ?? "p"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[113] ?? "o"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[114] ?? "i"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[115] ?? "n"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[116] ?? "t"}</span>
                          <span className={styles["span-15"] + " " + styles["rv-6"]} data-reveal>{slots[117] ?? "."}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={styles["problem"]}>
                    <div className={styles["problem-label"]}>
                      <h2 className={styles["h2-7"]}>{slots[118] ?? "Solution"}</h2>
                    </div>
                    <div className={styles["problem-copy"]}>
                      <div className={styles["p-23"]}>
                        <div className={styles["span-5"]}>
                          <span className={styles["span-6"] + " " + styles["rv-6"]} data-reveal>{slots[119] ?? "A"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-12"] + " " + styles["rv-6"]} data-reveal>{slots[120] ?? "f"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[121] ?? "l"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[122] ?? "e"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[123] ?? "x"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[124] ?? "i"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[125] ?? "b"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[126] ?? "l"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[127] ?? "e"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[128] ?? "v"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[129] ?? "i"}</span>
                          <span className={styles["span-14"] + " " + styles["rv-6"]} data-reveal>{slots[130] ?? "s"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[131] ?? "u"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[132] ?? "a"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[133] ?? "l"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[134] ?? "l"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[135] ?? "a"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[136] ?? "n"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[137] ?? "g"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[138] ?? "u"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[139] ?? "a"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[140] ?? "g"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[141] ?? "e"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[142] ?? "b"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[143] ?? "u"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[144] ?? "i"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[145] ?? "l"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[146] ?? "t"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-12"] + " " + styles["rv-6"]} data-reveal>{slots[147] ?? "f"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[148] ?? "r"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[149] ?? "o"}</span>
                          <span className={styles["span-13"] + " " + styles["rv-6"]} data-reveal>{slots[150] ?? "m"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[151] ?? "b"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[152] ?? "o"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[153] ?? "l"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[154] ?? "d"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[155] ?? "t"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[156] ?? "y"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[157] ?? "p"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[158] ?? "e"}</span>
                          <span className={styles["span-15"] + " " + styles["rv-6"]} data-reveal>{slots[159] ?? ","}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-14"] + " " + styles["rv-6"]} data-reveal>{slots[160] ?? "s"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[161] ?? "a"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[162] ?? "t"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[163] ?? "u"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[164] ?? "r"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[165] ?? "a"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[166] ?? "t"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[167] ?? "e"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[168] ?? "d"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[169] ?? "c"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[170] ?? "o"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[171] ?? "l"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[172] ?? "o"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[173] ?? "r"}</span>
                          <span className={styles["span-15"] + " " + styles["rv-6"]} data-reveal>{slots[174] ?? ","}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[175] ?? "a"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[176] ?? "n"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[177] ?? "d"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-13"] + " " + styles["rv-6"]} data-reveal>{slots[178] ?? "m"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[179] ?? "o"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[180] ?? "d"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[181] ?? "u"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[182] ?? "l"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[183] ?? "a"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[184] ?? "r"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[185] ?? "g"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[186] ?? "r"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[187] ?? "a"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[188] ?? "p"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[189] ?? "h"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[190] ?? "i"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[191] ?? "c"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-14"] + " " + styles["rv-6"]} data-reveal>{slots[192] ?? "s"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[193] ?? "y"}</span>
                          <span className={styles["span-14"] + " " + styles["rv-6"]} data-reveal>{slots[194] ?? "s"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[195] ?? "t"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[196] ?? "e"}</span>
                          <span className={styles["span-13"] + " " + styles["rv-6"]} data-reveal>{slots[197] ?? "m"}</span>
                          <span className={styles["span-14"] + " " + styles["rv-6"]} data-reveal>{slots[198] ?? "s"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[199] ?? "t"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[200] ?? "h"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[201] ?? "a"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[202] ?? "t"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-13"] + " " + styles["rv-6"]} data-reveal>{slots[203] ?? "m"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[204] ?? "a"}</span>
                          <span className={styles["span-14"] + " " + styles["rv-6"]} data-reveal>{slots[205] ?? "k"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[206] ?? "e"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[207] ?? "e"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[208] ?? "a"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[209] ?? "c"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[210] ?? "h"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-14"] + " " + styles["rv-6"]} data-reveal>{slots[211] ?? "s"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[212] ?? "t"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[213] ?? "o"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[214] ?? "r"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[215] ?? "y"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-12"] + " " + styles["rv-6"]} data-reveal>{slots[216] ?? "f"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[217] ?? "e"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[218] ?? "e"}</span>
                          <span className={styles["span-10"] + " " + styles["rv-6"]} data-reveal>{slots[219] ?? "l"}</span>
                        </div>
                        {" "}
                        <div className={styles["span-5"]}>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[220] ?? "c"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[221] ?? "o"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[222] ?? "n"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[223] ?? "n"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[224] ?? "e"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[225] ?? "c"}</span>
                          <span className={styles["span-8"] + " " + styles["rv-6"]} data-reveal>{slots[226] ?? "t"}</span>
                          <span className={styles["span-11"] + " " + styles["rv-6"]} data-reveal>{slots[227] ?? "e"}</span>
                          <span className={styles["span-7"] + " " + styles["rv-6"]} data-reveal>{slots[228] ?? "d"}</span>
                          <span className={styles["span-15"] + " " + styles["rv-6"]} data-reveal>{slots[229] ?? "."}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles["project-images"]}>
                <div className={styles["div-42"]}>
                  <div className={styles["image"] + " " + styles["rv-2"]} data-reveal>
                    <div className={styles["image-1"]}>
                      <div className={styles["div-79"]}>
                        <img className={styles["img-14"]} src={slots[230] ?? "https://framerusercontent.com/images/vU38bIVGWkIIZcOsNihsRMNkMNE.png?scale-down-to=1024&width=876&height=1200"} alt="" />
                      </div>
                    </div>
                    <div className={styles["image-1"]}>
                      <div className={styles["div-79"]}>
                        <img className={styles["img-14"]} src={slots[231] ?? "https://framerusercontent.com/images/hGUB4bwROyNRGhLqlovAxryiI.png?scale-down-to=1024&width=876&height=1200"} alt="" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles["div-42"]}>
                  <div className={styles["image-3"] + " " + styles["rv-2"]} data-reveal>
                    <div className={styles["div-80"]}>
                      <img className={styles["img-15"]} src={slots[232] ?? "https://framerusercontent.com/images/IcdGo5zgCeMa2OakIRvxetcwT0.png?width=876&height=1200"} alt="" />
                    </div>
                  </div>
                </div>
                <div className={styles["div-42"]}>
                  <div className={styles["image-2"] + " " + styles["rv-2"]} data-reveal>
                    <div className={styles["image-4"]}>
                      <div className={styles["div-81"]}>
                        <img className={styles["img-16"]} src={slots[233] ?? "https://framerusercontent.com/images/vU38bIVGWkIIZcOsNihsRMNkMNE.png?scale-down-to=1024&width=876&height=1200"} alt="" />
                      </div>
                    </div>
                    <div className={styles["image-5"]}>
                      <div className={styles["div-81"]}>
                        <img className={styles["img-16"]} src={slots[234] ?? "https://framerusercontent.com/images/mXiGtQIBIW4TJ0Z6WkjdEq4Og.png?scale-down-to=1024&width=876&height=1200"} alt="" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles["div-42"]}>
                  <div className={styles["image-2"] + " " + styles["rv-2"]} data-reveal>
                    <div className={styles["image-4"]}>
                      <div className={styles["div-81"]}>
                        <img className={styles["img-16"]} src={slots[235] ?? "https://framerusercontent.com/images/sDcBU4m4BOIMkcrW52PCqFloL2k.png?scale-down-to=1024&width=876&height=1200"} alt="" />
                      </div>
                    </div>
                    <div className={styles["image-5"]}>
                      <div className={styles["div-81"]}>
                        <img className={styles["img-16"]} src={slots[236] ?? "https://framerusercontent.com/images/jsbK3eyAUJrgMaJBoXFTRy5yFc.png?scale-down-to=1024&width=876&height=1200"} alt="" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles["next-project"] + " " + styles["rv-2"]} data-reveal>
                <div className={styles["next-2"]}>
                  <div className={styles["next-project-header"]}>
                    <div className={styles["next-project-label"]}>
                      <p className={styles["p-24"]}>{slots[237] ?? "Next Project"}</p>
                    </div>
                  </div>
                  <div className={styles["div-82"]}>
                    <div className={styles["next-project-content"]}>
                      <a className={styles["next-project-link"]} href="./makanaki">
                        <div className={styles["div-52"]}>
                          <div className={styles["next-project-thumbnail"]}>
                            <div className={styles["div-83"]}>
                              <img className={styles["img-17"]} src={slots[238] ?? "https://framerusercontent.com/images/OMznM0uU7q4JaOGfTmA5N2ZCI.png?scale-down-to=1024&width=2000&height=1500"} alt="" />
                            </div>
                          </div>
                        </div>
                        <div className={styles["div-84"]}>
                          <div className={styles["next-project-title"]}>
                            <h1 className={styles["h1-4"]}>{slots[239] ?? "Makanaki"}</h1>
                          </div>
                          <ArrowUpRight slots={[]} />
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
        <SvgGraphic className={styles["svg-8"]} html={"<svg id=\"1475982494\" display=\"block\" role=\"presentation\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" data-f2c-idx=\"455\"><path d=\"M 0 0 L 10 0 L 10 10\" fill=\"transparent\" height=\"10px\" id=\"eMA3WLRa2\" stroke-dasharray=\"\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"var(--js9iwy, 2)\" stroke=\"var(--1m973uw, rgb(0,0,0))\" transform=\"translate(7 7)\" width=\"10px\" data-f2c-idx=\"456\"></path><path d=\"M 0 10 L 10 0\" fill=\"transparent\" height=\"10px\" id=\"GBl_xBBAR\" stroke-dasharray=\"\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"var(--js9iwy, 2)\" stroke=\"var(--1m973uw, rgb(0,0,0))\" transform=\"translate(7 7)\" width=\"10px\" data-f2c-idx=\"457\"></path></svg>"} />
      </div>
      <div className={styles["iframe"]} />
    </>
  )
}
