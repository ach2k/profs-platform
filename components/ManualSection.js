export default function ManualSection({
  number,            // "1"
  title,             // "Leçon 1 — Moi"
  subtitle,          // "Se présenter, compter jusqu’à 20"
  children,
}) {
  return (
    <div className="manual">
      <header className="manual__header">
        <div className="manual__badge">{number}</div>
        <div className="manual__titling">
          <h1 className="manual__title">{title}</h1>
          {subtitle && <p className="manual__subtitle">{subtitle}</p>}
        </div>
      </header>
      <div className="manual__body">{children}</div>
    </div>
  );
}
