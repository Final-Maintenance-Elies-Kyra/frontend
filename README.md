# LaboCare — Frontend

Interface React (Vite) de suivi des locaux, des postes informatiques et des incidents. Elle consomme
l'API REST du projet backend; les données affichées proviennent de cette API.

## Fonctionnalités

- Parcourir les locaux et les postes informatiques associés.
- Signaler un incident avec une description, une priorité et un poste. La description est nettoyée
  avant envoi et doit contenir au moins 10 caractères.
- Filtrer les incidents par statut et priorité, consulter leur détail et faire évoluer leur statut.
- Exporter la liste des incidents au format CSV.
- Consulter les statistiques : incidents ouverts par local, temps moyen de résolution et poste le plus
  signalé.
- Afficher le technicien renvoyé par l'API sur le détail d'un incident et permettre une affectation
  manuelle depuis ce détail. Lors de la création, le technicien est attribué automatiquement par le
  backend selon la charge active; le formulaire ne demande donc pas de technicien.
- Utiliser une interface responsive avec la marque LaboCare, des libellés lisibles, des états de
  chargement et d'erreur, ainsi qu'une page 404.

L'assignation automatique est une règle métier du backend, configurée par `assignation.techniciens`.
Les incidents existants ne sont pas réassignés automatiquement; l'affectation automatique s'applique
aux nouvelles créations.

## Démarrer le projet

```bash
npm install
npm run dev
```

L'application démarre sur `http://localhost:5173`. En développement, les appels vers `/api/...` sont
automatiquement redirigés vers le backend (`http://localhost:8080`) grâce au proxy configuré dans
`vite.config.js` — démarrez donc aussi le backend en parallèle.

## Construire pour la production

```bash
npm run build
```

Les fichiers statiques sont générés dans `dist/`. En production (Kubernetes), c'est l'Ingress qui route
les requêtes `/api` vers le backend et `/` vers ces fichiers statiques — aucune URL de backend n'est
donc codée en dur dans le frontend.

## Construire et lancer l'image Docker

Depuis le dossier `frontend/` :

```bash
docker build --build-arg APP_VERSION=1.0.0 -t incidents-labo-frontend:1.0.0 .
docker run --rm -p 8081:8080 incidents-labo-frontend:1.0.0
```

L'interface est ensuite disponible sur `http://localhost:8081`. L'image utilise la configuration Nginx
par défaut; dans Kubernetes, l'Ingress route `/api` vers le backend.

Sur GitHub, le workflow `.github/workflows/ci.yml` exécute `npm run lint` et `npm run build`, construit
l'image puis la scanne avec Trivy. Le scan échoue en présence de vulnérabilités HIGH ou CRITICAL, ce qui
bloque la publication. Une pull request construit et scanne l'image sans la publier. La publication sur
GHCR a lieu uniquement après un push sur `main`, avec les tags `latest` et le SHA du commit.

## Vérification locale

```bash
npm run lint
npm run build
```

Le projet ne définit pas de commande de tests automatisés frontend pour le moment.

## Déployer sur Kubernetes

Les manifestes autonomes sont dans `k8s/`. Depuis `frontend/`, appliquez-les avec :

```bash
kubectl apply -f k8s/
```

Le chart Helm `helm/incidents-frontend` configure le dépôt et le tag de l'image, le nombre de réplicas,
le type et le port du Service, ainsi que la classe et l'hôte de l'Ingress :

```bash
helm install incidents-frontend helm/incidents-frontend
helm upgrade incidents-frontend helm/incidents-frontend --set image.tag=v2 --atomic
```

## Structure

| Dossier | Rôle |
|---|---|
| `src/api` | Client HTTP centralisé (`fetch`) vers l'API REST |
| `src/pages` | Les vues Locaux, Postes, Incidents, Détail, Création, Statistiques et 404 |
| `src/components` | Composants réutilisables (navigation, états de chargement/erreur) |
| `src/index.css` | Identité visuelle, thème, mise en page responsive et styles globaux |

## Pages

| Route | Page | Description |
|---|---|---|
| `/` | Liste des locaux | Affiche tous les locaux |
| `/locaux/:localId/postes` | Postes d'un local | Liste des postes d'un local sélectionné |
| `/incidents` | Liste des incidents | Avec filtres par statut et priorité |
| `/statistiques` | Statistiques | Incidents ouverts par local, délai moyen de résolution et poste le plus signalé |
| `/incidents/nouveau` | Signaler un incident | Formulaire de création |
| `/incidents/:id` | Détail d'un incident | Détails, changement de statut et affectation du technicien |
| Autre URL | Page introuvable | Page 404 avec retour aux locaux |

## Identité de l'interface

L'interface utilise le nom LaboCare, une navigation dédiée, une palette turquoise et ambre, des cartes
adaptatives et des styles de focus clavier. Le détail des changements fonctionnels et visuels, ainsi
que l'historique de livraison, se trouve dans [CHANGELOG.md](./CHANGELOG.md).

## État du build

<!-- Remplacez OWNER/REPO par l'organisation et le dépôt réels de votre équipe -->
![Frontend CI](https://github.com/OWNER/REPO/actions/workflows/frontend-ci.yml/badge.svg)
