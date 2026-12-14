import { useEffect, useState } from 'react';
import { api } from '../api/client';
import Chargement, { MessageErreur } from '../components/EtatsAffichage';

export default function Statistiques() {
  const [statistiques, setStatistiques] = useState(null);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    api.obtenirStatistiques()
      .then(setStatistiques)
      .catch((e) => setErreur(e.message));
  }, []);

  if (erreur) return <MessageErreur message={erreur} />;
  if (!statistiques) return <Chargement />;

  const { tempsMoyenResolutionHeures, postePlusSignale, incidentsOuvertsParLocal } = statistiques;
  const locaux = incidentsOuvertsParLocal || [];

  return (
    <section>
      <h1>Statistiques</h1>
      <p className="sous-titre">Vue d’ensemble des incidents signalés dans les locaux.</p>

      <div className="resume-statistiques">
        <article className="carte">
          <h2>Temps moyen de résolution</h2>
          <p>
            {tempsMoyenResolutionHeures == null
              ? 'Aucun incident résolu'
              : `${new Intl.NumberFormat('fr-CA', { maximumFractionDigits: 1 })
                  .format(tempsMoyenResolutionHeures)} h`}
          </p>
        </article>
        <article className="carte">
          <h2>Poste le plus signalé</h2>
          {postePlusSignale ? (
            <p>
              {postePlusSignale.numeroPoste} — {postePlusSignale.nomLocal}
              {' '}({postePlusSignale.nombreIncidents} incidents)
            </p>
          ) : <p>Aucun incident signalé</p>}
        </article>
      </div>

      <h2>Incidents ouverts par local</h2>
      <ul className="liste-cartes">
        {locaux.map((local) => (
          <li key={local.localId} className="carte">
            <h2>{local.nomLocal}</h2>
            <p>{local.nombreIncidentsOuverts} incident(s) ouvert(s)</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
