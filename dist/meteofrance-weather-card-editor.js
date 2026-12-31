const fireEvent = (node, type, detail, options) => {
  options = options || {};
  detail = detail === null || detail === undefined ? {} : detail;
  const event = new Event(type, {
    bubbles: options.bubbles === undefined ? true : options.bubbles,
    cancelable: Boolean(options.cancelable),
    composed: options.composed === undefined ? true : options.composed,
  });
  event.detail = detail;
  node.dispatchEvent(event);
  return event;
};

const LitElement = customElements.get("hui-masonry-view")
  ? Object.getPrototypeOf(customElements.get("hui-masonry-view"))
  : Object.getPrototypeOf(customElements.get("hui-view"));
const html = LitElement.prototype.html;
const css = LitElement.prototype.css;

const editorTranslations = {
  "fr": {
    "entity": "Entité",
    "name": "Nom",
    "general": "Général",
    "currentWeather": "Météo actuelle",
    "showName": "Ville",
    "showTemperature": "Température",
    "showApparentTemperature": "Température ressentie",
    "localTemperature": "Capteur température local",
    "detail": "Détail",
    "details": "Détails",
    "alerts": "Alertes",
    "oneHourRain": "Pluie dans l'heure",
    "animatedIcons": "Icônes animées",
    "showSun": "Lever/Coucher du soleil",
    "showDetailsColumns": "Données complémentaires",
    "windGustZeroDash": "Rafales : - si 0 km/h",
    "tapAction": "Action au clic",
    "holdAction": "Action au clic long",
    "doubleTapAction": "Action au double clic",
    "hourlyForecast": "Prévisions par heure",
    "numberOfHours": "Nombre d'heures",
    "wind": "Vent",
    "windGusts": "Rafales",
    "precipitation": "Précipitations",
    "humidity": "Humidité",
    "windArrow": "Girouette",
    "dailyForecast": "Prévisions par jour",
    "numberOfDays": "Nombre de jours",
    "rainRisk": "Risque de pluie",
    "uv": "UV",
    "cloudCover": "Couverture nuageuse",
    "freezeRisk": "Risque de gel",
    "snowRisk": "Risque de neige",
    "weatherAlert": "Vigilance Météo",
    "iconsDir": "Répertoire des icones",
    "iconsDirPath": "Chemin",
  },
  "en": {
    "entity": "Entity",
    "name": "Name",
    "general": "General",
    "currentWeather": "Current weather",
    "showName": "City",
    "showTemperature": "Temperature",
    "showApparentTemperature": "Feels-like temperature",
    "localTemperature": "Local temperature sensor",
    "detail": "Detail",
    "details": "Details",
    "alerts": "Alerts",
    "oneHourRain": "Rain in the hour",
    "animatedIcons": "Animated icons",
    "showSun": "Sunrise/Sunset",
    "showDetailsColumns": "Supplementary data",
    "windGustZeroDash": "Gusts: show - if 0",
    "tapAction": "Tap action",
    "holdAction": "Hold action",
    "doubleTapAction": "Double tap action",
    "hourlyForecast": "Hourly forecast",
    "numberOfHours": "Number of hours",
    "wind": "Wind",
    "windGusts": "Wind gusts",
    "precipitation": "Precipitation",
    "humidity": "Humidity",
    "windArrow": "Wind direction",
    "dailyForecast": "Daily forecast",
    "numberOfDays": "Number of days",
    "rainRisk": "Rain probability",
    "uv": "UV",
    "cloudCover": "Cloud cover",
    "freezeRisk": "Freeze risk",
    "snowRisk": "Snow risk",
    "weatherAlert": "Weather alert",
    "iconsDir": "Icons directory",
    "iconsDirPath": "Path",
  },
};

const domains = ["sensor", "input_number"];

