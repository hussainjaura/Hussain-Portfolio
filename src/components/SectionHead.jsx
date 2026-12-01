// the title on top of every section, with a number and a small label:
export default function SectionHead({ index, label, children, sub }) {
  return (
    <header className="sec-head">
      <p className="sec-label reveal"><span className="sec-index">{index}</span> {label}</p>
      {/* the title slides up from behind a mask: */}
      <h2 className="sec-title reveal-lines"><span><span>{children}</span></span></h2>
      {sub && <p className="sec-sub reveal">{sub}</p>}
    </header>
  )
}
