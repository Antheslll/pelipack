/**
 * Isi heading per baris. Baris dipaksa sesuai desain mulai `sm`;
 * di layar kecil teks mengalir normal.
 * lines: [{ text?: string, accent?: string }]
 */
export function TitleLines({ lines, accentClassName = "text-brand" }) {
  return lines.map((line) => (
    <span key={`${line.text}-${line.accent}`} className="sm:block ">
      {line.text}
      {line.text && line.accent ? " " : null}
      {line.accent && <span className={accentClassName}>{line.accent}</span>}{" "}
    </span>
  ));
}
