// script.js - Minimal interactive logic (actualizado para AVWX via Electron main)
const $ = id => document.getElementById(id);

// Translations
const translations = {
  en: {
    'ICAO': 'ICAO',
    'Get METAR & APT/DATA': 'Get METAR & APT/DATA',
    'Runway': 'Runway',
    'Runway Length': 'Runway Length',
    'Runway Heading': 'Runway Heading',
    'Runway Condition': 'Runway Condition',
    'Airport Elevation': 'Airport Elevation',
    'Weather': 'Weather',
    'QNH': 'QNH',
    'Temperature': 'Temperature',
    'Wind': 'Wind',
    'Aircraft': 'Aircraft',
    'A/C Type': 'A/C Type',
    'Take Off Weight': 'Take Off Weight',
    'MACTOW': 'MACTOW',
    'Flap Config': 'Flap Config',
    'Anti Ice': 'Anti Ice',
    'Packs': 'Packs',
    'TOGA': 'TOGA',
    'CALCULATE': 'CALCULATE',
    'TAKE OFF RWY': 'TAKE OFF RWY',
    'V1': 'V1',
    'FLP RETR': 'FLP RETR',
    'STOP MARGIN': 'STOP MARGIN',
    'VR': 'VR',
    'SLT RETR': 'SLT RETR',
    'FLEX TO TEMP': 'FLEX TO TEMP',
    'V2': 'V2',
    'CLEAN': 'CLEAN',
    'FLAPS/THS': 'FLAPS/THS',
    'TRANS ALT': 'TRANS ALT',
    'THR RED/ACC': 'THR RED/ACC',
    'ENG OUT ACC': 'ENG OUT ACC',
    'Takeoff': 'Takeoff',
    'Landing': 'Landing',
    'Ajustes': 'Settings',
    'Landing Calculator': 'Landing Calculator',
    'Landing Weight (kg)': 'Landing Weight (kg)',
    'Autobrake': 'Autobrake',
    'Reverser': 'Reverser',
    'Autoland': 'Autoland',
    'Flap': 'Flap',
    'Auto Thrust': 'Auto Thrust',
    'Back': 'Back',
    'LANDING RWY': 'LANDING RWY',
    'TD SPEED': 'TD SPEED',
    'LD REQ': 'LD REQ',
    'AUTO BRAKE': 'AUTO BRAKE',
    'REV': 'REV',
    'FLAP': 'FLAP',
    'AUTO THR': 'AUTO THR',
    'METAR: —': 'METAR: —',
    'Wind': 'Wind',
    'Headwind': 'Headwind',
    'Crosswind': 'Crosswind',
    'kt': 'kt',
    '°C': '°C',
    'hPa': 'hPa',
    'm': 'm',
    'Deg': 'Deg',
    'xxxxx kg': 'xxxxx kg',
    'xx.x%': 'xx.x%',
    '-- Select --': '-- Select --',
    'Dry': 'Dry',
    'Wet': 'Wet',
    'Contaminated': 'Contaminated',
    'LOW': 'LOW',
    'MED': 'MED',
    'MAX': 'MAX',
    'IDL': 'IDL',
    'No': 'No',
    'Yes': 'Yes',
    '3': '3',
    'FULL': 'FULL',
    'On': 'On',
    'Off': 'Off',
    '1 + F': '1 + F',
    '2': '2',
    '3': '3',
    'ON': 'ON',
    'OFF': 'OFF',
    'p.ej. LEMD': 'e.g. LEMD',
    'Takeoff Performance Calculator — prototipo A320': 'Takeoff Performance Calculator — A320 prototype',
    'Landing calculator — Fabiii': 'Landing calculator — Fabiii',
    'Minimal performance calculator — Fabiii': 'Minimal performance calculator — Fabiii',
    'Settings — PerfCalc': 'Settings — PerfCalc',
    'Ajustes': 'Settings',
    'Modo claro': 'Light mode',
    'Versión': 'Version',
    'Actualizaciones': 'Updates',
    'Buscar actualización': 'Check for update',
    'Preferencias': 'Preferences',
    'Metric (m, kg)': 'Metric (m, kg)',
    'Imperial (ft, lb)': 'Imperial (ft, lb)',
    '🇪🇸  ES (Español)': '🇪🇸  ES (Español)',
    '🇬🇧  EN (English)': '🇬🇧  EN (English)',
    '🇫🇷  FR (Français)': '🇫🇷  FR (Français)',
    'Cache / Datos locales': 'Cache / Local data',
    'Limpiar caché': 'Clear cache',
    'Probar METAR': 'Test METAR',
    'Guardar': 'Save',
    'Cerrar': 'Close',
    'Estado: —': 'Status: —',
    'Introduce ICAO para probar METAR (p.ej. LEMD)': 'Enter ICAO to test METAR (e.g. LEMD)',
    'Error al probar METAR: ': 'Error testing METAR: ',
    'Introduce un ICAO válido': 'Enter a valid ICAO',
    'Fetching METAR...': 'Fetching METAR...',
    'No METAR - ': 'No METAR - ',
    'Error al obtener METAR': 'Error fetching METAR',
    'TOW fuera de límites': 'TOW out of limits',
    'MACTOW debe estar entre 15% y 40%': 'MACTOW must be between 15% and 40%',
    '⚠️ Advertencia': '⚠️ Warning',
    'Entendido': 'Understood',
    'TutorialWelcome': 'Welcome to the tutorial. Click Next to continue.',
    'Next': 'Next',
    'SkipTutorial': 'Skip Tutorial',
    'TakeOffRwy': 'TAKE OFF RWY',
    'FlapRetr': 'FLP RETR',
    'SltRetr': 'SLT RETR',
    'FlexToTemp': 'FLEX TO TEMP',
    'FlapsThs': 'FLAPS/THS',
    'TransAlt': 'TRANS ALT',
    'ThrRedAcc': 'THR RED/ACC',
    'EngOutAcc': 'ENG OUT ACC',
    'LandingRwy': 'LANDING RWY',
    'TDSpeed': 'TD SPEED',
    'LDReq': 'LD REQ',
    'Update': 'Update'
  },
  es: {
    'ICAO': 'ICAO',
    'Get METAR & APT/DATA': 'Obtener METAR y datos APT',
    'Runway': 'Pista',
    'Runway Length': 'Longitud de pista',
    'Runway Heading': 'Rumbo de pista',
    'Runway Condition': 'Condición de pista',
    'Airport Elevation': 'Elevación del aeropuerto',
    'Weather': 'Clima',
    'QNH': 'QNH',
    'Temperature': 'Temperatura',
    'Wind': 'Viento',
    'Aircraft': 'Aeronave',
    'A/C Type': 'Tipo de A/C',
    'Take Off Weight': 'Peso de despegue',
    'MACTOW': 'MACTOW',
    'Flap Config': 'Configuración de flaps',
    'Anti Ice': 'Anti hielo',
    'Packs': 'Packs',
    'TOGA': 'TOGA',
    'CALCULATE': 'CALCULAR',
    'TAKE OFF RWY': 'DESPEGUE RWY',
    'V1': 'V1',
    'FLP RETR': 'FLP RETR',
    'STOP MARGIN': 'MARGEN STOP',
    'VR': 'VR',
    'SLT RETR': 'SLT RETR',
    'FLEX TO TEMP': 'TEMP FLEX TO',
    'V2': 'V2',
    'CLEAN': 'LIMPIO',
    'FLAPS/THS': 'FLAPS/THS',
    'TRANS ALT': 'ALT TRANS',
    'THR RED/ACC': 'RED THR/ACC',
    'ENG OUT ACC': 'ACC ENG OUT',
    'Takeoff': 'Despegue',
    'Landing': 'Aterrizaje',
    'Ajustes': 'Ajustes',
    'Landing Calculator': 'Calculadora de aterrizaje',
    'Landing Weight (kg)': 'Peso de aterrizaje (kg)',
    'Autobrake': 'Autobrake',
    'Reverser': 'Reverser',
    'Autoland': 'Autoland',
    'Flap': 'Flap',
    'Auto Thrust': 'Auto Thrust',
    'Back': 'Atrás',
    'LANDING RWY': 'ATERRIZAJE RWY',
    'TD SPEED': 'VEL TD',
    'LD REQ': 'REQ LD',
    'AUTO BRAKE': 'AUTO BRAKE',
    'REV': 'REV',
    'FLAP': 'FLAP',
    'AUTO THR': 'AUTO THR',
    'METAR: —': 'METAR: —',
    'Wind': 'Viento',
    'Headwind': 'Viento de cara',
    'Crosswind': 'Viento cruzado',
    'kt': 'kt',
    '°C': '°C',
    'hPa': 'hPa',
    'm': 'm',
    'Deg': 'Grados',
    'xxxxx kg': 'xxxxx kg',
    'xx.x%': 'xx.x%',
    '-- Select --': '-- Seleccionar --',
    'Dry': 'Seca',
    'Wet': 'Mojada',
    'Contaminated': 'Contaminada',
    'LOW': 'BAJO',
    'MED': 'MED',
    'MAX': 'MAX',
    'IDL': 'IDL',
    'No': 'No',
    'Yes': 'Sí',
    '3': '3',
    'FULL': 'FULL',
    'On': 'Encendido',
    'Off': 'Apagado',
    '1 + F': '1 + F',
    '2': '2',
    '3': '3',
    'ON': 'ENC',
    'OFF': 'APAG',
    'p.ej. LEMD': 'p.ej. LEMD',
    'Takeoff Performance Calculator — prototipo A320': 'Calculadora de rendimiento de despegue — prototipo A320',
    'Landing calculator — Fabiii': 'Calculadora de aterrizaje — Fabiii',
    'Minimal performance calculator — Fabiii': 'Calculadora de rendimiento mínima — Fabiii',
    'Settings — PerfCalc': 'Ajustes — PerfCalc',
    'Ajustes': 'Ajustes',
    'Modo claro': 'Modo claro',
    'Versión': 'Versión',
    'Actualizaciones': 'Actualizaciones',
    'Buscar actualización': 'Buscar actualización',
    'Preferencias': 'Preferencias',
    'Metric (m, kg)': 'Métrico (m, kg)',
    'Imperial (ft, lb)': 'Imperial (ft, lb)',
    '🇪🇸  ES (Español)': '🇪🇸  ES (Español)',
    '🇬🇧  EN (English)': '🇬🇧  EN (English)',
    '🇫🇷  FR (Français)': '🇫🇷  FR (Français)',
    'Cache / Datos locales': 'Caché / Datos locales',
    'Limpiar caché': 'Limpiar caché',
    'Probar METAR': 'Probar METAR',
    'Guardar': 'Guardar',
    'Cerrar': 'Cerrar',
    'Estado: —': 'Estado: —',
    'Introduce ICAO para probar METAR (p.ej. LEMD)': 'Introduce ICAO para probar METAR (p.ej. LEMD)',
    'Error al probar METAR: ': 'Error al probar METAR: ',
    'Introduce un ICAO válido': 'Introduce un ICAO válido',
    'Fetching METAR...': 'Obteniendo METAR...',
    'No METAR - ': 'Sin METAR - ',
    'Error al obtener METAR': 'Error al obtener METAR',
    'TOW fuera de límites': 'TOW fuera de límites',
    'MACTOW debe estar entre 15% y 40%': 'MACTOW debe estar entre 15% y 40%',
    '⚠️ Advertencia': '⚠️ Advertencia',
    'Entendido': 'Entendido',
    'TutorialWelcome': 'Bienvenido al tutorial. Haz clic en Siguiente para continuar.',
    'Next': 'Siguiente',
    'SkipTutorial': 'Omitir tutorial',
    'TakeOffRwy': 'DESPEGUE RWY',
    'FlapRetr': 'FLP RETR',
    'SltRetr': 'SLT RETR',
    'FlexToTemp': 'TEMP FLEX TO',
    'FlapsThs': 'FLAPS/THS',
    'TransAlt': 'ALT TRANS',
    'ThrRedAcc': 'RED THR/ACC',
    'EngOutAcc': 'ACC ENG OUT',
    'LandingRwy': 'ATERRIZAJE RWY',
    'TDSpeed': 'VEL TD',
    'LDReq': 'REQ LD'
  },
  fr: {
    'ICAO': 'ICAO',
    'Get METAR & APT/DATA': 'Obtenir METAR et données APT',
    'Runway': 'Piste',
    'Runway Length': 'Longueur de piste',
    'Runway Heading': 'Cap de piste',
    'Runway Condition': 'Condition de piste',
    'Airport Elevation': 'Élévation de l\'aéroport',
    'Weather': 'Météo',
    'QNH': 'QNH',
    'Temperature': 'Température',
    'Wind': 'Vent',
    'Aircraft': 'Avion',
    'A/C Type': 'Type A/C',
    'Take Off Weight': 'Poids de décollage',
    'MACTOW': 'MACTOW',
    'Flap Config': 'Configuration volets',
    'Anti Ice': 'Anti-givre',
    'Packs': 'Packs',
    'TOGA': 'TOGA',
    'CALCULATE': 'CALCULER',
    'TAKE OFF RWY': 'DÉCOLLAGE RWY',
    'V1': 'V1',
    'FLP RETR': 'FLP RETR',
    'STOP MARGIN': 'MARGE STOP',
    'VR': 'VR',
    'SLT RETR': 'SLT RETR',
    'FLEX TO TEMP': 'TEMP FLEX TO',
    'V2': 'V2',
    'CLEAN': 'NET',
    'FLAPS/THS': 'VOLETS/THS',
    'TRANS ALT': 'ALT TRANS',
    'THR RED/ACC': 'RED THR/ACC',
    'ENG OUT ACC': 'ACC ENG OUT',
    'Takeoff': 'Décollage',
    'Landing': 'Atterrissage',
    'Ajustes': 'Paramètres',
    'Landing Calculator': 'Calculateur d\'atterrissage',
    'Landing Weight (kg)': 'Poids d\'atterrissage (kg)',
    'Autobrake': 'Autobrake',
    'Reverser': 'Reverser',
    'Autoland': 'Autoland',
    'Flap': 'Volet',
    'Auto Thrust': 'Auto Thrust',
    'Back': 'Retour',
    'LANDING RWY': 'ATTERRISSAGE RWY',
    'TD SPEED': 'VIT TD',
    'LD REQ': 'REQ AT',
    'AUTO BRAKE': 'AUTO BRAKE',
    'REV': 'REV',
    'FLAP': 'VOLET',
    'AUTO THR': 'AUTO THR',
    'METAR: —': 'METAR: —',
    'Wind': 'Vent',
    'Headwind': 'Vent de face',
    'Crosswind': 'Vent de travers',
    'kt': 'kt',
    '°C': '°C',
    'hPa': 'hPa',
    'm': 'm',
    'Deg': 'Deg',
    'xxxxx kg': 'xxxxx kg',
    'xx.x%': 'xx.x%',
    '-- Select --': '-- Sélectionner --',
    'Dry': 'Sec',
    'Wet': 'Mouillé',
    'Contaminated': 'Contaminé',
    'LOW': 'BAS',
    'MED': 'MOY',
    'MAX': 'MAX',
    'IDL': 'IDL',
    'No': 'Non',
    'Yes': 'Oui',
    '3': '3',
    'FULL': 'PLEIN',
    'On': 'Marche',
    'Off': 'Arrêt',
    '1 + F': '1 + F',
    '2': '2',
    '3': '3',
    'ON': 'MARCHE',
    'OFF': 'ARRÊT',
    'p.ej. LEMD': 'ex. LEMD',
    'Takeoff Performance Calculator — prototipo A320': 'Calculateur de performance de décollage — prototype A320',
    'Landing calculator — Fabiii': 'Calculateur d\'atterrissage — Fabiii',
    'Minimal performance calculator — Fabiii': 'Calculateur de performance minimal — Fabiii',
    'Settings — PerfCalc': 'Paramètres — PerfCalc',
    'Ajustes': 'Paramètres',
    'Modo claro': 'Mode clair',
    'Versión': 'Version',
    'Actualizaciones': 'Mises à jour',
    'Buscar actualización': 'Vérifier mise à jour',
    'Preferencias': 'Préférences',
    'Metric (m, kg)': 'Métrique (m, kg)',
    'Imperial (ft, lb)': 'Impérial (ft, lb)',
    '🇪🇸  ES (Español)': '🇪🇸  ES (Español)',
    '🇬🇧  EN (English)': '🇬🇧  EN (English)',
    '🇫🇷  FR (Français)': '🇫🇷  FR (Français)',
    'Cache / Datos locales': 'Cache / Données locales',
    'Limpiar caché': 'Vider cache',
    'Probar METAR': 'Tester METAR',
    'Guardar': 'Sauvegarder',
    'Cerrar': 'Fermer',
    'Estado: —': 'État: —',
    'Introduce ICAO para probar METAR (p.ej. LEMD)': 'Entrez ICAO pour tester METAR (ex. LEMD)',
    'Error al probar METAR: ': 'Erreur lors du test METAR: ',
    'Introduce un ICAO válido': 'Entrez un ICAO valide',
    'Fetching METAR...': 'Récupération METAR...',
    'No METAR - ': 'Pas de METAR - ',
    'Error al obtener METAR': 'Erreur lors de l\'obtention du METAR',
    'TOW fuera de límites': 'TOW hors limites',
    'MACTOW debe estar entre 15% y 40%': 'MACTOW doit être entre 15% et 40%',
    '⚠️ Advertencia': '⚠️ Avertissement',
    'Entendido': 'Compris',
    'TutorialWelcome': 'Bienvenue dans le tutoriel. Cliquez sur Suivant pour continuer.',
    'Next': 'Suivant',
    'SkipTutorial': 'Ignorer le tutoriel',
    'TakeOffRwy': 'DÉCOLLAGE RWY',
    'FlapRetr': 'FLP RETR',
    'SltRetr': 'SLT RETR',
    'FlexToTemp': 'TEMP FLEX TO',
    'FlapsThs': 'VOLETS/THS',
    'TransAlt': 'ALT TRANS',
    'ThrRedAcc': 'RED THR/ACC',
    'EngOutAcc': 'ACC ENG OUT',
    'LandingRwy': 'ATTERRISSAGE RWY',
    'TDSpeed': 'VIT TD',
    'LDReq': 'REQ AT'
  }
};

