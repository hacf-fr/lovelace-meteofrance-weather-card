# Journal des modifications

Les changements notables de la carte sont listés ici, du plus récent au plus ancien.
Chaque pull request ajoute sa ligne dans la section « Non publié », qui devient la section
de la version au moment de la release.

## v2.1.0 — 2026-12-31

### Nouveautés
- Météo actuelle : option « Température ressentie » (`show_apparent_temperature`), désactivée par
  défaut — #185

## v2.0.5 — 2026-12-21

### Corrections
- Prévisions horaires et journalières : le texte des colonnes ne passe plus à la ligne
  (« 11 km/h », « SAM. 12 ») quand beaucoup de colonnes sont affichées sur un petit écran ;
  la ligne défile horizontalement — #190
- Détails : état de vigilance traduit (« Vert » au lieu de « green » depuis HA 2026.12) quand
  `detailEntity` pointe sur le capteur de vigilance, et « - » au lieu de « unknown % » quand
  Météo-France ne fournit pas une valeur (ex. probabilité de neige) — #191

### Divers
- Logo de la carte (dossier `brand/`), affiché en tête du README — #193

## v2.0.4 — 2026-12-05

### Compatibilité Home Assistant 2026.12 (#189)
- Libellés des options de l'éditeur à nouveau affichés — #188
- Icônes des détails (nébulosité, pluie, gel, neige, UV) à nouveau affichées : l'intégration
  Météo-France ne fournit plus l'icône dans les attributs des capteurs
- Détection automatique des capteurs sur les nouvelles installations, dont les entity_id sont
  désormais traduits (ex. `sensor.paris_probabilite_de_pluie`)
- Champs « Nom » et « Répertoire des icônes » de l'éditeur à nouveau affichés (cassés depuis HA 2026.5)

### Autres changements
- Pluie dans l'heure : traduction de l'infobulle — #186
- Icônes allégées (−73 %, sans ombre floutée) et icône pour l'état « exceptional » — #187

## v2.0.3 — 2026-04-12 (pré-version)

- Centrage automatique des prévisions — #183
- Correction de marge — #184

## v2.0.2 — 2026-03-17

Refonte complète de la carte et de son éditeur (#179, #180, #181).

### Nouveautés
- Rafales de vent affichées uniquement si la donnée existe (actuelle, horaire, journalière)
- `tap_action` configurable (`more-info`, `navigate`, `url`, `action`, `none`…) — #178, #157
- `show_sun: false` pour masquer le lever et le coucher du soleil — #174
- `show_temperature: false` et `temperature_entity` pour la température principale — #169
- Infobulles traduites sur les icônes météo — #35

### Corrections
- Dates et heures dans le fuseau horaire de Home Assistant — #172
- Respect du format 12 h / 24 h configuré dans HA — #84
- Typographie et traductions (espace insécable avant `°C`, « indice UV ») — #128
- Sélecteur d'entité de l'éditeur

### Traductions, thèmes et éditeur
- Traductions complètes FR / EN — #18
- Couleurs et séparateurs basés sur les variables CSS de HA, alertes lisibles en mode sombre — #30
- Éditeur migré vers les composants natifs de HA, en sections pliables
- Migration automatique des anciennes configurations
- Documentation (`info.md`) et captures d'écran mises à jour

## 2025.05.01 — 2025-05-12

- Pluie dans l'heure : retour des couleurs — #166
- Possibilité de masquer certains détails des prévisions horaires — #163
- Corrections de l'éditeur (#153) et du README (#165)

## 2024.10.01 — 2024-10-21

- Icônes de direction du vent dans les prévisions, avec option d'affichage — #109
- Humidité dans les prévisions — #115
- Défilement horizontal des prévisions horaires et journalières — #143
- Compatibilité HACS 2.0 (`hacs.json`) — #142
- Correction du chargement du sélecteur d'entité dans l'éditeur — #119, #126
- Lien My Home Assistant dans la documentation — #123
- Prévisions via l'API de souscription de HA 2023.1+ — #133

## 2024.03.0b0 — 2024-09-04 (pré-version)

- Compatibilité HACS 2.0
- Nouveau format de version `AAAA.MM.xx`

## 1.9.0 — 2023-05-06

- Vitesse du vent dans les prévisions horaires
- Choix entre icônes animées (par défaut) et statiques
- Icônes de nuit dans les prévisions horaires, selon l'heure affichée

## 1.8.3 — 2020-12-11

- Possibilité de masquer les icônes d'alerte (configuration YAML)
- Hauteur de carte fixe, que des alertes soient annoncées ou non
- Corrections mineures

## 1.8.2 — 2020-11-14

- Refonte du CSS (flex)
- Texte indiquant le délai de la prochaine pluie dans l'heure
- « Éclaircie » devient « Nuit claire » après le coucher du soleil
- Rafraîchissement de la carte au changement d'un capteur Météo-France
- Libellés de phénomènes raccourcis et alignés sur ceux de Météo-France
- Ajustements de mise en page (alignement de la température, marges)

## 1.8.0 — 2020-11-08

- Texte de la prévision courante, avec la ville en dessous
- Choix d'une valeur à afficher sous la température
- Icônes animées pour des prévisions qui n'en avaient pas
- Corrections diverses et documentation

## 1.7.0 — 2020-10-28

- Première version publique sous HACF

## 1.6.2 — 2020-10-24

- Carte renommée, correction du nom de classe de l'éditeur

## 1.6.0 — 2020-10-23

- Nouvelles fonctionnalités et améliorations

## 1.2.0

- Éditeur visuel
- Prévisions masquées quand elles ne sont pas disponibles

## 1.1.0

- Heures de lever et de coucher du soleil
- Option `name`
- Ajustements de style

## 1.0.1

- État `clear-night` (@AVirtualL)
- Corrections pour les langues de droite à gauche (@AVirtualL)
- Lit embarqué localement (@iantrich)
- Icônes hébergées, option `icons:` pour utiliser des icônes locales
