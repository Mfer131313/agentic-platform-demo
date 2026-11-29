/* Valdelinde · elige el idioma del paquete de datos, lo publica como window.CN_DATA y rellena el marco.
 * Se carga después de los paquetes y antes de core.js. Datos inventados para la demostración (MFM). */
(function () {
  'use strict';
  const EN = !!(window.CN_I18N && window.CN_I18N.english);
  const ES_PACK = window.AGENTIC_INDUSTRIES.valdelinde;
  const pack = EN ? Object.assign({}, ES_PACK, (window.AGENTIC_INDUSTRIES_EN || {}).valdelinde || {}) : ES_PACK;
  const L = (es, en) => (EN ? en : es);
  const meta = pack.meta;

  meta.standalone = true;
  meta.theme = { brand: '#274C77', dark: '#1B3A5C', deep: '#0E2236', tint: '#EAF0F7' };
  meta.about = [
    [L('Qué es', 'What it is'), L('Una simulación interactiva de Agentic Platform, la plataforma de agentes de MFM, planteada como capa agéntica sobre el IBM i (AS400) de Valdelinde. Se abre en el navegador, sin instalación y sin acceso a ningún sistema real.', 'An interactive simulation of Agentic Platform, MFM’s agent platform, set up as an agentic layer on top of Valdelinde’s IBM i (AS400). It runs in the browser, with no installation and no access to any real system.')],
    [L('Datos', 'Data'), L('Valdelinde es una empresa ficticia. Todo lo que aparece aquí es inventado: tiendas, ventas, stock, precios, clientes, personas, proveedores, incidencias, y programas, tablas y trabajos del AS400.', 'Valdelinde is a fictitious company. Everything shown here is made up: stores, sales, stock, prices, customers, people, suppliers, incidents, and AS400 programs, tables and jobs.')],
    [L('Acciones', 'Actions'), L('Las llamadas al AS400, los bloqueos, pedidos, cambios de precio y envíos se simulan y no salen de este navegador. Todo queda en el registro de auditoría de la sesión y se borra con «Reiniciar demo».', 'AS400 calls, blocks, orders, price changes and messages are simulated and never leave this browser. Everything is logged in the session audit log and cleared with “Reset demo”.')],
    [L('Sistemas', 'Systems'), L('El ERP y el almacén se muestran sobre el AS400. El resto de sistemas (sensores de frío, TPV, CRM de fidelización, ServiceNow, Teams y Outlook) son supuestos de la demo y hay que confirmarlos.', 'ERP and warehouse are shown on the AS400. The other systems (cold-chain sensors, POS, loyalty CRM, ServiceNow, Teams and Outlook) are demo assumptions to be confirmed.')],
    [L('Qué se construye en un piloto', 'What a pilot builds'), L('La publicación de programas RPG como servicios web (Integrated Web Services), las consultas a DB2 for i y los agentes de Valdelinde. Publicar cada programa requiere una vez a alguien que conozca RPG.', 'Publishing RPG programs as web services (Integrated Web Services), the DB2 for i queries and Valdelinde’s agents. Publishing each program needs someone who knows RPG, once.')],
    [L('Modelo de lenguaje', 'Language model'), L('Esta página no llama a ningún modelo: las respuestas están preparadas. En un piloto, el modelo lo elige Valdelinde.', 'This page calls no model: answers are prepared. In a pilot, Valdelinde chooses the model.')]
  ];

  window.CN_DATA = pack;
  window.AGENTIC_INDUSTRY = 'valdelinde';
  const root = document.documentElement;
  root.setAttribute('data-industry', 'valdelinde');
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