// Function to translate
function translate(lang) {
  const langData = translations[lang] || translations['en'];
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (langData[key]) {
      el.textContent = langData[key];
    }
  });
  document.querySelectorAll('[data-placeholder]').forEach(el => {
    const key = el.getAttribute('data-placeholder');
    if (langData[key]) {
      el.placeholder = langData[key];
    }
  });
  document.querySelectorAll('[data-title]').forEach(el => {
    const key = el.getAttribute('data-title');
    if (langData[key]) {
      el.title = langData[key];
    }
  });
}

// Play calculate sound: try MP3 file first, fallback to a short WebAudio beep
function playCalculateSound() {
  if (localStorage.getItem('muteSounds') === '1') return;
  const path = './assets/sounds/calc.mp3';
  // Try HTMLAudio first
  try {
    const a = new Audio(path);
    // try to play; browsers may block autoplay but this is user-initiated
    a.play().catch(() => {
      // fallback to WebAudio below
      try { playBeep(); } catch(e){}
    });
    return;
  } catch (err) {
    // fallthrough
  }
  // Fallback: simple beep using WebAudio
  try {
    playBeep();
  } catch (e) {}
}

function playBeep() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(880, ctx.currentTime);
  g.gain.setValueAtTime(0.0001, ctx.currentTime);
  o.connect(g); g.connect(ctx.destination);
  o.start();
  g.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
  setTimeout(() => { try{ o.stop(); ctx.close(); } catch(e){} }, 220);
}

// Airport elements
const icaoEl = $('icao');
const btnGetMetar = $('btnGetMetar');
const runwaySelect = $('runwaySelect');
const runwayLen = $('runwayLen');
const runwayHeading = $('runwayHeading');
const runwayCond = $('runwayCond');
const runwaySlope = $('runwaySlope');
const airportElev = $('airportElev');
const metarRaw = $('metarRaw');

