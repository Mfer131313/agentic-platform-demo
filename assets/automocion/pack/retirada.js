/*
 * Levante Motor Valencia · simulacro de trazabilidad: campaña de servicio por el lote de perfiles de sellado PS-2609-044.
 * 3.000 perfiles recibidos → 80 desechados en inspección, 180 en almacén y 2.740 montados en 3 lotes de producción
 * (PRD-2609-04, PRD-2609-11, PRD-2609-23) → 1.370 vehículos Meridia: 940 entregados en 9 destinos de 6 países, 310 en tránsito
 * y 120 en la campa de Vallmora. Mismos vehículos que CN_DATA.trace y la reclamación REC-2026-0214.
 * Datos sintéticos de demostración (MFM).
 */
(function () {
  'use strict';

  const LOT = 'PS-2609-044';
  const PER = 2; /* perfiles por vehículo (puertas traseras) */
  const PRD = {
    'PRD-2609-04': { dates: '04–10/09/2026', line: 'Línea de montaje 2', test: '2026-09-10', from: 4101, to: 4620 },
    'PRD-2609-11': { dates: '11–22/09/2026', line: 'Línea de montaje 2', test: '2026-09-22', from: 4621, to: 5230 },
    'PRD-2609-23': { dates: '23–28/09/2026', line: 'Línea de montaje 2', test: '2026-09-28', from: 5231, to: 5470 }
  };

  const CUSTOMERS = {
    al: { label: 'Autolevante · Murcia', city: 'Murcia', country: 'ES', kind: 'Concesionario', lang: 'es', contact: 'Calidad y taller', contract: true },
    mi: { label: 'Motor Ibérica · Madrid y Sevilla', city: 'Madrid', country: 'ES', kind: 'Grupo de concesionarios', lang: 'es', contact: 'Calidad y posventa', contract: true },
    ae: { label: 'Automóviles del Ebro · Zaragoza', city: 'Zaragoza', country: 'ES', kind: 'Concesionario', lang: 'es', contact: 'Taller', contract: false },
    dv: { label: 'Autolevante · Valencia', city: 'Valencia', country: 'ES', kind: 'Concesionario', lang: 'es', contact: 'Calidad y taller', contract: true },
    lm: { label: 'Lusitana Motor · Lisboa', city: 'Lisboa', country: 'PT', kind: 'Importador y concesionarios', lang: 'pt', contact: 'Qualidade', contract: false },
    gl: { label: 'Garage Lyonnais · Lyon', city: 'Lyon', country: 'FR', kind: 'Concesionario', lang: 'fr', contact: 'Qualité et atelier', contract: false },
    as: { label: 'Auto Sud Italia · Bari', city: 'Bari', country: 'IT', kind: 'Concesionario', lang: 'it', contact: 'Qualità e officina', contract: false },
    ah: { label: 'Autohaus Rhein · Colonia', city: 'Colonia', country: 'DE', kind: 'Concesionario', lang: 'de', contact: 'Qualitätssicherung', contract: false },
    bc: { label: 'Britannia Cars · Southampton', city: 'Southampton', country: 'GB', kind: 'Importador y concesionarios', lang: 'en', contact: 'Quality and service', contract: false }
  };
  const COUNTRY = { ES: 'España', PT: 'Portugal', FR: 'Francia', IT: 'Italia', DE: 'Alemania', GB: 'Reino Unido' };
  const LANG = { es: 'Español', pt: 'Portugués', fr: 'Francés', it: 'Italiano', de: 'Alemán', en: 'Inglés' };

  /* Vehículos del lote: se generan por lote de producción y destino. [lote, estado, [destino, cantidad]...] */
  const PLAN = [
    ['PRD-2609-04', 'campo', { al: 60, mi: 120, ae: 70, dv: 80, lm: 40, gl: 50, as: 40, ah: 40, bc: 20 }],
    ['PRD-2609-11', 'campo', { al: 30, mi: 80, ae: 50, dv: 60, lm: 30, gl: 60, as: 40, ah: 50, bc: 20 }],
    ['PRD-2609-11', 'transito', { bc: 60, gl: 50, ah: 40, as: 40 }],
    ['PRD-2609-23', 'transito', { as: 40, bc: 40, lm: 40 }],
    ['PRD-2609-23', 'planta', { _: 120 }]
  ];
  const UNITS = [];
  const cursor = { 'PRD-2609-04': PRD['PRD-2609-04'].from, 'PRD-2609-11': PRD['PRD-2609-11'].from, 'PRD-2609-23': PRD['PRD-2609-23'].from };
  const plantSeq = [];
  PLAN.forEach(([mon, status, dist]) => {
    Object.keys(dist).forEach((cust) => {
      for (let k = 0; k < dist[cust]; k += 1) {
        const seq = cursor[mon]; cursor[mon] += 1;
        const serial = `VSLCXXWPDC9A${String(seq).padStart(5, '0')}`;
        const d0 = mon === 'PRD-2609-04' ? 8 : 16;
        const day = status === 'campo' ? d0 + (seq % (mon === 'PRD-2609-04' ? 11 : 10)) : 0;
        UNITS.push({
          serial, seq, mon, status, cust: cust === '_' ? null : cust, model: 'Meridia', juntas: PER,
          date: day ? `2026-09-${String(day).padStart(2, '0')}` : null,
          place: cust === '_' ? 'Campa de expedición · Vallmora' : CUSTOMERS[cust].label,
          ship: status === 'campo' ? `9007${String(Math.floor(seq / 6)).padStart(4, '0')}` : status === 'transito' ? `TR-26-${String(Math.floor(seq / 40)).padStart(4, '0')}` : null
        });
        if (status === 'planta') plantSeq.push(seq);
      }
    });
  });
  /* Los dos vehículos con entrada de agua en ESTQ-1 son de la campa: 05412 y 05419. */
  const WATER = ['VSLCXXWPDC9A05412', 'VSLCXXWPDC9A05419'];
  const CLAIM = 'VSLCXXWPDC9A04127';
  UNITS.forEach((u) => {
    if (u.serial === CLAIM || u.serial === 'VSLCXXWPDC9A04101') u.date = '2026-09-11';
  });

  const fmtD = (iso) => (iso ? `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}` : '');
  const dm = (iso) => (iso ? `${iso.slice(8, 10)}/${iso.slice(5, 7)}` : '');
  const n0 = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const plural = (n, a, b) => `${n0(n)} ${n === 1 ? a : b}`;
  const list = (a) => (a.length < 2 ? (a[0] || '') : `${a.slice(0, -1).join(', ')} y ${a[a.length - 1]}`);
  const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
  const of = (pred) => UNITS.filter(pred);
  const field = of((u) => u.status === 'campo');
  const transit = of((u) => u.status === 'transito');
  const plant = of((u) => u.status === 'planta');
  const vinsText = (us) => (us.length > 4 ? `${us.slice(0, 3).map((u) => u.serial).join(', ')} y ${n0(us.length - 3)} más (listado completo en el CSV adjunto)` : us.map((u) => u.serial).join(', '));

  /* ---------------------------------------------------------------- Avisos por idioma */

  const PART = 'perfil de sellado de puerta trasera PS-RD-4410 (EPDM)';
  const T = {
    es: {
      subj: (n) => `[SIMULACRO] Campaña de servicio CS-2026-07 · revisión del sellado de la puerta trasera · ${plural(n, 'vehículo', 'vehículos')}`,
      greet: (c) => `Estimado equipo de ${c.contact.toLowerCase()} de ${c.label}:`,
      intro: 'Les comunicamos una campaña de servicio preventiva que afecta a los siguientes vehículos Meridia suministrados por Levante Motor Valencia:',
      item: (us) => [`Vehículos: ${plural(us.length, 'Meridia', 'Meridia')} · VIN ${vinsText(us)}`, `Componente afectado: ${PART} del lote ${LOT} · ${PER} perfiles por vehículo`].join('\n'),
      ask: 'Les pedimos que revisen el perfil de sellado de las puertas traseras de estos vehículos antes de la entrega o en su próxima visita al taller (deformación del labio en la esquina inferior) y que, si hay entrada de agua o deformación, sustituyan el perfil con un recambio de un lote verificado, sin coste. Nuestro servicio técnico les llamará en un plazo de 48 h.',
      transit: (n) => `Hay además ${plural(n, 'vehículo', 'vehículos')} en tránsito hacia sus instalaciones con perfiles del mismo lote: les pedimos no entregarlos al cliente final hasta revisar el sellado.`,
      reason: 'Motivo: simulacro de campaña de servicio (procedimiento PR-POS-005). En una campaña real, aquí se indican el riesgo, la causa y las instrucciones de reparación.',
      sign: 'Atentamente,\nCalidad de cliente · Levante Motor Valencia\nPlanta de Vallmora'
    },
    pt: {
      subj: (n) => `[SIMULACRO] Campanha de serviço CS-2026-07 · verificação da vedação da porta traseira · ${n} ${n === 1 ? 'veículo' : 'veículos'}`,
      greet: (c) => `Exma. equipa de ${c.contact} da ${c.label},`,
      intro: 'Informamos de uma campanha de serviço preventiva que afeta os seguintes veículos Meridia fornecidos pela Levante Motor Valencia:',
      item: (us) => [`Veículos: ${us.length} Meridia · VIN ${vinsText(us).replace(' y ', ' e ').replace('más (listado completo en el CSV adjunto)', 'mais (lista completa no CSV anexo)')}`, `Componente afetado: perfil de vedação da porta traseira PS-RD-4410 (EPDM), lote ${LOT}`].join('\n'),
      ask: 'Pedimos que verifiquem o perfil de vedação das portas traseiras antes da entrega ou na próxima visita à oficina (deformação do lábio no canto inferior) e que, se houver entrada de água ou deformação, substituam o perfil por uma peça de um lote verificado, sem custos. A nossa assistência técnica entrará em contacto no prazo de 48 h.',
      transit: (n) => `Existem ainda ${n} veículos em trânsito para as vossas instalações com perfis do mesmo lote: pedimos que não sejam entregues ao cliente final antes de verificar a vedação.`,
      reason: 'Motivo: simulacro de campanha de serviço (procedimento PR-POS-005). Numa campanha real, esta secção indica o risco, a causa e as instruções de reparação.',
      sign: 'Com os melhores cumprimentos,\nQualidade de cliente · Levante Motor Valencia\nFábrica de Vallmora'
    },
    fr: {
      subj: (n) => `[SIMULATION] Campagne de service CS-2026-07 · contrôle de l’étanchéité de la porte arrière · ${n} ${n === 1 ? 'véhicule' : 'véhicules'}`,
      greet: (c) => `Madame, Monsieur (service ${c.contact}, ${c.label}),`,
      intro: 'Nous vous informons d’une campagne de service préventive concernant les véhicules Meridia suivants fournis par Levante Motor Valencia :',
      item: (us) => [`Véhicules : ${us.length} Meridia · VIN ${vinsText(us).replace(' y ', ' et ').replace('más (listado completo en el CSV adjunto)', 'autres (liste complète dans le CSV joint)')}`, `Composant concerné : joint d’étanchéité de porte arrière PS-RD-4410 (EPDM), lot ${LOT}`].join('\n'),
      ask: 'Merci de contrôler le joint d’étanchéité des portes arrière avant la livraison ou lors de la prochaine visite à l’atelier (déformation de la lèvre dans l’angle inférieur) et, en cas d’entrée d’eau ou de déformation, de le remplacer par une pièce d’un lot vérifié, sans frais. Notre service technique vous contactera sous 48 h.',
      transit: (n) => `${n} véhicules sont en outre en transit vers vos sites avec des joints du même lot : merci de ne pas les livrer au client final avant d’avoir contrôlé l’étanchéité.`,
      reason: 'Motif : simulation de campagne de service (procédure PR-POS-005). Dans une campagne réelle, cette section précise le risque, la cause et les consignes de réparation.',
      sign: 'Cordialement,\nQualité client · Levante Motor Valencia\nUsine d’Vallmora'
    },
    it: {
      subj: (n) => `[SIMULAZIONE] Campagna di servizio CS-2026-07 · controllo della tenuta della porta posteriore · ${n} ${n === 1 ? 'veicolo' : 'veicoli'}`,
      greet: (c) => `Gentile team ${c.contact} di ${c.label},`,
      intro: 'Vi comunichiamo una campagna di servizio preventiva relativa ai seguenti veicoli Meridia forniti da Levante Motor Valencia:',
      item: (us) => [`Veicoli: ${us.length} Meridia · VIN ${vinsText(us).replace(' y ', ' e ').replace('más (listado completo en el CSV adjunto)', 'altri (elenco completo nel CSV allegato)')}`, `Componente interessato: guarnizione della porta posteriore PS-RD-4410 (EPDM), lotto ${LOT}`].join('\n'),
      ask: 'Vi chiediamo di controllare la guarnizione delle porte posteriori prima della consegna o alla prossima visita in officina (deformazione del labbro nell’angolo inferiore) e, in caso di infiltrazioni o deformazioni, di sostituirla con un ricambio di un lotto verificato, senza costi. Il nostro servizio tecnico vi contatterà entro 48 h.',
      transit: (n) => `Altri ${n} veicoli sono in transito verso le vostre sedi con guarnizioni dello stesso lotto: vi chiediamo di non consegnarli al cliente finale prima del controllo della tenuta.`,
      reason: 'Motivo: simulazione di campagna di servizio (procedura PR-POS-005). In una campagna reale, questa sezione indica il rischio, la causa e le istruzioni di riparazione.',
      sign: 'Cordiali saluti,\nQualità cliente · Levante Motor Valencia\nStabilimento di Vallmora'
    },
    de: {
      subj: (n) => `[SIMULATION] Serviceaktion CS-2026-07 · Prüfung der Hecktürabdichtung · ${n} ${n === 1 ? 'Fahrzeug' : 'Fahrzeuge'}`,
      greet: (c) => `Sehr geehrtes Team ${c.contact} von ${c.label},`,
      intro: 'wir informieren Sie über eine vorbeugende Serviceaktion für die folgenden von Levante Motor Valencia gelieferten Meridia-Fahrzeuge:',
      item: (us) => [`Fahrzeuge: ${us.length} Meridia · FIN ${vinsText(us).replace(' y ', ' und ').replace('más (listado completo en el CSV adjunto)', 'weitere (vollständige Liste in der CSV-Anlage)')}`, `Betroffenes Bauteil: Hecktürdichtung PS-RD-4410 (EPDM), Charge ${LOT}`].join('\n'),
      ask: 'Wir bitten Sie, die Dichtung der Hecktüren vor der Auslieferung oder beim nächsten Werkstattbesuch zu prüfen (Verformung der Lippe in der unteren Ecke) und bei Wassereintritt oder Verformung durch ein Ersatzteil aus einer geprüften Charge zu ersetzen, kostenfrei. Unser technischer Service meldet sich innerhalb von 48 h.',
      transit: (n) => `Weitere ${n} Fahrzeuge mit Dichtungen derselben Charge sind auf dem Weg zu Ihnen: Bitte nicht an Endkunden ausliefern, bevor die Abdichtung geprüft ist.`,
      reason: 'Grund: Simulation einer Serviceaktion (Verfahren PR-POS-005). In einer realen Aktion enthält dieser Abschnitt Risiko, Ursache und Reparaturanweisungen.',
      sign: 'Mit freundlichen Grüßen\nKundenqualität · Levante Motor Valencia\nWerk Vallmora'
    },
    en: {
      subj: (n) => `[SIMULATION] Service action CS-2026-07 · rear door seal check · ${n} ${n === 1 ? 'vehicle' : 'vehicles'}`,
      greet: (c) => `Dear ${c.contact} team at ${c.label},`,
      intro: 'We are writing about a preventive service action affecting the following Meridia vehicles supplied by Levante Motor Valencia:',
      item: (us) => [`Vehicles: ${us.length} Meridia · VIN ${vinsText(us).replace(' y ', ' and ').replace('más (listado completo en el CSV adjunto)', 'more (full list in the attached CSV)')}`, `Affected part: rear door seal PS-RD-4410 (EPDM), lot ${LOT}`].join('\n'),
      ask: 'Please check the rear door seals before delivery or at the next workshop visit (deformed lip at the lower corner) and, if there is water ingress or deformation, replace the seal with a part from a verified lot, free of charge. Our technical service will call you within 48 h.',
      transit: (n) => `A further ${n} vehicles with seals from the same lot are in transit to your sites: please do not hand them over to end customers until the seal has been checked.`,
      reason: 'Reason: service action simulation (procedure PR-POS-005). In a real action, this section states the risk, the cause and the repair instructions.',
      sign: 'Kind regards,\nCustomer Quality · Levante Motor Valencia\nVallmora plant'
    }
  };

  function noticeOf(id) {
    const c = CUSTOMERS[id];
    const t = T[c.lang];
    const fu = field.filter((u) => u.cust === id);
    const tu = transit.filter((u) => u.cust === id);
    const parts = [t.greet(c), t.intro, t.item(fu.concat(tu)), t.ask];
    if (tu.length) parts.push(t.transit(tu.length));
    parts.push(t.reason);
    parts.push(t.sign);
    const to = { es: 'Calidad', pt: 'Qualidade', fr: 'Qualité', it: 'Qualità', de: 'Qualitätssicherung', en: 'Quality' }[c.lang];
    return {
      lang: LANG[c.lang],
      headers: { From: 'Calidad de cliente, Levante Motor Valencia', To: `${to} · ${c.label}`, Subject: t.subj(fu.length + tu.length) },
      subject: t.subj(fu.length + tu.length),
      body: parts.join('\n\n'),
      highlights: [LOT].concat(fu.concat(tu).slice(0, 3).map((u) => u.serial))
    };
  }

  const ORDER = Object.keys(CUSTOMERS).sort((a, b) => field.filter((u) => u.cust === b).length - field.filter((u) => u.cust === a).length);
  const items = ORDER.map((id) => {
    const c = CUSTOMERS[id];
    const fu = field.filter((u) => u.cust === id);
    const tu = transit.filter((u) => u.cust === id);
    const body = [`Entregados: ${plural(fu.length, 'Meridia', 'Meridia')} (VIN ${vinsText(fu)}).`];
    if (tu.length) body.push(`En tránsito: ${plural(tu.length, 'Meridia', 'Meridia')} con perfiles del lote, a retener en destino.`);
    if (fu.some((u) => u.serial === CLAIM)) body.push('Incluye el vehículo de la reclamación REC-2026-0214.');
    return {
      id,
      label: c.label,
      icon: 'building',
      notify: true,
      channel: `Correo + llamada de posventa${c.contract ? ' (contrato de calidad)' : ''}`,
      meta: [`${c.city} · ${COUNTRY[c.country]}`, c.kind, `Aviso en ${LANG[c.lang].toLowerCase()}`],
      body: body.join(' '),
      notice: noticeOf(id),
      refs: `${fu.length ? fu[0].serial : ''}…`,
      qtyText: plural(fu.length + tu.length, 'vehículo', 'vehículos'),
      action: `Campaña de servicio (${LANG[c.lang].toLowerCase()})${tu.length ? ' y retención de entrega' : ''}`
    };
  });
  items.push({
    id: 'proveedor',
    label: 'Perfiles y Juntas del Mediterráneo, S.A. (proveedor del lote)',
    icon: 'factory',
    notify: false,
    chip: 'Reclamar G8D',
    channel: 'Portal de proveedores + correo (STA)',
    meta: ['Silla (Valencia) · España', 'Proveedor Tier 1 homologado desde 2018', 'Aviso en español'],
    body: 'Reclamación al proveedor con G8D (PR-CAL-008): contención de su colada EP-26-2231, certificados 3.1 de dureza, compresión remanente y control dimensional del labio, y muestra de 20 perfiles del almacén A-07 para ensayo en laboratorio.',
    notice: {
      lang: 'Español',
      headers: { From: 'Calidad de proveedores (STA), Levante Motor Valencia', To: 'Calidad · Perfiles y Juntas del Mediterráneo, S.A.', Subject: `[SIMULACRO] Reclamación a proveedor · lote ${LOT} (su colada EP-26-2231) · solicitud de G8D` },
      subject: `[SIMULACRO] Reclamación a proveedor · lote ${LOT} (su colada EP-26-2231) · solicitud de G8D`,
      body: [
        'Estimado equipo de Calidad de Perfiles y Juntas del Mediterráneo:',
        `Hemos abierto una campaña de servicio preventiva por entrada de agua por la puerta trasera derecha de una Meridia (VIN ${CLAIM}, reclamación REC-2026-0214) y en dos vehículos en nuestro túnel de agua del 28/09. Los perfiles montados son del PS-RD-4410 de su colada EP-26-2231, recibida el 03/09/2026 como nuestro lote ${LOT} (pedido 4500418877, albarán PJM-AL-26-7710).`,
        'Les pedimos:\n1. Contención en 24 h: bloqueo de su colada EP-26-2231 y de cualquier otra extruida con la misma carga de material.\n2. Certificados 3.1 (EN 10204) de dureza Shore A, deformación remanente por compresión y control dimensional del labio.\n3. Informe G8D (PR-CAL-008): D3 en 24 h y D4–D5 en 10 días laborables.',
        'Retenemos 20 perfiles del mismo lote para ensayo en nuestro laboratorio; quedan a su disposición si desean un análisis contradictorio.',
        'Motivo: simulacro de campaña de servicio. En una reclamación real, aquí se adjuntan las fotografías y el informe de la pieza.',
        'Atentamente,\nCalidad de proveedores (STA)\nLevante Motor Valencia · Planta de Vallmora'
      ].join('\n\n'),
      highlights: [LOT, CLAIM, 'EP-26-2231']
    },
    refs: `${LOT} · EP-26-2231`,
    qtyText: '3.000 perfiles',
    action: 'Reclamación G8D al proveedor'
  });

  /* ---------------------------------------------------------------- Genealogía */

  const monUnits = (k) => UNITS.filter((u) => u.mon === k);
  const monSeals = (k) => sum(monUnits(k), (u) => u.juntas);
  const monText = (k) => `${n0(monUnits(k).length)} Meridia`;
  const fieldOfMon = (k) => field.filter((u) => u.mon === k);
  const transitOfMon = (k) => transit.filter((u) => u.mon === k);
  const firstLast = (us) => { const d = us.map((u) => u.date).sort(); return `${dm(d[0])}–${dm(d[d.length - 1])}`; };
  const nodes = [
    { id: 'S', stage: 'prov', kicker: 'Proveedor', title: 'Perfiles y Juntas del Mediterráneo', sub: 'Silla (Valencia) · Tier 1 homologado', meta: 'Colada EP-26-2231', reveal: 1 },
    { id: 'R', stage: 'rec', kicker: 'Recepción', title: 'EM 5000931288', mono: true, sub: '03/09 08:40 · 3.000 perfiles', meta: 'Pedido 4500418877 · albarán PJM-AL-26-7710', reveal: 1 },
    { id: 'L', stage: 'lote', kicker: 'Lote de componente', title: LOT, mono: true, lot: LOT, sub: 'Perfil de sellado PS-RD-4410 (EPDM)', meta: '80 desechados · 180 en A-07', reveal: 1 },
    { id: 'M1', stage: 'mon', kicker: 'Lote de producción', title: 'PRD-2609-04', mono: true, sub: `${monText('PRD-2609-04')} · ${n0(monSeals('PRD-2609-04'))} perfiles`, meta: 'Línea 2 · 04–10/09', reveal: 2 },
    { id: 'M2', stage: 'mon', kicker: 'Lote de producción', title: 'PRD-2609-11', mono: true, sub: `${monText('PRD-2609-11')} · ${n0(monSeals('PRD-2609-11'))} perfiles`, meta: 'Línea 2 · 11–22/09', reveal: 2 },
    { id: 'M3', stage: 'mon', kicker: 'Lote de producción', title: 'PRD-2609-23', mono: true, sub: `${monText('PRD-2609-23')} · ${n0(monSeals('PRD-2609-23'))} perfiles`, meta: 'Línea 2 · 23–28/09', reveal: 2 },
    { id: 'E1', stage: 'eq', kicker: 'Vehículos', title: `${n0(fieldOfMon('PRD-2609-04').length)} entregados`, sub: monText('PRD-2609-04'), meta: `Entregados ${firstLast(fieldOfMon('PRD-2609-04'))} · incluye ${CLAIM.slice(-5)}`, alert: 'Vehículo reclamado', tone: 'shipped', reveal: 3 },
    { id: 'E2', stage: 'eq', kicker: 'Vehículos', title: `${n0(fieldOfMon('PRD-2609-11').length)} entregados`, sub: `${n0(fieldOfMon('PRD-2609-11').length)} Meridia`, meta: `Entregados ${firstLast(fieldOfMon('PRD-2609-11'))}`, tone: 'shipped', reveal: 3 },
    { id: 'E2t', stage: 'eq', kicker: 'Vehículos', title: `${n0(transitOfMon('PRD-2609-11').length)} en tránsito`, sub: 'PRD-2609-11', meta: 'Reino Unido, Francia, Alemania e Italia', alertTone: true, alert: 'Retener en destino', tone: 'planned', reveal: 3 },
    { id: 'E3t', stage: 'eq', kicker: 'Vehículos', title: `${n0(transitOfMon('PRD-2609-23').length)} en tránsito`, sub: 'PRD-2609-23', meta: 'Italia, Reino Unido y Portugal', alertTone: true, alert: 'Retener en destino', tone: 'planned', reveal: 3 },
    { id: 'E3s', stage: 'eq', kicker: 'Vehículos', title: `${n0(plant.length)} retenidos en campa`, sub: 'incl. 05412 y 05419', meta: 'Entrada de agua en ESTQ-1 (28/09)', alertTone: true, tone: 'stock', reveal: 3 }
  ];
  ORDER.forEach((id) => {
    const c = CUSTOMERS[id];
    const n = field.filter((u) => u.cust === id).length;
    nodes.push({ id: `C:${id}`, stage: 'cli', kicker: 'Destino', title: c.label, sub: `${c.city} · ${COUNTRY[c.country]}`, meta: plural(n, 'vehículo entregado', 'vehículos entregados'), tone: 'customer', reveal: 5 });
  });
  const edges = [['S', 'R'], ['R', 'L'], ['L', 'M1'], ['L', 'M2'], ['L', 'M3'], ['M1', 'E1'], ['M2', 'E2'], ['M2', 'E2t'], ['M3', 'E3t'], ['M3', 'E3s']];
  const groupOf = (u) => (u.mon === 'PRD-2609-04' ? 'E1' : u.mon === 'PRD-2609-11' ? (u.status === 'campo' ? 'E2' : 'E2t') : 'E3t');
  field.concat(transit).forEach((u) => { const g = groupOf(u); if (!edges.some((e) => e[0] === g && e[1] === `C:${u.cust}`)) edges.push([g, `C:${u.cust}`]); });

  /* ---------------------------------------------------------------- Tablas */

  const statusChip = (u) => (u.serial === CLAIM ? { status: 'critical', label: 'Entrada de agua reclamada' } : WATER.indexOf(u.serial) >= 0 ? { status: 'hold', label: 'Retenido · entrada de agua' } : u.status === 'campo' ? { status: 'shipped', label: 'Entregado' } : u.status === 'transito' ? { status: 'pending', label: 'En tránsito: retener' } : { status: 'hold', label: 'Retenido en campa' });
  const unitRows = UNITS.map((u) => ({
    serial: u.serial,
    model: 'Meridia',
    mon: u.mon,
    monDate: PRD[u.mon].dates,
    juntas: u.juntas,
    cliente: u.cust ? CUSTOMERS[u.cust].label : 'Levante Motor Valencia (planta)',
    pais: u.cust ? COUNTRY[CUSTOMERS[u.cust].country] : 'España',
    place: u.place,
    entrega: u.status === 'campo' ? fmtD(u.date) : u.status === 'transito' ? 'En tránsito' : '—',
    ship: u.ship ? (u.status === 'campo' ? `Albarán ${u.ship}` : u.ship) : '—',
    estado: statusChip(u),
    accion: u.status === 'campo' ? 'Aviso y revisión del perfil en el concesionario' : u.status === 'transito' ? 'Retener en destino y revisar el perfil' : 'Retener en SAP QM y sustituir perfiles'
  }));

  const monRows = Object.keys(PRD).map((k) => {
    const us = monUnits(k);
    const f = us.filter((u) => u.status === 'campo');
    const p = us.filter((u) => u.status !== 'campo');
    const tr = us.filter((u) => u.status === 'transito').length;
    return { lot: k, product: `${monText(k)} · ${PRD[k].dates}`, made: us.length, madeSub: `${n0(monSeals(k))} perfiles`, field: f.length, fieldSub: plural(new Set(f.map((u) => u.cust)).size, 'destino', 'destinos'), plant: p.length, plantSub: tr ? `${n0(tr)} en tránsito` : 'Ninguno', diff: 0, located: '100,0 %' };
  });

  const countries = (us) => list(Array.from(new Set(us.map((u) => COUNTRY[CUSTOMERS[u.cust].country]))));
  const nCust = (us) => new Set(us.map((u) => u.cust)).size;
  const locRows = [
    { ref: LOT, tag: true, where: 'Almacén de recepción A-07', whereSub: 'Disponibles para montaje · muestra de 20 para laboratorio', n: null, qty: 180, action: 'Bloquear en SAP QM (stock bloqueado)', tone: 'warn' }
  ].concat(Object.keys(PRD).map((k) => {
    const f = fieldOfMon(k);
    return { ref: k, where: 'Entregados', whereSub: `${plural(nCust(f), 'destino', 'destinos')} · ${countries(f)}`, n: f.length, qty: sum(f, (u) => u.juntas), action: 'Aviso al concesionario y revisión del perfil', tone: 'warn' };
  })).concat([
    { ref: 'PRD-2609-11', where: 'En tránsito', whereSub: `${n0(transitOfMon('PRD-2609-11').length)} Meridia · Reino Unido, Francia, Alemania e Italia`, n: transitOfMon('PRD-2609-11').length, qty: sum(transitOfMon('PRD-2609-11'), (u) => u.juntas), action: 'Retener la entrega en destino', tone: 'crit' },
    { ref: 'PRD-2609-23', where: 'En tránsito', whereSub: `${n0(transitOfMon('PRD-2609-23').length)} Meridia · Italia, Reino Unido y Portugal`, n: transitOfMon('PRD-2609-23').length, qty: sum(transitOfMon('PRD-2609-23'), (u) => u.juntas), action: 'Retener la entrega en destino', tone: 'crit' },
    { ref: 'PRD-2609-23', where: 'Campa de expedición de Vallmora', whereSub: `${n0(plant.length)} Meridia · 2 con entrada de agua en ESTQ-1`, n: plant.length, qty: sum(plant, (u) => u.juntas), action: 'Retener en SAP QM y sustituir perfiles', tone: '' }
  ]);

  const flowOfMon = (k) => {
    const us = monUnits(k);
    const f = fieldOfMon(k);
    const outs = [];
    if (f.length) outs.push({ label: `${n0(f.length)} Meridia entregados`, sub: `${plural(nCust(f), 'destino', 'destinos')} · ${countries(f)}`, stage: 'SAP SD', qty: sum(f, (u) => u.juntas) });
    const tr = transitOfMon(k);
    if (tr.length) outs.push({ label: `${n0(tr.length)} Meridia en tránsito`, sub: 'Camión y barco hacia concesionarios · retener en destino', stage: 'SAP SD', qty: sum(tr, (u) => u.juntas), kind: 'stock' });
    const held = us.filter((u) => u.status === 'planta');
    if (held.length) outs.push({ label: `${n0(held.length)} Meridia retenidos en campa`, sub: 'Campa de Vallmora · entrada de agua en ESTQ-1 (2)', stage: 'SAP QM', qty: sum(held, (u) => u.juntas), kind: 'stock' });
    return {
      key: k, seg: k, unit: 'perfiles', colLabel: 'Perfiles',
      title: `Lote de producción ${k} → ${monText(k)}`,
      inLabel: `Consumido · ${k}`, inSub: `${PRD[k].line} · ${PRD[k].dates}`, inStage: 'MES', inQty: monSeals(k),
      phases: [{ title: 'Montaje de puertas, control final y túnel de agua (muestreo del 10 %) · sin mermas declaradas', date: PRD[k].test, stages: [] }],
      outs
    };
  };

  const scope = {
    headline: 'Perfil de sellado de puerta trasera PS-RD-4410 (EPDM) · Perfiles y Juntas del Mediterráneo, S.A. · 3.000 perfiles recibidos el 03/09/2026',
    previewSide: '3 lotes de producción · 1.370 vehículos',
    startNode: 'L',
    stages: [
      { id: 'prov', label: 'Proveedor', icon: 'factory' },
      { id: 'rec', label: 'Recepción', icon: 'inbox' },
      { id: 'lote', label: 'Componente', icon: 'layers' },
      { id: 'mon', label: 'Producción', icon: 'wrench' },
      { id: 'eq', label: 'Vehículos', icon: 'truck', count: UNITS.length },
      { id: 'cli', label: 'Destinos', icon: 'building' }
    ],
    nodes,
    edges,
    systems: ['SAP S/4HANA', 'MES de planta', 'PLM', 'Sistema de garantía'],
    genSub: `1 recepción · 3 lotes de producción · ${n0(UNITS.length)} vehículos · 9 destinos`,
    steps: [
      { agent: 'trace', system: 'SAP S/4HANA', action: 'Localiza el punto de partida', result: 'Perfil de sellado PS-RD-4410 · Perfiles y Juntas del Mediterráneo, S.A. · 3.000 perfiles', ms: 190, reveal: 0, mark: 'Punto de partida localizado' },
      { agent: 'trace', system: 'SAP S/4HANA', action: 'Hacia atrás: proveedor, pedido, recepción e inspección', result: 'Pedido 4500418877 · albarán PJM-AL-26-7710 (03/09) · colada EP-26-2231 · certificado 3.1 · 80 desechados por labio deformado', ms: 460, reveal: 1, mark: 'Traza hacia atrás completa' },
      { agent: 'trace', system: 'MES de planta', action: 'Consumos del lote en órdenes de producción', result: `PRD-2609-04 (${n0(monSeals('PRD-2609-04'))} perfiles), PRD-2609-11 (${n0(monSeals('PRD-2609-11'))}) y PRD-2609-23 (${n0(monSeals('PRD-2609-23'))})`, ms: 620, reveal: 2, mark: 'Lotes de producción identificados' },
      { agent: 'trace', system: 'PLM', action: 'Configuración as-built: dónde se monta el perfil', result: 'Meridia: 2 perfiles por vehículo (puertas traseras izquierda y derecha)', ms: 380, reveal: 2 },
      { agent: 'trace', system: 'SAP S/4HANA', action: 'VIN de los vehículos montados con el lote', result: `${n0(UNITS.length)} Meridia: ${n0(field.length)} entregados, ${n0(transit.length)} en tránsito y ${n0(plant.length)} en la campa de Vallmora`, ms: 540, reveal: 3, mark: 'Vehículos localizados por VIN' },
      { agent: 'trace', system: 'MES de planta', action: 'Túnel de agua de los vehículos del lote que siguen en planta', result: '28/09 en ESTQ-1: entrada de agua en VSLCXXWPDC9A05412 y VSLCXXWPDC9A05419; el resto de la muestra conforme', ms: 360, tone: 'warn', reveal: 3 },
      { agent: 'trace', system: 'SAP S/4HANA', action: 'Entregas, destinos y transportes en curso', result: `${n0(field.length)} entregados en 9 destinos de 6 países · ${n0(transit.length)} en tránsito hacia 5 destinos`, ms: 590, tone: 'warn', reveal: 4 },
      { agent: 'trace', system: 'Sistema de garantía', action: 'Base de vehículos: concesionario final, contrato y contacto', result: `${n0(field.length)} vehículos en 9 destinos · ${Object.keys(CUSTOMERS).filter((k) => CUSTOMERS[k].contract).length} con contrato de calidad · 1 reclamación abierta (REC-2026-0214)`, ms: 480, reveal: 5, mark: 'Destinos y concesionarios identificados' },
      { agent: 'bal', system: 'SAP S/4HANA', action: 'Existencias, rechazos y consumos del lote', result: '180 perfiles en A-07 (sin bloquear) · 80 desechados · 2.740 consumidos en 3 órdenes de producción', ms: 420 },
      { agent: 'bal', system: 'Agentic Platform', action: 'Cuadre del lote: recibido frente a montado, desechado y en almacén', result: `Conciliado 100,0 % · 0 perfiles sin justificar · ${n0(UNITS.length)} de ${n0(UNITS.length)} vehículos localizados`, ms: 95, tone: 'ok', mark: 'Cuadre del lote cerrado' },
      { agent: 'rec', system: 'Sistema de garantía', action: 'Abre la campaña de servicio CS-2026-07 con una orden de revisión por vehículo', result: `Campaña CS-2026-07 en borrador · ${n0(field.length + transit.length)} órdenes de revisión sin liberar`, ms: 360 },
      { agent: 'rec', system: 'Outlook', action: 'Prepara los avisos sin enviar', result: '10 avisos (9 destinos en español, portugués, francés, italiano, alemán e inglés, y el proveedor) pendientes de aprobación', ms: 720, mark: 'Registro y avisos preparados' }
    ],
    located: { label: 'Vehículos localizados', value: `${n0(UNITS.length)} de ${n0(UNITS.length)}`, sub: `${n0(field.length)} entregados · ${n0(transit.length)} en tránsito · ${n0(plant.length)} en campa · 180 perfiles en almacén`, icon: 'truck', short: `${n0(UNITS.length)} de ${n0(UNITS.length)} vehículos localizados (${n0(field.length)} entregados en 9 destinos, ${n0(transit.length)} en tránsito y ${n0(plant.length)} en la campa) y 180 perfiles en almacén` },
    kpiNotify: { label: 'Destinos a notificar', value: 9, sub: `${n0(transit.length)} vehículos en tránsito a retener` },
    balance: {
      title: 'Cuadre del lote',
      kpiLabel: 'Cuadre del lote conciliado',
      sub: 'Perfiles del lote de la recepción al vehículo · consumos en el MES, existencias y rechazos en SAP',
      head: 'Lote de componente',
      headSide: '1 recepción · 3 lotes de producción',
      labels: { in: 'Recibido', losses: 'Desechado en inspección', out: 'Montado en vehículos', stock: 'En almacén' },
      detailTitle: 'Detalle por flujo',
      criterio: 'Criterio: la diferencia sin justificar se muestra tal cual, no se reparte. Cada consumo cita la orden de producción que lo declara en el MES; cada vehículo, su VIN en SAP.',
      reportText: 'Consumos declarados en el MES por orden de producción; existencias y rechazos en SAP S/4HANA (QM); VIN y entregas en SAP SD; base de vehículos en el sistema de garantía.',
      flows: [
        {
          key: 'REC', seg: 'Recepción', main: true, unit: 'perfiles', colLabel: 'Perfiles',
          title: `Recepción EM 5000931288 → lote ${LOT}`,
          inLabel: 'Recibido · EM 5000931288', inSub: '03/09/2026 08:40 · Perfiles y Juntas del Mediterráneo, S.A. · pedido 4500418877', inStage: 'SAP MM', inQty: 3000,
          phases: [{ title: 'Inspección de recepción (SAP QM, muestreo ISO 2859-1 nivel II, 80 perfiles)', date: '2026-09-03', stages: [['QM-REC', 'Labio deformado (desechados)', 80]] }],
          outs: [
            { label: 'Consumo en PRD-2609-04', sub: monText('PRD-2609-04'), stage: 'MES', qty: monSeals('PRD-2609-04') },
            { label: 'Consumo en PRD-2609-11', sub: monText('PRD-2609-11'), stage: 'MES', qty: monSeals('PRD-2609-11') },
            { label: 'Consumo en PRD-2609-23', sub: monText('PRD-2609-23'), stage: 'MES', qty: monSeals('PRD-2609-23') },
            { label: 'Existencias en almacén A-07', sub: 'Disponibles para montaje (sin bloquear)', stage: 'SAP WM', qty: 180, kind: 'stock' }
          ]
        },
        flowOfMon('PRD-2609-04'),
        flowOfMon('PRD-2609-11'),
        flowOfMon('PRD-2609-23')
      ],
      product: {
        title: 'Vehículos montados con el lote',
        side: `${n0(UNITS.length)} vehículos · ${n0(field.length)} entregados · ${n0(transit.length)} en tránsito · ${n0(plant.length)} en campa`,
        cols: [
          { label: 'Lote de producción', key: 'lot', mono: true, sub: 'product' },
          { label: 'Montados', key: 'made', num: true, sub: 'madeSub' },
          { label: 'Entregados', key: 'field', num: true, sub: 'fieldSub' },
          { label: 'En tránsito o campa', key: 'plant', num: true, sub: 'plantSub' },
          { label: 'Diferencia', key: 'diff', num: true },
          { label: 'Localizado', key: 'located', num: true, ok: true }
        ],
        rows: monRows
      }
    },
    units: {
      title: 'Vehículos y VIN',
      sub: `${n0(UNITS.length)} vehículos · 2.740 perfiles montados · SAP S/4HANA y sistema de garantía`,
      icon: 'truck',
      csvLabel: 'VIN (CSV)',
      csvName: 'vin-campana-ps-2609-044',
      byLoc: { label: 'Por ubicación', refLabel: 'Lote', whereLabel: 'Ubicación', nLabel: 'Vehículos', qtyLabel: 'Perfiles', actionLabel: 'Acción en una campaña real', rows: locRows },
      list: {
        label: 'VIN',
        cols: [
          { label: 'VIN', key: 'serial', mono: true, sub: 'model' },
          { label: 'Lote de producción', key: 'mon', sub: 'monDate' },
          { label: 'Perfiles', key: 'juntas', num: true },
          { label: 'Destino', key: 'cliente', sub: 'pais' },
          { label: 'Ubicación', key: 'place' },
          { label: 'Entrega', key: 'entrega', sub: 'ship' },
          { label: 'Estado', key: 'estado', chip: true },
          { label: 'Acción en una campaña real', key: 'accion' }
        ],
        rows: unitRows
      }
    },
    customers: {
      title: 'Destinos a notificar',
      sub: `9 destinos con ${n0(field.length)} vehículos entregados · proveedor del lote · ${n0(transit.length)} vehículos en tránsito a retener`,
      items,
      holdsTitle: 'Acciones en planta',
      holds: [
        { icon: 'truck', tone: 'crit', title: `Retener los ${n0(plant.length)} vehículos de la campa de Vallmora`, meta: ['hoy', '120 Meridia · PRD-2609-23', 'incluye 05412 y 05419'], body: 'En una campaña real, el jefe de expedición no carga los vehículos: se sustituyen sus perfiles por un lote verificado y se repite el túnel de agua antes de expedirlos.' },
        { icon: 'lock', tone: 'warn', title: 'Bloquear los 180 perfiles de A-07 antes del montaje de las 14:00', meta: ['hoy', `lote ${LOT}`, 'SAP QM'], body: 'Siguen disponibles para montaje: en una campaña real se bloquean en SAP QM y se separa una muestra de 20 para el laboratorio. VIN en la pestaña «VIN» y en el CSV.' }
      ]
    },
    approval: {
      titlePrefix: 'Campaña de servicio y avisos del simulacro',
      scope: [
        { label: 'Destinos con vehículos entregados', value: `9 destinos · ${n0(field.length)} Meridia`, status: 'pending', chip: '9' },
        { label: 'Vehículos en tránsito a retener', value: `${n0(transit.length)} Meridia hacia 5 destinos` },
        { label: 'Vehículos y perfiles en planta que se retendrían', value: `${n0(plant.length)} Meridia (2 con entrada de agua) · 180 perfiles en A-07`, status: 'evaluate', chip: 'Sin retención en simulacro' },
        { label: 'Coste estimado de la campaña', value: '≈ 38.400 € de inspección y recambio, frente a ≈ 320.000 € de reclamaciones si se espera' },
        { label: 'Proveedor', value: 'Perfiles y Juntas del Mediterráneo, S.A. · reclamación G8D (colada EP-26-2231)' }
      ],
      effects: [
        'Outlook: 10 avisos guardados como borrador con la marca SIMULACRO (6 idiomas); no se envía nada',
        `Sistema de garantía: campaña CS-2026-07 y ${n0(field.length + transit.length)} órdenes de revisión en borrador, sin liberar`,
        'SAP QM: sin cambios; en un simulacro no se retiene stock ni vehículos',
        'Registro {code} aprobado con los tiempos de cada actividad'
      ]
    },
    report: {
      objeto: 'Simulacro de campaña de servicio con punto de partida en {label}. Se comprueba la trazabilidad hacia atrás (proveedor, pedido, recepción e inspección) y hacia delante (lotes de producción, VIN, entregas, destinos y concesionarios), con el cuadre de perfiles del lote.',
      noAction: 'El ejercicio no retiene existencias, no libera órdenes de revisión y no envía avisos.',
      results: [
        `9 destinos con vehículos entregados en 6 países (${n0(field.length)} Meridia) y ${n0(transit.length)} vehículos en tránsito que se retendrían en destino.`,
        'Dos vehículos del lote en la campa tienen entrada de agua en el túnel del 28/09: mismo perfil que el vehículo reclamado (REC-2026-0214).',
        'El proveedor Perfiles y Juntas del Mediterráneo recibiría una reclamación G8D sobre su colada EP-26-2231.',
        'Coste estimado de contener ≈ 38.400 € frente a ≈ 320.000 € si se esperan las reclamaciones de los vehículos entregados.'
      ],
      back: {
        cols: [{ label: 'Etapa', key: 'etapa' }, { label: 'Referencia', key: 'ref', mono: true }, { label: 'Fecha', key: 'fecha' }, { label: 'Detalle', key: 'det' }],
        rows: [
          { etapa: 'Proveedor', ref: 'PRV-20318', fecha: 'Homologado 2018', det: 'Perfiles y Juntas del Mediterráneo, S.A. · Silla (Valencia) · última auditoría de proceso el 18/03/2026' },
          { etapa: 'Colada del proveedor', ref: 'EP-26-2231', fecha: '27/08/2026', det: 'EPDM 65 Shore A · certificado de material 3.1' },
          { etapa: 'Pedido', ref: '4500418877', fecha: '24/08/2026', det: '3.000 perfiles PS-RD-4410' },
          { etapa: 'Recepción', ref: 'EM 5000931288', fecha: '03/09/2026 08:40', det: 'Albarán PJM-AL-26-7710 · 30 cajas' },
          { etapa: 'Inspección', ref: '010000612044', fecha: '03/09/2026 11:15', det: 'Muestreo ISO 2859-1 nivel II (80 perfiles): dimensiones conformes, 3 en el límite de dureza · 80 desechados por labio deformado' },
          { etapa: 'Lote', ref: LOT, fecha: '04/09/2026', det: '2.920 perfiles liberados a A-07' }
        ]
      },
      fwd: {
        cols: [{ label: 'Lote de producción', key: 'mon', mono: true }, { label: 'VIN', key: 'serial', mono: true }, { label: 'Destino', key: 'cliente' }, { label: 'Ubicación', key: 'place' }, { label: 'Entrega', key: 'entrega' }, { label: 'Estado', key: 'estado' }],
        rows: unitRows
      },
      conclusion: 'Conclusión: la información necesaria para una campaña de servicio se obtiene completa y el lote cuadra perfil a perfil. Acciones de mejora propuestas: verificar los contactos de los concesionarios finales y añadir el lote del componente a la ficha digital del vehículo.',
      note: 'Simulacro: no se ha retenido stock en SAP QM, no se ha liberado ninguna orden de revisión y no se ha enviado ningún aviso. Datos sintéticos de demostración.'
    },
    audit: { back: 'proveedor Perfiles y Juntas del Mediterráneo · colada EP-26-2231 · recepción EM 5000931288', fwd: `${n0(UNITS.length)} vehículos · 3 lotes de producción · 9 destinos · ${n0(transit.length)} vehículos en tránsito` },
    say: [
      `Lo accionable: los ${n0(plant.length)} vehículos de la campa y los ${n0(transit.length)} en tránsito se retendrían, y los 180 perfiles del almacén se bloquearían.`,
      'Los avisos se preparan en el idioma de cada destino (español, portugués, francés, italiano, alemán e inglés), con los VIN y el concesionario, y la reclamación G8D al proveedor. En un simulacro no se envía nada. Decide Calidad.'
    ]
  };

  agenticPack('automocion', {
    retirada: {
      title: 'Simulacro de campaña de servicio',
      nav: 'Simulacro de trazabilidad',
      section: 'Calidad',
      desc: 'Ejercicio de trazabilidad para campañas de servicio: genealogía hacia atrás y hacia delante, del lote de componente al VIN y al concesionario, cuadre del lote y destinos a notificar, a partir de un lote de componente o de un VIN.',
      place: 'Planta de Vallmora',
      approver: 'Ingeniero de Calidad',
      regPrefix: 'SR-2026-',
      agents: { trace: 'Trazabilidad', bal: 'Cuadre del lote', rec: 'Campaña y avisos' },
      targetText: 'Objetivo ilustrativo: 4 h',
      todayEstimate: '2–6 h',
      timerRef: 'Objetivo demo: 4 h',
      packLabel: 'Descargar paquete de la campaña',
      setup: { title: 'Punto de partida', sub: 'Un lote de componente o el VIN de un vehículo' },
      modes: {
        lote: { label: 'Lote de componente', noun: 'el lote', field: 'Código de lote de componente', icon: 'layers', format: 'PS-2609-044', where: 'SAP S/4HANA' },
        serie: { label: 'VIN', noun: 'el VIN', field: 'VIN del vehículo', icon: 'hash', format: 'VSLCXXWPDC9A04127', where: 'SAP S/4HANA y sistema de garantía' }
      },
      entries: [
        { mode: 'lote', code: LOT, scope: 'jnt', label: `Lote ${LOT}`, option: 'Perfil de sellado PS-RD-4410 · Perfiles y Juntas del Mediterráneo' },
        { mode: 'serie', code: CLAIM, scope: 'jnt', label: `VIN ${CLAIM}`, option: 'Meridia PHEV · Autolevante (Murcia)', headline: `Meridia de la reclamación REC-2026-0214 · perfiles del lote ${LOT} → se traza el lote completo`, startNode: 'E1', startResult: `Meridia entregada el 14/09/2026 (Autolevante, Murcia) · perfiles del lote ${LOT} → se traza el lote completo` }
      ],
      examples: [
        { mode: 'lote', code: LOT, label: `Lote ${LOT}` },
        { mode: 'serie', code: CLAIM, label: `VIN ${CLAIM}` }
      ],
      reference: {
        title: 'Referencia de auditoría',
        sub: 'Objetivo del ejercicio; Calidad confirma los requisitos de su certificación y de sus clientes',
        items: [
          ['IATF 16949', 'Apartado 8.5.2: identificación y trazabilidad. Objetivo ilustrativo del ejercicio: del lote de componente al concesionario en 4 horas.'],
          ['Homologación', 'Reglamento (UE) 2018/858: si se detecta un riesgo grave en vehículos ya comercializados, el fabricante adopta medidas correctoras y lo comunica a la autoridad de homologación.'],
          ['Cliente OEM', 'Campañas de servicio con trazabilidad por VIN y G8D con el proveedor (PR-POS-005 y PR-CAL-008). Calidad valida el protocolo aplicable.']
        ],
        note: 'Un simulacro no retiene stock, no libera órdenes de revisión ni envía avisos: se mide si la información se obtiene completa, cuadra y a tiempo.'
      },
      legend: { planned: 'En tránsito: retener en destino', click: 'Pulsa el lote para ver su traza completa' },
      notice: { title: 'Simulacro de campaña de servicio' },
      approval: { policy: 'PR-POS-005 · lanzar una campaña de servicio o retener vehículos requiere la aprobación de Calidad', approveLabel: 'Aprobar y cerrar simulacro', rejectPlaceholder: 'Por ejemplo: falta confirmar el contacto del concesionario de un importador' },
      clock: { title: 'Cronómetro frente a auditoría', sub: 'Tiempos de la simulación; no son medidas de rendimiento de los sistemas' },
      report: { subtitle: 'Registro del ejercicio de trazabilidad y campaña de servicio · IATF 16949 · PR-POS-005' },
      compare: {
        rows: [
          { k: 'Personas implicadas', today: '3–4: Calidad, Calidad de cliente, Producción y Logística', agentic: '1: {approver} revisa y aprueba' },
          { k: 'Sistemas consultados', today: '5–6 abiertos a mano: SAP, MES, PLM, sistema de garantía, hojas de cálculo y correo', agentic: '5 conectores consultados por los agentes: SAP S/4HANA, MES de planta, PLM, sistema de garantía y Outlook' },
          { k: 'Pasos', today: '15–20 consultas, cruces por VIN y cálculos manuales', agentic: '{steps} pasos automáticos y 1 aprobación' },
          { k: 'Cuadre del lote', today: 'Hoja de cálculo con consumos, existencias y rechazos', agentic: 'Calculado por orden de producción: {reconciled} conciliado' }
        ]
      },
      presenter: {
        idle: [
          'Simulacro de campaña de servicio con trazabilidad y cuadre del lote; en el piloto Calidad confirma el protocolo y medimos el tiempo real.',
          'Se elige el punto de partida: el lote de perfiles PS-2609-044 o el VIN de la Meridia que perdía agua.',
          'Agentic Platform recorre SAP, el MES, PLM y el sistema de garantía hacia atrás hasta el proveedor y hacia delante hasta cada VIN y concesionario, y cuadra el lote perfil a perfil.'
        ],
        nextIdle: 'Pulsar «Iniciar simulacro» con el lote PS-2609-044 (o elegir «VIN VSLCXXWPDC9A04127»).',
        nextRun: 'Pulsar «Ver aviso» de un destino de Alemania o Italia y después «Aprobar y cerrar simulacro».',
        nextDone: '«Descargar paquete de la campaña»: CSV de VIN y registro imprimible. Después, «Cuestionario de cliente» (flecha derecha).'
      },
      scopes: { jnt: scope }
    }
  });
})();
