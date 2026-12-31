# Carte Lovelace Météo France

[![HACS: Custom](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://github.com/custom-components/hacs) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

- [Introduction](#Introduction)
- [Fonctionnalités](#Fonctionnalités)
- [Installation](#Installation)
  - [Prérequis](#Prérequis)
  - [Installation via l'interface utilisateur](#Installation-via-l'interface-utilisateur)
  - [Installation manuelle (utilisateurs avancés)](<#Installation-manuelle-(utilisateurs-avancés)>)
- [Crédits](#Crédits)
- [FAQ](#FAQ)

## Introduction

Cette carte vous permet d'afficher les données de Météo France issue de l'intégration officielle HA [Météo France](https://www.home-assistant.io/integrations/meteo_france/).

## Fonctionnalités

Les informations affichées :

- conditions météo actuelles,
- informations météorologiques détaillées (dont les rafales de vent),
- pluviométrie dans l'heure (prévisions à 5 puis 10 minutes),
- alertes météos en cours (inondations, vents violents, etc) en rapport à votre département,
- prévisions météo quotidiennes de 1 à 15 jours maximum (réglable) et des prévisions horaires de 1 à 24 heures (réglable),
- sélection fine des informations à afficher (vent, rafales, humidité, précipitations, flèches de direction) pour les prévisions horaires et quotidiennes,
- icônes animées ou statiques au choix,
- carte et éditeur visuel **bilingues français/anglais** (langue détectée automatiquement depuis Home Assistant),
- configuration avancée via YAML avec support des actions tactiles (clic, appui long, double clic).

Un exemple de rendu :

![Weather Card](meteofrance-weather-card.png)

## Installation

### Prérequis

Cette carte est prévue pour utiliser les entités de l'intégration [Météo France](https://www.home-assistant.io/integrations/meteo_france/).

### Installation via l'interface utilisateur

#### Installation de la carte

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=hacf-fr&repository=lovelace-meteofrance-weather-card&category=lovelace)
Si le lien a fonctionné, passez directement à l'étape 3. Sinon, procédez comme suit :

1. Depuis [HACS](https://hacs.xyz/) (Home Assistant Community Store), sélectionner `Frontend`. Puis ouvrez le menu en haut à droite et utiliser l'option `Dépôts personnalisés` pour ajouter le dépôt de la carte.

2. Ajoutez l'adresse <https://github.com/hacf-fr/lovelace-meteofrance-weather-card> avec pour catégorie `Lovelace`, et faire `AJOUTER`. Le dépôt de la carte apparaît dans la liste.

3. La carte de ce `nouveau dépôt` va s'afficher, cliquez sur `INSTALLER`.

4. Laisser le choix de la dernière version et utiliser l'option `INSTALLER` en bas à droite.

5. Faire `RECHARGER LA PAGE` pour terminer! La carte est maintenant prête à être utiliser dans votre tableau de bord.

#### Configuration

Vous trouverez la carte dans la liste des cartes personnalisées (en fin de liste) et avec pour nom `Carte Météo France par HACF`.

Une fois choisi, sa configuration est la suivante :

1. **Sélectionner l'entité météo** que vous avez défini avec l'intégration (par défaut la carte en choisit une mais ce n'est pas forcément l'entité météo france que vous avez configuré).

2. Toutes les autres entités **sont automatiquement définies** mais vous pouvez les redéfinir ou les supprimer à votre guise.

3. **Sélectionner les éléments** de la carte **à afficher** (vous pouvez ainsi avoir plusieurs cartes avec des affichages différents).

4. **Préciser les nombres d'heures et de jours de prévision** à afficher.

5. `Enregistrer` votre configuration.

![Weather Card Configuration](meteofrance-weather-card-editor.png)

### Installation manuelle (utilisateurs avancés)

---

Cette installation s'adresse aux utilisateurs plus aguerris et/ou utilisant le mode YAML pour la définition de leur tableau de bord Lovelace.

La configuration se fait par défaut dans le fichier `ui-lovelace.yml` dans le dossier `config`.

#### Prérequis

Vous devez avoir accès au système de fichiers de HA. Plusieurs méthodes possibles, soit par SSH, soit via l'addon Samba par exemple.

#### Installation de la carte

1. Préparer le chemin `www/community/` dans le dossier `config` de HA.

2. Y créer le dossier `lovelace-meteofrance-weather-card/`.

3. Depuis ce dépôt github, copier **le contenu** du dossier `dist/` dans le dossier précédemment créé.

4. Maintenant depuis votre interface HA, allez dans `Configuration > Lovelace Dashboard > Resources` et créer une ressource de type `JavaScript Module` et pour url `/local/community/lovelace-meteofrance-weather-card/meteofrance-weather-card.js`.

   **_OU BIEN_** éditer votre fichier `ui_lovelace.yml` pour ajouter la ressource comme ceci :

   ```yaml
   lovelace:
     mode: yaml
     resources:
       - url: /local/community/lovelace-meteofrance-weather-card/meteofrance-weather-card.js
         type: module
   ```

5. Rafraichir votre navigateur avec CTRL+F5.

#### Configuration via YAML

Ci-dessous les éléments de configuration avec pour exemple l'usage d'une intégration nommée `nantes`:

```yaml
view:
    cards:
    - type: "custom:meteofrance-weather-card"
      entity: weather.nantes           # Entité météo principale (obligatoire)
      name: Nantes                     # Nom affiché sur la carte

      # --- Sections à afficher ---
      current: true                    # Conditions actuelles
      details: true                    # Informations détaillées
      alert_forecast: true             # Alertes météo
      one_hour_forecast: true          # Prévisions pluie dans l'heure
      daily_forecast: true             # Prévisions quotidiennes
      hourly_forecast: true            # Prévisions horaires

      # --- Affichage section courante ---
      show_name: true                  # Afficher le nom de la ville
      show_temperature: true           # Afficher la température
      show_apparent_temperature: false # Afficher la température ressentie
      show_sun: true                   # Afficher lever/coucher du soleil
      animated_icons: true             # Icônes animées (false = statiques)
      wind_gust_zero_dash: false       # Afficher un tiret quand rafale = 0

      # --- Prévisions horaires ---
      number_of_hourly_forecasts: 5    # Nombre d'heures affichées (1-24)
      hourly_wind: true                # Vent dans les prévisions horaires
      hourly_wind_gust: true           # Rafales dans les prévisions horaires
      hourly_wind_icons: true          # Flèches direction vent horaires
      hourly_precipitation: true       # Précipitations dans les prévisions horaires
      hourly_humidity: true            # Humidité dans les prévisions horaires

      # --- Prévisions quotidiennes ---
      number_of_daily_forecasts: 5     # Nombre de jours affichés (1-15)
      daily_wind: true                 # Vent dans les prévisions quotidiennes
      daily_wind_gust: true            # Rafales dans les prévisions quotidiennes
      daily_precipitation: true        # Précipitations dans les prévisions quotidiennes
      daily_humidity: true             # Humidité dans les prévisions quotidiennes

      # --- Entités annexes (auto-détectées, redéfinissables) ---
      detailEntity: sensor.nantes_rain_chance
      cloudCoverEntity: sensor.nantes_cloud_cover
      rainChanceEntity: sensor.nantes_rain_chance
      freezeChanceEntity: sensor.nantes_freeze_chance
      snowChanceEntity: sensor.nantes_snow_chance
      uvEntity: sensor.nantes_uv
      rainForecastEntity: sensor.nantes_next_rain
      alertEntity: sensor.44_weather_alert

      # --- Capteur température local (optionnel) ---
      # Remplace la température Météo-France par celle d'un capteur physique local.
      # Si non renseigné, la température provient de l'entité météo principale.
      temperature_entity: sensor.mon_capteur_temperature

      # --- Chemin des icônes (optionnel) ---
      icons: /local/community/lovelace-meteofrance-weather-card/icons/
```

#### Masquer certaines alertes

Pour masquer des types d'alertes spécifiques :

```yaml
hide_alertVentViolent: true
hide_alertPluieInondation: true
hide_alertOrages: true
hide_alertInondation: true
hide_alertNeigeVerglas: true
hide_alertCanicule: true
hide_alertGrandFroid: true
hide_alertAvalanches: true
hide_alertVaguesSubmersion: true
```

#### Actions tactiles

Il est possible de définir des actions sur la carte (clic, appui long, double clic) :

```yaml
tap_action:
  action: more-info
hold_action:
  action: navigate
  navigation_path: /lovelace/meteo
double_tap_action:
  action: url
  url_path: https://meteofrance.com
```

Actions disponibles : `more-info`, `navigate`, `url`, `perform-action`, `toggle`, `fire-dom-event`.

## Crédits

Projet réalisé par la communauté de HACF et depuis les projets suivants :

- la carte initiale [Lovelace animated weather card](https://github.com/bramkragten/weather-card) de [Bram Kragten](https://github.com/bramkragten).

- les améliorations spécifiques à Météo France de la carte [Lovelace animated weather card](https://github.com/Imbuzi/meteo-france-weather-card) de [Nicolas Bourasseau](https://github.com/Imbuzi).

Les icônes animés sont issus du site [amChart](https://www.amcharts.com/free-animated-svg-weather-icons/) et sous licence [CC by 4.0](https://creativecommons.org/licenses/by/4.0/).

## FAQ

- **Question** : La prévision de pluie dans l'heure ne semble pas fonctionner, les cases sont toujours de la même couleur bien que le temps est changeant et pluvieux.

  **Réponse** : Valider bien que la ville que vous avez configuré dans l'intégration Météo France soit dans une région où ce type d'information est disponible. Consulter [cette carte](https://meteo.orange.fr/previsions-pluie/) sur le site de météo France.

  Vous pouvez également valider, depuis la page `Outils de développement > Etats` de HA, que l'entité `sensor.maville_next_rain` retourne des informations prévisionnelles de pluie dans l'heure.