// Weather elements
const qnhEl = $('qnh');
const tempEl = $('temp');
// Flex Temp input removed; only calculated value will be shown.
const windDirEl = $('windDir');
const windSpdEl = $('windSpd');

// Aircraft elements
const acType = $('acType');
const tow = $('tow');
const mactow = $('mactow');
const macPercent = $('macPercent');
const confEl = $('conf');
const antiOn = $('antiOn'); const antiOff = $('antiOff');
const packsOn = $('packsOn'); const packsOff = $('packsOff');
const togaOn = $('togaOn'); const togaOff = $('togaOff');
const btnCalc = $('btnCalc');

// Visual / results
const windText = $('windText');
const headwindEl = $('headwind'); const crosswindEl = $('crosswind');
const windsock = $('windsock');
const rwyLabel = $('rwyLabel');
const resultsRwy = $('resultsRwy');
const rV1 = $('rV1'); const rVR = $('rVR'); const rV2 = $('rV2'); 
const rFLP = $('rFLP'); const rStop = $('rStop');
const rSLT = $('rSLT'); const rToShift = $('rToShift');
const rClean = $('rClean'); const rFlapsThrust = $('rFlapsThrust');
const rTransAlt = $('rTransAlt'); const rO = $('rO'); const rBraces = $('rBraces');

// Landing results
const rLandingDist = $('rLandingDist'); const rStopMargin = $('rStopMargin');
const rVref = $('rVref'); const rFlapRetr = $('rFlapRetr');
const rSltRetr = $('rSltRetr'); const rThrRedAcc = $('rThrRedAcc');
const rEngOutAcc = $('rEngOutAcc');

let currentWind = {dir:0, spd:0};

// Database caches
let airportsData = {};  // icao_code -> airport info
let runwaysData = {};   // airport_ref -> [runways]
let presets = {};
let landingData = {};   // cache for landing performance data
let aircraftTables = {}; // cache loaded aircraft table JSONs by type
let airportsLoaded = false;
let currentIcao = '';    // current selected ICAO

// utility: compute components
function windComponents(windDir, windSpd, rwyHeading){
  // If windDir is not a valid number (eg 'VRB'), return zeros
  if (windDir === null || windDir === undefined || isNaN(Number(windDir))) return { head: 0, cross: 0 };
  const wd = Number(windDir);
  const ang = Math.abs(((wd - rwyHeading + 540) % 360) - 180);
  const head = Math.round(Math.cos(ang * Math.PI/180) * windSpd);
  const cross = Math.round(Math.sin(ang * Math.PI/180) * windSpd);
  return {head, cross};
}

function updateWindColors(spd, head, cross) {
  const headwindEl = $('headwind');
  const crosswindEl = $('crosswind');
  const windComps = $('windComps');
  
  // More noticeable progressive color: green -> yellow -> orange -> red
  function getWindColor(absWind, maxWind = 30) {
    const ratio = Math.min(absWind / maxWind, 1);
    const hue = 120 * (1 - ratio); // 120 (green) to 0 (red)
    return `hsl(${hue}, 100%, 40%)`; // high saturation, darker for contrast
  }
  
  if (headwindEl) {
    const absHead = Math.abs(head);
    headwindEl.style.color = getWindColor(absHead);
  }
  
  if (crosswindEl) {
    const absCross = Math.abs(cross);
    crosswindEl.style.color = getWindColor(absCross, 15);
  }
  
  if (windComps) {
    const maxComp = Math.max(Math.abs(head), Math.abs(cross));
    windComps.style.color = getWindColor(maxComp);
  }
}

// animate windsock based on wind direction
// The large part points in the wind direction, small part points opposite
// smoother windsock animation that rotates to the shortest path
let _lastWindsockAngle = 0;
function animateWindsock(windDir, windSpd, rwyHeading=undefined){
  // If windDir is not numeric (eg 'VRB'), do not change orientation
  if (windDir === null || windDir === undefined || isNaN(Number(windDir))) {
    windsock.style.transition = 'opacity 0.3s';
    windsock.style.opacity = windSpd ? '1' : '0.6';
    return;
  }
  // If a runway heading is provided, show the windsock relative to that runway
  // (i.e. wind direction minus runway heading). Otherwise show absolute wind.
  let target;
  if (typeof rwyHeading !== 'undefined' && rwyHeading !== null) {
    target = ((Number(windDir) - Number(rwyHeading)) % 360 + 360) % 360;
  } else {
    target = ((Number(windDir) % 360) + 360) % 360;
  }
  // compute shortest rotation direction from _lastWindsockAngle to target
  let delta = target - _lastWindsockAngle;
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;
  const newAngle = _lastWindsockAngle + delta;
  _lastWindsockAngle = newAngle;
  windsock.style.transition = 'transform 400ms ease-out';
  windsock.style.transform = `rotate(${newAngle}deg)`;
  windsock.style.opacity = windSpd ? '1' : '0.6';
}

// format wind display: e.g. 060 deg / 3kt or VRB / 3kt
function formatWindText(dir, spd) {
  if (dir === null || dir === undefined || dir === '' || isNaN(Number(dir))) {
    return `VRB / ${spd || 0}kt`;
  }
  const d = String(Math.round(Number(dir))).padStart(3, '0');
  return `${d} deg / ${spd}kt`;
}

// parse AVWX-ish response (defensive)
function parseMetarResponse(resp){
  // resp may be {ok:true, source:'avwx', data:{ raw_text, wind_direction:{degrees}, wind_speed:{value}, altimeter:{hpa}, temperature:{value}, station:{elevation_m}}}
  if(!resp || !resp.ok) return null;
  const d = resp.data || {};
  const raw = d.raw_text || d.raw || '';
  
  // AVWX returns structured objects - handle both nested and flat structures
  // Wind direction can be 'VRB' or object with 'degrees' or plain number
  let wind_dir = null;
  if (d.wind_direction) {
    if (typeof d.wind_direction === 'object') {
      wind_dir = d.wind_direction.degrees != null ? d.wind_direction.degrees : d.wind_direction.value;
    } else {
      wind_dir = d.wind_direction;
    }
  }
  
  // Wind speed may be in 'value' or plain
  let wind_speed = null;
  if (d.wind_speed) {
    if (typeof d.wind_speed === 'object') {
      wind_speed = d.wind_speed.value != null ? Number(d.wind_speed.value) : null;
    } else {
      wind_speed = Number(d.wind_speed) || null;
    }
  }
  let qnh = null;
  if (d.altimeter) {
    if (typeof d.altimeter === 'object') {
      // AVWX sometimes returns inches or hpa
      qnh = d.altimeter.hpa || d.altimeter.value || null;
    } else {
      qnh = d.altimeter;
    }
  }
  // fallback alternatives
  if (!qnh && d.pressure_hpa) qnh = d.pressure_hpa;
  if (!qnh && d.barometer_hpa) qnh = d.barometer_hpa;
  // if altimeter in inHg string like 29.92, try parse
  if (typeof qnh === 'string') {
    const m = qnh.match(/([0-9]+\.?[0-9]*)/);
    if (m) qnh = Number(m[1]);
  }
  
  let temp = null;
  if (d.temperature) {
    if (typeof d.temperature === 'object') {
      temp = d.temperature.value;
    } else {
      temp = d.temperature;
    }
  }
  
  let elevation_ft = null;
  if (d.station && d.station.elevation_m) {
    elevation_ft = Math.round(d.station.elevation_m * 3.28084);
  } else if (d.elevation_m) {
    elevation_ft = Math.round(d.elevation_m * 3.28084);
  }

  // If not parsed from structured, try parsing from raw METAR string
  const rawUpper = String(raw).toUpperCase();
  if (!wind_dir || !wind_speed) {
    const windMatch = rawUpper.match(/(\d{3}|VRB)(\d{2,3})KT/);
    if (windMatch) {
      wind_dir = windMatch[1] === 'VRB' ? 'VRB' : Number(windMatch[1]);
      wind_speed = Number(windMatch[2]);
    }
  }
  if (!qnh) {
    const qnhMatch = rawUpper.match(/Q(\d{4})/);
    if (qnhMatch) {
      qnh = Number(qnhMatch[1]);
    } else {
      const aMatch = rawUpper.match(/A(\d{4})/);
      if (aMatch) {
        qnh = Number(aMatch[1]) * 0.02953; // inHg to hPa approx
      }
    }
  }
  if (!temp) {
    const tempMatch = rawUpper.match(/(\d{2})\/(\d{2})/);
    if (tempMatch) {
      temp = Number(tempMatch[1]);
    }
  }
  
  console.log('Parsed METAR:', { wind_dir, wind_speed, qnh, temp, elevation_ft });

  return { raw, wind_dir, wind_speed, qnh, temp, elevation_ft };
}


// Analyze METAR for operational warnings
function analyzeMetarForWarnings(raw) {
  const warnings = [];
  const upperRaw = raw.toUpperCase();
  
  if (upperRaw.includes('WS') || upperRaw.includes('WINDSHEAR') || /G\d+/.test(upperRaw)) {
    warnings.push({ text: 'WINDSHEAR POSSIBLE', color: 'red' });
  }
  
  if (upperRaw.includes('RA') || upperRaw.includes('SHRA') || upperRaw.includes('TSRA')) {
    warnings.push({ text: 'RAIN / WET RUNWAY CONDITIONS', color: 'orange' });
  }
  
  if (upperRaw.includes('TS') || upperRaw.includes('THUNDERSTORM')) {
    warnings.push({ text: 'THUNDERSTORM ACTIVITY', color: 'red' });
  }
  
  if (/VIS\s+\d+/.test(upperRaw)) {
    const visMatch = upperRaw.match(/VIS\s+(\d+)/);
    if (visMatch && parseInt(visMatch[1]) < 5000) {
      warnings.push({ text: 'LOW VISIBILITY', color: 'orange' });
    }
  }
  
  if (/G\d+/.test(upperRaw)) {
    warnings.push({ text: 'STRONG GUSTS', color: 'orange' });
  }
  
  return warnings;
}