export class MeteofranceWeatherCardEditor extends LitElement {
  setConfig(config) {
    this._config = { ...config };

    if (Object.keys(config).length === 2 && config.entity !== undefined) {
      this._weatherEntityChanged(config.entity.split(".")[1]);
      fireEvent(this, "config-changed", { config: this._config });
    }
  }

  static get properties() {
    return { hass: {}, _config: {} };
  }

  get _entity() { return this._config.entity || ""; }
  get _name() { return this._config.name || ""; }
  get _icons() { return this._config.icons || ""; }
  get _current() { return this._config.current !== false; }
  get _details() { return this._config.details !== false; }
  get _daily_forecast() { return this._config.daily_forecast !== false; }
  get _number_of_daily_forecasts() { return this._config.number_of_daily_forecasts || 5; }
  get _hourly_forecast() { return this._config.hourly_forecast !== false; }
  get _number_of_hourly_forecasts() { return this._config.number_of_hourly_forecasts || 5; }
  get _hourly_wind() { return this._config.hourly_wind !== false; }
  get _hourly_wind_gust() { return this._config.hourly_wind_gust !== false; }
  get _hourly_precipitation() { return this._config.hourly_precipitation !== false; }
  get _hourly_humidity() { return this._config.hourly_humidity !== false; }
  get _hourly_wind_icons() { return this._config.hourly_wind_icons !== false; }
  get _daily_wind_icons() { return this._config.daily_wind_icons !== false; }
  get _daily_wind() { return this._config.daily_wind !== false; }
  get _daily_wind_gust() { return this._config.daily_wind_gust !== false; }
  get _daily_precipitation() { return this._config.daily_precipitation !== false; }
  get _daily_humidity() { return this._config.daily_humidity !== false; }
  get _one_hour_forecast() { return this._config.one_hour_forecast !== false; }
  get _alert_forecast() { return this._config.alert_forecast !== false; }
  get _animated_icons() { return this._config.animated_icons !== false; }
  get _show_sun() { return this._config.show_sun !== false; }
  get _show_details_columns() { return this._config.show_details_columns !== false; }
  get _show_name() { return this._config.show_name !== false; }
  get _show_temperature() { return this._config.show_temperature !== false; }
  get _show_apparent_temperature() { return this._config.show_apparent_temperature === true; }
  get _wind_gust_zero_dash() { return this._config.wind_gust_zero_dash !== false; }
  get _tap_action() { return this._config.tap_action || {}; }
  get _hold_action() { return this._config.hold_action || {}; }
  get _double_tap_action() { return this._config.double_tap_action || {}; }
  get _detailEntity() { return this._config.detailEntity || ""; }
  get _alertEntity() { return this._config.alertEntity || ""; }
  get _cloudCoverEntity() { return this._config.cloudCoverEntity || ""; }
  get _freezeChanceEntity() { return this._config.freezeChanceEntity || ""; }
  get _rainChanceEntity() { return this._config.rainChanceEntity || ""; }
  get _rainForecastEntity() { return this._config.rainForecastEntity || ""; }
  get _snowChanceEntity() { return this._config.snowChanceEntity || ""; }
  get _uvEntity() { return this._config.uvEntity || ""; }
  get _temperature_entity() { return this._config.temperature_entity || ""; }

