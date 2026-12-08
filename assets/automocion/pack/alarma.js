/* Levante Motor Valencia · alarma con aprobación: suciedad en acabado de la cabina CP-ACB-2 detectada por visión artificial.
 * Planta ficticia a efectos de la demo; datos sintéticos de demostración (MFM). Las funciones reciben el contexto H de la escena
 * (W workflow, C condición evaluada, sc alcance vigente, ids generados al aprobar, fmt, fv, pl…). */
(function () {
  'use strict';

  const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

  /* Carrocerías con suciedad (motas) en CP-ACB-2 (visión artificial VIS-PIN-03), media de una lectura cada 4 min, de 03:20 a 05:52. */
  const V = [];
  for (let m = 3 * 60 + 20; m <= 5 * 60 + 52; m += 4) {
    let v;
    if (m < 220) v = 2.1 + [0, 0.2, -0.1, 0.4, 1.0][Math.floor((m - 200) / 4) % 5];
    else if (m <= 272) v = 4.4 + (m - 220) * 0.05;
    else if (m <= 336) v = 7.0 + (m - 272) * 0.06875;
    else v = 11.4 - (m - 336) * 0.1;
    V.push({ time: hhmm(m), value: +v.toFixed(1) });
  }
  const PEAK = V.reduce((a, b) => (b.value > a.value ? b : a));

  /* 38 carrocerías de la ventana 03:40–05:52 (n.º 39–76 de la secuencia SEC-4412), por lote de buffer. */
  const CONT = [
    { id: 'SEC-4412-L1', from: 39, to: 47, start: 3 * 60 + 40, loc: 'Almacén de carrocerías pintadas BUF-P · carril 14' },
    { id: 'SEC-4412-L2', from: 48, to: 57, start: 4 * 60 + 8, loc: 'BUF-P · carril 15' },
    { id: 'SEC-4412-L3', from: 58, to: 67, start: 4 * 60 + 52, loc: 'Estación de inspección final de pintura IN-2' },
    { id: 'SEC-4412-L4', from: 68, to: 76, start: 5 * 60 + 24, loc: 'Salida de CP-ACB-2' }
  ];
  const UNITS = [];
  CONT.forEach((c) => {
    for (let n = c.from; n <= c.to; n += 1) {
      UNITS.push({ item: c.id, serial: `KG-4412-${String(n).padStart(3, '0')}`, n, time: hhmm(c.start + (n - c.from) * 3 + 2), loc: c.loc, of: 'SEC-4412' });
    }
  });

  const COST = 1480; /* coste estándar de repintado de una carrocería (€) */
  const ROLE = {
    maintenance: 'Responsable de Mantenimiento y Automatización', quality: 'Ingeniero de Calidad', quality_shift: 'Técnico de Calidad de turno',
    production: 'Jefe de Producción de Pintura', decider: 'Responsable de Calidad de planta'
  };
  const TEAMS = 'Calidad · Planta de Vallmora';

  agenticPack('automocion', {
    alarma: {
      nav: 'Alarma CP-ACB-2',
      title: 'Alarma CP-ACB-2 en ejecución',
      icon: 'eye',
      page_title: 'Cabina CP-ACB-2 · suciedad en acabado',
      alarm_id: 'ALM-PIN-0550',
      alarm_time: '05:50',
      source_system: 'Visión artificial',
      asset: 'CP-ACB-2',
      location: 'Planta de Vallmora · Pintura · cabina de acabado',
      excursion_noun: 'desviación',
      workflow_topic: 'vigilancia de la suciedad en pintura',
      policy_ref: 'PR-PIN-012',
      procedures: 'PR-PIN-012 · PR-CAL-004 · PR-CAL-008',
      decider_short: 'Producción de Pintura',
      approval_node: 'Aprobación de Producción de Pintura',
      measure: { short: 'carrocerías con suciedad', col: 'Carrocerías con motas', unit: '%', dec: 1, icon: 'eye' },
      setpoint: 2.1,
      setpoint_label: 'línea base',
      limit: 4.0,
      critical: 7.0,
      min_minutes: 30,
      interval_min: 4,
      series: V,
      peak: PEAK.value,
      peak_time: PEAK.time,
      current: 9.8,
      current_time: '05:52',
      current_note: 'cabina sin carrocerías nuevas desde las 05:52 (vaciado de línea)',
      chart: {
        title: 'Cabina CP-ACB-2 · suciedad en acabado',
        sub: 'Línea base 2,1 % · última lectura 9,8 % (05:52), cabina vaciándose',
        tab: 'Suciedad',
        series_label: 'Carrocerías con motas (VIS-PIN-03)',
        yTicks: [0, 3, 6, 9, 12],
        xTicks: ['03:30', '04:00', '04:30', '05:00', '05:30']
      },
      event_kv: [
        ['Cabina', 'CP-ACB-2 · acabado bicapa con 8 robots de aplicación · nave de pintura'],
        ['Sensor', 'VIS-PIN-03 · túnel de visión artificial con 24 cámaras · lectura cada 4 min'],
        ['Secuencia en cabina', 'Carrocería Meridia gris metalizado · secuencia SEC-4412 (120 carrocerías)'],
        ['Equipos', 'Filtro de techo FT-ACB-2 con presión diferencial mínima de 180 Pa · ionización de carrocería']
      ],
      events: [
        { time: '03:15', text: 'La presión diferencial del filtro de techo baja de 180 Pa y no se recupera', equipment: 'FT-ACB-2', tone: 'warn' },
        { time: '03:40', end: '05:52', text: 'Aviso de nivel 1 de visión artificial: más del 4,0 % de carrocerías con motas; la cabina sigue pintando', ref: 'AV-PIN-0340', tone: 'warn', band: '38 carrocerías con suciedad alta', bandTone: 'warn' },
        { time: '03:44', text: 'El operario de noche reconoce el aviso en el panel de la cabina y continúa la secuencia', equipment: 'Panel CP-ACB-2', tone: 'warn' },
        { time: '04:32', text: 'La tasa supera el 7,0 %, el límite de retención de PR-PIN-012', tone: 'crit', ref: 'PR-PIN-012' },
        { time: '04:50', end: '05:52', text: 'Presión diferencial del filtro de techo en 142 Pa, por debajo del mínimo de 180 Pa', equipment: 'FT-ACB-2', tone: 'warn', band: 'Filtro de techo < 180 Pa' },
        { time: '05:36', text: 'Pico de 11,4 % de carrocerías con motas; el mapa de defectos las concentra en capó y techo', equipment: 'VIS-PIN-03', tone: 'crit' },
        { time: '05:50', text: 'Alarma ALM-PIN-0550: más de 80 min seguidos por encima del 7,0 %', ref: 'ALM-PIN-0550', tone: 'crit' },
        { time: '05:52', text: 'El operario detiene la entrada de carrocerías a CP-ACB-2; la cabina se vacía', equipment: 'CP-ACB-2', tone: 'ok' }
      ],
      probable_cause: 'Filtro de techo saturado con pérdida de presión diferencial: la presión cae a 142 Pa (mínimo 180 Pa) desde las 03:15 y el mapa de defectos concentra las motas en capó y techo, que es donde llega el flujo laminar. El cambio de color de la 01:10 pudo dejar residuos en las pistolas, pero la limpieza de las 04:10 no bajó la tasa. A confirmar por Mantenimiento con la medida de presión, el estado del medio filtrante y el control de ionización.',
      backup: { id: 'wf-suciedad-respaldo', name: 'Suciedad anómala en cabinas de pintura', version: 'v1', threshold: 4.0, minutes: 30, critical: 7.0, approver: ROLE.production },
      untouched: 'SAP QM, GMAO, el MES ni Teams',
      apply_systems: 'SAP QM, el MES, el GMAO, la secuenciación y Teams',
      llm_cost_usd: 0.05,
      ids: [
        { key: 'blq', prefix: 'QM-2026-', start: 4471, label: 'Bloqueo de calidad' },
        { key: 'ot', prefix: 'OT-2026-', start: 52880, label: 'Orden de trabajo' },
        { key: 'nc', prefix: 'NC-2026-', start: 415, label: 'No conformidad' }
      ],
      block_id_key: 'blq',
      proposer: 'cal',
      lanes: [
        { id: 'mon', name: 'Monitor de visión', short: 'Visión', icon: 'eye', systems: ['Visión artificial'], idle: 'Confirma la desviación con las lecturas de las cámaras', gsub: 'confirma la desviación', gsys: ['Visión artificial'] },
        { id: 'traz', name: 'Trazabilidad de carrocerías', short: 'Trazabilidad', icon: 'git-branch', systems: ['MES de planta', 'SAP S/4HANA'], idle: 'Localiza carrocerías, secuencia y órdenes', gsub: 'carrocerías, secuencia y órdenes', gsys: ['MES', 'SAP'] },
        { id: 'cal', phase: 2, name: 'Calidad', icon: 'lock', systems: ['SAP QM', 'MES de planta'], idle: 'Prepara la retención y pide la aprobación', gsub: 'retención QM, inspección y G8D', gsys: ['SAP QM', 'MES'] },
        { id: 'man', phase: 2, name: 'Mantenimiento', icon: 'wrench', systems: ['GMAO', 'Microsoft Teams'], idle: 'Abre la OT del filtro y avisa al técnico', gsub: 'OT, bloqueo de energía y aviso', gsys: ['GMAO', 'Teams'] },
        { id: 'pla', phase: 2, name: 'Secuenciación JIT', icon: 'calendar', systems: ['SAP S/4HANA', 'MES de planta'], idle: 'Pasa la secuencia a otra cabina', gsub: 'pasa la secuencia a CP-ACB-1', gsys: ['SAP', 'MES'] }
      ],
      steps: {
        p1: (H) => {
          const a = H.all;
          return [
            { lane: 'mon', system: 'Visión artificial', verb: 'Consultando', action: 'Lee VIS-PIN-03 de 03:20 a 05:52, una lectura cada 4 min', result: `${V.length} lecturas, sin huecos · última 9,8 % (05:52), cabina vaciándose desde las 05:52`, ms: 1850, set: { volume: `${V.length} lecturas de visión` } },
            { lane: 'mon', system: 'Agentic Platform', eval: true, ms: 90 },
            { lane: 'mon', system: 'Visión artificial', verb: 'Consultando', action: 'Cruza la desviación con el mapa de defectos y la presión del filtro de techo', result: 'Motas concentradas en capó y techo y presión diferencial en 142 Pa desde las 03:15: hipótesis para Mantenimiento', tone: 'warn', ms: 1400, set: { volume: `${V.length} lecturas · mapa de defectos · presión`, result: `Desviación confirmada: ${H.C.above} min por encima · pico ${PEAK.value.toString().replace('.', ',')} %` } },
            { lane: 'traz', system: 'MES de planta', verb: 'Consultando', action: `Lista las carrocerías pintadas en CP-ACB-2 entre ${H.C.start} y ${H.C.end}`, result: `${a.count} carrocerías con n.º de bastidor en ${a.items.length} lotes de buffer`, ms: 2100, set: { volume: `${a.count} carrocerías` } },
            { lane: 'traz', system: 'SAP S/4HANA', verb: 'Consultando', action: 'Resuelve secuencia, orden y material de cada carrocería', result: `Secuencia SEC-4412 · ${H.fmt.eur(a.value)} a coste estándar de repintado`, ms: 2400, set: { volume: `${a.count} carrocerías · 1 secuencia` }, reveal: 'lots' },
            { lane: 'traz', system: 'MES de planta', verb: 'Consultando', action: 'Busca carrocerías de la misma secuencia fuera de la ventana de la desviación', result: `${a.elseTotal} carrocerías pintadas antes de las 03:40 en BUF-P y repaso, a evaluar · ${H.goneTotal} ya entraron en montaje antes de la alarma`, ms: 1700, reveal: 'map' },
            { lane: 'traz', system: 'SAP S/4HANA', verb: 'Consultando', action: 'Consulta las secuencias de montaje que consumen esas carrocerías', result: `${a.holds.length} secuencias de montaje; la primera, ${H.first.id}, a las ${H.first.time} en la ${H.first.where.toLowerCase()}`, tone: 'warn', ms: 2200, set: { volume: `${a.count} carrocerías · ${a.holds.length} secuencias`, result: `Primera operación afectada a las ${H.first.time}` }, milestone: 'traz', audit: { action: 'Carrocerías y secuencias identificadas', detail: `${a.count} carrocerías de SEC-4412 en ${a.items.length} lotes de buffer · ${a.holds.length} secuencias de montaje siguientes · ${a.elseTotal} carrocerías de la misma secuencia a evaluar` } },
            { lane: 'cal', node: 'apr', system: 'Procedimientos', verb: 'Analizando', action: 'Aplica PR-PIN-012 y PR-CAL-004 a esta desviación', result: 'Retener las carrocerías de la ventana e inspeccionarlas al 100 %; cambiar el filtro de techo; solo Calidad libera', ms: 1300 },
            { lane: 'cal', node: 'apr', system: 'Modelo de lenguaje', verb: 'Redactando', action: 'Redacta la propuesta y su motivo con las evidencias', result: `Propuesta: retener ${a.count} carrocerías, ${a.holds.length} secuencias de montaje, OT del filtro y pasar la secuencia SEC-4412 a CP-ACB-1`, ms: 6800, set: { volume: `${a.count} carrocerías · ${a.holds.length} secuencias` } },
            { lane: 'cal', node: 'apr', system: 'Agentic Platform', verb: 'Evaluando', action: `Pide la aprobación de ${H.W.approver} antes de escribir en SAP QM, el GMAO y la secuenciación`, result: 'Esperando la decisión de Producción de Pintura', tone: 'warn', ms: 60, wait: 1500, set: { result: 'Propuesta enviada a Producción de Pintura' }, milestone: 'prop', audit: { action: 'Propuesta de retención y parada enviada a aprobación', detail: `${a.count} carrocerías en ${a.items.length} lotes de buffer · OT del filtro · secuencia SEC-4412 a CP-ACB-1 · aprueba ${H.W.approver}` } }
          ];
        },
        p2: (H) => {
          const sc = H.sc;
          const ids = H.ids;
          return [
            { lane: 'cal', system: 'SAP QM', verb: 'Aplicando', action: `Registra la retención de calidad de ${sc.count} carrocerías de la secuencia SEC-4412`, result: `${ids.blq} · ${sc.count} bastidores en estado «bloqueado»`, tone: 'ok', ms: 2300, milestone: 'blq', audit: { action: 'Retención de calidad aplicada', detail: `${ids.blq} · SAP QM · ${sc.count} carrocerías en ${sc.items.length} lotes de buffer` } },
            { lane: 'cal', system: 'MES de planta', verb: 'Aplicando', action: `Retiene ${sc.holds.length} secuencias de montaje y crea la inspección 100 % en IN-2`, result: `${sc.holds.map((h) => h.id).join(', ')} retenidas · plan de inspección de ${sc.count} carrocerías`, tone: 'ok', ms: 2000, set: { result: `${ids.blq} aplicado · ${sc.holds.length} secuencias retenidas` }, milestone: 'mes', audit: { action: 'Carrocerías retenidas en el MES', detail: `MES de planta · ${sc.count} carrocerías · ${sc.holds.map((h) => h.id).join(', ')} · inspección 100 % en IN-2` } },
            { lane: 'man', system: 'GMAO', verb: 'Aplicando', action: 'Abre la OT correctiva del filtro de techo de CP-ACB-2 con prioridad 1', result: `${ids.ot} · bloqueo de energía (PR-SEG-002), cambio del filtro FT-ACB-2, medida de presión y control de ionización`, tone: 'ok', ms: 1900, set: { volume: '1 OT de prioridad 1' }, milestone: 'ot', audit: { action: 'Orden de trabajo abierta', detail: `${ids.ot} · GMAO · filtro de techo de CP-ACB-2 · prioridad 1` } },
            { lane: 'pla', system: 'SAP S/4HANA', verb: 'Aplicando', action: 'Reasigna la secuencia SEC-4412 (44 carrocerías pendientes) a CP-ACB-1, mismo programa de robots y color', result: 'SEC-4412: 44 carrocerías pendientes pasan a CP-ACB-1 desde las 07:30', tone: 'ok', ms: 2100, set: { volume: '1 secuencia reasignada' }, milestone: 'pp', audit: { action: 'Secuencia de pintura reasignada', detail: 'SAP · SEC-4412 · de CP-ACB-2 a CP-ACB-1 desde las 07:30' } },
            { lane: 'pla', system: 'MES de planta', verb: 'Aplicando', action: 'Reordena el abastecimiento JIT del montaje de las 08:00 con carrocerías de la secuencia SEC-4409', result: 'Montaje de la línea 2 de las 08:00 sin retraso · 22 carrocerías de BUF-P conformes', tone: 'ok', ms: 1700, set: { volume: '1 secuencia reasignada · 1 montaje reordenado', result: 'SEC-4412 en CP-ACB-1 · montaje sin retraso' } },
            { lane: 'cal', system: 'SAP QM', verb: 'Aplicando', action: 'Abre la no conformidad con las curvas, el mapa de defectos y los bastidores', result: `${ids.nc} abierta (PR-CAL-004)`, tone: 'ok', ms: 1800, set: { volume: '1 no conformidad' }, milestone: 'nc', audit: { action: 'No conformidad abierta', detail: `${ids.nc} · SAP QM · carrocerías pintadas con suciedad excesiva en CP-ACB-2` } },
            { lane: 'cal', system: 'Modelo de lenguaje', verb: 'Redactando', action: 'Redacta el borrador del G8D (D0–D8) con responsables por rol', result: 'Borrador de G8D listo para la revisión de Calidad', ms: 7600, set: { volume: '1 no conformidad · G8D en borrador' }, milestone: 'd8', audit: { action: 'Borrador de G8D redactado', detail: `${ids.nc} · D0–D8 · pendiente de revisión de Calidad` } },
            { lane: 'man', system: 'Microsoft Teams', verb: 'Enviando', action: `Avisa al técnico de mantenimiento de pintura de guardia, a ${ROLE.production} y a ${ROLE.quality}`, result: `Aviso publicado en el canal «${TEAMS}»`, tone: 'ok', ms: 900, wait: 1600, set: { volume: '1 OT · 1 aviso', result: `${ids.ot} abierta · equipo avisado` }, milestone: 'teams', audit: { action: 'Aviso enviado por Microsoft Teams', detail: `Técnico de guardia, ${ROLE.production} y ${ROLE.quality} · canal «${TEAMS}»` } }
          ];
        }
      },
      kpis: (H, held) => [
        { label: 'Carrocerías pintadas durante la desviación', value: H.all.count, sub: `${H.all.items.length} lotes de buffer · secuencia SEC-4412 · ${H.fmt.eur(H.all.value)} a coste de repintado`, icon: 'box' },
        { label: 'Primera operación afectada', value: H.first.time, sub: `${H.first.id} · ${H.first.where} · ${H.pl(H.holdCount(H.all, H.first))}${held ? ' · retenida' : ''}`, icon: 'calendar' }
      ],
      scope: {
        icon: 'box',
        unit: ['carrocería', 'carrocerías'],
        item_noun: ['lote de buffer', 'lotes de buffer'],
        qty_unit: null,
        per_square: 1,
        items: [
          {
            id: 'SEC-4412-L1', trace: 'SEC-4412', title: 'Carrocerías Meridia n.º 39–47', sub: 'pintadas 03:40–04:06', group: 'Almacén BUF-P · carril 14', group_short: 'L1', count: 9, value: 9 * COST, hold: 'SEQ-MON-0800', channel: 'montaje de la línea 2',
            elsewhere: [
              { loc: 'BUF-P', count: 20, note: 'n.º 19–38 · antes de 03:40 · a inspeccionar por muestreo' },
              { loc: 'Repaso', count: 6, note: 'n.º 13–18 · en la estación de repaso · conformes' }
            ],
            gone: [
              { id: 'MON-L2-0420', date: '2026-09-29', time: '04:20', count: 12, lot: 'SEC-4412', to: 'n.º 1–12 · montaje de puertas y cockpit · línea 2' }
            ]
          },
          { id: 'SEC-4412-L2', trace: 'SEC-4412', title: 'Carrocerías Meridia n.º 48–57', sub: 'pintadas 04:08–04:40', group: 'BUF-P · carril 15', group_short: 'L2', count: 10, value: 10 * COST, hold: 'SEQ-MON-0800', channel: 'montaje de la línea 2' },
          { id: 'SEC-4412-L3', trace: 'SEC-4412', title: 'Carrocerías Meridia n.º 58–67', sub: 'pintadas 04:52–05:22', group: 'Inspección final IN-2', group_short: 'L3', count: 10, value: 10 * COST, hold: 'SEQ-MON-1030', channel: 'montaje de la línea 2' },
          { id: 'SEC-4412-L4', trace: 'SEC-4412', title: 'Carrocerías Meridia n.º 68–76', sub: 'pintadas 05:24–05:50', group: 'Salida de CP-ACB-2', group_short: 'L4', count: 9, value: 9 * COST, hold: 'SEQ-MON-1330', channel: 'montaje de la línea 2' }
        ],
        holds: {
          'SEQ-MON-0800': { date: '2026-09-29', time: '08:00', where: 'Línea de montaje 2', label: 'Secuencia de montaje de la 08:00' },
          'SEQ-MON-1030': { date: '2026-09-29', time: '10:30', where: 'Línea de montaje 2', label: 'Secuencia de montaje de las 10:30' },
          'SEQ-MON-1330': { date: '2026-09-29', time: '13:30', where: 'Línea de montaje 2', label: 'Secuencia de montaje de las 13:30' }
        },
        units: UNITS,
        csv_name: 'carrocerias-cp-acb-2-desviacion',
        csv_cols: [
          { label: 'Lote de buffer', key: 'item' },
          { label: 'Bastidor de carrocería', key: 'serial', text: true },
          { label: 'Pintada a las', key: 'time' },
          { label: 'Secuencia', key: 'of' },
          { label: 'Ubicación', key: 'loc' },
          { label: 'Siguiente operación', value: (r, it) => it.hold }
        ],
        labels: {
          items_title: 'Carrocerías y secuencias afectadas',
          items_systems: 'el MES de planta y SAP S/4HANA',
          items_where: 'pintadas en CP-ACB-2',
          item_col: 'Lote de buffer',
          at_col: 'Carrocerías',
          group_col: 'Ubicación',
          hold_col: 'Siguiente operación',
          else_col: 'Fuera de la ventana',
          else_none: 'Sin carrocerías',
          gone_verb: 'entraron',
          exposed: 'Sospechosa',
          blocked: 'Retenida',
          unblocked: 'Sin retención',
          block_noun: 'retención',
          block_verb: 'Retener',
          hold_verb: 'Retener',
          held: 'Retenidas',
          holds_label: 'Secuencias de montaje siguientes',
          holds_first: 'la primera',
          scope_main: 'Carrocerías pintadas en CP-ACB-2 durante la desviación',
          else_scope: 'Misma secuencia antes de las 03:40',
          else_decision: 'Muestreo',
          map_title: 'Ubicación de las carrocerías',
          map_sub: 'MES de planta · Planta de Vallmora',
          zone_title: 'Ventana de la desviación (03:40–05:52) por lote de buffer',
          zone_sub: '4 lotes de buffer',
          else_title: 'Misma secuencia fuera de la ventana',
          else_sub: 'pintadas antes de las 03:40 · a evaluar',
          gone_title: 'Entradas en montaje antes de la alarma',
          legend_exposed: 'Pintada durante la desviación',
          legend_else: 'A evaluar por muestreo',
          csv_button: 'Descargar bastidores (CSV)',
          value_label: 'a coste de repintado',
          report_scope: 'Alcance de la retención'
        }
      },
      text: {
        proposal_title: 'propuesta de retención y parada',
        stop_without: 'proponer retención ni parada',
        activates: 'la retención ni la parada',
        no_proposal: 'sin propuesta de retención',
        idle_log: 'La ejecución se detiene en la aprobación: nada se escribe en SAP QM, el GMAO ni la secuenciación sin la decisión del Jefe de Producción de Pintura.',
        approve_action: 'Aprueba la retención y la parada',
        scope_short: (H) => `retener ${H.pl(H.sc.count)} en ${H.fmt.plural(H.sc.items.length, 'lote de buffer', 'lotes de buffer')}, cambiar el filtro de techo y pasar la secuencia SEC-4412 a CP-ACB-1`,
        audit_approved: 'Retención y parada aprobadas',
        audit_approved_detail: (H) => `${H.ids.blq} · ${H.sc.count} carrocerías en ${H.sc.items.length} lotes de buffer · ${H.sc.holds.length} secuencias de montaje retenidas · OT del filtro · SEC-4412 a CP-ACB-1${H.sc.out.length ? ` · alcance editado (sin ${H.sc.out.map((l) => l.id).join(', ')})` : ''}`,
        outcome_approved: (H) => `Retención ${H.ids.blq} aprobada · ${H.sc.count} carrocerías`,
        audit_rejected: 'Retención y parada rechazadas',
        outcome_rejected: 'Retención rechazada · sin acciones aplicadas',
        toast_done: (H) => `${H.ids.blq} aplicado · ${H.ids.ot} abierta · SEC-4412 en CP-ACB-1`,
        presenter_applying: 'Tras la aprobación: retención en SAP QM, secuencias retenidas en el MES, OT en el GMAO, secuencia a CP-ACB-1 y aviso por Teams.',
        reject_nothing: 'ni retención en SAP QM, ni OT en el GMAO, ni cambio de secuenciación, ni aviso por Teams',
        edit_intro: 'PR-CAL-004 pide retener todas las carrocerías pintadas durante la desviación.'
      },
      approval: {
        id: 'blq-cp-acb-2',
        approve_label: 'Aprobar retención y parada',
        policy: 'PR-PIN-012 · PR-CAL-004 · solo Calidad libera',
        title: (H) => `Retención de ${H.sc.count} carrocerías y parada de CP-ACB-2`,
        summary: (H) => `Motivo: suciedad en acabado por encima del ${H.fv(H.C.threshold)} durante ${H.C.above} min (${H.span}), más de los ${H.C.minutes} min que fija ${H.W.backup ? 'PR-PIN-012' : 'el workflow'}${H.critMin ? `, y ${H.critMin} min por encima del ${H.fv(H.crit)}: zona de retención` : ''}. Se retienen las carrocerías pintadas en la ventana hasta inspeccionarlas al 100 % y se cambia el filtro de techo antes de volver a pintar en la cabina.`,
        effects: (H) => [
          `SAP QM: retención de calidad de ${H.sc.count} carrocerías (${H.sc.items.length} lotes de buffer)`,
          `MES de planta: ${H.sc.holds.length} secuencias de montaje retenidas e inspección 100 % en IN-2`,
          'GMAO: OT correctiva de prioridad 1 con bloqueo de energía',
          'SAP: la secuencia SEC-4412 pasa a CP-ACB-1',
          `Microsoft Teams: aviso al técnico de guardia, a ${ROLE.production} y a ${ROLE.quality}`
        ],
        applied: (H) => [
          `SAP QM: ${H.ids.blq} · ${H.sc.count} carrocerías retenidas · ${H.ids.nc} con borrador de G8D`,
          `MES de planta: ${H.sc.holds.map((h) => h.id).join(', ')} retenidas · inspección 100 % creada`,
          `GMAO: ${H.ids.ot} · prioridad 1`,
          'SAP: secuencia SEC-4412 reasignada a CP-ACB-1 desde las 07:30',
          `Microsoft Teams: aviso en «${TEAMS}»`
        ]
      },
      result: {
        title: (H) => `Retención ${H.ids.blq} aplicada, ${H.ids.ot} abierta y secuencia en CP-ACB-1`,
        stats: (H) => [
          { label: 'Carrocerías retenidas', value: H.sc.count, tone: 'crit' },
          { label: 'Secuencias de montaje retenidas', value: H.sc.holds.length },
          { label: 'Lotes de buffer con retención', value: H.sc.items.length },
          { label: 'Carrocerías a evaluar por muestreo', value: H.sc.elseTotal, tone: 'warn' }
        ],
        tiles: (H) => [
          {
            icon: 'lock', tone: 'crit', title: `Retención ${H.ids.blq}`, systems: ['SAP QM', 'MES de planta'],
            kv: [
              ['Estado', App.chip('blocked')],
              ['Alcance', `${H.pl(H.sc.count)} · ${H.fmt.plural(H.sc.items.length, 'lote de buffer', 'lotes de buffer')}`],
              ['Valor a coste de repintado', H.fmt.eur(H.sc.value)],
              ['Retenidas', H.sc.holds.map((h) => h.id).join(', ')],
              ['Libera', `${ROLE.quality} (PR-CAL-004)`]
            ],
            next: 'Siguiente paso según PR-CAL-004: inspeccionar las carrocerías al 100 % en IN-2 (motas por zona, espesor de laca y brillo) y decidir repaso, repintado o liberación por bastidor.',
            buttons: [{ action: 'csv', label: 'Bastidores retenidos (CSV)' }]
          },
          {
            icon: 'wrench', title: `Orden de trabajo ${H.ids.ot}`, systems: ['GMAO', 'SAP S/4HANA'], chip: ['running', 'Prioridad 1'],
            kv: [
              ['Equipo', 'CP-ACB-2 · filtro de techo FT-ACB-2'],
              ['Tipo', 'Correctiva · parada de cabina'],
              ['Tareas', 'Bloqueo de energía, cambio del filtro, medida de presión diferencial y control de ionización'],
              ['Asignada a', 'Técnico de mantenimiento de pintura de guardia'],
              ['Producción', 'Secuencia SEC-4412 reasignada a CP-ACB-1 desde las 07:30']
            ],
            next: 'CP-ACB-2 no vuelve a pintar hasta cerrar la OT con una presión diferencial de al menos 200 Pa y una tasa de suciedad por debajo del 3,0 % en las tres primeras carrocerías.'
          },
          {
            icon: 'euro', title: 'Coste de no calidad', systems: ['SAP S/4HANA'], chip: ['draft', 'Estimación'],
            kv: [
              ['Sin retener (repintado)', H.fmt.eur(H.sc.value)],
              ['Con retención (repaso)', H.fmt.eur(Math.round(H.sc.count * 285))],
              ['Coste evitado estimado', H.fmt.eur(H.sc.value - Math.round(H.sc.count * 285))],
              ['Contención de la noche', '8.660 €']
            ],
            next: 'Estimación a coste estándar (repintado 1.480 €, repaso 285 € por carrocería) que Control de gestión confirma. El coste real depende de cuántas carrocerías pasen la inspección.'
          },
          {
            icon: 'clipboard', title: `No conformidad ${H.ids.nc}`, systems: ['SAP QM'], chip: ['draft', 'G8D en borrador'],
            items: A8D(H),
            buttons: [{ action: 'report-doc', icon: 'printer', label: 'Descargar borrador G8D (PDF)' }]
          },
          {
            icon: 'send', title: 'Aviso al equipo', systems: ['Microsoft Teams'], note: H.run.endAt ? `enviado a las ${H.fmt.time(H.run.endAt)}` : '',
            message: {
              from: 'Agentic Platform · agente Mantenimiento', channel: `canal «${TEAMS}»`, at: H.run.endAt ? H.fmt.time(H.run.endAt) : '',
              paras: [
                { to: 'Técnico de guardia', text: `${H.ids.ot} de prioridad 1 en CP-ACB-2, aprobada por ${H.decision.by}. Bloqueo de energía según PR-SEG-002 y cambio del filtro de techo FT-ACB-2 (142 Pa a las 05:36; mínimo 180 Pa).` },
                { to: ROLE.production, text: 'La secuencia SEC-4412 pasa a CP-ACB-1 desde las 07:30; el montaje de las 08:00 sale con carrocerías de la secuencia SEC-4409.' },
                { to: ROLE.quality, text: `${H.ids.blq}: ${H.sc.count} carrocerías retenidas; secuencias ${H.sc.holds.map((h) => `${h.id} (${H.holdWhen(h)})`).join(', ')}. Detalle en ${H.ids.nc}.` }
              ]
            }
          }
        ]
      },
      doc: {
        code: 'REG-CAL-008-11',
        lane: 'cal',
        heading: 'Disciplinas D0–D8 (G8D)',
        title: (H) => `Informe G8D · ${H.ids.nc}`,
        subtitle: 'No conformidad por suciedad en acabado de la cabina CP-ACB-2 · borrador para revisión',
        filename: (H) => `borrador-g8d-${H.ids.nc}`,
        meta: (H) => [['No conformidad', H.ids.nc], ['Retención asociada', H.ids.blq], ['Orden de trabajo', H.ids.ot]],
        items: (H) => A8D(H),
        reviewer: ROLE.quality,
        approver: ROLE.decider,
        note: 'Borrador generado a partir de las evidencias de la ejecución. Las fechas objetivo son una propuesta: las confirma el equipo del G8D. La causa raíz es una hipótesis hasta que Mantenimiento cierre la OT con la medida del filtro.'
      },
      report: {
        noun: 'informe de incidencia',
        code: 'REG-PIN-012-02',
        title: 'Informe de incidencia · cabina CP-ACB-2',
        subtitle: 'Suciedad en acabado',
        filename: 'informe-incidencia-cp-acb-2',
        site_label: 'Planta',
        site: 'Planta de Vallmora (Valencia)',
        description: (H) => `El 29/09/2026 a las 05:50 la visión artificial emitió la alarma ALM-PIN-0550 en la cabina de acabado CP-ACB-2. La tasa de carrocerías con motas (VIS-PIN-03) estuvo ${H.C.above} min por encima del ${H.fv(H.C.threshold)} (${H.span}), con un pico de ${PEAK.value.toString().replace('.', ',')} % a las ${PEAK.time} y ${H.critMin} min por encima del ${H.fv(H.crit)}. En la ventana se pintaron ${H.all.count} carrocerías Meridia de la secuencia SEC-4412. El operario detuvo la entrada de carrocerías a las 05:52.`,
        criteria: 'PR-PIN-012 (retención e inspección al 100 % si la tasa de suciedad supera el 4,0 % durante más de 30 min; parada inmediata por encima del 7,0 %) y PR-CAL-004 (retención en SAP QM de las carrocerías pintadas durante la desviación; solo Calidad libera).',
        actions: (H) => [
          `SAP QM · ${H.ids.blq}: retención de calidad de ${H.sc.count} carrocerías en ${H.sc.items.length} lotes de buffer (${H.fmt.eur(H.sc.value)} a coste de repintado).`,
          `MES de planta: retenidas ${H.sc.holds.map((h) => `${h.id} (${H.holdWhen(h)}, ${h.where})`).join(', ')}; inspección 100 % en IN-2.`,
          `GMAO · ${H.ids.ot}: OT correctiva de prioridad 1 con bloqueo de energía (PR-SEG-002).`,
          'SAP: secuencia SEC-4412 reasignada a CP-ACB-1; abastecimiento JIT del montaje de las 08:00 reordenado con carrocerías de SEC-4409.',
          `SAP QM · ${H.ids.nc}: no conformidad abierta con borrador de G8D (REG-CAL-008-11).`,
          `Microsoft Teams: aviso al técnico de guardia, a ${ROLE.production} y a ${ROLE.quality} en «${TEAMS}».`
        ],
        pending: () => [
          'Inspeccionar al 100 % las carrocerías retenidas en IN-2 y decidir por bastidor: liberar, repasar o repintar (PR-CAL-004).',
          'Muestrear 5 carrocerías de la misma secuencia pintadas antes de las 03:40 (BUF-P) para descartar degradación previa.',
          'Cerrar la OT con la medida de presión del filtro y la tasa de suciedad en las tres primeras carrocerías antes de volver a pintar en CP-ACB-2.',
          `Liberación de las carrocerías: solo ${ROLE.quality} (PR-CAL-004).`
        ],
        reviewer: ROLE.quality,
        final_step: 'Destino de las carrocerías',
        final_role: ROLE.quality,
        note: 'Documento sujeto a la revisión de Calidad y Producción; no sustituye la decisión de destino de las carrocerías.'
      },
      not_applied: (H) => [
        { sys: 'SAP QM', text: 'Sin retención de calidad ni no conformidad' },
        { sys: 'MES de planta', text: `Ninguna carrocería retenida; las ${H.all.holds.length} secuencias de montaje siguen planificadas` },
        { sys: 'GMAO', text: 'Sin orden de trabajo' },
        { sys: 'SAP S/4HANA', text: 'La secuencia SEC-4412 sigue asignada a CP-ACB-2' },
        { sys: 'Microsoft Teams', text: 'Sin aviso al equipo' }
      ],
      compare: [
        { k: 'Personas que intervienen', today: '3–4: operario, Mantenimiento, Calidad y Secuenciación', now: 'Producción de Pintura revisa y decide; Calidad y Secuenciación reciben el resultado con los datos' },
        { k: 'Sistemas que se consultan a mano', today: '5–6: visión artificial, MES, SAP QM, SAP, GMAO y teléfono', now: 'Ninguno: los agentes consultan 6 sistemas y cada dato queda en el registro' },
        { k: 'Pasos', today: '10–12 pasos manuales, con esperas entre turnos', steps: true },
        { k: 'Tiempo hasta retener, parar y reordenar', today: '1–3 h (esta noche, 2 h 12 min de desviación sin actuar)', measured: true },
        { k: 'Evidencia para la auditoría', today: 'Repartida entre el panel de la cabina, correos y hojas de cálculo', now: 'Informe REG-PIN-012-02, G8D en borrador y registro de auditoría de la ejecución' }
      ],
      presenter: {
        intro: () => 'Alarma de las 05:50 en CP-ACB-2: la visión artificial vio un 9,8 % de carrocerías con motas, con pico del 11,4 % a las 05:36, desde las 03:40. En la ventana salieron 38 carrocerías de la secuencia SEC-4412; la primera secuencia de montaje que las consume arranca a las 08:00.',
        agents: 'Cinco agentes, cada uno con su sistema: visión artificial para la tasa de suciedad; el MES y SAP para carrocerías y secuencias; SAP QM para la retención; el GMAO para la OT; SAP para pasar la secuencia a CP-ACB-1.',
        waiting: (H) => [
          `Las ${H.sc.elseTotal} carrocerías de la misma secuencia pintadas antes de las 03:40 quedan «a evaluar»: muestreo, no retención. Todavía no se ha escrito nada en SAP QM, el GMAO ni la secuenciación.`,
          'Se puede editar el alcance (quitar un lote de buffer, con motivo) o rechazar: si se rechaza, no se aplica nada y queda en auditoría.'
        ],
        rejected: ['Rechazado: no se ha retenido nada, no hay OT ni cambio de secuenciación. El motivo queda en el registro de auditoría.', 'La decisión es siempre de Producción de Pintura; se puede volver a ejecutar cuando se quiera.'],
        done: (H) => [
          `Aplicado tras la aprobación: ${H.ids.blq} en SAP QM con ${H.sc.count} carrocerías, ${H.ids.ot} en el GMAO, la secuencia SEC-4412 en CP-ACB-1 y ${H.ids.nc} con el G8D en borrador. La tarjeta de coste estima cuánto repintado se evita.`,
          'El informe de incidencia sale como documento controlado: código, revisión, aprobaciones y registro de la ejecución, listo para una auditoría IATF 16949.'
        ],
        next: { done: 'Abrir «Descargar informe de incidencia» y después pasar a la reclamación (flecha derecha).', no_trigger: 'Ir a «De palabras a workflow», dejar 30 min y volver a ejecutar.' }
      }
    }
  });

  /* G8D propuesto por el agente de Calidad. */
  function A8D(H) {
    const sc = H.sc;
    return [
      { d: 'D0', t: 'Respuesta de emergencia (ERA)', text: `Retención de las ${sc.count} carrocerías pintadas durante la desviación y vaciado de CP-ACB-2 antes de que lleguen a montaje; sin carrocerías en cliente.`, owner: ROLE.quality_shift, due: '2026-09-29' },
      { d: 'D1', t: 'Equipo', text: `Líder: ${ROLE.quality}. Equipo: ${ROLE.maintenance}, ${ROLE.production}, ${ROLE.quality_shift} y el ingeniero de proceso de pintura.`, owner: ROLE.quality, due: '2026-09-29' },
      { d: 'D2', t: 'Descripción del problema', text: `El 29/09/2026 la tasa de carrocerías con motas en CP-ACB-2 superó el 4,0 % durante ${H.C.above} min (${H.span}), con un pico del ${PEAK.value.toString().replace('.', ',')} % a las ${PEAK.time} y ${H.critMin} min por encima del ${H.fv(H.crit)}. Se pintaron ${H.all.count} carrocerías Meridia de la secuencia SEC-4412 (Es / No Es: solo CP-ACB-2, solo gris metalizado, concentrado en capó y techo). El aviso de las 03:40 se reconoció en el panel sin parar la cabina.`, owner: ROLE.quality, due: '2026-09-29' },
      { d: 'D3', t: 'Contención provisional (ICA)', text: `${H.ids.blq}: ${sc.count} carrocerías retenidas en SAP QM y ${sc.holds.length} secuencias de montaje retenidas. Inspección 100 % en IN-2. CP-ACB-2 parada con ${H.ids.ot}; SEC-4412 en CP-ACB-1.`, owner: ROLE.quality_shift, due: '2026-09-29' },
      { d: 'D4', t: 'Causa raíz y punto de escape (hipótesis)', text: 'Ocurrencia: filtro de techo saturado con presión diferencial de 142 Pa (mínimo 180 Pa) y posibles residuos del cambio de color. Escape: el aviso de nivel 1 no obliga a parar en el turno de noche y la inspección manual de 1 de cada 10 no tiene un umbral de parada.', owner: ROLE.maintenance, due: '2026-10-01' },
      { d: 'D5–D6', t: 'Acción correctiva permanente (PCA) y validación', text: 'Sustituir el filtro y cambiar el plan de mantenimiento a presión diferencial por condición; convertir el aviso de nivel 1 sostenido 30 min en parada de entrada automática. Validar con las tres primeras carrocerías (tasa < 3,0 %) y retirar la contención.', owner: ROLE.maintenance, due: '2026-10-08' },
      { d: 'D7', t: 'Prevención de recurrencia', text: 'Extender la parada automática a CP-ACB-1 y CP-IMP-1, actualizar el AMFE de proceso de pintura y el plan de control (PR-PIN-012) y replicar en otras líneas.', owner: ROLE.quality, due: '2026-10-16' },
      { d: 'D8', t: 'Cierre y reconocimiento', text: `Cerrar ${H.ids.nc} tras verificar la eficacia durante 30 días y registrar el destino de las ${sc.count} carrocerías por bastidor.`, owner: ROLE.quality, due: '2026-10-30' }
    ];
  }
})();