// Central METAR fetch routine (used by UI and programmatic triggers)
async function doFetchMetar(icaoInput) {
  const icao = (icaoInput || (icaoEl && icaoEl.value) || '').trim().toUpperCase();
  currentIcao = icao;
  if(!icao){ alert('Introduce un ICAO válido'); return; }
  if (metarRaw) metarRaw.textContent = 'Fetching METAR...';
  try {
    // lanzar carga de aeropuertos en paralelo para no bloquear el METAR
    try { await ensureAirportsLoaded(); } catch(e){}
    let cfg = localStorage.getItem('metarConfig') ? JSON.parse(localStorage.getItem('metarConfig')) : {};
    if (!cfg.provider) { cfg.provider = 'avwx'; cfg.token = '5uJbPwVBHSLLPnhuEg70-c8ofqrwq2mDdnINWdi1M_s'; }
    let resp;
    if (window.electronAPI && window.electronAPI.fetchMetar) {
      resp = await window.electronAPI.fetchMetar(icao, cfg);
    } else {
      // Use CORS proxy for browser fetches
      const corsProxy = 'https://corsproxy.io/?';
      try {
        const noaUrl = `https://tgftp.nws.noaa.gov/data/observations/metar/stations/${icao}.TXT`;
        const proxiedNoaUrl = corsProxy + encodeURIComponent(noaUrl);
        const rnoaa = await fetch(proxiedNoaUrl);
        if (rnoaa.ok) {
          const txt = await rnoaa.text();
          const lines = txt.split('\n').map(s=>s.trim()).filter(Boolean);
          const metarLine = lines.length ? lines[lines.length-1] : txt;
          resp = { ok:true, source:'noaa', data:{ raw: metarLine } };
        } else {
          throw new Error('NOAA ' + rnoaa.status + ': ' + rnoaa.statusText);
        }
      } catch (noaaErr) {
        try {
          const addsUrl = `https://aviationweather.gov/adds/dataserver_current/httpparam?dataSource=metars&requestType=retrieve&format=xml&stationString=${icao}&hoursBeforeNow=2`;
          const proxiedAddsUrl = corsProxy + encodeURIComponent(addsUrl);
          const r = await fetch(proxiedAddsUrl);
          const txt = await r.text();
          resp = { ok: r.ok, source:'adds', data:{ raw: (txt.match(/<raw_text>([\s\S]*?)<\/raw_text>/)||[])[1] || '' }, error: (!r.ok ? `ADDS error ${r.status}: ${r.statusText}` : undefined) };
        } catch (addsErr) {
          resp = { ok:false, error: 'Network error fetching METAR' };
        }
      }
    }

    if(!resp.ok){
      console.error('METAR fetch error:', resp);
      if (metarRaw) metarRaw.textContent = 'No METAR - ' + (resp.error || 'error');
      return;
    }

    const parsed = parseMetarResponse(resp);
    if (metarRaw) metarRaw.textContent = parsed?.raw || resp.data?.raw || '—';
    if(parsed?.qnh && qnhEl) qnhEl.value = parsed.qnh;
    if(parsed?.temp != null && tempEl) tempEl.value = parsed.temp;
    if(parsed?.wind_dir != null && !isNaN(Number(parsed.wind_dir))) { if (windDirEl) windDirEl.value = Number(parsed.wind_dir); }
    else if (parsed?.wind_dir && String(parsed.wind_dir).toUpperCase() === 'VRB') { if (windDirEl) windDirEl.value = ''; if (windText) windText.textContent = formatWindText('VRB', parsed.wind_speed || 0); }
    if(parsed?.wind_speed != null && windSpdEl) windSpdEl.value = parsed.wind_speed;
    populateRunways(icao);
    currentWind.dir = Number((windDirEl && windDirEl.value) || 0);
    currentWind.spd = Number((windSpdEl && windSpdEl.value) || 0);
    const rHead = Number((runwayHeading && runwayHeading.value) || 0);
    const comps = windComponents(currentWind.dir, currentWind.spd, rHead);
    if (headwindEl) headwindEl.textContent = comps.head;
    if (crosswindEl) crosswindEl.textContent = comps.cross;
    if (windText) windText.textContent = formatWindText(currentWind.dir, currentWind.spd);
    animateWindsock(currentWind.dir, currentWind.spd, rHead);
    updateWindColors(currentWind.spd, comps.head, comps.cross);
    
    // Update METAR-based warnings
    const warnings = analyzeMetarForWarnings(resp.data?.raw || '');
    if (comps.head < 0) {
      warnings.push({ text: 'INCORRECT RUNWAY SELECTED – TAILWIND DETECTED', color: 'red' });
    }
    const windWarnings = $('windWarnings');
    if (windWarnings) {
      windWarnings.innerHTML = warnings.map(w => `<div style="color: ${w.color}; font-weight: bold; font-size: 12px;">⚠️ ${w.text}</div>`).join('');
    }

  } catch(err){
    console.error(err);
    if (metarRaw) metarRaw.textContent = 'Error al obtener METAR';
    alert('Error al obtener METAR: ' + (err.message || err));
  }
}

function attachMetarButton() {
  const b = document.getElementById('btnGetMetar');
  if (!b) return;
  if (b._attached) return;
  b.addEventListener('click', () => doFetchMetar());
  b._attached = true;
}

attachMetarButton();
document.addEventListener('DOMContentLoaded', attachMetarButton);

// Navegación de cabecera con fallback al navegador
function attachNavButtons() {
  const navTakeoff = document.getElementById('navTakeoff');
  const navLanding = document.getElementById('navLanding');
  const btnTheme = document.getElementById('btnTheme');
  const btnChangelog = document.getElementById('btnChangelog');
  const safeNav = (target) => {
    try { if (window.electronAPI && window.electronAPI.navigate) { window.electronAPI.navigate(target); return; } }
    catch(e){}
    window.location.assign(target);
  };
  if (navTakeoff && !navTakeoff._attached) {
    navTakeoff.addEventListener('click', (ev) => { ev.preventDefault(); safeNav('takeoff.html'); });
    navTakeoff._attached = true;
  }
  if (navLanding && !navLanding._attached) {
    navLanding.addEventListener('click', (ev) => { ev.preventDefault(); safeNav('landing.html'); });
    navLanding._attached = true;
  }
  if (btnTheme && !btnTheme._attached) {
    btnTheme.addEventListener('click', (ev) => { ev.preventDefault(); safeNav('settings.html'); });
    btnTheme._attached = true;
  }
  if (btnChangelog && !btnChangelog._attached) {
    btnChangelog.addEventListener('click', (ev) => { ev.preventDefault(); safeNav('changelog.html'); });
    btnChangelog._attached = true;
  }
}
attachNavButtons();
document.addEventListener('DOMContentLoaded', attachNavButtons);

// When user edits wind/runway heading fields manually update comps & windsock
[windDirEl, windSpdEl, runwayHeading].forEach(el => {
  el.addEventListener('input', () => {
    currentWind.dir = Number(windDirEl.value || 0);
    currentWind.spd = Number(windSpdEl.value || 0);
    const rHead = Number(runwayHeading.value || 0);
    const comps = windComponents(currentWind.dir, currentWind.spd, rHead);
    headwindEl.textContent = comps.head;
    crosswindEl.textContent = comps.cross;
    windText.textContent = formatWindText(currentWind.dir, currentWind.spd);
    animateWindsock(currentWind.dir, currentWind.spd, rHead);
    updateWindColors(currentWind.spd, comps.head, comps.cross);
  });
});

// When ICAO changes, populate runways
if (icaoEl) {
  icaoEl.addEventListener('input', () => {
    const icao = icaoEl.value.trim().toUpperCase();
    if (icao.length === 4) {
      currentIcao = icao;
      populateRunways(icao);
    }
  });
}

// Helper: load aircraft table JSON (cached)
async function loadAircraftTable(ac, type = 'takeoff') {
  const key = `${type}_${ac}`;
  if (aircraftTables[key]) return aircraftTables[key];
  try {
    // Path logic: takeoff tables are in tables/, landing in tables/landing/
    const path = type === 'takeoff' ? `assets/tables/${ac}.json` : `assets/tables/${type}/${ac}.json`;
    // Prefer Electron bridge
    if (window.electronAPI && window.electronAPI.loadJson) {
      const j = await window.electronAPI.loadJson(path);
      if (Array.isArray(j)) {
        aircraftTables[key] = j[0];
        return j[0];
      }
      aircraftTables[key] = j;
      return j;
    }
    // Fallback to fetch when running in navegador
    const res = await fetch(`./${path}`);
    if (!res.ok) throw new Error('No table');
    const j = await res.json();
    if (Array.isArray(j)) {
      aircraftTables[key] = j[0];
      return j[0];
    }
    aircraftTables[key] = j;
    return j;
  } catch (err) {
    console.warn('No table for', ac, err);
    aircraftTables[key] = null;
    return null;
  }
}

// Derive peso mínimo/máximo a partir de la tabla; fallback a valores aproximados
function getWeightBounds(tableData, ac) {
  let min = Infinity, max = 0;
  if (tableData && tableData.entries) {
    tableData.entries.forEach(e => {
      const wmin = Number(e.weight_min_kg);
      const wmax = Number(e.weight_max_kg);
      if (!isNaN(wmin)) min = Math.min(min, wmin);
      if (!isNaN(wmax)) max = Math.max(max, wmax);
    });
  }
  // Fallback aproximado por tipo si la tabla no trae rangos
  const fallback = {
    A319: { min: 50000, max: 75500 },
    A320: { min: 60000, max: 77000 },
    A321: { min: 70000, max: 93500 },
    A332: { min: 120000, max: 251000 },
    A333: { min: 150000, max: 242000 },
    A338: { min: 180000, max: 276500 },
    A339: { min: 200000, max: 251000 }
  };
  if (min === Infinity || max === 0) return fallback[ac] || { min: 0, max: 0 };
  return { min, max };
}