  getTranslations() {
    const lang = (this.hass.language || "en").split("-")[0];
    return editorTranslations[lang] || editorTranslations["en"];
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const t = this.getTranslations();

    return html`
      <div class="card-config">
        <div>
          ${this.renderWeatherPicker(t.entity, this._entity, "entity")}
          ${this.renderTextField(t.name, this._name, "name")}
          ${this.renderSensorPicker(t.detail, this._detailEntity, "detailEntity")}

          ${this.renderSectionHeader(t.currentWeather, this._current, "current")}
          ${this._current ? html`
            <div class="switches">
              ${this.renderSwitchOption(t.showName, this._show_name, "show_name")}
              ${this.renderSwitchOption(t.showTemperature, this._show_temperature, "show_temperature")}
              ${this.renderSwitchOption(t.showApparentTemperature, this._show_apparent_temperature, "show_apparent_temperature")}
              ${this.renderSwitchOption(t.animatedIcons, this._animated_icons, "animated_icons")}
            </div>
            ${this.renderSensorPicker(t.localTemperature, this._temperature_entity, "temperature_entity")}
          ` : ""}

          ${this.renderSectionHeader(t.details, this._details, "details")}
          ${this._details ? html`
            <div class="switches">
              ${this.renderSwitchOption(t.showDetailsColumns, this._show_details_columns, "show_details_columns")}
              ${this.renderSwitchOption(t.windGustZeroDash, this._wind_gust_zero_dash, "wind_gust_zero_dash")}
              ${this.renderSwitchOption(t.showSun, this._show_sun, "show_sun")}
            </div>
          ` : ""}

          ${this._details ? html`
            <div class="switches">
              ${this.renderSwitchOption(t.alerts, this._alert_forecast, "alert_forecast")}
              ${this.renderSwitchOption(t.oneHourRain, this._one_hour_forecast, "one_hour_forecast")}
            </div>
          ` : ""}

          ${this.renderSectionHeader(t.hourlyForecast, this._hourly_forecast, "hourly_forecast")}
          ${this._hourly_forecast ? html`
            ${this.renderNumberField(t.numberOfHours, this._number_of_hourly_forecasts, "number_of_hourly_forecasts", 1, 24)}
            <div class="switches">
              ${this.renderSwitchOption(t.wind, this._hourly_wind, "hourly_wind")}
              ${this._hourly_wind ? this.renderSwitchOption(t.windGusts, this._hourly_wind_gust, "hourly_wind_gust") : ""}
              ${this.renderSwitchOption(t.precipitation, this._hourly_precipitation, "hourly_precipitation")}
              ${this.renderSwitchOption(t.humidity, this._hourly_humidity, "hourly_humidity")}
              ${this.renderSwitchOption(t.windArrow, this._hourly_wind_icons, "hourly_wind_icons")}
            </div>
          ` : ""}

          ${this.renderSectionHeader(t.dailyForecast, this._daily_forecast, "daily_forecast")}
          ${this._daily_forecast ? html`
            ${this.renderNumberField(t.numberOfDays, this._number_of_daily_forecasts, "number_of_daily_forecasts", 1, 15)}
            <div class="switches">
              <!-- ${this.renderSwitchOption(t.wind, this._daily_wind, "daily_wind")} -->
              <!-- ${this._daily_wind ? this.renderSwitchOption(t.windGusts, this._daily_wind_gust, "daily_wind_gust") : ""} -->
              ${this.renderSwitchOption(t.precipitation, this._daily_precipitation, "daily_precipitation")}
              ${this.renderSwitchOption(t.humidity, this._daily_humidity, "daily_humidity")}
              <!-- ${this.renderSwitchOption(t.windArrow, this._daily_wind_icons, "daily_wind_icons")} -->
            </div>
          ` : ""}

          ${this.renderSensorPicker(t.rainRisk, this._rainChanceEntity, "rainChanceEntity")}
          ${this.renderSensorPicker(t.uv, this._uvEntity, "uvEntity")}
          ${this.renderSensorPicker(t.cloudCover, this._cloudCoverEntity, "cloudCoverEntity")}
          ${this.renderSensorPicker(t.freezeRisk, this._freezeChanceEntity, "freezeChanceEntity")}
          ${this.renderSensorPicker(t.snowRisk, this._snowChanceEntity, "snowChanceEntity")}
          ${this.renderSensorPicker(t.weatherAlert, this._alertEntity, "alertEntity")}
          ${this.renderSensorPicker(t.oneHourRain, this._rainForecastEntity, "rainForecastEntity")}
          <div class="section-header"><span>${t.iconsDir}</span></div>
          ${this.renderTextField(t.iconsDirPath, this._icons, "icons")}

          ${this.renderActionSection(t.tapAction, this._tap_action, "tap_action")}
          ${this.renderActionSection(t.holdAction, this._hold_action, "hold_action")}
          ${this.renderActionSection(t.doubleTapAction, this._double_tap_action, "double_tap_action")}
        </div>
      </div>
    `;
  }

