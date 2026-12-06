/**
 * Section heading pattern: hairline rule, copper eyebrow rule, display title and
 * an optional monospaced index, aligned to the 12-column grid.
 */
export default function SectionHeading({ eyebrow, title, index, dark = false }) {
  return (
    <div className="section-head" data-component="section-heading">
      <div className="section-head__eyebrow">
        <span className="section-head__rule" aria-hidden="true" />
        <span className="label-caps">{eyebrow}</span>
      </div>
      <h2 className={`section-head__title ${dark ? 'headline-lg' : 'headline-lg'}`}>{title}</h2>
      {index ? <span className="section-head__index data-sm">{index}</span> : null}
    </div>
  );
}
