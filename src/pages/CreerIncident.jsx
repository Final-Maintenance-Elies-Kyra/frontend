import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { MessageErreur } from '../components/EtatsAffichage';

export default function CreerIncident() {
  const navigate = useNavigate();
  const [postes, setPostes] = useState([]);
  const [description, setDescription] = useState('');
  const [priorite, setPriorite] = useState('MOYENNE');
  const [posteId, setPosteId] = useState('');
  const [erreur, setErreur] = useState(null);
  const [enCours, setEnCours] = useState(false);

  useEffect(() => {
    api
      .listerPostes()
      .then(setPostes)
      .catch((e) => setErreur(e.message));
  }, []);

  async function soumettre(evenement) {
    evenement.preventDefault();
    setErreur(null);
    const descriptionPropre = description.trim();
    if (descriptionPropre.length < 10) {
      setErreur('Décrivez le problème avec au moins 10 caractères.');
      return;
    }
    if (!posteId) {
      setErreur('Veuillez sélectionner un poste.');
      return;
    }
    setEnCours(true);
    try {
      const incident = await api.creerIncident({
        description: descriptionPropre,
        priorite,
        posteId: Number(posteId),
      });
      navigate(`/incidents/${incident.id}`);
    } catch (e) {
      setErreur(e.message);
    } finally {
      setEnCours(false);
    }
  }

  return (
    <section>
      <h1>Signaler un incident</h1>
      {erreur && <MessageErreur message={erreur} />}
      <form className="formulaire" onSubmit={soumettre}>
        <label>
          Description du problème
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={4}
          />
        </label>

        <label>
          Poste concerné
          <select value={posteId} onChange={(e) => setPosteId(e.target.value)} required>
            <option value="">— Sélectionner un poste —</option>
            {postes.map((poste) => (
              <option key={poste.id} value={poste.id}>
                {poste.numero} ({poste.etat})
              </option>
            ))}
          </select>
        </label>

        <label>
          Priorité
          <select value={priorite} onChange={(e) => setPriorite(e.target.value)}>
            <option value="HAUTE">Haute</option>
            <option value="MOYENNE">Moyenne</option>
            <option value="BASSE">Basse</option>
          </select>
        </label>

        <p className="etat-info">
          L’attribution du technicien sera faite automatiquement selon la charge active.
        </p>

        <button type="submit" className="bouton bouton--principal" disabled={enCours}>
          {enCours ? 'Envoi…' : 'Signaler l’incident'}
        </button>
      </form>
    </section>
  );
}
