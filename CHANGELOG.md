# Changelog

Historique des changements frontend, établi à partir des commits présents dans l'historique du projet.
Les dates et références ci-dessous indiquent les commits qui ont introduit chaque changement.

## 2026-12-13 — CI et releases

- Ajout de releases frontend autonomes sur tag SemVer, sans imposer le même numéro de version au backend.
- Ajout de l'analyse SonarCloud, du badge CI et de la publication/release automatique sur tag SemVer.
- Les images GHCR de release portent désormais le tag SemVer en plus du SHA et de `latest`; les
  configurations de déploiement utilisent une version précise par défaut.

## 2026-12-10 — Refonte de l'interface (`a1900ed`)

### Ajouté
- Nouvelle identité LaboCare : marque, navigation, palette turquoise et ambre, cartes et mise en page
  responsive.
- Page 404 dédiée et états de chargement accessibles.

### Modifié
- Les statuts et priorités techniques sont présentés avec des libellés français dans les listes et les
  détails.
- Le détail d'un incident permet de modifier son statut et d'assigner un technicien; les actions sont
  désactivées pendant une requête. Les dates invalides ont un affichage de remplacement.
- La description à la création est nettoyée et doit contenir au moins 10 caractères.
- Correction des libellés de poste dupliqués dans le formulaire, la liste des postes et le détail.

## 2026-12-09 — Assignation automatique (`3a1a371`)

- Le formulaire de création cesse de demander un technicien et précise que l'attribution est
  automatique.
- Le détail indique lorsqu'aucun technicien n'est disponible.
- La sélection automatique du technicien est effectuée par le backend; l'interface affiche
  l'affectation retournée et permet aussi une affectation manuelle depuis le détail.

## 2026-12-09 — CI, image et déploiement (`585091a`, `7bd4fde`, `dc6935d`, `5171734`)

- Ajout d'une image Docker multi-étape : compilation avec Node.js puis service des fichiers statiques
  avec Nginx non privilégié sur le port 8080.
- Le workflow GitHub Actions installe les dépendances, exécute le lint et le build, construit l'image
  et la scanne avec Trivy. Les vulnérabilités HIGH et CRITICAL bloquent le workflow.
- L'image est publiée sur GHCR après un push sur `main`, avec les tags `latest` et le SHA du commit;
  les pull requests valident l'image sans la publier.
- Ajout des manifestes Kubernetes et du chart Helm pour le Deployment, le Service et l'Ingress.

## 2026-12-06 — Statistiques (`e57352c`)

- Ajout d'une page de statistiques et de sa route.
- Adaptation du client API pour les appels JSON et protection du paramètre `localId`.
- Le rendu des statistiques tolère une liste de locaux absente dans la réponse.

## 2026-12-04 — Export CSV (`ad64d6b`)

- Ajout d'un bouton de téléchargement CSV à la liste des incidents.
