import { NavLink } from 'react-router-dom';

export default function BarreNavigation() {
  return (
    <header className="barre-navigation">
      <div className="barre-navigation__marque">
        <span className="barre-navigation__logo" aria-hidden="true">LC</span>
        <span>
          <strong>LaboCare</strong>
          <small>Support informatique</small>
        </span>
      </div>
      <nav aria-label="Navigation principale">
        <NavLink to="/" end>
          Locaux
        </NavLink>
        <NavLink to="/incidents">Incidents</NavLink>
        <NavLink to="/statistiques">Statistiques</NavLink>
        <NavLink to="/incidents/nouveau">Signaler un incident</NavLink>
      </nav>
    </header>
  );
}
