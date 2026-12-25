// Título de sección: sube desde su borde al entrar en pantalla.
export default function SectionTitle({ text, accent }: { text: string; accent: string }) {
  return (
    <h2 className="section-title">
      <span className="section-title-in">{text} <em>{accent}</em></span>
    </h2>
  );
}
