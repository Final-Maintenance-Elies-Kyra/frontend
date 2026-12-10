import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import Chargement, { MessageErreur } from '../components/EtatsAffichage';

const LIBELLES_STATUTS = {
  OUVERT: 'Ouvert',
  ASSIGNE: 'Assigné',
  EN_COURS: 'En cours',
  RESOLU: 'Résolu',
  FERME: 'Fermé',
};

const LIBELLES_PRIORITES = {
  HAUTE: 'Haute',
  MOYENNE: 'Moyenne',
  BASSE: 'Basse',
};

export default function ListeIncidents() {
  const [incidents, setIncidents] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [filtreStatut, setFiltreStatut] = useState('TOUS');
  const [filtrePriorite, setFiltrePriorite] = useState('TOUTES');

  useEffect(() => {
    api
      .listerIncidents()
      .then(setIncidents)
      .catch((e) => setErreur(e.message));
  }, []);

  const incidentsFiltres = useMemo(() => {
    if (!incidents) return [];
    return incidents.filter((incident) => {
      const okStatut = filtreStatut === 'TOUS' || incident.statut === filtreStatut;
      const okPriorite = filtrePriorite === 'TOUTES' || incident.priorite === filtrePriorite;
      return okStatut && okPriorite;
    });
  }, [incidents, filtreStatut, filtrePriorite]);

  if (erreur) return <MessageErreur message={erreur} />;
  if (!incidents) return <Chargement />;

  return (
    <section>
      <div className="entete-page">
        <h1>Incidents</h1>
        <div className="entete-page__actions">
          <Link className="bouton bouton--principal" to="/incidents/nouveau">
          + Signaler un incident
          </Link>
          <a className="bouton" href="/api/incidents/export" download>
            Exporter CSV
          </a>
        </div>
      </div>

      <div className="barre-filtres">
        <label>
          Statut
          <select value={filtreStatut} onChange={(e) => setFiltreStatut(e.target.value)}>
            <option value="TOUS">Tous</option>
            {['OUVERT', 'ASSIGNE', 'EN_COURS', 'RESOLU', 'FERME'].map((statut) => (
              <option key={statut} value={statut}>{LIBELLES_STATUTS[statut]}</option>
            ))}
          </select>
        </label>
        <label>
          Priorité
          <select value={filtrePriorite} onChange={(e) => setFiltrePriorite(e.target.value)}>
            <option value="TOUTES">Toutes</option>
            {['HAUTE', 'MOYENNE', 'BASSE'].map((priorite) => (
              <option key={priorite} value={priorite}>{LIBELLES_PRIORITES[priorite]}</option>
            ))}
          </select>
        </label>
      </div>

      {incidentsFiltres.length === 0 && (
        <p className="etat-info">Aucun incident ne correspond aux filtres sélectionnés.</p>
      )}

      <ul className="liste-cartes">
        {incidentsFiltres.map((incident) => (
          <li key={incident.id} className="carte">
            <Link to={`/incidents/${incident.id}`}>
              <h2>{incident.description}</h2>
              <p>
                <span className={`badge badge--priorite-${incident.priorite?.toLowerCase()}`}>
                  {LIBELLES_PRIORITES[incident.priorite] || incident.priorite || 'Non définie'}
                </span>{' '}
                <span className="badge">{LIBELLES_STATUTS[incident.statut] || incident.statut || 'Inconnu'}</span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