  // ha-textfield n'existe plus depuis HA 2026.5 : on passe par le sélecteur texte, stable entre versions.
  renderTextField(label, state, configAttr) {
    return html`
      <ha-selector
        .hass=${this.hass}
        .selector=${{ text: {} }}
        .value=${state}
        .label=${label}
        @value-changed=${(ev) => this._textChanged(ev, configAttr)}
      ></ha-selector>
    `;
  }

  renderNumberField(label, value, configAttr, min, max) {
    return html`
      <ha-selector
        .hass=${this.hass}
        .selector=${{ number: { min, max, step: 1, mode: "box" } }}
        .value=${value}
        .label=${label}
        @value-changed=${(ev) => this._numberChanged(ev, configAttr)}
      ></ha-selector>
    `;
  }

  renderWeatherPicker(label, entity, configAttr) {
    return html`
      <ha-selector
        .hass=${this.hass}
        .selector=${{ entity: { domain: "weather" } }}
        .value=${entity || null}
        .label=${label}
        @value-changed=${(ev) => this._pickerChanged(ev, configAttr)}
      ></ha-selector>
    `;
  }

  renderSensorPicker(label, entity, configAttr) {
    return html`
      <ha-entity-picker
        .hass=${this.hass}
        .value=${entity || ""}
        .label=${label}
        .includeDomains=${domains}
        allow-custom-entity
        @value-changed=${(ev) => this._pickerChanged(ev, configAttr)}
      ></ha-entity-picker>
    `;
  }

  renderSectionHeader(label, state, configAttr) {
    return html`
      <div class="section-header">
        <span>${label}</span>
        <ha-switch
          .checked=${state}
          .configValue="${configAttr}"
          @change="${this._valueChanged}"
        ></ha-switch>
      </div>
    `;
  }

  // ha-formfield n'affiche plus son libellé depuis HA 2026.12 (#188) : libellé rendu manuellement.
  renderSwitchOption(label, state, configAttr) {
    return html`
      <div class="switch-option">
        <ha-switch
          .checked=${state}
          .configValue="${configAttr}"
          aria-label=${label}
          @change="${this._valueChanged}"
        ></ha-switch>
        <span class="switch-label" @click=${this._toggleSwitchFromLabel}>${label}</span>
      </div>
    `;
  }

  _toggleSwitchFromLabel(ev) {
    const sw = ev.currentTarget.previousElementSibling;
    if (!sw || sw.disabled) return;
    sw.checked = !sw.checked;
    sw.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
  }

  renderActionSection(label, action, configKey) {
    const value = (action && action.action && action.action !== "none") ? action : undefined;
    return html`
      <div class="section-header"><span>${label}</span></div>
      <div @closed=${(ev) => ev.stopPropagation()}
           @dialog-closed=${(ev) => ev.stopPropagation()}
           @opened=${(ev) => ev.stopPropagation()}>
        <ha-selector
          .hass=${this.hass}
          .selector=${{ "ui-action": { "actions": ["more-info", "navigate", "url", "perform-action", "fire-dom-event", "none"] } }}
          .value=${value}
          @value-changed=${(ev) => { ev.stopPropagation(); this._actionChanged(ev, configKey); }}
        ></ha-selector>
      </div>
    `;
  }

  _actionChanged(ev, configKey) {
    if (!this._config || !this.hass) return;
    const newAction = ev.detail.value;
    if (!newAction || newAction.action === "none") {
      const newConfig = { ...this._config };
      delete newConfig[configKey];
      this._config = newConfig;
    } else {
      this._config = { ...this._config, [configKey]: newAction };
    }
    fireEvent(this, "config-changed", { config: this._config });
  }

