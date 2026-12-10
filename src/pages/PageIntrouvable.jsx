import { Link } from 'react-router-dom';

export default function PageIntrouvable() {
  return (
    <section className="page-vide">
      <span className="page-vide__code">404</span>
      <h1>Page introuvable</h1>
      <p className="sous-titre">Cette adresse ne correspond à aucune section de LaboCare.</p>
      <Link className="bouton bouton--principal" to="/">Retour aux locaux</Link>
    </section>
  );
}
