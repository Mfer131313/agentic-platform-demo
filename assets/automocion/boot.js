/* Levante Motor Valencia · elige el idioma del paquete de datos, lo publica como window.CN_DATA y rellena el marco.
 * Se carga después de los paquetes y antes de core.js. Datos inventados para la demostración (MFM). */
(function () {
  'use strict';
  const EN = !!(window.CN_I18N && window.CN_I18N.english);
  const ES_PACK = window.AGENTIC_INDUSTRIES.automocion;
  const pack = EN ? Object.assign({}, ES_PACK, (window.AGENTIC_INDUSTRIES_EN || {}).automocion || {}) : ES_PACK;
  const L = (es, en) => (EN ? en : es);
  const meta = pack.meta;

  meta.standalone = true;
  meta.theme = { brand: '#1F4E8C', dark: '#163A68', deep: '#0C2240', tint: '#EAF0F8' };
  meta.about = [
    [L('Qué es', 'What it is'), L('Una simulación interactiva de Agentic Platform, la plataforma de agentes de MFM, aplicada a la calidad y al coste de una planta de automoción en Valencia. Se abre en el navegador, sin instalación y sin acceso a ningún sistema real.', 'An interactive simulation of Agentic Platform, MFM’s agent platform, applied to quality and cost in an automotive plant in Valencia. It runs in the browser, with no installation and no access to any real system.')],
    [L('Datos', 'Data'), L('Todo lo que aparece aquí es inventado para la demostración: vehículos, VIN, lotes, proveedores, incidencias, costes, personas y cifras. No son datos reales de ninguna planta.', 'Everything shown here is made up for the demonstration: vehicles, VINs, lots, suppliers, incidents, costs, people and figures. None of it is real plant data.')],
    [L('Acciones', 'Actions'), L('Los bloqueos, las órdenes, los cambios de secuencia y los envíos se simulan y no salen de este navegador. Todo queda en el registro de auditoría de la sesión y se borra con «Reiniciar demo».', 'Blocks, work orders, sequence changes and messages are simulated and never leave this browser. Everything is logged in the session audit log and cleared with “Reset demo”.')],
    [L('Sistemas', 'Systems'), L('Los sistemas (SAP, MES, Atalaya, visión artificial, autómatas PLC, GMAO, PLM, Teams y Outlook) son supuestos de la demo y hay que confirmarlos con el equipo de la planta.', 'The systems (SAP, MES, Atalaya, machine vision, PLCs, CMMS, PLM, Teams and Outlook) are demo assumptions to be confirmed with the plant team.')],
    [L('Tres escenas propias', 'Three plant-specific scenes'), L('Además de las ocho escenas comunes, esta consola incluye calidad predictiva con Atalaya, auditoría continua de autómatas y coste de calidad con las palancas de robótica, fabricación aditiva, visión artificial y AGV.', 'Besides the eight common scenes, this console includes predictive quality with Atalaya, continuous PLC audit, and cost of quality with the robotics, additive manufacturing, machine vision and AGV levers.')],
    [L('Modelo de lenguaje', 'Language model'), L('Esta página no llama a ningún modelo: las respuestas están preparadas. En un piloto, el modelo lo elige la planta.', 'This page calls no model: answers are prepared. In a pilot, the plant chooses the model.')]
  ];

  window.CN_DATA = pack;
  window.AGENTIC_INDUSTRY = 'automocion';
  const root = document.documentElement;
  root.setAttribute('data-industry', 'automocion');
  const t = meta.theme;
  root.style.setProperty('--cn-green', t.brand);
  root.style.setProperty('--cn-green-dark', t.dark);
  root.style.setProperty('--cn-green-900', t.deep);
  root.style.setProperty('--cn-green-50', t.tint);

  function setText(id, text) { const el = document.getElementById(id); if (el) el.textContent = text || ''; }
  function fill() {
    setText('ws-avatar', meta.short);
    setText('ws-name', meta.company);
    setText('ws-sub', meta.site);
    setText('me-avatar', meta.user_initials);
    setText('me-name', meta.user_role);
    setText('me-sub', meta.user_sub);
    setText('crumb-root', meta.company);
    const clock = document.getElementById('clock');
    if (clock) clock.title = meta.clock_title;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill);
  else fill();
})();
