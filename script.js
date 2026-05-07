const bootScreen =
  document.getElementById("bootScreen");

const app =
  document.getElementById("app");

const languageBtn =
  document.getElementById("languageBtn");

const bootContent =
  document.getElementById("bootContent");

const heroTag =
  document.getElementById("heroTag");

const heroSubtitle =
  document.getElementById("heroSubtitle");

const registryTitle =
  document.getElementById("registryTitle");

const registryTypeLabel =
  document.getElementById("registryTypeLabel");

const registryTypeValue =
  document.getElementById("registryTypeValue");

const linkedObjectLabel =
  document.getElementById("linkedObjectLabel");

const clusterLabel =
  document.getElementById("clusterLabel");

const archiveLabel =
  document.getElementById("archiveLabel");

const meaningTitle =
  document.getElementById("meaningTitle");

const poeticText =
  document.getElementById("poeticText");

const mapTitle =
  document.getElementById("mapTitle");

const quoteText =
  document.getElementById("quoteText");

const cycleTitle =
  document.getElementById("cycleTitle");

const cycleText =
  document.getElementById("cycleText");

let currentLanguage =
  localStorage.getItem("language") || "en";

/* TRANSLATIONS */

const translations = {

  en: {

    boot: `
      <p>Initializing celestial archive...</p>
      <p>Locating stellar object...</p>
      <p class="highlight">ALCYONE identified.</p>
      <p>Loading dedication registry...</p>
    `,

    heroTag:
      "CELESTIAL ARCHIVE",

    heroSubtitle:
      "Symbolic stellar dedication linked to Alcyone",

    registryTitle:
      "REGISTRY STATUS",

    registryType:
      "Registry Type",

    registryTypeValue:
      "Symbolic Dedication",

    linkedObject:
      "Linked Object",

    cluster:
      "Cluster",

    archive:
      "Archive ID",

    meaningTitle:
      "SYMBOLIC MEANING",

    poeticText:
`Some connections are never truly lost.

Like the stars of the Pleiades,
they remain part of the same constellation
even when distance makes them harder to see.

Alcyone was chosen as a symbolic stellar reference
for Clara Esther 
representing continuity, return,
and silent alignment across time.`,

    mapTitle:
      "STELLAR MAP",

    cycleTitle:
      "RETURN CYCLE",

    cycleText:
`Alcyone disappears from the night sky
during certain periods of the year,
only to become visible again months later.

For centuries,
this return symbolized renewal,
guidance,
and cycles that were never truly broken.`,

    quote:
`“Some connections do not disappear.
They simply return to alignment.”`
  },

  pt: {

    boot: `
      <p>Inicializando arquivo celeste...</p>
      <p>Localizando objeto estelar...</p>
      <p class="highlight">ALCYONE identificada.</p>
      <p>Carregando registro simbólico...</p>
    `,

    heroTag:
      "REGISTRO CELESTE",

    heroSubtitle:
      "Registro simbólico vinculado à estrela Alcyone",

    registryTitle:
      "STATUS DO REGISTRO",

    registryType:
      "Tipo de Registro",

    registryTypeValue:
      "Dedicação Simbólica",

    linkedObject:
      "Objeto Vinculado",

    cluster:
      "Aglomerado",

    archive:
      "ID do Arquivo",

    meaningTitle:
      "SIGNIFICADO SIMBÓLICO",

    poeticText:
`Algumas conexões nunca se perdem de verdade.

Como as estrelas das Plêiades,
elas continuam pertencendo
ao mesmo conjunto,
mesmo quando a distância
torna mais difícil enxergá-las.

Alcyone foi escolhida
como referência estelar simbólica
para Clara Esther 
representando continuidade,
retorno
e alinhamento silencioso através do tempo.`,

    mapTitle:
      "MAPA ESTELAR",

    cycleTitle:
      "CICLO DE RETORNO",

    cycleText:
`Alcyone desaparece do céu noturno
durante certos períodos do ano,
voltando a se tornar visível meses depois.

Por séculos,
esse retorno simbolizou renovação,
direção
e ciclos que nunca foram realmente interrompidos.`,

    quote:
`“Algumas conexões não desaparecem.
Apenas retornam ao alinhamento.”`
  }
};

/* APPLY LANGUAGE */

function applyLanguage(lang){

  const t = translations[lang];

  bootContent.innerHTML = t.boot;

  heroTag.textContent =
    t.heroTag;

  heroSubtitle.textContent =
    t.heroSubtitle;

  registryTitle.textContent =
    t.registryTitle;

  registryTypeLabel.textContent =
    t.registryType;

  registryTypeValue.textContent =
    t.registryTypeValue;

  linkedObjectLabel.textContent =
    t.linkedObject;

  clusterLabel.textContent =
    t.cluster;

  archiveLabel.textContent =
    t.archive;

  meaningTitle.textContent =
    t.meaningTitle;

  poeticText.textContent =
    t.poeticText;

  mapTitle.textContent =
    t.mapTitle;

  cycleTitle.textContent =
    t.cycleTitle;

  cycleText.textContent =
    t.cycleText;

  quoteText.textContent =
    t.quote;
}

/* BOOT */

function startBootAnimation(){

  app.classList.add("hidden");

  bootScreen.style.display = "flex";

  bootScreen.style.opacity = "1";

  setTimeout(() => {

    bootScreen.style.transition = "1.5s";

    bootScreen.style.opacity = "0";

    setTimeout(() => {

      bootScreen.style.display = "none";

      app.classList.remove("hidden");

    }, 1500);

  }, 2500);
}

/* LANGUAGE SWITCH */

languageBtn.addEventListener("click", () => {

  currentLanguage =
    currentLanguage === "en"
      ? "pt"
      : "en";

  localStorage.setItem(
    "language",
    currentLanguage
  );

  languageBtn.textContent =
    currentLanguage === "en"
      ? "PT"
      : "EN";

  applyLanguage(currentLanguage);

  startBootAnimation();

});

/* INIT */

languageBtn.textContent =
  currentLanguage === "en"
    ? "PT"
    : "EN";

applyLanguage(currentLanguage);

startBootAnimation();

/* ALADIN */

window.addEventListener("load", () => {

  const aladin = A.aladin('#aladin-lite-div', {

    survey: 'P/DSS2/color',

    target: 'Alcyone',

    fov: 2.5,

    showFullscreenControl: false,

    showLayersControl: false,

    showGotoControl: false,

    showZoomControl: true

  });

  const marker = A.marker(
    56.871,
    24.105,
    {
      popupTitle: 'ALCYONE',
      popupDesc: 'Symbolic stellar dedication'
    }
  );

  const catalog = A.catalog({

    name: 'Alcyone Marker',

    sourceSize: 18,

    color: '#7DD3FC'
  });

  catalog.addSources([marker]);

  aladin.addCatalog(catalog);

});