export default function SectionHeader({ title, subtitle }) {
  return (
    <div className="section-head">
      <h1 className="section-title">{title}</h1>
      {subtitle && <p className="section-sub">{subtitle}</p>}
    </div>
  );
}