// Simple calculate function (connects to your main calculator later)
btnCalc.addEventListener('click', async () => {
  // Play a sound indicating calculation start
  try { playCalculateSound(); } catch(e){}
  // collect inputs
  const towVal = Number(tow.value || 0);
  const conf = confEl.value;
  const rHead = Number(runwayHeading.value || 0);
  const comps = windComponents(Number(windDirEl.value||0), Number(windSpdEl.value||0), rHead);
  const ac = (acType.value || 'A320');
  const mactowVal = Number(mactow.value || 0); // interpreted as percent (e.g. 31)
  const tempVal = Number(tempEl.value || 15);
  const slopeVal = Number((runwaySlope && runwaySlope.value) || 0);
  const isLanding = !!$('ldgWeight');

  let tableData;
  if (isLanding) {
    if (!landingData[ac]) {
      landingData[ac] = await loadAircraftTable(ac, 'landing');
    }
    tableData = landingData[ac];
  } else {
    tableData = await loadAircraftTable(ac, 'takeoff');
  }

  if (!tableData || !tableData.entries || tableData.entries.length === 0) {
    alert('Performance data not available for this aircraft. Please select a supported aircraft.');
    return;
  }
  const weightBounds = getWeightBounds(tableData, ac);

  // validation rules per user request
  const warningsEl = $('warnings');
  warningsEl.textContent = '';
  tow.style.borderColor = '';
  mactow.style.borderColor = '';
  let warningMessages = [];
  let hasWarning = false;

  if (isLanding) {
    const landingWeightEl = $('ldgWeight');
    const lwVal = Number(landingWeightEl.value || 0);
    if (weightBounds.max > 0) {
      if (lwVal < weightBounds.min || lwVal > weightBounds.max) {
        warningMessages.push(`Landing weight fuera de límites (${weightBounds.min}–${weightBounds.max} kg).`);
        landingWeightEl.style.borderColor = 'darkred';
        hasWarning = true;
      }
    }
  } else {
    // Takeoff validations
    if (weightBounds.max > 0) {
      if (towVal < weightBounds.min || towVal > weightBounds.max) {
        warningMessages.push(`TOW fuera de límites (${weightBounds.min}–${weightBounds.max} kg).`);
        tow.style.borderColor = 'darkred';
        hasWarning = true;
      }
    }
    if (ac === 'A320') {
      if (isNaN(mactowVal) || mactowVal < 15 || mactowVal > 40) {
        warningMessages.push(`MACTOW debe estar entre 15% y 40%.`);
        mactow.style.borderColor = 'darkred';
        hasWarning = true;
      }
    }
  }

  // Crosswind limit check
  const crosswindLimit = 15; // kt
  if (Math.abs(comps.cross) > crosswindLimit) {
    warningMessages.push(`Crosswind ${Math.abs(comps.cross)}kt exceeds recommended limit of ${crosswindLimit}kt.`);
    hasWarning = true;
  }

  // Tailwind consideration
  if (comps.head < 0) {
    const tailwind = Math.abs(comps.head);
    warningMessages.push(`Tailwind ${tailwind}kt detected. Performance may be reduced.`);
    hasWarning = true;
  }

  if (hasWarning) {
    const warningModal = $('warningModal');
    const warningText = $('warningText');
    const closeWarning = $('closeWarning');
    warningText.textContent = warningMessages.join(' ');
    warningModal.style.display = 'flex';
    closeWarning.onclick = () => {
      warningModal.style.display = 'none';
    };
    return; // Block calculation if warnings present
  }

  // Proceed with calculation
  if (isLanding) {
    // Landing calculation
    const lwVal = Number($('ldgWeight').value || 0);
    const autobrake = $('autobrake').value;
    const reverser = $('reverser').value;
    const autoland = $('autoland').value;
    const flap = $('flap').value;
    const autoThrust = $('autoThrust').value;

    // Load landing data if not cached
    if (!landingData[ac]) {
      landingData[ac] = await loadAircraftTable(ac, 'landing');
    }
    const tableData = landingData[ac];

    // Find appropriate entry based on weight
    let selectedEntry = null;
    if (tableData && tableData.entries) {
      for (const entry of tableData.entries) {
        if (lwVal >= entry.weight_min_kg && lwVal <= entry.weight_max_kg) {
          selectedEntry = entry;
          break;
        }
      }
      if (!selectedEntry && tableData.entries.length > 0) {
        // Fallback to first entry
        selectedEntry = tableData.entries[0];
      }
    }

    let landingDist = 1500; // default
    let vref = 130; // default
    if (selectedEntry) {
      // Get Vref
      const vSpeeds = selectedEntry.v_speeds_representative_kt || {};
      vref = vSpeeds.vref || 130;

      // Get landing distance
      const distEst = selectedEntry.landing_distance_m_estimate;
      if (distEst && typeof distEst === 'object') {
        const minD = Number(distEst.typical_min_m || 0);
        const maxD = Number(distEst.typical_max_m || 0);
        landingDist = Math.round((minD + maxD) / 2);
      }
    }

    // Adjust for conditions
    if (runwayCond.value === 'Wet') landingDist *= 1.15;
    if (reverser === 'on') landingDist *= 0.9;
    if (autobrake === 'max') landingDist *= 0.85;
    landingDist = Math.round(landingDist);

    // Display results
    if (rLandingDist) rLandingDist.textContent = landingDist;
    if (rStopMargin) rStopMargin.textContent = Math.round(landingDist * 0.15);
    if (rVref) rVref.textContent = vref;
    if (rFlapRetr) rFlapRetr.textContent = 'F=147';
    if (rSltRetr) rSltRetr.textContent = 'S=190';
    if (rClean) rClean.textContent = 'O=210';
    if (rFlapsThrust) rFlapsThrust.textContent = '3/UP0.7';
    if (rTransAlt) rTransAlt.textContent = '---';
    if (rThrRedAcc) rThrRedAcc.textContent = '---';
    if (rEngOutAcc) rEngOutAcc.textContent = '---';

    // Runway animation
    const runwayLenM = Number(runwayLen.value || 0);
    if (runwayVis && takeoffBar && runwayLenM > 0) {
      const visRect = runwayVis.getBoundingClientRect();
      const visH = runwayVis.clientHeight || visRect.height;
      const visW = runwayVis.clientWidth || visRect.width;
      const paddingV = 12;
      const paddingH = 16;
      const innerH = Math.max(2, visH - paddingV);
      const innerW = Math.max(2, visW - paddingH);

      takeoffBar.style.left = (paddingH/2) + 'px';
      takeoffBar.style.width = Math.min(innerW, (landingDist / runwayLenM) * innerW) + 'px';
      takeoffBar.style.bottom = (paddingV/2) + 'px';
      takeoffBar.style.top = 'auto';
      takeoffBar.style.height = fullBarPx + 'px';
    }

  } else {
    // Takeoff calculation (existing code)
    // Use presets per aircraft when available
    const preset = presets[ac] || {};
    // ... existing takeoff code ...
  }

  // Proceed with calculation only if no warnings

  // Use presets per aircraft when available
  const preset = presets[ac] || {};
  // Base VREF approximations per flap config (fallbacks if preset doesn't provide)
  const baseVrefFallback = {
    '1': 127,
    '2': 120,
    '3': 113
  };
  const W_REF = preset.w_ref || 73500;
  const W_ACTUAL = Math.max(towVal || W_REF, 50000);

  // Try to lookup table first (prefer realistic data)
  let v1, vr, v2, baseGround;
  let table = null;
  if (tableData && tableData.entries) {
    // Convert detailed format to simple array
    const flapSetting = tableData.flap_setting ? tableData.flap_setting.split(' ')[0] : '1';
    table = tableData.entries.map(e => {
      const vSpeeds = e.v_speeds_representative_kt || e.v_speeds_kt || {};
      const groundRollRaw = e.takeoff_ground_roll_m_estimate || e.takeoff_ground_roll_m;
      let groundRollM = 0;
      if (typeof groundRollRaw === 'object' && groundRollRaw !== null) {
        if (groundRollRaw.typical_min_m != null && groundRollRaw.typical_max_m != null) {
          groundRollM = Math.round((Number(groundRollRaw.typical_min_m) + Number(groundRollRaw.typical_max_m)) / 2);
        } else if (groundRollRaw.representative_m != null) {
          groundRollM = Number(groundRollRaw.representative_m);
        } else if (groundRollRaw.value != null) {
          groundRollM = Number(groundRollRaw.value);
        }
      } else {
        groundRollM = Number(groundRollRaw || 0);
      }
      return {
        flaps: flapSetting,
        weight_min: e.weight_min_kg,
        weight_max: e.weight_max_kg,
        v1: vSpeeds.v1,
        vr: vSpeeds.vr,
        v2: vSpeeds.v2,
        ground_roll_m: groundRollM
      };
    });
  }
  if (table) {
    // prefer rows for the same flap setting
    const targetFlaps = String(conf || '');
    const flapRows = table.filter(r => String(r.flaps || '') === targetFlaps).map(r => ({
      wmin: Number(r.weight_min || 0),
      wmax: Number(r.weight_max || r.weight_min || 0),
      v1: Number(r.v1 || 0), vr: Number(r.vr || 0), v2: Number(r.v2 || 0),
      ground: Number(r.ground_roll_m || 0)
    })).filter(r => r.wmax > 0 || r.wmin > 0);

    // exact-containing row
    let exact = flapRows.find(r => W_ACTUAL >= r.wmin && W_ACTUAL <= r.wmax);
    if (exact) {
      v1 = exact.v1; vr = exact.vr; v2 = exact.v2; baseGround = exact.ground || (preset.baseGround || 1200);
    } else if (flapRows.length > 0) {
      // sort by representative weight
      flapRows.sort((a,b) => ((a.wmin + a.wmax)/2) - ((b.wmin + b.wmax)/2));
      // find surrounding bands
      let lower = null, upper = null;
      for (let i = 0; i < flapRows.length; i++) {
        const rep = (flapRows[i].wmin + flapRows[i].wmax)/2;
        if (rep <= W_ACTUAL) lower = flapRows[i];
        if (rep > W_ACTUAL && !upper) upper = flapRows[i];
      }
      if (!lower && upper) {
        v1 = upper.v1; vr = upper.vr; v2 = upper.v2; baseGround = upper.ground || (preset.baseGround || 1200);
      } else if (lower && !upper) {
        v1 = lower.v1; vr = lower.vr; v2 = lower.v2; baseGround = lower.ground || (preset.baseGround || 1200);
      } else if (lower && upper) {
        const repL = (lower.wmin + lower.wmax)/2;
        const repU = (upper.wmin + upper.wmax)/2;
        const t = (W_ACTUAL - repL) / Math.max(1, repU - repL);
        const interp = (a,b,t) => Math.round(a + (b - a) * t);
        v1 = interp(lower.v1, upper.v1, t);
        vr = interp(lower.vr, upper.vr, t);
        v2 = interp(lower.v2, upper.v2, t);
        baseGround = Math.round(lower.ground + (upper.ground - lower.ground) * t) || (preset.baseGround || 1200);
      }
    }
  }

  // fallback: compute from preset/base approximations
  if (!v1 || !vr || !v2) {
    const vrefBase = preset.vref_base ? Math.round(preset.vref_base * (conf === '1' ? 1 : (conf === '2' ? 0.92 : 0.87))) : baseVrefFallback[conf];
    const vref = Math.round(vrefBase * Math.sqrt(W_ACTUAL / W_REF));
    v1 = Math.round(vref * 0.91);
    vr = Math.round(vref * 1.02);
    v2 = Math.round(vref * 1.13);
    baseGround = preset.baseGround || 1200;
  }

  // Temperature corrections
  const tempCorrection = Math.max(0, (tempVal - 15) / 10) * 2; // +2kt per 10°C above ISA
  v1 = Math.round(v1 + tempCorrection);
  vr = Math.round(vr + tempCorrection);
  v2 = Math.round(v2 + tempCorrection);

  // Toggle effects (simple model): anti-ice increases distances and slightly raises speeds,
  // packs ON penalises performance slightly (bleed), packs OFF improves it, TOGA OFF penalises.
  const antiFactor = toggleStates.antiIce === 'on' ? 1.07 : 1.0; // +7% distance
  const packsFactor = toggleStates.packs === 'on' ? 1.03 : 0.97; // +3% or -3%
  const togaFactor = toggleStates.toga === 'on' ? 0.98 : 1.10;   // TOGA OFF is penalising (less thrust)

  // small V-speed adjustments due to systems (keep small)
  const vAdj = (toggleStates.antiIce === 'on' ? 0 : 0) + (toggleStates.packs === 'on' ? 1 : 0);
  v1 = Math.round(v1 + vAdj);
  vr = Math.round(vr + vAdj);
  v2 = Math.round(v2 + vAdj);

  // ground roll sim (base meters)
  // runway condition factor
  const condFactor = runwayCond.value === 'Wet' ? 1.12 : runwayCond.value === 'Contaminated' ? 1.25 : 1;

  // headwind/tailwind effect: headwind reduces roll, tailwind increases it
  let headModifier = 1.0;
  if (comps.head >= 0) {
    headModifier = 1 - Math.min(comps.head, 30) * 0.01 * 1.1;
  } else {
    const tail = Math.min(Math.abs(comps.head), 15);
    headModifier = 1 + tail * 0.03;
  }
  headModifier = Math.max(0.4, headModifier);

  const groundRoll = Math.round((baseGround || (preset.baseGround || 1200)) * (1 / headModifier) * condFactor * antiFactor * packsFactor * togaFactor);

  // Slope correction
  let slopeFactor = 1.0;
  if (slopeVal > 0) { // uphill
    slopeFactor = 1 + (slopeVal / 100) * 0.1; // +10% per 1% uphill
  } else if (slopeVal < 0) {
    slopeFactor = 1 - (Math.abs(slopeVal) / 100) * 0.05; // -5% per 1% downhill
  }
  let finalGroundRoll = Math.round(groundRoll * slopeFactor);

  // show in new format
  rV1.textContent = v1;
  rVR.textContent = vr;
  rV2.textContent = v2;

  // Fill fields with requested fixed values (with small realistic variation)
  const baseFLP = 147, baseSLT = 190, baseCLEAN = 210;
  // delta depends on headwind, runway condition and packs
  const hw = Math.max(-20, Math.min(20, comps.head));
  let delta = Math.round((-hw * 0.06) + (runwayCond.value === 'Wet' ? 2 : 0) + (toggleStates.packs === 'on' ? 1 : -1));
  delta = Math.max(-8, Math.min(8, delta));
  const flpVal = baseFLP + delta;
  const sltVal = baseSLT + delta;
  const cleanVal = baseCLEAN + delta;
  rFLP.textContent = `F=${flpVal}`;
  rSLT.textContent = `S=${sltVal}`;
  rClean.textContent = `O=${cleanVal}`;

  // Stop margin in meters
  const stopMargin = Math.round(finalGroundRoll * 0.15);
  rStop.textContent = stopMargin;

  // Takeoff shift: UP/DN + trim value
  const trimMap = { '1': '0.4', '2': '0.7', '3': '1.0' };
  const trimVal = trimMap[String(conf)] || '0.0';
  const shiftDir = (comps.head >= 0) ? 'UP' : 'DN';
  if (rToShift) rToShift.textContent = `${shiftDir}${trimVal}`;
  rFlapsThrust.textContent = `${conf}/UP${trimVal}`;

  // Display TRANS ALT, THR RED/ACC and ENG OUT ACC like the example
  rTransAlt.textContent = '---';
  rO.textContent = '---';
  rBraces.textContent = '---';

  // Flex temp: calculate as ambient temp minus delta, clamped to 55–70°C
  const rFlex = $('rFlex');
  let flexVal = null;
  let ambientTemp = tempEl.value === '' ? 15 : Number(tempEl.value);
  if (isNaN(ambientTemp)) ambientTemp = 15;
  // Use a fixed delta (e.g. 5°C below ambient, or more realistic logic)
  let flexDelta = 5;
  flexVal = Math.round(Math.max(55, Math.min(70, ambientTemp - flexDelta)));
  if (rFlex) rFlex.textContent = flexVal ? `${flexVal}°C` : '55-70°C';
  // If validation warnings present, highlight result values in red
  if (hasWarning) {
    [rV1, rVR, rV2, rFLP, rStop, rSLT].forEach(el => el.style.color = 'darkred');
  } else {
    [rV1, rVR, rV2, rFLP, rStop, rSLT].forEach(el => el.style.color = '');
  }

  resultsRwy.textContent = (runwaySelect.options[runwaySelect.selectedIndex]?.text || 'RWY');
  rwyLabel.textContent = (runwaySelect.options[runwaySelect.selectedIndex]?.text || 'RWY');

  // Animate takeoff bar on runway visual and show stop margin
  try {
    const runwayVis = $('runwayVis');
    const takeoffBar = $('takeoffBar');
    const stopMarker = $('stopMarker');
    const runwayLenM = Number(runwayLen.value || 0);
    if (runwayVis && takeoffBar && runwayLenM > 0) {
      const visRect = runwayVis.getBoundingClientRect();
      const visH = runwayVis.clientHeight || visRect.height;
      const visW = runwayVis.clientWidth || visRect.width;
      // reserve a small padding inside runway borders
      const paddingV = 12; // px total (top+bottom margin approx)
      const paddingH = 16; // left+right
      const innerH = Math.max(2, visH - paddingV);
      const innerW = Math.max(2, visW - paddingH);

      // Make the blue takeoff bar fill the usable runway visually (user requested it reach the end)
      takeoffBar.style.left = (paddingH/2) + 'px';
      takeoffBar.style.width = innerW + 'px';
      const fullBarPx = innerH; // full runway height inside padding
      // Determine which runway end is selected so we grow from that threshold
      const sel = String(runwaySelect.value || '');
      const endSel = sel.split('|')[1] || 'LE';

      // Always draw blue bar bottom->top and place STOP at the far (top) end so orientation never flips
      takeoffBar.style.bottom = (paddingV/2) + 'px';
      takeoffBar.style.top = 'auto';
      takeoffBar.style.height = fullBarPx + 'px';

      // stop marker: represent the stop margin as a red block at the top end
      const stopM = Number(rStop.textContent) || Math.round(groundRoll * 0.15);
      const stopHpx = Math.max(8, Math.round((stopM / runwayLenM) * innerH));
      stopMarker.style.width = innerW + 'px';
      stopMarker.style.left = (paddingH/2) + 'px';
      stopMarker.style.height = stopHpx + 'px';
      stopMarker.style.top = (paddingV/2) + 'px';
      stopMarker.style.bottom = 'auto';
      stopMarker.textContent = `STOP ${stopM}m`;
      stopMarker.style.opacity = 1;
    }
  } catch (e) { /* ignore visual errors */ }
});

