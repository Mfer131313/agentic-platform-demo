/* Levante Motor Valencia · tres escenas propias de la planta de Vallmora:
 *   1. Calidad predictiva · Atalaya (soldadura de carrocerías)
 *   2. Auditoría continua del autómata (consigna de par del puesto 42)
 *   3. Coste de calidad y palancas (robótica, fabricación aditiva, visión artificial y AGV)
 * Todos los datos, equipos, importes y personas son inventados para la demostración (MFM). Nada sale del navegador. */
(function () {
  'use strict';
  const App = window.App;
  if (!App) return;
  const { html, raw, icon, fmt, chip, card, kpi, table, pageHead, button, callout, kv, stats } = App;
  const eur = (v) => fmt.eur(Math.round(v), 0);
  const SECTION = 'Específico Vallmora';
  const iso = () => App.nowISO();

  /* ================================================================ Motor de escena «propuesta con aprobación» */

  /* cfg: {id, order, nav, title, icon, desc, meta, kpis, context(), steps1, approval(status, ctx), steps2(ctx), result(ctx), presenter, outcomeLabel,
   *       startLabel, approver, auditStart, auditApproved, auditRejected, auditDone, toastDone} */
  function proposalScene(cfg) {
    App.scene({
      id: cfg.id,
      order: cfg.order,
      section: SECTION,
      nav: cfg.nav,
      title: cfg.title,
      icon: cfg.icon,
      badge: (state) => {
        if (state.outcomes && state.outcomes[cfg.id]) return null;
        const st = state.scenes && state.scenes[cfg.id] && state.scenes[cfg.id].status;
        return { text: '1', tone: st === 'await' ? 'warn' : cfg.badgeTone || 'warn' };
      },
      presenter: cfg.presenter,
      render(root, ctx) {
        const L = ctx.local;
        const st = L.status || 'idle';
        const live = !!ctx.vars.live;
        const busy = st === 'running' || st === 'executing';
        const actions = st === 'idle'
          ? button({ label: cfg.startLabel, icon: 'play', variant: 'primary', attrs: { 'data-ff-start': '1' } })
          : (st === 'done' || st === 'rejected') ? button({ label: 'Repetir el análisis', icon: 'rotate-ccw', variant: 'secondary', attrs: { 'data-ff-reset': '1' } }) : '';
        const stream1 = st !== 'idle' ? html`<div id="ff-a" class="mt-4"></div>` : '';
        const approval = ['await', 'executing', 'done', 'rejected'].includes(st) ? html`<div class="mt-4">${approvalCard(st, L)}</div>` : '';
        const stream2 = (st === 'executing' || st === 'done') ? html`<div id="ff-x" class="mt-4"></div>` : '';
        const result = st === 'done' ? html`<div class="mt-4">${cfg.result(ctx)}</div>` : '';
        root.innerHTML = String(html`
          ${pageHead({ title: cfg.title, meta: cfg.meta, desc: cfg.desc, actions })}
          <div class="kpis">${cfg.kpis(st, L).map((k) => kpi(k))}</div>
          <div class="mt-4">${cfg.context(st, L)}</div>
          ${stream1}${approval}${stream2}${result}`);

        function approvalCard(status, local) {
          const a = cfg.approval(status === 'await' ? 'pending' : status === 'rejected' ? 'rejected' : 'approved', local);
          return App.approvalCard(Object.assign({ id: cfg.id, approver: cfg.approver, status: status === 'await' ? 'pending' : status === 'rejected' ? 'rejected' : 'approved', decidedAt: local.decidedAt, decidedBy: cfg.approver }, a));
        }
        const mount = (sel, steps, title, running, then) => {
          const el = ctx.$(sel);
          if (!el) return;
          const stream = App.reasoningStream(el, steps, { title, signal: ctx.signal, maxHeight: 320, instant: !running, start: sel === '#ff-x' ? (L.decidedAt || L.at) : L.at });
          if (running) {
            setTimeout(() => el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 80);
            stream.done.then(() => { if (ctx.alive()) then(); });
          }
        };
        if (st !== 'idle') {
          mount('#ff-a', cfg.steps1(ctx), `${cfg.agent} · análisis`, st === 'running', () => {
            ctx.setLocal({ status: 'await' });
            ctx.audit(cfg.auditAnalyzed, cfg.auditAnalyzedDetail || '', cfg.agent);
            ctx.rerender();
            const c = root.querySelector('[data-approval-card]');
            if (c) c.scrollIntoView({ block: 'center', behavior: 'smooth' });
          });
        }
        if (st === 'executing' || st === 'done') {
          mount('#ff-x', cfg.steps2(ctx), `${cfg.agent} · aplicación`, st === 'executing', () => {
            ctx.setLocal({ status: 'done' });
            App.outcome(cfg.id, { status: 'approved', label: cfg.outcomeLabel });
            ctx.audit(cfg.auditDone, cfg.auditDoneDetail || '', cfg.agent);
            App.toast(cfg.toastDone, { tone: 'ok', icon: 'check-circle' });
            ctx.rerender();
          });
        }
        ctx.on('click', '[data-ff-start]', () => {
          ctx.setLocal({ status: 'running', at: iso() });
          ctx.audit(cfg.auditStart, '', cfg.agent);
          ctx.rerender();
        });
        ctx.on('click', '[data-ff-reset]', () => {
          ctx.setLocal({ status: 'idle', decidedAt: null });
          App.outcome(cfg.id, null);
          ctx.rerender();
        });
        ctx.on('click', '[data-approval]', (e, t) => {
          if (ctx.local.status !== 'await') return;
          if (t.getAttribute('data-approval') === 'approve') {
            ctx.setLocal({ status: 'executing', decidedAt: iso() });
            ctx.audit(cfg.auditApproved, cfg.auditApprovedDetail || '', cfg.approver);
          } else {
            ctx.setLocal({ status: 'rejected', decidedAt: iso() });
            App.outcome(cfg.id, { status: 'rejected', label: 'Propuesta rechazada: no se ha aplicado nada' });
            ctx.audit(cfg.auditRejected, 'Sin acciones aplicadas', cfg.approver);
          }
          ctx.rerender();
        });
        ctx.on('click', '[data-ff-go]', (e, t) => App.go(t.getAttribute('data-ff-go')));
      }
    });
  }

  const tile = (o) => card({
    title: o.title, icon: o.icon, iconTone: o.tone, sub: o.sys,
    body: html`${o.kv ? kv(o.kv) : ''}${o.note ? html`<p class="slate mt-2 small">${o.note}</p>` : ''}`
  });

  /* ================================================================ 1 · Calidad predictiva · Atalaya */

  /* Corriente de soldadura del robot SOL-LT-14 (kA), una lectura por hora durante 36 h; deriva al alza. */
  const CUR = [];
  for (let i = 0; i < 37; i += 1) {
    const h = (8 + i) % 24;
    const day = i < 16 ? 'D-1' : 'D';
    const base = 9.4 + (i < 12 ? 0 : (i - 12) * 0.018);
    CUR.push({ time: `${day} ${String(h).padStart(2, '0')}:00`, value: +(base + 0.04 * Math.sin(i * 2.1)).toFixed(2) });
  }
  const ALERTS = [
    { id: 'SOL-LT-14', name: 'Robot de soldadura por puntos · laterales', risk: 0.78, signal: 'Deriva de la corriente de soldadura (+6,2 % en 36 h)', eta: '18–26 h', tone: 'crit' },
    { id: 'SOL-LT-22', name: 'Robot de soldadura por puntos · pisos', risk: 0.41, signal: 'Aumento de la resistencia de contacto', eta: '4–6 días', tone: 'warn' },
    { id: 'AGV-17', name: 'AGV de línea · ruta 5', risk: 0.36, signal: 'Degradación de la capacidad de la batería', eta: '7–9 días', tone: 'warn' }
  ];

  proposalScene({
    id: 'predictiva',
    order: 71,
    nav: 'Calidad predictiva · Atalaya',
    title: 'Calidad predictiva · alerta de Atalaya en soldadura',
    icon: 'activity',
    agent: 'Calidad predictiva',
    approver: 'Responsable de Mantenimiento y Automatización',
    desc: 'Atalaya integra más de 550 fuentes de datos y avisa antes de que aparezca el defecto. Agentic Platform lee la alerta, la cruza con la vida del electrodo, la producción y el calendario de paradas, y propone la acción más barata.',
    meta: [{ icon: 'factory', text: 'Carrocerías · línea de laterales' }, { icon: 'activity', text: 'Atalaya · solo lectura' }, { icon: 'euro', text: 'Coste a coste estándar' }],
    startLabel: 'Analizar la alerta de SOL-LT-14',
    outcomeLabel: 'Cambio de electrodos en la parada de las 13:40 · parada no planificada evitada',
    badgeTone: 'warn',
    kpis: () => [
      { label: 'Riesgo de fallo a 24 h', value: '0,78', sub: 'SOL-LT-14 · alerta de Atalaya de las 05:12', icon: 'activity', tone: 'crit' },
      { label: 'Vida del electrodo', value: '82 %', sub: 'Límite de cambio al 90 % · 41.206 puntos hoy', icon: 'gauge', tone: 'warn' },
      { label: 'Próxima parada programada', value: '13:40', sub: 'Cambio de turno · 30 min', icon: 'clock' },
      { label: 'Coste evitado estimado', value: eur(86130), sub: 'Parada no planificada de la línea frente a cambio planificado', icon: 'euro', tone: 'ok' }
    ],
    context: () => html`<div class="grid cols-2">
      ${card({
        title: 'SOL-LT-14 · corriente de soldadura', sub: 'Atalaya · una lectura por hora · ventana de proceso 9,0–10,0 kA', icon: 'activity',
        body: App.lineChart({ series: CUR, unit: 'kA', height: 230, threshold: { value: 10, label: 'Límite superior 10,0 kA', legend: 'Límite superior de la ventana de proceso (10,0 kA)' }, yTicks: [9, 9.5, 10, 10.5], xTicks: [CUR[0].time, CUR[12].time, CUR[24].time, CUR[36].time], seriesLabel: 'Corriente media del robot (Atalaya)' })
      })}
      ${card({
        title: 'Alertas predictivas de las últimas 24 h', sub: 'Atalaya · 3 alertas · solo la primera supera el umbral de actuación (0,70)', icon: 'bar-chart',
        body: table({
          dense: true,
          cols: [{ label: 'Equipo', render: (r) => html`<span class="code">${r.id}</span><div class="muted small">${r.name}</div>` }, { label: 'Riesgo', key: 'riskTxt', num: true }, { label: 'Señal', key: 'signal' }, { label: 'Fallo en', key: 'eta' }],
          rows: ALERTS.map((a) => Object.assign({}, a, { riskTxt: String(a.risk).replace('.', ',') }))
        })
      })}
    </div>`,
    steps1: () => [
      { agent: 'Calidad predictiva', system: 'Atalaya', action: 'Lee las alertas predictivas de soldadura y aprietes de las últimas 24 h', result: '3 alertas · SOL-LT-14 (riesgo 0,78) por encima del umbral de actuación de 0,70', ms: 520, tone: 'warn' },
      { agent: 'Calidad predictiva', system: 'Atalaya', action: 'Pide la serie de corriente, presión y tiempo de SOL-LT-14 de las últimas 36 h', result: 'Corriente media de 9,40 a 9,98 kA (+6,2 %), con la presión y el tiempo estables · 41.206 puntos soldados hoy', ms: 610 },
      { agent: 'Calidad predictiva', system: 'GMAO', action: 'Consulta la vida del electrodo y las órdenes abiertas del robot', result: 'Electrodo al 82 % de vida (cambio al 90 %) · sin órdenes abiertas en SOL-LT-14', ms: 380 },
      { agent: 'Calidad predictiva', system: 'MES de planta', action: 'Cruza la línea de laterales con el calendario de producción y de paradas', result: 'Parada programada a las 13:40 (30 min) · el cambio de electrodos cabe en 12 min · 1.284 laterales hasta esa hora', ms: 450 },
      { agent: 'Calidad predictiva', system: 'Procedimientos', action: 'Aplica el plan de control de soldadura (PC-CAR-007) y PR-CAL-004', result: 'Con riesgo ≥ 0,70 se cambia el electrodo en la siguiente parada y se verifica la primera estructura en CMM-2', ms: 330 },
      { agent: 'Calidad predictiva', system: 'Agentic Platform', action: 'Compara el coste de esperar al fallo con el de cambiar en la parada programada', result: `Esperar: ≈ 55 min de parada no planificada (${eur(79750)}) y repaso de 14 estructuras (${eur(6800)}). Cambiar a las 13:40: ${eur(420)}. Coste evitado ≈ ${eur(86130)}`, ms: 120, tone: 'ok' },
      { agent: 'Calidad predictiva', system: 'Modelo de lenguaje', action: 'Redacta la propuesta y su motivo con las evidencias', result: 'Propuesta lista: cambiar electrodos de SOL-LT-14 en la parada de las 13:40 y verificar la primera estructura en CMM-2', ms: 4200 }
    ],
    approval: (status) => ({
      title: 'Cambio de electrodos de SOL-LT-14 en la parada de las 13:40',
      policy: 'Plan de control de soldadura PC-CAR-007 · PR-CAL-004',
      summary: 'Motivo: Atalaya estima un riesgo de fallo del 0,78 a 24 h por deriva de corriente y el electrodo lleva el 82 % de su vida. Cambiarlo en la parada programada evita una parada no planificada de la línea de laterales.',
      scope: [
        { label: 'Equipo', value: 'SOL-LT-14 · línea de laterales' },
        { label: 'Ventana de intervención', value: '13:40–13:52 · parada programada' },
        { label: 'Verificación posterior', value: 'Primera estructura en CMM-2' },
        { label: 'Coste evitado estimado', value: `${eur(86130)} (estimación a coste estándar)` }
      ],
      effects: [
        'GMAO: OT-2026-52872 actualizada con la ventana de las 13:40 y los electrodos de recambio',
        'MES de planta: reserva de los 12 min dentro de la parada programada',
        'SAP QM: plan de verificación de la primera estructura tras el cambio',
        'Microsoft Teams: aviso al técnico de mantenimiento de carrocerías y a Calidad de turno'
      ],
      approveLabel: 'Aprobar el cambio planificado'
    }),
    steps2: () => [
      { agent: 'Calidad predictiva', system: 'GMAO', action: 'Actualiza OT-2026-52872 con la ventana de las 13:40 y reserva los electrodos', result: 'OT-2026-52872 · prioridad media · predictiva · técnico asignado', tone: 'ok', ms: 1300 },
      { agent: 'Calidad predictiva', system: 'MES de planta', action: 'Reserva 12 min dentro de la parada programada de las 13:40', result: 'Sin impacto en la cadencia · línea de laterales detenida solo en la parada prevista', tone: 'ok', ms: 1500 },
      { agent: 'Calidad predictiva', system: 'SAP S/4HANA', action: 'Crea el plan de verificación de la primera estructura en CMM-2', result: 'Plan creado · 5 puntos de soldadura y 3 cotas de laterales', tone: 'ok', ms: 1100 },
      { agent: 'Calidad predictiva', system: 'Microsoft Teams', action: 'Avisa al técnico de mantenimiento de carrocerías y a Calidad de turno', result: 'Aviso publicado en «Calidad · Planta de Vallmora»', tone: 'ok', ms: 700 }
    ],
    result: () => html`${stats([{ label: 'Coste evitado (estimación)', value: eur(86130), tone: 'ok' }, { label: 'Parada no planificada evitada', value: '≈ 55 min' }, { label: 'Estructuras en riesgo', value: '14' }, { label: 'Riesgo antes de actuar', value: '0,78', tone: 'warn' }])}
      <div class="grid cols-2 mt-4">
        ${tile({ title: 'Orden de trabajo OT-2026-52872', icon: 'wrench', sys: 'GMAO', kv: [['Equipo', 'SOL-LT-14'], ['Tipo', 'Predictiva · cambio de electrodos'], ['Ventana', '13:40–13:52'], ['Asignada a', 'Mantenimiento de carrocerías']], note: 'No se toca el robot ni su programa: el cambio lo hace el técnico en la parada.' })}
        ${tile({ title: 'Coste de calidad', icon: 'euro', tone: 'ok', sys: 'SAP S/4HANA', kv: [['Si se espera al fallo', eur(86550)], ['Con cambio planificado', eur(420)], ['Coste evitado', eur(86130)]], note: 'Estimación con 1.450 € por minuto de parada y 486 € por estructura repasada; Control de gestión confirma los costes estándar.' })}
      </div>`,
    presenter: {
      say: [
        'Atalaya ya detecta el patrón: una deriva de corriente en el robot de soldadura 14 que antecede a las paradas. Eso es calidad predictiva y no lo sustituimos.',
        'Lo que añade Agentic Platform es lo que viene después: cruza la alerta con la vida del electrodo en el GMAO, con el calendario de paradas del MES y con el plan de control, y calcula cuánto cuesta esperar frente a actuar.',
        'La propuesta es cambiar el electrodo en la parada programada de las 13:40, con unos 86.000 € de parada y repaso evitados (estimación a coste estándar). Decide el responsable de Mantenimiento; el agente no toca el robot.'
      ],
      next: 'Pulsar «Analizar la alerta de SOL-LT-14», enseñar el cálculo de coste y aprobar el cambio planificado.'
    },
    auditStart: 'Análisis de alerta predictiva solicitado',
    auditAnalyzed: 'Alerta predictiva analizada',
    auditAnalyzedDetail: 'SOL-LT-14 · riesgo 0,78 · propuesta de cambio de electrodos a las 13:40',
    auditApproved: 'Cambio planificado de electrodos aprobado',
    auditApprovedDetail: 'SOL-LT-14 · ventana 13:40 · OT-2026-52872',
    auditRejected: 'Cambio planificado de electrodos rechazado',
    auditDone: 'Cambio de electrodos planificado',
    auditDoneDetail: 'GMAO · OT-2026-52872 · MES · SAP QM · Teams',
    toastDone: 'OT-2026-52872 planificada para las 13:40 · parada no planificada evitada'
  });

  /* ================================================================ 2 · Auditoría continua del autómata */

  const PARAMS = [
    ['Par objetivo de la fijación del subchasis', '85 N·m', '72 N·m', true],
    ['Tolerancia del par', '± 5 N·m', '± 5 N·m', false],
    ['Ángulo mínimo de giro', '40°', '40°', false],
    ['Secuencia de apriete', 'Cruzada · 4 tornillos', 'Cruzada · 4 tornillos', false],
    ['Bloqueo del avance si no cumple', 'Activo', 'Activo', false]
  ];

  proposalScene({
    id: 'plc',
    order: 72,
    nav: 'Auditoría del PLC',
    title: 'Auditoría continua del autómata · puesto 42',
    icon: 'cpu',
    agent: 'Auditoría de autómatas',
    approver: 'Responsable de Calidad de planta',
    desc: 'La auditoría continua compara la configuración de cada PLC con la copia aprobada. Agentic Platform lee la desviación, localiza los vehículos fabricados desde el cambio y propone retenerlos y verificarlos. No escribe en el PLC.',
    meta: [{ icon: 'factory', text: 'Montaje · chasis · puesto 42' }, { icon: 'cpu', text: 'Autómatas PLC · solo lectura' }, { icon: 'lock', text: 'Característica crítica (CC)' }],
    startLabel: 'Analizar la desviación del puesto 42',
    outcomeLabel: '156 vehículos retenidos y verificación de par en curso · campaña en evaluación',
    badgeTone: 'crit',
    kpis: () => [
      { label: 'Par configurado en el PLC', value: '72 N·m', sub: 'Aprobado: 85 N·m (± 5) · fuera del límite inferior de 80 N·m', icon: 'cpu', tone: 'crit' },
      { label: 'Vehículos desde el cambio', value: '642', sub: '156 en planta · 214 en tránsito · 272 entregados', icon: 'truck', tone: 'crit' },
      { label: 'Tiempo hasta detectar', value: '55 h 44 min', sub: 'Cambio el sáb 26/09 22:14 · detección el 29/09 05:58', icon: 'clock', tone: 'warn' },
      { label: 'Orden de cambio asociada', value: 'Ninguna', sub: 'Último trabajo en el puesto: OT de transductor del 26/09 20:30', icon: 'file-text', tone: 'warn' }
    ],
    context: () => html`<div class="grid cols-2">
      ${card({
        title: 'Configuración del atornillador ATN-M42', sub: 'PLC del puesto 42 · copia aprobada v14 frente a configuración en máquina', icon: 'cpu',
        body: table({
          dense: true,
          cols: [{ label: 'Parámetro', key: 'p', width: '34%' }, { label: 'Copia aprobada v14', key: 'a', mono: true }, { label: 'En máquina', key: 'b', mono: true }, { label: 'Estado', render: (r) => chip(r.st) }],
          rows: PARAMS.map(([p, a, b, d]) => ({ p, a, b, st: d ? { status: 'critical', label: 'Desviación' } : { status: 'ok', label: 'Igual' } }))
        })
      })}
      ${card({
        title: 'Registro del cambio', sub: 'Auditoría continua de autómatas · PR-AUT-007', icon: 'history',
        body: kv([['Detectado', '29/09/2026 05:58'], ['Cambio realizado', 'sáb 26/09/2026 22:14'], ['Origen', 'Sesión local en el HMI del puesto 42'], ['Orden de cambio', 'Ninguna'], ['Característica', 'Par y ángulo de la fijación del subchasis (CC)']])
      })}
    </div>`,
    steps1: () => [
      { agent: 'Auditoría de autómatas', system: 'Autómatas PLC', action: 'Compara la configuración de ATN-M42 con la copia aprobada v14', result: '1 desviación de 5 parámetros: par objetivo de 85 a 72 N·m', ms: 480, tone: 'crit' },
      { agent: 'Auditoría de autómatas', system: 'Autómatas PLC', action: 'Lee el registro de cambios del PLC', result: 'Cambio local en el HMI el sáb 26/09 a las 22:14, sin orden de cambio asociada', ms: 420, tone: 'warn' },
      { agent: 'Auditoría de autómatas', system: 'GMAO', action: 'Busca órdenes de cambio y de trabajo del puesto en las últimas 48 h', result: 'OT del 26/09 20:30 (cambio del transductor de par); ninguna orden de cambio de consigna', ms: 380, tone: 'warn' },
      { agent: 'Auditoría de autómatas', system: 'MES de planta', action: 'Lista los vehículos que pasaron por el puesto 42 desde el cambio', result: '642 vehículos · par real medido 72,0 ± 1,1 N·m · todos «OK» porque el control compara contra la consigna cargada', ms: 640, tone: 'crit' },
      { agent: 'Auditoría de autómatas', system: 'SAP S/4HANA', action: 'Localiza esos vehículos por ubicación', result: '156 en planta (104 en campa y 52 en línea final) · 214 en tránsito · 272 entregados en 9 destinos', ms: 560, tone: 'warn' },
      { agent: 'Auditoría de autómatas', system: 'Procedimientos', action: 'Aplica PR-AUT-007 y PR-CAL-004 a una característica crítica', result: 'Retener los vehículos en planta hasta verificarlos; evaluar el resto con PR-POS-005; solo Calidad libera', ms: 340 },
      { agent: 'Auditoría de autómatas', system: 'Agentic Platform', action: 'Estima el coste de verificar los vehículos en planta', result: `156 vehículos × 38 € de verificación de par con llave dinamométrica = ${eur(156 * 38)}`, ms: 90, tone: 'ok' },
      { agent: 'Auditoría de autómatas', system: 'Modelo de lenguaje', action: 'Redacta la propuesta y el aviso de evaluación de campaña', result: 'Propuesta lista: retención, verificación de par, orden de cambio retroactiva y evaluación de campaña de 486 vehículos', ms: 5200 }
    ],
    approval: () => ({
      title: 'Retención y verificación de 156 vehículos con par no conforme',
      policy: 'PR-AUT-007 · PR-CAL-004 · solo Calidad libera',
      summary: 'Motivo: la consigna de par del atornillador del puesto 42 era de 72 N·m en lugar de los 85 N·m aprobados desde el sábado a las 22:14, sin orden de cambio. La fijación del subchasis es una característica crítica, así que los vehículos en planta se retienen y se verifican. Agentic Platform no escribe en el PLC: la restauración de la copia aprobada la hace Automatización con la orden de cambio.',
      scope: [
        { label: 'Vehículos en planta que se retienen', value: '156 (104 en campa · 52 en línea final)' },
        { label: 'Verificación de par', value: `100 % con llave dinamométrica · ${eur(156 * 38)}` },
        { label: 'Vehículos fuera de planta', value: '486 (214 en tránsito · 272 entregados)', status: 'evaluate', chip: 'Evaluar campaña' },
        { label: 'Restauración de la copia aprobada', value: 'La ejecuta Automatización (CC-2026-1138)' }
      ],
      effects: [
        'SAP QM: retención de los 156 vehículos en planta',
        'MES de planta: bloqueo de expedición y plan de verificación de par',
        'GMAO: CC-2026-1138 actualizada con la restauración de la copia aprobada y la verificación',
        'Sistema de garantía: borrador de evaluación de campaña de los 486 vehículos, sin lanzar',
        'Microsoft Teams: aviso a Automatización, Calidad de turno y Calidad de cliente'
      ],
      approveLabel: 'Aprobar retención y verificación'
    }),
    steps2: () => [
      { agent: 'Auditoría de autómatas', system: 'SAP QM', action: 'Retiene los 156 vehículos en planta', result: 'QM-2026-4488 · 156 bastidores en estado «bloqueado»', tone: 'ok', ms: 1800 },
      { agent: 'Auditoría de autómatas', system: 'MES de planta', action: 'Bloquea la expedición y crea el plan de verificación de par', result: 'Plan de verificación de 156 vehículos · estación de revisión de par habilitada', tone: 'ok', ms: 1600 },
      { agent: 'Auditoría de autómatas', system: 'GMAO', action: 'Actualiza CC-2026-1138 con la restauración de la copia aprobada v14', result: 'Orden de cambio retroactiva · asignada a Automatización · restauración antes del turno de tarde', tone: 'ok', ms: 1200 },
      { agent: 'Auditoría de autómatas', system: 'Sistema de garantía', action: 'Prepara la evaluación de campaña de los 486 vehículos fuera de planta', result: 'EV-CS-2026-09 en borrador · sin avisos enviados: lo decide Calidad (PR-POS-005)', tone: 'warn', ms: 1500 },
      { agent: 'Auditoría de autómatas', system: 'Microsoft Teams', action: 'Avisa a Automatización, Calidad de turno y Calidad de cliente', result: 'Aviso publicado en «Calidad · Planta de Vallmora»', tone: 'ok', ms: 700 }
    ],
    result: () => html`${stats([{ label: 'Vehículos retenidos', value: 156, tone: 'crit' }, { label: 'Coste de verificación', value: eur(156 * 38) }, { label: 'Vehículos a evaluar fuera de planta', value: 486, tone: 'warn' }, { label: 'Par aprobado', value: '85 N·m', tone: 'ok' }])}
      <div class="grid cols-2 mt-4">
        ${tile({ title: 'Retención QM-2026-4488', icon: 'lock', tone: 'crit', sys: 'SAP QM · MES de planta', kv: [['Estado', chip('blocked')], ['Alcance', '156 vehículos en planta'], ['Libera', 'Ingeniero de Calidad (PR-CAL-004)']], note: 'Siguiente paso: verificar el par de la fijación del subchasis de cada vehículo y decidir por bastidor.' })}
        ${tile({ title: 'Evaluación de campaña EV-CS-2026-09', icon: 'truck', tone: 'warn', sys: 'Sistema de garantía', kv: [['Estado', chip('draft', 'Borrador')], ['Alcance', '486 vehículos · 9 destinos'], ['Decide', 'Responsable de Calidad de planta y Calidad de cliente']], note: 'No se avisa a ningún concesionario hasta que Calidad confirme que procede (PR-POS-005). El simulacro de trazabilidad calcula el alcance por VIN en minutos.' })}
      </div>
      <div class="mt-4">${callout({ tone: 'brand', icon: 'info', title: 'Por qué no saltó el control del puesto', body: 'El atornillador valida el par contra la consigna que tiene cargada en el PLC. Con la consigna cambiada, todos los apriete salían «OK». La auditoría continua compara con la copia aprobada: es el punto de escape que cubre el G8D.' })}</div>`,
    presenter: {
      say: [
        'La auditoría continua del PLC es de la planta: compara cada autómata con su copia aprobada y avisa de cambios no autorizados. Aquí ha detectado 72 N·m en lugar de 85 en el puesto 42 desde el sábado a las 22:14.',
        'El control del puesto no lo vio porque comprueba el par contra la consigna que tiene cargada; esa es la causa de escape. Agentic Platform localiza los 642 vehículos que pasaron desde el cambio, dónde están y qué pide el procedimiento.',
        'Propone retener y verificar los 156 de planta y evaluar los 486 de fuera, sin lanzar nada. No escribe en el PLC: la copia aprobada la restaura Automatización. Decide la Responsable de Calidad.'
      ],
      next: 'Pulsar «Analizar la desviación del puesto 42», comentar la causa de escape y aprobar la retención y la verificación.'
    },
    auditStart: 'Análisis de desviación de PLC solicitado',
    auditAnalyzed: 'Desviación de PLC analizada',
    auditAnalyzedDetail: 'ATN-M42 · 72 N·m en lugar de 85 N·m · 642 vehículos desde el cambio',
    auditApproved: 'Retención y verificación aprobadas',
    auditApprovedDetail: 'ATN-M42 · 156 vehículos en planta · CC-2026-1138',
    auditRejected: 'Retención y verificación rechazadas',
    auditDone: 'Retención y verificación aplicadas',
    auditDoneDetail: 'SAP QM · QM-2026-4488 · 156 vehículos · EV-CS-2026-09 en borrador',
    toastDone: 'QM-2026-4488 aplicado · 156 vehículos retenidos · evaluación de campaña en borrador'
  });

  /* ================================================================ 3 · Coste de calidad y palancas */

  /* Coste de no calidad por taller, semana 39 (€): [taller, desecho, retrabajo, contención, garantía, vehículos] */
  const COPQ = [
    ['Prensas', 38400, 21600, 4200, 0],
    ['Carrocerías', 29800, 52600, 11800, 3400],
    ['Pintura', 17200, 96400, 64900, 8200],
    ['Montaje', 9600, 74300, 38400, 51800],
    ['Motores', 22100, 31800, 6100, 12600],
    ['Proveedores (STA)', 0, 18200, 8660, 42300]
  ].map(([w, desecho, retrabajo, contencion, garantia]) => ({ w, desecho, retrabajo, contencion, garantia, total: desecho + retrabajo + contencion + garantia }));
  const COPQ_TOTAL = COPQ.reduce((s, r) => s + r.total, 0);
  const VEH_WEEK = 4140;
  /* Coste de no calidad semanal (k€), últimas 12 semanas, objetivo 600 k€. */
  const WEEKS = [588, 604, 571, 592, 618, 585, 577, 596, 610, 640, 628, 0].map((v, i) => ({ time: `S${28 + i}`, value: i === 11 ? Math.round(COPQ_TOTAL / 1000) : v }));
  /* Palancas: [id, nombre, taller, inversión (k€), ahorro anual base (k€), explicación, evidencia de hoy] */
  const LEVERS = [
    { id: 'vision', name: 'Visión artificial en acabado y bajos', icon: 'eye', where: 'Pintura y montaje', capex: 540, saving: 410, why: 'Inspección al 100 % con retención automática ante deriva', today: 'La alarma de CP-ACB-2 detectó 38 carrocerías con 64.900 € de coste en riesgo' },
    { id: 'robotica', name: 'Robótica de repaso y pulido', icon: 'cpu', where: 'Pintura', capex: 780, saving: 520, why: 'Menos repintado: repaso robotizado de motas en zona A', today: '285 € de repaso frente a 1.480 € de repintado por carrocería' },
    { id: 'aditiva', name: 'Fabricación aditiva de utillaje y poka-yoke', icon: 'layers', where: 'Utillaje', capex: 190, saving: 160, why: 'Galgas y poka-yoke a medida en días, no en semanas', today: '7 trabajos de utillaje conformes hoy en ADD-01' },
    { id: 'agv', name: 'AGV y abastecimiento autónomo de línea', icon: 'truck', where: 'Logística', capex: 640, saving: 390, why: 'Menos errores de abastecimiento y retrasos JIT', today: 'Ruta 5 con 6,8 min de retraso medio por dos AGV en carga lenta' }
  ];
  const SCEN = { cons: ['Conservador', 0.7], base: ['Base', 1], opt: ['Optimista', 1.25] };

  App.scene({
    id: 'coste',
    order: 73,
    section: SECTION,
    nav: 'Coste de calidad',
    title: 'Coste de calidad y palancas de mejora',
    icon: 'euro',
    badge: (state) => (state.outcomes && state.outcomes.coste ? null : { text: '1', tone: 'warn' }),
    presenter: {
      say: [
        'El coste es el eje de la planta. Este cuadro junta el coste de no calidad de la semana 39 por taller: desecho, retrabajo, contención y garantía.',
        'Agentic Platform no solo lo suma: explica de dónde sale cada desviación con los casos que hemos visto hoy (la alarma de pintura, la campaña de perfiles, la verificación del par) y cuánto se ha evitado.',
        'Debajo, las cuatro palancas de las que habla la planta (visión artificial, robótica, fabricación aditiva y AGV) con su retorno, para poder cambiar el escenario. Son estimaciones con supuestos editables: Control de gestión confirma los costes estándar.'
      ],
      next: 'Pulsar «Explicar la desviación de la semana», cambiar el escenario a «Conservador» y descargar el CSV de palancas.'
    },
    render(root, ctx) {
      const L = ctx.local;
      const scen = L.scen || 'base';
      const k = SCEN[scen][1];
      const st = L.status || 'idle';
      const rows = LEVERS.map((l) => {
        const s = Math.round(l.saving * k);
        return Object.assign({}, l, { s, payback: +(l.capex / s * 12).toFixed(1), roi: Math.round((s / l.capex) * 100) });
      }).sort((a, b) => a.payback - b.payback);
      const best = rows[0];
      const perCar = COPQ_TOTAL / VEH_WEEK;
      const actions = st === 'idle' ? button({ label: 'Explicar la desviación de la semana', icon: 'play', variant: 'primary', attrs: { 'data-co-start': '1' } }) : button({ label: 'Volver a explicar', icon: 'rotate-ccw', variant: 'secondary', attrs: { 'data-co-reset': '1' } });
      const explain = st !== 'idle' ? html`<div id="co-a" class="mt-4"></div>` : '';
      const findings = st === 'done' ? html`<div class="mt-4"><div class="grid cols-2">
        ${tile({ title: 'Pintura · +64.900 € de contención en riesgo', icon: 'eye', tone: 'crit', sys: 'Visión artificial · SAP QM', kv: [['Causa', 'Filtro de techo de CP-ACB-2 saturado'], ['Retención', '38 carrocerías · QM-2026-4471'], ['Coste evitado', eur(45410)]], note: 'Con la retención y la inspección al 100 %, el repintado se sustituye por repaso donde es posible.' })}
        ${tile({ title: 'Montaje · garantía y contención de perfiles', icon: 'truck', tone: 'warn', sys: 'Sistema de garantía · SAP', kv: [['Causa', 'Lote PS-2609-044 con desecho del 2,7 %'], ['Contener ahora', '≈ 38.400 €'], ['Esperar a las reclamaciones', '≈ 320.000 €']], note: 'La regla de bloqueo con más del 1 % de desecho en recepción evitaría este tipo de escape (D7 del G8D).' })}
        ${tile({ title: 'Carrocerías · soldadura predictiva', icon: 'activity', tone: 'ok', sys: 'Atalaya · GMAO', kv: [['Acción', 'Cambio de electrodos a las 13:40'], ['Coste evitado', eur(86130)]], note: 'Es coste que no aparece en este cuadro porque no ha llegado a producirse.' })}
        ${tile({ title: 'Montaje · par del puesto 42', icon: 'cpu', tone: 'warn', sys: 'Autómatas PLC · SAP QM', kv: [['Verificación', eur(156 * 38)], ['Campaña en evaluación', '486 vehículos']], note: 'El coste del riesgo de seguridad no se calcula en euros: PR-CAL-004 clasifica la fijación como característica crítica.' })}
      </div></div>` : '';
      root.innerHTML = String(html`
        ${pageHead({ title: 'Coste de calidad y palancas de mejora', meta: [{ icon: 'factory', text: 'Planta de Vallmora' }, { icon: 'calendar', text: 'Semana 39 · 21–27/09/2026' }, { icon: 'euro', text: 'Coste estándar · estimación' }], desc: 'El coste es el eje de la planta. Agentic Platform explica cada desviación con los casos de la semana y ordena las palancas (robótica, fabricación aditiva, visión artificial y AGV) por su retorno.', actions })}
        <div class="kpis">
          ${kpi({ label: 'Coste de no calidad · semana 39', value: eur(COPQ_TOTAL), sub: 'Desecho, retrabajo, contención y garantía · 6 áreas', icon: 'euro', tone: 'warn' })}
          ${kpi({ label: 'Por vehículo fabricado', value: `${fmt.num(perCar, 0)} €`, sub: `${fmt.num(VEH_WEEK)} vehículos · objetivo 145 € por vehículo`, icon: 'truck', tone: 'warn' })}
          ${kpi({ label: 'Desviación frente al objetivo', value: `+${Math.round((COPQ_TOTAL / 1000 / 600 - 1) * 100)} %`, sub: 'Objetivo semanal de 600 k€', icon: 'gauge', tone: 'crit' })}
          ${kpi({ label: 'Mejor palanca (escenario ' + SCEN[scen][0].toLowerCase() + ')', value: `${fmt.num(best.payback, 1)} meses`, sub: `${best.name} · ahorro ${eur(best.s * 1000)} al año`, icon: 'bar-chart', tone: 'ok' })}
        </div>
        ${explain}${findings}
        <div class="grid cols-2 mt-4">
          ${card({ title: 'Coste de no calidad por área · semana 39', sub: 'SAP CO, SAP QM, GMAO y sistema de garantía · importes estimados', icon: 'bar-chart', body: table({ dense: true, cols: [{ label: 'Área', key: 'w' }, { label: 'Desecho', num: true, render: (r) => eur(r.desecho) }, { label: 'Retrabajo', num: true, render: (r) => eur(r.retrabajo) }, { label: 'Contención', num: true, render: (r) => eur(r.contencion) }, { label: 'Garantía', num: true, render: (r) => eur(r.garantia) }, { label: 'Total', num: true, render: (r) => eur(r.total) }], rows: COPQ }) })}
          ${card({ title: 'Evolución semanal', sub: 'Coste de no calidad en k€ · objetivo 600 k€', icon: 'activity', body: App.lineChart({ series: WEEKS, unit: 'k€', height: 230, threshold: { value: 600, label: 'Objetivo 600 k€', legend: 'Objetivo semanal 600 k€' }, yTicks: [500, 550, 600, 650, 700], xTicks: WEEKS.filter((_, i) => i % 3 === 0 || i === 11).map((w) => w.time), seriesLabel: 'Coste de no calidad semanal' }) })}
        </div>
        <div class="mt-4">${card({
          title: 'Palancas de mejora ordenadas por retorno', sub: `Escenario ${SCEN[scen][0].toLowerCase()} · ahorro anual estimado ×${String(k).replace('.', ',')} · inversión y ahorro en k€`, icon: 'layers',
          actions: html`${App.segmented({ name: 'scen', value: scen, options: Object.keys(SCEN).map((id) => ({ value: id, label: SCEN[id][0] })) })}${button({ label: 'Descargar CSV', icon: 'download', variant: 'ghost', size: 'sm', attrs: { 'data-co-csv': '1' } })}`,
          body: table({ dense: true, cols: [{ label: 'Palanca', render: (r) => html`<strong>${r.name}</strong><div class="muted small">${r.why}</div>` }, { label: 'Área', key: 'where' }, { label: 'Inversión', num: true, render: (r) => `${fmt.num(r.capex)} k€` }, { label: 'Ahorro anual', num: true, render: (r) => `${fmt.num(r.s)} k€` }, { label: 'Retorno', num: true, render: (r) => `${fmt.num(r.payback, 1)} meses` }, { label: 'Evidencia de hoy', key: 'today' }], rows }),
          footer: html`<p class="muted small">Supuestos para conversar, no una promesa: la inversión y el ahorro los confirma Control de gestión con los costes estándar de la planta. En el piloto se mide el coste evitado de los casos reales.</p>`
        })}</div>`);
      if (st !== 'idle') {
        const steps = [
          { agent: 'Control de gestión', system: 'SAP S/4HANA', action: 'Lee el coste de no calidad de la semana 39 por área', result: `${eur(COPQ_TOTAL)} · +${Math.round((COPQ_TOTAL / 1000 / 600 - 1) * 100)} % sobre el objetivo de 600 k€`, ms: 520, tone: 'warn' },
          { agent: 'Control de gestión', system: 'SAP S/4HANA', action: 'Compara cada área con la media de las 8 semanas anteriores', result: 'Pintura +96 % y Montaje +38 % explican el 84 % de la desviación', ms: 430, tone: 'warn' },
          { agent: 'Control de gestión', system: 'Visión artificial', action: 'Cruza Pintura con las alarmas de la semana', result: 'ALM-PIN-0550: 38 carrocerías de SEC-4412 y 64.900 € de contención en riesgo', ms: 380, tone: 'crit' },
          { agent: 'Control de gestión', system: 'Sistema de garantía', action: 'Cruza Montaje con reclamaciones y campañas', result: 'REC-2026-0214 y lote PS-2609-044: 1.370 vehículos con perfiles del lote', ms: 410, tone: 'warn' },
          { agent: 'Control de gestión', system: 'Atalaya', action: 'Busca costes evitados por alertas predictivas', result: 'SOL-LT-14: parada no planificada evitada, 86.130 € (estimación)', ms: 360, tone: 'ok' },
          { agent: 'Control de gestión', system: 'Modelo de lenguaje', action: 'Redacta la explicación para la reunión de coste de la semana', result: 'Resumen en 4 puntos, cada uno con su caso y su importe', ms: 3600 }
        ];
        const el = ctx.$('#co-a');
        if (el) {
          const stream = App.reasoningStream(el, steps, { title: 'Control de gestión · explicación de la semana', signal: ctx.signal, maxHeight: 280, instant: st === 'done', start: L.at });
          if (st === 'running') stream.done.then(() => { if (ctx.alive()) { ctx.setLocal({ status: 'done' }); App.outcome('coste', { status: 'approved', label: 'Desviación de la semana explicada' }); ctx.audit('Desviación de coste explicada', `Semana 39 · ${eur(COPQ_TOTAL)} · 4 causas`, 'Control de gestión'); ctx.rerender(); } });
        }
      }
      ctx.on('click', '[data-co-start]', () => { ctx.setLocal({ status: 'running', at: iso() }); ctx.audit('Explicación de coste solicitada', 'Semana 39', 'Control de gestión'); ctx.rerender(); });
      ctx.on('click', '[data-co-reset]', () => { ctx.setLocal({ status: 'idle' }); App.outcome('coste', null); ctx.rerender(); });
      ctx.on('segchange', '.seg', (e) => { ctx.setLocal({ scen: e.detail.value }); ctx.rerender(); });
      ctx.on('click', '[data-co-csv]', () => {
        const data = App.csv({ cols: [{ label: 'Palanca', key: 'name' }, { label: 'Área', key: 'where' }, { label: 'Inversión (k€)', key: 'capex' }, { label: 'Ahorro anual (k€)', key: 's' }, { label: 'Retorno (meses)', key: 'payback' }, { label: 'Escenario', value: () => SCEN[scen][0] }], rows });
        App.downloadFile('palancas-coste-calidad.csv', 'text/csv', data);
      });
    }
  });
})();
