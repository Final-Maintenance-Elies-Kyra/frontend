import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client';
import Chargement, { MessageErreur } from '../components/EtatsAffichage';

const STATUTS = ['OUVERT', 'ASSIGNE', 'EN_COURS', 'RESOLU', 'FERME'];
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

export default function DetailIncident() {
  const { id } = useParams();
  const [incident, setIncident] = useState(null);
  const [poste, setPoste] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [technicien, setTechnicien] = useState('');
  const [enCours, setEnCours] = useState(false);

  const charger = useCallback(() => {
    api
      .trouverIncident(id)
      .then((incidentCharge) => {
        setIncident(incidentCharge);
        return api.trouverPoste(incidentCharge.posteId);
      })
      .then(setPoste)
      .catch((e) => setErreur({ id, message: e.message }));
  }, [id]);

  useEffect(() => {
    charger();
  }, [charger]);

  async function changerStatut(nouveauStatut) {
    setEnCours(true);
    setErreur(null);
    try {
      const miseAJour = await api.changerStatutIncident(id, nouveauStatut);
      setIncident(miseAJour);
    } catch (e) {
      setErreur({ id, message: e.message });
    } finally {
      setEnCours(false);
    }
  }

  async function assignerTechnicien(evenement) {
    evenement.preventDefault();
    if (!technicien.trim()) return;
    setEnCours(true);
    setErreur(null);
    try {
      const miseAJour = await api.assignerTechnicien(id, technicien.trim());
      setIncident(miseAJour);
      setTechnicien('');
    } catch (e) {
      setErreur({ id, message: e.message });
    } finally {
      setEnCours(false);
    }
  }

  if (erreur?.id === id) return <MessageErreur message={erreur.message} />;
  if (!incident || String(incident.id) !== String(id)) return <Chargement />;

  const dateSignalement = incident.dateSignalement
    ? new Date(incident.dateSignalement)
    : null;
  const dateFormatee = dateSignalement && !Number.isNaN(dateSignalement.getTime())
    ? new Intl.DateTimeFormat('fr-CA', { dateStyle: 'medium', timeStyle: 'short' }).format(dateSignalement)
    : 'Non disponible';

  return (
    <section>
      <Link to="/incidents" className="lien-retour">
        ← Retour aux incidents
      </Link>
      <h1>Incident #{incident.id}</h1>
      <p className="description-incident">{incident.description}</p>

      <dl className="fiche-details">
        <dt>Priorité</dt>
        <dd><span className={`badge badge--priorite-${incident.priorite?.toLowerCase()}`}>{LIBELLES_PRIORITES[incident.priorite] || incident.priorite || 'Non définie'}</span></dd>
        <dt>Statut</dt>
        <dd><span className="badge">{LIBELLES_STATUTS[incident.statut] || incident.statut || 'Inconnu'}</span></dd>
        <dt>Poste</dt>
        <dd>{poste ? `${poste.numero} (${poste.etat})` : '—'}</dd>
        <dt>Signalé le</dt>
        <dd>{dateFormatee}</dd>
        <dt>Technicien assigné</dt>
        <dd>{incident.technicienAssigne || 'Aucun technicien disponible'}</dd>
      </dl>

      <div className="actions-statut">
        <strong>Changer le statut</strong>
        {STATUTS.map((statut) => (
          <button
            key={statut}
            className="bouton"
            disabled={enCours || statut === incident.statut}
            onClick={() => changerStatut(statut)}
          >
            {LIBELLES_STATUTS[statut]}
          </button>
        ))}
      </div>
      <form className="formulaire formulaire--compact" onSubmit={assignerTechnicien}>
        <label>
          Technicien assigné
          <input
            value={technicien}
            onChange={(e) => setTechnicien(e.target.value)}
            placeholder={incident.technicienAssigne || 'Nom du technicien'}
          />
        </label>
        <button className="bouton bouton--principal" type="submit" disabled={enCours || !technicien.trim()}>
          Assigner
        </button>
      </form>
    </section>
  );
}
