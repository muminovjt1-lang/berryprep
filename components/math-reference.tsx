import { MathText } from "./math-text";
import { Modal } from "./study-views";

const sheets = [
  { id: "circle", name: "Circle", formula: "$A=\\pi r^2$ · $C=2\\pi r$" },
  { id: "rectangle", name: "Rectangle", formula: "$A=\\ell w$" },
  { id: "triangle", name: "Triangle", formula: "$A=\\frac{1}{2}bh$" },
  { id: "right", name: "Right triangle", formula: "$c^2=a^2+b^2$" },
  { id: "special30", name: "30°–60°–90°", formula: "$x,\\;x\\sqrt3,\\;2x$" },
  { id: "special45", name: "45°–45°–90°", formula: "$s,\\;s,\\;s\\sqrt2$" },
  { id: "box", name: "Rectangular prism", formula: "$V=\\ell w h$" },
  { id: "cylinder", name: "Cylinder", formula: "$V=\\pi r^2 h$" },
  { id: "sphere", name: "Sphere", formula: "$V=\\frac{4}{3}\\pi r^3$" },
  { id: "cone", name: "Cone", formula: "$V=\\frac{1}{3}\\pi r^2h$" },
  { id: "pyramid", name: "Rectangular pyramid", formula: "$V=\\frac{1}{3}\\ell w h$" },
] as const;

function Sketch({ id }: { id: (typeof sheets)[number]["id"] }) {
  return <svg className="reference-sketch" viewBox="0 0 150 104" aria-hidden="true"><g className="reference-stroke">
    {id === "circle" && <><circle cx="73" cy="52" r="33" /><path d="M73 52h33" /><circle cx="73" cy="52" r="2" className="reference-dot" /><text x="89" y="47">r</text></>}
    {id === "rectangle" && <><rect x="28" y="32" width="91" height="45" /><text x="73" y="25">ℓ</text><text x="130" y="59">w</text></>}
    {id === "triangle" && <><path d="M22 77 67 20 125 77Z" /><path className="dash" d="M67 21v56" /><path d="M67 69h8v8" /><text x="80" y="55">h</text><text x="75" y="94">b</text></>}
    {(id === "right" || id === "special30" || id === "special45") && <><path d={id === "special45" ? "M31 18v63h63Z" : "M27 25v56h97Z"} /><path d={id === "special45" ? "M31 73h8v8" : "M27 73h8v8"} /><text x="16" y="57">{id === "right" ? "b" : id === "special30" ? "x" : "s"}</text><text x="70" y="96">{id === "right" ? "a" : id === "special30" ? "x√3" : "s"}</text><text x="84" y="44">{id === "right" ? "c" : id === "special30" ? "2x" : "s√2"}</text>{id !== "right" && <><text className="angle" x="42" y="49">{id === "special30" ? "60°" : "45°"}</text><text className="angle" x={id === "special30" ? "90" : "69"} y="74">{id === "special30" ? "30°" : "45°"}</text></>}</>}
    {id === "box" && <><path d="M22 40h80v43H22ZM22 40l25-17h80l-25 17m25-17v43l-25 17" /><text x="63" y="97">ℓ</text><text x="121" y="83">w</text><text x="138" y="51">h</text></>}
    {id === "cylinder" && <><ellipse cx="71" cy="30" rx="40" ry="13" /><path d="M31 30v45a40 13 0 0 0 80 0V30M71 31l37-5" /><circle cx="71" cy="31" r="2" className="reference-dot" /><text x="87" y="24">r</text><text x="124" y="60">h</text></>}
    {id === "sphere" && <><circle cx="73" cy="53" r="36" /><path d="M37 53a36 12 0 0 0 72 0M73 53h36" /><path className="dash" d="M37 53a36 12 0 0 1 72 0" /><circle cx="73" cy="53" r="2" className="reference-dot" /><text x="89" y="48">r</text></>}
    {id === "cone" && <><path d="M33 78 72 15l39 63a39 13 0 0 1-78 0Z" /><path className="dash" d="M33 78a39 13 0 0 1 78 0M72 16v62" /><path d="M72 78h39m-39-8h8v8" /><text x="81" y="57">h</text><text x="94" y="74">r</text></>}
    {id === "pyramid" && <><path d="M78 13 21 83h83l28-20ZM78 13l26 70" /><path className="dash" d="M21 83l28-20h83M78 13 49 63m29-50v64" /><text x="65" y="98">ℓ</text><text x="127" y="83">w</text><text x="85" y="60">h</text></>}
  </g></svg>;
}

export function MathReference({ close }: { close: () => void }) {
  return <Modal title="SAT Math reference" close={close} className="math-reference-modal">
    <p className="secondary">Formulas and geometric relationships available on test day.</p>
    {[sheets.slice(0,6), sheets.slice(6)].map((row, index) => <div className="reference-row" key={index}>
      {row.map((figure) => <figure key={figure.id}><Sketch id={figure.id} /><figcaption><strong>{figure.name}</strong><MathText>{figure.formula}</MathText></figcaption></figure>)}
    </div>)}
    <ul className="reference-facts"><li>A circle contains <MathText>{"$360^\\circ$"}</MathText> of arc.</li><li>A full circle is <MathText>{"$2\\pi$"}</MathText> radians.</li><li>The angles of a triangle add to <MathText>{"$180^\\circ$"}</MathText>.</li></ul>
  </Modal>;
}