// Load airport and runway data from CSV files
async function loadAirportData() {
  try {
    // Load airports
    const airportRes = await fetch('./assets/ourairports/airports.csv');
    const airportText = await airportRes.text();
    const airportLines = airportText.split('\n').slice(1); // skip header
    airportLines.forEach(line => {
      if (!line.trim()) return;
      const fields = parseCSVLine(line);
      if (fields[12]) { // icao_code (column 12)
        const icao = fields[12].toLowerCase();
        airportsData[icao] = {
          id: fields[0],
          ident: fields[1],
          elevation_ft: parseInt(fields[6]) || 0,
          name: fields[3]
        };
      }
    });
    
    // Load runways
    const runwayRes = await fetch('./assets/ourairports/runways.csv');
    const runwayText = await runwayRes.text();
    const runwayLines = runwayText.split('\n').slice(1); // skip header
    runwayLines.forEach(line => {
      if (!line.trim()) return;
      const fields = parseCSVLine(line);
      const airport_ref = fields[1];
      const runway_ident = fields[2];
      const length_ft = parseInt(fields[3]) || 0;
      // According to runways.csv header: le_ident at idx 8, le_heading_degT at 12, he_ident at 14, he_heading_degT at 18
      const le_ident = fields[8] || '';
      const le_heading_degT = fields[12] ? Number(fields[12]) : null;
      const he_ident = fields[14] || '';
      const he_heading_degT = fields[18] ? Number(fields[18]) : null;

      if (!runwaysData[airport_ref]) runwaysData[airport_ref] = [];
      runwaysData[airport_ref].push({
        ident: runway_ident,
        length_ft,
        le_ident,
        le_heading_degT,
        he_ident,
        he_heading_degT
      });
    });
    
    console.log('Airport and runway data loaded');
    airportsLoaded = true;
  } catch(err) {
    console.error('Error loading airport data:', err);
  }
}

