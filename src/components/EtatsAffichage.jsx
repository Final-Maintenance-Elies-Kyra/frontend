export default function Chargement() {
  return (
    <div className="etat-chargement" role="status" aria-live="polite">
      <span className="etat-chargement__spinner" aria-hidden="true" />
      <span>Chargement…</span>
    </div>
  );
}

export function MessageErreur({ message }) {
  return <p className="etat-erreur" role="alert">⚠ {message}</p>;
}