  _pickerChanged(ev, configAttr) {
    if (!this._config || !this.hass) return;
    const value = ev.detail.value;
    if (!value) {
      const newConfig = { ...this._config };
      delete newConfig[configAttr];
      this._config = newConfig;
    } else {
      if (configAttr === "entity") this._weatherEntityChanged(value.split(".")[1]);
      this._config = { ...this._config, [configAttr]: value };
    }
    fireEvent(this, "config-changed", { config: this._config });
  }

  _textChanged(ev, configAttr) {
    ev.stopPropagation();
    if (!this._config || !this.hass) return;
    const value = ev.detail.value;
    if (value === undefined || value === null || value === "") {
      const newConfig = { ...this._config };
      delete newConfig[configAttr];
      this._config = newConfig;
    } else {
      this._config = { ...this._config, [configAttr]: value };
    }
    // Debounce : le sélecteur texte émet value-changed à chaque frappe
    if (!this._debounceTimers) this._debounceTimers = {};
    clearTimeout(this._debounceTimers[configAttr]);
    this._debounceTimers[configAttr] = setTimeout(() => {
      fireEvent(this, "config-changed", { config: this._config });
    }, 300);
  }

  _numberChanged(ev, configAttr) {
    if (!this._config || !this.hass) return;
    this._config = { ...this._config, [configAttr]: ev.detail.value };
    fireEvent(this, "config-changed", { config: this._config });
  }

  _weatherEntityChanged(weatherEntityName) {
    const weatherEntityNameFull = "weather." + weatherEntityName;
    const state = this.hass.states[weatherEntityNameFull];
    if (state !== undefined) {
      const friendly_name = state.attributes.friendly_name;
      this._config = { ...this._config, ["name"]: friendly_name || "" };
    }

    // Détection partagée avec la carte (clé de traduction HA ≥ 2026.12, sinon suffixe d'entity_id)
    const card = customElements.get("meteofrance-weather-card");
    if (!card) return;
    const sensors = card.findMeteoFranceSensors(this.hass, weatherEntityNameFull);
    Object.entries(sensors).forEach(([configAttribute, entity]) => {
      // Ne pas écraser les entités déjà configurées manuellement (l'alerte suit l'entité weather)
      if (configAttribute !== "alertEntity" && configAttribute in this._config) return;
      this._config = { ...this._config, [configAttribute]: entity };
    });
  }

  _valueChanged(ev) {
    if (!this._config || !this.hass) return;
    const target = ev.target;
    if (target.configValue) {
      if (target.value === "") {
        delete this._config[target.configValue];
        fireEvent(this, "config-changed", { config: this._config });
      } else {
        if (target.configValue === "entity")
          this._weatherEntityChanged(target.value.split(".")[1]);
        this._config = {
          ...this._config,
          [target.configValue]: target.checked !== undefined ? target.checked : target.value,
        };
        fireEvent(this, "config-changed", { config: this._config });
      }
    }
  }

  static get styles() {
    return css`
      .switches { margin: 4px 0 8px; display: flex; flex-flow: row wrap; padding: 0; }
      .switches .switch-option { width: 50%; min-height: 40px; display: flex; align-items: center; gap: 8px; box-sizing: border-box; padding-right: 8px; }
      .switch-option ha-switch { flex-shrink: 0; }
      .switch-label { color: var(--primary-text-color); font-size: 14px; overflow-wrap: anywhere; cursor: pointer; }
      .section-header { display: flex; align-items: center; justify-content: space-between; font-weight: bold; padding: 8px 0 4px; border-top: 1px solid var(--divider-color); margin-top: 8px; }
      ha-selector { display: block; margin-bottom: 8px; }
    `;
  }
}

customElements.define("meteofrance-weather-card-editor", MeteofranceWeatherCardEditor);