// Wait helper to ensure airports data is ready before populating runways
async function ensureAirportsLoaded(timeoutMs = 5000) {
  if (airportsLoaded) return true;
  const start = Date.now();
  while (!airportsLoaded && (Date.now() - start) < timeoutMs) {
    await new Promise(r => setTimeout(r, 50));
  }
  if (!airportsLoaded) {
    try { await loadAirportData(); } catch(e){}
  }
  return airportsLoaded;
}

// Load aircraft presets (A320, A321, A319, etc.)
async function loadPresets() {
  try {
    const res = await fetch('./presets.json');
    presets = await res.json();
    console.log('Loaded presets:', Object.keys(presets));
  } catch (err) {
    console.warn('Could not load presets.json', err);
    presets = {};
  }
}

// Parse CSV line (handles quoted fields)
function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.replace(/^"|"$/g, ''));
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.replace(/^"|"$/g, ''));
  return result;
}

// Tutorial logic
let tutorialStep = 0;
const tutorialSteps = [
  { text: 'This is the airport section. Enter an ICAO code and click "Get METAR & APT/DATA" to load weather and runway information.', target: 'airportCard' },
  { text: 'Select the aircraft type from the dropdown.', target: 'aircraftCard' },
  { text: 'Enter the takeoff weight and other parameters.', target: 'aircraftCard' },
  { text: 'Click CALCULATE to perform the performance calculation.', target: 'btnCalc' },
  { text: 'View the results here, including V-speeds and runway requirements.', target: 'visualCard' },
  { text: 'You can access settings by clicking the gear icon.', target: 'btnTheme' },
  { text: 'Tutorial complete! You can now use the app.', target: null }
];

function startTutorial() {
  const overlay = $('tutorialOverlay');
  const textEl = $('tutorialText');
  const nextBtn = $('tutorialNext');
  const skipBtn = $('tutorialSkip');
  tutorialStep = 0;
  overlay.style.display = 'flex';
  showTutorialStep();

  nextBtn.onclick = () => {
    tutorialStep++;
    if (tutorialStep < tutorialSteps.length) {
      showTutorialStep();
    } else {
      overlay.style.display = 'none';
    }
  };

  skipBtn.onclick = () => {
    overlay.style.display = 'none';
  };
}

function showTutorialStep() {
  const step = tutorialSteps[tutorialStep];
  $('tutorialText').textContent = step.text;
  if (step.target) {
    const el = $(step.target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.style.boxShadow = '0 0 0 4px yellow';
      setTimeout(() => el.style.boxShadow = '', 2000);
    }
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  const lang = localStorage.getItem('lang') || 'en';
  translate(lang);
  if (localStorage.getItem('tutorialMode') === 'true') {
    startTutorial();
    localStorage.removeItem('tutorialMode');
  }
});

// Populate runway selector and fill with first runway data
function populateRunways(icao) {
  runwaySelect.innerHTML = '<option value="">-- Selecciona --</option>';
  
  // Find airport by ICAO code. First try direct key lookup (keys stored lower-case),
  // then fallback to matching the ident field for robustness.
  const lookupKey = (icao || '').toLowerCase();
  let airportKey = null;
  if (lookupKey && airportsData[lookupKey]) {
    airportKey = lookupKey;
  } else {
    airportKey = Object.keys(airportsData).find(k => {
      const airport = airportsData[k];
      return airport && airport.ident && airport.ident.toUpperCase() === (icao || '').toUpperCase();
    });
  }
  
  if (!airportKey) {
    console.log('Airport not found:', icao);
    return;
  }
  
  const airport = airportsData[airportKey];
  const runways = runwaysData[airport.id] || [];
  
  console.log('Found airport:', airport);
  console.log('Found runways:', runways);
  
  if (runways.length === 0) {
    console.log('No runways found for airport');
    return;
  }
  
  let firstAdded = null;
  const validIdent = id => !!(id && id.match(/^\d{1,2}[LRC]?$/));
  runways.forEach((rwy, idx) => {
    const le = rwy.le_ident || '';
    const he = rwy.he_ident || '';
    // add LE option if valid
    if (validIdent(le)) {
      const opt = document.createElement('option');
      opt.value = `${idx}|LE`;
      opt.textContent = le;
      runwaySelect.appendChild(opt);
      if (firstAdded === null) firstAdded = opt.value;
    }
    // add HE option if valid
    if (validIdent(he)) {
      const opt2 = document.createElement('option');
      opt2.value = `${idx}|HE`;
      opt2.textContent = he;
      runwaySelect.appendChild(opt2);
      if (firstAdded === null) firstAdded = opt2.value;
    }
  });

  // Auto-select first runway-end and populate data
  if (firstAdded !== null) {
    runwaySelect.value = String(firstAdded);
    const parts = String(firstAdded).split('|');
    const idx = Number(parts[0]);
    const end = parts[1] || 'LE';
    fillRunwayData(runways[idx], airport, end);
    // update windsock/components based on selected runway heading
    currentWind.dir = Number(windDirEl.value || 0);
    currentWind.spd = Number(windSpdEl.value || 0);
    const rHead = Number(runwayHeading.value || 0);
    const comps = windComponents(currentWind.dir, currentWind.spd, rHead);
    headwindEl.textContent = comps.head;
    crosswindEl.textContent = comps.cross;
    windText.textContent = formatWindText(currentWind.dir, currentWind.spd);
    animateWindsock(currentWind.dir, currentWind.spd, rHead);
  }
}

// Fill runway data into form
function fillRunwayData(runway, airport, end = 'LE') {
  if (runway.length_ft) {
    const lengthM = Math.round(runway.length_ft * 0.3048);
    runwayLen.value = lengthM;
  }
  
  // Use LE (leading edge) heading by default
  let heading = null;
  if (end === 'HE') {
    if (runway.he_heading_degT != null) heading = Number(runway.he_heading_degT);
  } else {
    if (runway.le_heading_degT != null) heading = Number(runway.le_heading_degT);
  }

  // If heading looks suspiciously small (CSV may use shortened value or decimal), fallback to ident-derived heading
  const identForCheck = (end === 'HE' ? runway.he_ident : runway.le_ident) || runway.le_ident || runway.he_ident || '';
  const identMatch = identForCheck.match(/^(\d{1,2})/);
  const identHeading = identMatch ? Number(identMatch[1]) * 10 : null;

  if (heading == null || isNaN(heading) || heading < 30) {
    if (identHeading != null) {
      heading = identHeading;
    }
  }
  // final normalization to integer degrees and ensure 0-359
  if (heading != null && !isNaN(heading)) {
    heading = Math.round(Number(heading)) % 360;
    if (heading < 0) heading += 360;
    runwayHeading.value = heading;
  }
  
  if (airport && airport.elevation_ft) {
    airportElev.value = airport.elevation_ft;
  }
  // Update runway visual labels and length
  const topLabel = $('rwyTopLabel');
  const bottomLabel = $('rwyBottomLabel');
  const midLen = $('rwyMidLen');
  const takeoffBar = $('takeoffBar');
  const stopMarker = $('stopMarker');
  const le_ident = runway.le_ident || '';
  const he_ident = runway.he_ident || '';
  if (end === 'LE') {
    bottomLabel.textContent = le_ident || '';
    topLabel.textContent = he_ident || '';
  } else {
    bottomLabel.textContent = he_ident || '';
    topLabel.textContent = le_ident || '';
  }
  midLen.textContent = (runwayLen.value ? `${runwayLen.value}m` : '— m');
  // reset visual indicators
  if (takeoffBar) takeoffBar.style.height = '0px';
  if (stopMarker) { stopMarker.style.opacity = 0; stopMarker.textContent = 'STOP'; }
  // Show selected runway end in header label
  const rwyLbl = $('rwyLabel');
  if (rwyLbl) rwyLbl.textContent = (end === 'LE' ? (le_ident || '') : (he_ident || '')) || 'RWY';
}

// Handle runway selection change
runwaySelect.addEventListener('change', () => {
  const val = String(runwaySelect.value || '');
  if (!val) return;
  const parts = val.split('|');
  const idx = Number(parts[0]);
  const end = parts[1] || 'LE';
  if (isNaN(idx) || idx < 0) return;

  const icao = currentIcao;
  const airportId = Object.keys(airportsData).find(k => airportsData[k].ident.toUpperCase() === icao);
  if (!airportId) return;
  const airport = airportsData[airportId];
  const runways = runwaysData[airport.id] || [];

  if (runways[idx]) {
    fillRunwayData(runways[idx], airport, end);
    // update wind components and windsock relative to selected runway heading
    currentWind.dir = Number(windDirEl.value || 0);
    currentWind.spd = Number(windSpdEl.value || 0);
    const rHead = Number(runwayHeading.value || 0);
    const comps = windComponents(currentWind.dir, currentWind.spd, rHead);
    headwindEl.textContent = comps.head;
    crosswindEl.textContent = comps.cross;
    windText.textContent = formatWindText(currentWind.dir, currentWind.spd);
    animateWindsock(currentWind.dir, currentWind.spd, rHead);
    updateWindColors(currentWind.spd, comps.head, comps.cross);
    
    // Update warnings
    const warnings = analyzeMetarForWarnings(metarRaw.textContent || '');
    if (comps.head < 0) {
      warnings.push({ text: 'INCORRECT RUNWAY SELECTED – TAILWIND DETECTED', color: 'red' });
    }
    const windWarnings = $('windWarnings');
    if (windWarnings) {
      windWarnings.innerHTML = warnings.map(w => `<div style="color: ${w.color}; font-weight: bold; font-size: 12px;">⚠️ ${w.text}</div>`).join('');
    }
  }
});



// Toggle state management
let toggleStates = {
  antiIce: 'on',
  packs: 'on',
  toga: 'off'
};

// Create toggle function
function setupToggle(onBtn, offBtn, toggleKey) {
  onBtn.addEventListener('click', () => {
    toggleStates[toggleKey] = 'on';
    onBtn.classList.add('on');
    offBtn.classList.remove('on');
  });
  
  offBtn.addEventListener('click', () => {
    toggleStates[toggleKey] = 'off';
    offBtn.classList.add('on');
    onBtn.classList.remove('on');
  });
}


// Setup toggles and calculation handler after DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  if (antiOn && antiOff) setupToggle(antiOn, antiOff, 'antiIce');
  if (packsOn && packsOff) setupToggle(packsOn, packsOff, 'packs');
  if (togaOn && togaOff) setupToggle(togaOn, togaOff, 'toga');

  if (tow && mactow && macPercent) {
    tow.addEventListener('input', () => {
      if (tow.value && mactow.value) {
        const percent = Math.round((Number(tow.value) / Number(mactow.value)) * 100);
        macPercent.textContent = percent;
      }
    });
  }

  if (btnCalc) {
    btnCalc.addEventListener('click', async () => {
      // ...existing calculate handler code...
    });
  }
});

// small initial values
async function checkForUpdates() {
  try {
    if (window.electronAPI && window.electronAPI.checkForUpdates) {
      const resp = await window.electronAPI.checkForUpdates();
      if (resp && resp.available) {
        // show warning modal
        const warningModal = $('warningModal');
        const warningText = $('warningText');
        if (warningText) warningText.textContent = `New version ${resp.version} is available. Please update.`;
        if (warningModal) warningModal.style.display = 'flex';
        // show update button
        const updateBtn = $('updateBtn');
        if (updateBtn) {
          updateBtn.style.display = 'inline-block';
          updateBtn.addEventListener('click', async () => {
            updateBtn.textContent = 'Downloading...';
            updateBtn.disabled = true;
            try {
              await window.electronAPI.downloadUpdate(resp.version);
              updateBtn.textContent = 'Installing...';
              await window.electronAPI.installUpdate();
            } catch(e) {
              updateBtn.textContent = 'Error';
            }
          });
        }
      }
    }
  } catch(e) {}
}

(function init(){
  loadAirportData();
  loadPresets();
  confEl.value = '1';
  runwayCond.value = 'Dry';
  tempEl.value = 15;
  qnhEl.value = 1013;
  windDirEl.value = 0; windSpdEl.value = 0;
  animateWindsock(0,0,0);
  macPercent.textContent = '0';
  checkForUpdates();
})();

// --- Simple i18n ---
const I18N = {
  es: {
    btnGetMetar: 'Get METAR & APT/DATA',
    takeoffHeader: 'TAKE OFF RWY',
    landingHeader: 'LANDING RWY',
    btnCalc: 'CALCULATE',
    airportTitle: 'Airport',
    weatherTitle: 'Weather',
    aircraftTitle: 'Aircraft',
    Update: 'Actualizar'
  },
  en: {
    btnGetMetar: 'Get METAR & APT/DATA',
    takeoffHeader: 'TAKE OFF RWY',
    landingHeader: 'LANDING RWY',
    btnCalc: 'CALCULATE',
    airportTitle: 'Airport',
    weatherTitle: 'Weather',
    aircraftTitle: 'Aircraft',
    Update: 'Update'
  },
  fr: {
    btnGetMetar: 'METAR & DONNÉES APT',
    takeoffHeader: 'DÉCOLLAGE RWY',
    landingHeader: 'ATTERRISSAGE RWY',
    btnCalc: 'CALCULER',
    airportTitle: 'Aéroport',
    weatherTitle: 'Météo',
    aircraftTitle: 'Avion',
    Update: 'Mettre à jour'
  }
};

function applyLanguage(lang) {
  const t = I18N[lang] || I18N.es;
  try {
    const b = document.getElementById('btnGetMetar');
    if (b) b.textContent = t.btnGetMetar;
    const btnCalcTo = document.getElementById('btnCalc');
    if (btnCalcTo) btnCalcTo.textContent = t.btnCalc;
    const btnCalcLd = document.getElementById('btnCalcLanding');
    if (btnCalcLd) btnCalcLd.textContent = t.btnCalc;
    const airportCard = document.querySelector('#airportCard .sectionTitle');
    if (airportCard) airportCard.textContent = t.airportTitle;
    const weatherCard = Array.from(document.querySelectorAll('.sectionTitle'))
      .find(el => el.textContent.trim().toLowerCase().includes('weather'));
    if (weatherCard) weatherCard.textContent = t.weatherTitle;
    const aircraftCard = document.querySelector('#aircraftCard .sectionTitle');
    if (aircraftCard) aircraftCard.textContent = t.aircraftTitle;
    const takeHeader = document.getElementById('resultsHeader');
    if (takeHeader && takeHeader.textContent.toUpperCase().includes('TAKE OFF')) {
      takeHeader.firstChild.nodeValue = t.takeoffHeader + ' ';
    }
    if (takeHeader && takeHeader.textContent.toUpperCase().includes('LANDING')) {
      takeHeader.firstChild.nodeValue = t.landingHeader + ' ';
    }
  } catch(e){}
}

try {
  const lang = localStorage.getItem('lang') || 'es';
  applyLanguage(lang);
  translate(lang);
} catch(e){}

// apply persisted preferences (default aircraft etc.)
try {
  const defAc = localStorage.getItem('defaultAC');
  if (defAc && acType) acType.value = defAc;
  // allow saved metarConfig to be set by settings page
  const savedMet = localStorage.getItem('metarConfig');
  if (savedMet) {
    try { JSON.parse(savedMet); } catch(e) { /* ignore invalid */ }
  }
} catch(e) {}

// If page was opened with a hash like #metar=LEMD, trigger METAR fetch after airport data loaded
(function checkHashTrigger(){
  try {
    const h = window.location.hash || '';
    if (!h.startsWith('#metar=')) return;
    const icao = decodeURIComponent(h.split('=')[1] || '').trim().toUpperCase();
    if (!icao) return;
    // wait until airportsLoaded (or timeout) then trigger
    const waitForAirports = async () => {
      const start = Date.now();
      while (!airportsLoaded && (Date.now() - start) < 5000) {
        await new Promise(r => setTimeout(r, 100));
      }
      try { if (icaoEl) icaoEl.value = icao; } catch(e){}
      try { await doFetchMetar(icao); } catch(e){}
    };
    waitForAirports();
  } catch(e){}
})();

// Settings modal and theme toggle handling
const btnTheme = $('btnTheme');
const settingsModal = $('settingsModal');
const themeToggle = $('themeToggle');
const closeSettings = $('closeSettings');
const checkUpdate = $('checkUpdate');
if (btnTheme) {
  btnTheme.addEventListener('click', () => {
    // Open settings as an internal HTML page (same window). If running inside Electron
    // the app can navigate; otherwise just load the settings HTML in the same window.
    try {
      // Navigate to settings.html in the same window
      window.electronAPI.navigate('settings.html');
    } catch (err) {
      if (settingsModal) settingsModal.style.display = 'flex';
    }
  });
}

// Navigation between pages
const navTakeoff = $('navTakeoff');
const navLanding = $('navLanding');
if (navTakeoff) navTakeoff.addEventListener('click', (ev) => {
  ev.preventDefault();
  try { window.electronAPI.navigate('takeoff.html'); }
  catch (err) { window.location.href = 'takeoff.html'; }
});
if (navLanding) navLanding.addEventListener('click', (ev) => {
  ev.preventDefault();
  try { window.electronAPI.navigate('landing.html'); }
  catch (err) { window.location.href = 'landing.html'; }
});
if (closeSettings) closeSettings.addEventListener('click', () => { if (settingsModal) settingsModal.style.display = 'none'; });
if (checkUpdate) checkUpdate.addEventListener('click', async () => {
  checkUpdate.textContent = 'Buscando...';
  checkUpdate.disabled = true;
  // Simulate update check (placeholder) — in real app call update API
  await new Promise(r => setTimeout(r, 1000));
  alert('No hay actualizaciones disponibles');
  checkUpdate.textContent = 'Buscar actualización';
  checkUpdate.disabled = false;
});
if (themeToggle) 
  themeToggle.addEventListener('change', () => {
    if (themeToggle.checked) {
      document.body.classList.add('light');
    } else {
      document.body.classList.remove('light');
    }
    localStorage.setItem('themeLight', themeToggle.checked ? '1' : '0');
  });
  // restore saved theme
  const saved = localStorage.getItem('themeLight');
  if (saved === '1') document.body.classList.add('light');

// Update modal handling
const updateModal = $('updateModal');
const updateInfo = $('updateInfo');
const updateChangelog = $('updateChangelog');
const updateNow = $('updateNow');
const updateLater = $('updateLater');
const updateProgress = $('updateProgress');
const progressBar = $('progressBar');
const progressText = $('progressText');

if (updateLater) updateLater.addEventListener('click', () => {
  if (updateModal) updateModal.style.display = 'none';
});

if (updateNow) updateNow.addEventListener('click', async () => {
  try {
    updateNow.disabled = true;
    updateNow.textContent = 'Downloading...';
    updateProgress.style.display = 'block';
    const result = await window.electronAPI.downloadUpdate();
    if (result.error) {
      alert('Download failed: ' + result.error);
      updateNow.disabled = false;
      updateNow.textContent = 'Update Now';
      updateProgress.style.display = 'none';
    }
  } catch (err) {
    alert('Download error: ' + err.message);
    updateNow.disabled = false;
    updateNow.textContent = 'Update Now';
    updateProgress.style.display = 'none';
  }
});

// Listen for update events
if (window.electronAPI) {
  window.electronAPI.onUpdateAvailable((event, info) => {
    if (updateModal && updateInfo && updateChangelog) {
      updateInfo.textContent = `A new version ${info.version} is available. You are currently on v${require('../../../package.json').version}.`;
      updateChangelog.innerHTML = info.releaseNotes || 'No changelog available.';
      updateModal.style.display = 'flex';
    }
  });

  window.electronAPI.onDownloadProgress((event, progress) => {
    if (progressBar && progressText) {
      progressBar.style.width = progress.percent + '%';
      progressText.textContent = `Downloading... ${Math.round(progress.percent)}% (${progress.transferred}/${progress.total})`;
    }
  });

  window.electronAPI.onUpdateDownloaded(() => {
    if (updateProgress && progressText) {
      progressText.textContent = 'Download complete. Installing...';
      setTimeout(() => {
        window.electronAPI.installUpdate();
      }, 1000);
    }
  });

  window.electronAPI.onUpdateError((event, error) => {
    alert('Update error: ' + error);
    if (updateModal) updateModal.style.display = 'none';
  });
}
