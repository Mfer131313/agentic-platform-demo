/* Valdelinde · «Orquestador AS400» (tres escenarios y petición libre) y «Capa agéntica sobre AS400».
 * Todos los datos, programas y tablas son inventados para la demostración (MFM). Nada sale del navegador. */
(function () {
  'use strict';
  const App = window.App;
  const VD = window.VD;
  const { L } = VD;
  const { html, raw, icon, fmt, chip, card, kpi, table, pageHead, button, callout, segmented, planGraph, kv } = App;

  const num = (v, d) => fmt.num(v, d || 0);
  const eur = (v, d) => fmt.eur(v, d == null ? 2 : d);
  const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
  const DIRECTOR = L('Directora de Operaciones', 'Director of Operations');

  /* ================================================================ Escenario 1 · Rotura en Villaserena */

  /* [referencia, descripción, cajas pedidas, cajas que llegan] */
  const REFS = [
    ['0071203', L('Nectarina amarilla · caja 10 kg', 'Yellow nectarine · 10 kg case'), 220, 143],
    ['0071388', L('Uva blanca sin pepita · caja 8 kg', 'Seedless white grape · 8 kg case'), 180, 117],
    ['0071520', L('Plátano de Canarias · caja 18 kg', 'Canary banana · 18 kg case'), 260, 169],
    ['0071644', L('Tomate rama · caja 6 kg', 'Vine tomato · 6 kg case'), 200, 130],
    ['0071702', L('Melocotón rojo · caja 10 kg', 'Red peach · 10 kg case'), 140, 91]
  ];
  const ORDERED = sum(REFS, (r) => r[2]);
  const ARRIVING = sum(REFS, (r) => r[3]);

  /* [código, tienda, cajas pedidas, rotación en cajas/día, stock de seguridad en tienda] */
  const SHOPS = [
    ['T-001', 'Vecinal Robledar Centro', 96, 78, 0], ['T-003', 'Vecinal Robledar Polígono', 70, 44, 12],
    ['T-011', 'Vecinal Valdemora Avda. Madrid', 104, 82, 0], ['T-008', 'Vecinal Valdemora Gran Vía', 112, 78, 6],
    ['T-004', 'Vecinal Valdemora San Roque', 68, 40, 18], ['T-014', 'Vecinal Almedral', 74, 58, 0],
    ['T-016', 'Vecinal Torreclara', 52, 28, 20], ['T-023', 'Vecinal Navalén', 72, 54, 4],
    ['T-019', 'Vecinal Riofresno', 46, 24, 16], ['T-022', 'Vecinal Villaserena', 48, 27, 14],
    ['T-018', 'Vecinal Valsoto', 44, 22, 18], ['T-017', 'Vecinal Cantalar', 40, 20, 17],
    ['T-040', 'Vecinal Ferrenal Centro', 98, 80, 0], ['T-027', 'Vecinal Monteluz Centro', 76, 62, 8]
  ].map(([code, name, order, rot, stock]) => ({ code, name, order, rot, stock }));

  /* Reparto: primero cubrir la venta hasta la siguiente entrega (o un 30 % del pedido), el resto por rotación,
   * pesando el doble a quien no tiene stock de seguridad. Restos por mayor fracción. */
  (function allocate() {
    SHOPS.forEach((s) => {
      s.flat = Math.round((s.order * ARRIVING) / ORDERED);
      s.alloc = Math.min(s.order, Math.max(s.rot - s.stock, Math.round(s.order * 0.3)));
    });
    let left = ARRIVING - sum(SHOPS, (s) => s.alloc);
    while (left > 0) {
      const open = SHOPS.filter((s) => s.alloc < s.order);
      const w = (s) => s.rot * (s.stock === 0 ? 2 : 1);
      const total = sum(open, w);
      const shares = open.map((s) => ({ s, q: (left * w(s)) / total }));
      let given = 0;
      shares.forEach((x) => { const n = Math.min(Math.floor(x.q), x.s.order - x.s.alloc); x.s.alloc += n; given += n; });
      left -= given;
      if (!given) {
        shares.sort((a, b) => (b.q % 1) - (a.q % 1)).forEach((x) => { if (left > 0 && x.s.alloc < x.s.order) { x.s.alloc += 1; left -= 1; } });
      }
    }
    let diff = ARRIVING - sum(SHOPS, (s) => s.flat);
    for (let i = 0; diff !== 0; i += 1) { const d = Math.sign(diff); SHOPS[i % SHOPS.length].flat += d; diff -= d; }
  })();
  const short = (s, q) => s.stock + q < s.rot;
  const OUT_FLAT = SHOPS.filter((s) => short(s, s.flat)).length;
  const OUT_NEW = SHOPS.filter((s) => short(s, s.alloc)).length;

  /* ================================================================ Escenario 2 · Pedido de hostelería */

  /* [referencia, descripción, cantidad, unidad, precio de la unidad de venta, IVA, stock en MV01] */
  const ORDER = [
    ['0045895', L('AOVE Coop. Sierra Clara · caja de 4 garrafas de 5 L', 'Coop. Sierra Clara EVOO · case of 4 × 5 L'), 40, L('cajas', 'cases'), 109.6, 4, 52],
    ['0061210', L('Lavavajillas industrial · garrafa 10 L', 'Industrial dishwasher liquid · 10 L'), 6, L('uds.', 'units'), 18.9, 21, 31],
    ['0061344', L('Desengrasante de cocina · garrafa 5 L', 'Kitchen degreaser · 5 L'), 8, L('uds.', 'units'), 7.45, 21, 5],
    ['0062011', L('Papel secamanos industrial · pack de 6', 'Industrial hand towel roll · pack of 6'), 10, L('packs', 'packs'), 11.2, 21, 64]
  ].map(([ref, desc, qty, unit, price, vat, stock]) => ({ ref, desc, qty, unit, price, vat, stock, amount: Math.round(qty * price * 100) / 100 }));
  const BASE = sum(ORDER, (l) => l.amount);
  const VAT = sum(ORDER, (l) => Math.round(l.amount * l.vat) / 100);
  const TOTAL = BASE + VAT;
  const LIMIT = 18000;
  const RISK = 11240;
  const AVAILABLE = LIMIT - RISK;
  const Q3 = 21860;
  const rate = (v) => (v >= 25000 ? 2.5 : v >= 15000 ? 1.5 : 0);
  const rebate = (v) => Math.round(v * rate(v)) / 100;

  /* ================================================================ Escenario 3 · Oferta de AOVE 1 L */

  const COST = 5.36;
  const MIN_MARGIN = 6;
  const PVP = 7.45;
  const RIVAL = 6.19;
  const WEEKEND = 3900;
  const STOCK_PLAT = 18600;
  const STOCK_SHOPS = 9240;
  /* Reparto de demanda y stock de las 80 tiendas (pseudoaleatorio reproducible) */
  const NET80 = (function () {
    let seed = 4589;
    const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
    const d = Array.from({ length: 80 }, () => 0.5 + rnd());
    const s = Array.from({ length: 80 }, (_, i) => d[i] * (0.65 + rnd() * 1.3));
    const td = sum(d, (x) => x);
    const ts = sum(s, (x) => x);
    return d.map((x, i) => ({ demand: x / td, stock: (s[i] / ts) * STOCK_SHOPS }));
  })();
  function option(id, name, price, uplift) {
    const net = price / 1.04;
    const margin = ((net - COST) / net) * 100;
    const units = Math.round((WEEKEND * uplift) / 10) * 10;
    return {
      id, name, price, uplift, net, margin, units,
      unitMargin: net - COST,
      euros: units * (net - COST),
      replenish: NET80.filter((s) => s.demand * units > s.stock).length,
      cover: STOCK_PLAT + STOCK_SHOPS - units
    };
  }
  const OPTIONS = {
    A: option('A', L('Opción A · prudente', 'Option A · cautious'), 6.15, 1.6),
    B: option('B', L('Opción B · agresiva', 'Option B · aggressive'), 5.99, 2.3)
  };
  const NORMAL_EUROS = WEEKEND * (PVP / 1.04 - COST);

  /* ================================================================ Escenarios */

  const SCENARIOS = {
    logistica: {
      icon: 'truck',
      kicker: L('Escenario 1 · Logística', 'Scenario 1 · Logistics'),
      title: L('Rotura de stock en Villaserena', 'Stock shortage at Villaserena'),
      desc: L('Un camión de fruta llega con un 35 % menos. 14 tiendas Vecinal afectadas.', 'A fruit lorry arrives 35 % short. 14 Vecinal stores affected.'),
      request: L('Alerta: el camión de fruta de Hortofrutícola Los Llanos llega a Villaserena con un 35 % menos de mercancía. Afecta a los pedidos de 14 tiendas Vecinal. Propón el reparto.', 'Alert: the Hortofrutícola Los Llanos fruit lorry is arriving at Villaserena 35 % short. It affects orders from 14 Vecinal stores. Propose an allocation.'),
      agent: L('Logística', 'Logistics'),
      approver: L('Jefe de plataforma', 'Distribution Centre Manager'),
      program: 'PGM_REASIG',
      steps: () => [
        { agent: L('Orquestador', 'Orchestrator'), system: 'Agentic Platform', action: L('Recibe el aviso del proveedor y lo asigna al agente de Logística', 'Receives the supplier notice and assigns it to the Logistics agent'), result: L(`Llegan ${num(ARRIVING)} de ${num(ORDERED)} cajas pedidas (−35 %)`, `${num(ARRIVING)} of ${num(ORDERED)} ordered cases arriving (−35 %)`), tone: 'crit', ms: 500 },
        { agent: L('Logística', 'Logistics'), system: 'AS400 WMS', action: L('Consulta el stock de la plataforma y las líneas de pedido de las tiendas', 'Reads distribution centre stock and store order lines'), result: L(`${REFS.length} referencias · ${SHOPS.length} tiendas · ${SHOPS.length * REFS.length} líneas de pedido`, `${REFS.length} products · ${SHOPS.length} stores · ${SHOPS.length * REFS.length} order lines`), ms: 900, ibmi: { method: 'GET', path: '/iws/v1/stock/villaserena', program: 'PGM_CONSTK', sql: [['SELECT', 'STKALM01', REFS.length], ['SELECT', 'PEDLIN', SHOPS.length * REFS.length]] } },
        { agent: L('Logística', 'Logistics'), system: 'AS400 (IBM i)', action: L('Calcula la rotación de cada tienda en las últimas 4 semanas', 'Works out each store’s rotation over the last 4 weeks'), result: L(`${SHOPS.filter((s) => s.stock === 0).length} tiendas sin stock de seguridad`, `${SHOPS.filter((s) => s.stock === 0).length} stores with no safety stock`), tone: 'warn', ms: 1100, ibmi: { method: 'GET', path: '/iws/v1/rotacion/tiendas', program: 'PGM_ROTTDA', sql: [['SELECT', 'VTAHIST', SHOPS.length * REFS.length * 4]] } },
        { agent: L('Logística', 'Logistics'), system: 'AS400 WMS', action: L('Revisa lotes y fechas para servir primero el que antes caduca (FEFO)', 'Checks lots and dates so the earliest expiry ships first (FEFO)'), result: L('2 lotes por referencia: el de vida más corta va a las tiendas que más rotan', '2 lots per product: the shorter-life lot goes to the fastest stores'), ms: 700, ibmi: { method: 'GET', path: '/iws/v1/lotes/villaserena', program: 'PGM_LOTCAD', sql: [['SELECT', 'LOTSTK', REFS.length * 2]] } },
        { agent: L('Logística', 'Logistics'), system: 'Agentic Platform', action: L('Simula el reparto lineal y uno por rotación y stock de seguridad', 'Simulates a flat allocation and one by rotation and safety stock'), result: L(`Tiendas sin producto antes de la próxima entrega: ${OUT_FLAT} con reparto lineal, ${OUT_NEW} con el propuesto`, `Stores running out before the next delivery: ${OUT_FLAT} with a flat split, ${OUT_NEW} with the proposal`), tone: 'ok', ms: 900 }
      ],
      view: () => html`
        <div class="grid cols-4 vd-kpis">
          ${kpi({ label: L('Cajas que llegan', 'Cases arriving'), value: `${num(ARRIVING)} / ${num(ORDERED)}`, sub: L('35 % menos de lo pedido', '35 % less than ordered'), icon: 'truck', tone: 'crit' })}
          ${kpi({ label: L('Tiendas afectadas', 'Stores affected'), value: SHOPS.length, sub: L('Vecinal · entrega de hoy', 'Vecinal · today’s delivery'), icon: 'building' })}
          ${kpi({ label: L('En rotura con reparto lineal', 'Short with flat split'), value: OUT_FLAT, sub: L('antes de la entrega de mañana', 'before tomorrow’s delivery'), icon: 'alert-triangle', tone: 'warn' })}
          ${kpi({ label: L('En rotura con la propuesta', 'Short with the proposal'), value: OUT_NEW, sub: L('según la venta prevista', 'on forecast sales'), icon: 'check-circle', tone: OUT_NEW ? 'warn' : 'ok' })}
        </div>
        ${card({ title: L('Reparto propuesto por tienda', 'Proposed allocation by store'), sub: L('Prioridad: cubrir la venta hasta la siguiente entrega; el resto, por rotación, con doble peso si no hay stock de seguridad', 'Priority: cover sales until the next delivery; the rest by rotation, double weight with no safety stock'), icon: 'list-checks', flush: true, body: table({ dense: true, rows: SHOPS, cols: [
          { label: L('Tienda', 'Store'), render: (s) => html`<strong>${s.name}</strong><span class="muted xs vd-block">${s.code}</span>` },
          { label: L('Pedido', 'Ordered'), num: true, render: (s) => num(s.order) },
          { label: L('Venta/día', 'Sales/day'), num: true, render: (s) => num(s.rot) },
          { label: L('Stock seg.', 'Safety stock'), num: true, render: (s) => (s.stock ? num(s.stock) : chip('crit', '0')) },
          { label: L('Lineal 65 %', 'Flat 65 %'), num: true, render: (s) => html`<span class="${short(s, s.flat) ? 'vd-bad' : 'muted'}">${num(s.flat)}</span>` },
          { label: L('Propuesta', 'Proposal'), num: true, render: (s) => html`<strong>${num(s.alloc)}</strong>` },
          { label: L('Hasta la próxima entrega', 'Until next delivery'), render: (s) => (short(s, s.alloc) ? chip('crit', L('Rotura', 'Short')) : chip('ok', L('Cubierta', 'Covered'))) }
        ] }) })}
        <p class="muted xs">${L('Referencias', 'Products')}: ${REFS.map((r) => `${r[1]} (${r[3]}/${r[2]})`).join(' · ')}</p>`,
      approval: () => ({
        title: L(`Reasignar ${num(ARRIVING)} cajas entre ${SHOPS.length} tiendas`, `Reallocate ${num(ARRIVING)} cases across ${SHOPS.length} stores`),
        summary: L('Se ejecutará el programa del ERP que reasigna las líneas de pedido y avisa al almacén. Hasta tu OK no se escribe nada.', 'The ERP program that reallocates order lines and notifies the warehouse will run. Nothing is written until your OK.'),
        scope: [
          { label: L('Líneas de pedido', 'Order lines'), value: `${SHOPS.length * REFS.length} · VALDEDTA.PEDLIN` },
          { label: L('Cajas sin servir', 'Cases not served'), value: `${num(ORDERED - ARRIVING)}` },
          { label: L('Almacén', 'Warehouse'), value: L('Pistolas de radiofrecuencia actualizadas', 'Radio-frequency guns updated') }
        ],
        effects: [
          L('AS400: VALDELIB/PGM_REASIG reasigna las líneas con las reglas y bloqueos del ERP', 'AS400: VALDELIB/PGM_REASIG reallocates the lines with the ERP’s rules and locks'),
          L('Cola de datos DTAQ_PICK: las pistolas de picking reciben las nuevas cantidades', 'Data queue DTAQ_PICK: picking guns get the new quantities'),
          L('Teams: aviso a los encargados de las 14 tiendas con su cantidad', 'Teams: notice to the 14 store managers with their quantity')
        ]
      }),
      exec: () => [
        { agent: L('Logística', 'Logistics'), system: 'AS400 (IBM i)', action: L('Llama a PGM_REASIG con el reparto aprobado', 'Calls PGM_REASIG with the approved allocation'), result: L(`${SHOPS.length * REFS.length} líneas reasignadas por el programa del ERP · código 0000`, `${SHOPS.length * REFS.length} lines reallocated by the ERP program · code 0000`), tone: 'ok', ms: 1200, ibmi: { method: 'POST', program: 'PGM_REASIG', sql: [['UPDATE', 'PEDLIN', SHOPS.length * REFS.length], ['UPDATE', 'STKALM01', REFS.length]], dataq: 'DTAQ_PICK', latency: 38 } },
        { agent: L('Logística', 'Logistics'), system: 'AS400 WMS', action: L('Comprueba que radiofrecuencia ha recogido las nuevas cantidades', 'Checks the radio-frequency system has picked up the new quantities'), result: L('Mensajes consumidos · preparación actualizada', 'Messages consumed · picking updated'), tone: 'ok', ms: 800, ibmi: { method: 'GET', path: '/iws/v1/picking/villaserena', program: 'PGM_ESTPIC', sql: [['SELECT', 'PICKCAB', SHOPS.length]] } },
        { agent: L('Orquestador', 'Orchestrator'), system: 'Microsoft Teams', action: L('Avisa a los encargados de las tiendas', 'Notifies store managers'), result: L('14 avisos preparados y enviados (simulado)', '14 notices prepared and sent (simulated)'), tone: 'ok', ms: 600 }
      ],
      done: () => L(`Reparto aplicado: ${num(ARRIVING)} cajas entre ${SHOPS.length} tiendas, picking actualizado y ${OUT_NEW} tiendas en rotura prevista.`, `Allocation applied: ${num(ARRIVING)} cases across ${SHOPS.length} stores, picking updated and ${OUT_NEW} stores forecast to run short.`)
    },

    comercial: {
      icon: 'users',
      kicker: L('Escenario 2 · Comercial B2B y riesgo', 'Scenario 2 · B2B sales and credit'),
      title: L('Pedido urgente de hostelería', 'Urgent hospitality order'),
      desc: L('Restaurante La Atalaya de Valdemora pide 40 cajas de AOVE y limpieza, y pregunta por su rappel.', 'Restaurante La Atalaya de Valdemora orders 40 cases of EVOO and cleaning supplies, and asks about its rebate.'),
      request: L('El cliente 4300892, Restaurante La Atalaya de Valdemora, necesita con urgencia 40 cajas de AOVE y productos de limpieza para un evento, y pregunta cuánto rappel lleva acumulado.', 'Customer 4300892, Restaurante La Atalaya de Valdemora, urgently needs 40 cases of EVOO and cleaning products for an event, and asks how much rebate it has built up.'),
      agent: L('Comercial B2B', 'B2B Sales'),
      approver: L('Jefe de Mayorval Valdemora', 'Mayorval Valdemora Manager'),
      program: 'PGM_ALTPED',
      steps: () => [
        { agent: L('Comercial B2B', 'B2B Sales'), system: 'AS400 (IBM i)', action: L('Lee la ficha del cliente 4300892', 'Reads customer 4300892’s record'), result: L('Restaurante La Atalaya de Valdemora · tarifa T03 Hostelería · recibo a 30 días', 'Restaurante La Atalaya de Valdemora · price list T03 Hospitality · 30-day direct debit'), ms: 600, ibmi: { method: 'GET', path: '/iws/v1/clientes/4300892', program: 'PGM_CONCLI', sql: [['SELECT', 'CLIMAE', 1]] } },
        { agent: L('Riesgo', 'Credit'), system: 'AS400 (IBM i)', action: L('Comprueba el riesgo contable con el programa del ERP', 'Checks credit exposure with the ERP program'), result: L(`Límite ${eur(LIMIT, 0)} · riesgo vivo ${eur(RISK, 0)} · sin impagados · disponible ${eur(AVAILABLE, 0)}`, `Limit ${eur(LIMIT, 0)} · exposure ${eur(RISK, 0)} · nothing overdue · available ${eur(AVAILABLE, 0)}`), tone: 'ok', ms: 800, ibmi: { method: 'POST', program: 'PGM_CHKRIE', sql: [['SELECT', 'CLIMAE', 1], ['SELECT', 'CARTERA', 12]] } },
        { agent: L('Comercial B2B', 'B2B Sales'), system: 'AS400 WMS', action: L('Verifica el stock en Mayorval Valdemora (almacén MV01)', 'Checks stock at Mayorval Valdemora (warehouse MV01)'), result: L('AOVE disponible (52 cajas) · faltan 3 garrafas de desengrasante: hay en Mayorval Ferrenal para mañana a las 07:00', 'EVOO available (52 cases) · 3 degreaser containers short: Mayorval Ferrenal can supply them tomorrow 07:00'), tone: 'warn', ms: 900, ibmi: [{ method: 'GET', path: '/iws/v1/stock/MV01', program: 'PGM_CONSTK', sql: [['SELECT', 'STKALM01', ORDER.length]] }, { method: 'GET', path: '/iws/v1/stock/MV02?art=0061344', program: 'PGM_CONSTK', sql: [['SELECT', 'STKALM01', 1]] }] },
        { agent: L('Comercial B2B', 'B2B Sales'), system: 'AS400 (IBM i)', action: L('Aplica su tarifa y calcula el rappel del trimestre', 'Applies its price list and works out the quarterly rebate'), result: L(`Pedido ${eur(TOTAL)} con IVA · rappel acumulado ${eur(rebate(Q3))} (${num(rate(Q3), 1)} %)`, `Order ${eur(TOTAL)} incl. VAT · rebate to date ${eur(rebate(Q3))} (${num(rate(Q3), 1)} %)`), tone: 'ok', ms: 800, ibmi: { method: 'GET', path: '/iws/v1/tarifas/4300892', program: 'PGM_TARCLI', sql: [['SELECT', 'TARIFA', ORDER.length], ['SELECT', 'RAPPEL', 1]] } }
      ],
      view: () => html`
        <div class="grid cols-4 vd-kpis">
          ${kpi({ label: L('Pedido con IVA', 'Order incl. VAT'), value: eur(TOTAL), sub: L(`Base ${eur(BASE)}`, `Net ${eur(BASE)}`), icon: 'euro' })}
          ${kpi({ label: L('Riesgo disponible', 'Credit available'), value: eur(AVAILABLE, 0), sub: L(`Quedarían ${eur(AVAILABLE - TOTAL)}`, `${eur(AVAILABLE - TOTAL)} would remain`), icon: 'shield-check', tone: 'ok' })}
          ${kpi({ label: L('Rappel acumulado hoy', 'Rebate to date'), value: eur(rebate(Q3)), sub: L(`${num(rate(Q3), 1)} % sobre ${eur(Q3, 0)}`, `${num(rate(Q3), 1)} % on ${eur(Q3, 0)}`), icon: 'activity' })}
          ${kpi({ label: L('Rappel con este pedido', 'Rebate with this order'), value: eur(rebate(Q3 + BASE)), sub: L(`Salta al tramo del ${num(rate(Q3 + BASE), 1)} %`, `Moves up to the ${num(rate(Q3 + BASE), 1)} % tier`), icon: 'arrow-right', tone: 'ok' })}
        </div>
        ${callout({ tone: 'brand', icon: 'info', title: L('Dato para el comercial', 'Worth telling the customer'), body: L(`Con ${eur(BASE)} más antes del cierre del trimestre (mañana, 30/09) supera los 25.000 € y su rappel pasa de ${eur(rebate(Q3))} a ${eur(rebate(Q3 + BASE))}. Condiciones de tramos inventadas para la demo.`, `With ${eur(BASE)} more before the quarter closes (tomorrow, 30/09) it passes €25,000 and its rebate goes from ${eur(rebate(Q3))} to ${eur(rebate(Q3 + BASE))}. Tier terms are made up for the demo.`) })}
        ${card({ title: L('Líneas del pedido · tarifa T03', 'Order lines · price list T03'), icon: 'clipboard', flush: true, body: table({ dense: true, rows: ORDER, cols: [
          { label: L('Artículo', 'Product'), render: (l) => html`<strong>${l.desc}</strong><span class="muted xs vd-block">${l.ref}</span>` },
          { label: L('Cantidad', 'Quantity'), num: true, render: (l) => `${num(l.qty)} ${l.unit}` },
          { label: L('Precio', 'Price'), num: true, render: (l) => eur(l.price) },
          { label: L('IVA', 'VAT'), num: true, render: (l) => `${l.vat} %` },
          { label: L('Importe', 'Amount'), num: true, render: (l) => eur(l.amount) },
          { label: L('Stock MV01', 'MV01 stock'), render: (l) => (l.stock >= l.qty ? chip('ok', num(l.stock)) : chip('warn', L(`${l.stock} + ${l.qty - l.stock} desde Ferrenal`, `${l.stock} + ${l.qty - l.stock} from Ferrenal`))) }
        ] }) })}`,
      approval: () => ({
        title: L(`Alta de pedido · cliente 4300892 · ${eur(TOTAL)}`, `Create order · customer 4300892 · ${eur(TOTAL)}`),
        summary: L('Se ejecutará el alta de pedido del ERP, que genera el albarán y lo deja listo para preparar. Hasta tu OK no se crea nada.', 'The ERP order-entry program will run, create the delivery note and leave it ready to pick. Nothing is created until your OK.'),
        scope: [
          { label: L('Líneas', 'Lines'), value: L('4 artículos · desengrasante en dos entregas', '4 products · degreaser in two deliveries') },
          { label: L('Riesgo', 'Credit'), value: L(`${eur(TOTAL)} de ${eur(AVAILABLE, 0)} disponibles`, `${eur(TOTAL)} of ${eur(AVAILABLE, 0)} available`) },
          { label: L('Almacén', 'Warehouse'), value: 'Mayorval Valdemora (MV01) · Mayorval Ferrenal' }
        ],
        effects: [
          L('AS400: VALDELIB/PGM_ALTPED crea el pedido en PEDCAB y PEDLIN y el albarán', 'AS400: VALDELIB/PGM_ALTPED creates the order in PEDCAB and PEDLIN and the delivery note'),
          L('Cola de datos DTAQ_PICK: el pedido entra en preparación', 'Data queue DTAQ_PICK: the order goes to picking'),
          L('Borrador de respuesta al cliente, sin enviar', 'Draft reply to the customer, not sent')
        ]
      }),
      exec: () => [
        { agent: L('Comercial B2B', 'B2B Sales'), system: 'AS400 (IBM i)', action: L('Llama a PGM_ALTPED con las líneas aprobadas', 'Calls PGM_ALTPED with the approved lines'), result: L('Pedido PV-26-118204 · albarán AL-MV01-004418 · código 0000', 'Order PV-26-118204 · delivery note AL-MV01-004418 · code 0000'), tone: 'ok', ms: 1200, ibmi: { method: 'POST', program: 'PGM_ALTPED', sql: [['INSERT', 'PEDCAB', 1], ['INSERT', 'PEDLIN', 5], ['INSERT', 'ALBCAB', 1], ['UPDATE', 'STKALM01', 5], ['UPDATE', 'CLIMAE', 1]], dataq: 'DTAQ_PICK', latency: 46 } },
        { agent: L('Comercial B2B', 'B2B Sales'), system: 'AS400 WMS', action: L('Confirma que el pedido está en la cola de preparación', 'Confirms the order is in the picking queue'), result: L('Listo para preparación en Mayorval Valdemora', 'Ready to pick at Mayorval Valdemora'), tone: 'ok', ms: 600, ibmi: { method: 'GET', path: '/iws/v1/pedidos/PV-26-118204', program: 'PGM_ESTPED', sql: [['SELECT', 'PEDCAB', 1]] } },
        { agent: L('Comercial B2B', 'B2B Sales'), system: 'Outlook', action: L('Prepara la respuesta al cliente', 'Drafts the reply to the customer'), result: L('Borrador guardado, pendiente de que lo envíe el comercial', 'Draft saved for the sales rep to send'), ms: 700 }
      ],
      after: () => callout({ tone: 'brand', icon: 'mail', title: L('Borrador para el cliente (sin enviar)', 'Draft to the customer (not sent)'), body: L(`«Pedido PV-26-118204 confirmado por ${eur(TOTAL)} (IVA incluido). Hoy preparamos en Mayorval Valdemora todo salvo ${ORDER[2].qty - ORDER[2].stock} garrafas de desengrasante, que llegan desde Ferrenal mañana a las 07:00. Su rappel del trimestre queda en ${eur(rebate(Q3 + BASE))} (${num(rate(Q3 + BASE), 1)} %), a confirmar al cierre.»`, `“Order PV-26-118204 confirmed for ${eur(TOTAL)} (VAT included). We are picking everything today at Mayorval Valdemora except ${ORDER[2].qty - ORDER[2].stock} degreaser containers, arriving from Ferrenal tomorrow at 07:00. Your quarterly rebate stands at ${eur(rebate(Q3 + BASE))} (${num(rate(Q3 + BASE), 1)} %), to be confirmed at quarter close.”`) }),
      done: () => L('Pedido PV-26-118204 creado en el AS400, albarán AL-MV01-004418 y en preparación.', 'Order PV-26-118204 created on the AS400, delivery note AL-MV01-004418, now picking.')
    },

    pricing: {
      icon: 'euro',
      kicker: L('Escenario 3 · Pricing y promociones', 'Scenario 3 · Pricing and promotions'),
      title: L('Oferta flash de AOVE 1 L', 'EVOO 1 L flash offer'),
      desc: L('Oferta de fin de semana en la provincia de Valdemora para responder a la competencia.', 'Weekend offer in Valdemora province to answer a competitor.'),
      request: L('Dirección comercial quiere una oferta agresiva este fin de semana en Aceite de Oliva Virgen Extra 1 L (código 0045892) para responder a la competencia en la provincia de Valdemora. Simula opciones.', 'Sales management wants an aggressive offer this weekend on Extra Virgin Olive Oil 1 L (code 0045892) to answer competitors in Valdemora province. Simulate options.'),
      agent: L('Pricing', 'Pricing'),
      approver: L('Dirección Comercial', 'Sales Management'),
      program: 'PGM_UPDTAR',
      choose: true,
      steps: () => [
        { agent: L('Pricing', 'Pricing'), system: 'AS400 (IBM i)', action: L('Lee coste medio, margen mínimo y precio del artículo 0045892', 'Reads average cost, minimum margin and price of article 0045892'), result: L(`Coste medio ${eur(COST)} · margen mínimo ${MIN_MARGIN} % · PVP actual ${eur(PVP)}`, `Average cost ${eur(COST)} · minimum margin ${MIN_MARGIN} % · current price ${eur(PVP)}`), ms: 600, ibmi: { method: 'GET', path: '/iws/v1/articulos/0045892', program: 'PGM_CONART', sql: [['SELECT', 'ARTMAEST', 1]] } },
        { agent: L('Pricing', 'Pricing'), system: 'AS400 WMS', action: L('Suma el stock de la plataforma y de las 80 tiendas', 'Adds up stock at the distribution centre and 80 stores'), result: L(`${num(STOCK_PLAT)} en Villaserena y Robledar · ${num(STOCK_SHOPS)} en tiendas`, `${num(STOCK_PLAT)} at Villaserena and Robledar · ${num(STOCK_SHOPS)} in stores`), ms: 800, ibmi: { method: 'GET', path: '/iws/v1/stock/articulo/0045892', program: 'PGM_CONSTK', sql: [['SELECT', 'STKALM01', 3], ['SELECT', 'STKTDA', 80]] } },
        { agent: L('Pricing', 'Pricing'), system: 'AS400 (IBM i)', action: L('Consulta la venta de los últimos 8 fines de semana', 'Reads sales for the last 8 weekends'), result: L(`${num(WEEKEND)} unidades en un fin de semana normal`, `${num(WEEKEND)} units on a normal weekend`), ms: 900, ibmi: { method: 'GET', path: '/iws/v1/ventas/articulo/0045892', program: 'PGM_VTAART', sql: [['SELECT', 'VTAHIST', 640]] } },
        { agent: L('Pricing', 'Pricing'), system: 'Agentic Platform', action: L(`Simula dos precios frente al competidor a ${eur(RIVAL)}`, `Simulates two prices against a competitor at ${eur(RIVAL)}`), result: L('Dos opciones con margen sobre el mínimo y stock suficiente', 'Two options above minimum margin with enough stock'), tone: 'ok', ms: 900 }
      ],
      view: (run) => html`
        <div class="vd-options">${['A', 'B'].map((k) => { const o = OPTIONS[k]; const sel = run.option === k; return html`<button type="button" class="vd-option${sel ? ' is-selected' : ''}" data-vd-option="${k}" data-run="${run.id}" aria-pressed="${sel ? 'true' : 'false'}" ${run.status === 'await' ? '' : raw('disabled')}>
          <span class="vd-option-name">${o.name}${sel ? chip('brand', L('Elegida', 'Selected'), { dot: false }) : ''}</span>
          <span class="vd-option-price">${eur(o.price)}</span>
          ${kv([
            [L('Margen sobre venta', 'Margin on sales'), L(`${num(o.margin, 1)} % (mínimo ${MIN_MARGIN} %)`, `${num(o.margin, 1)} % (minimum ${MIN_MARGIN} %)`)],
            [L('Frente al competidor', 'Against competitor'), `−${eur(RIVAL - o.price)}`],
            [L('Venta prevista', 'Forecast sales'), L(`${num(o.units)} uds. (×${num(o.uplift, 1)})`, `${num(o.units)} units (×${num(o.uplift, 1)})`)],
            [L('Margen bruto del fin de semana', 'Weekend gross margin'), eur(o.euros, 0)],
            [L('Stock tras el fin de semana', 'Stock after the weekend'), L(`${num(o.cover)} uds. en la red`, `${num(o.cover)} units across the network`)],
            [L('Tiendas a reponer antes del viernes', 'Stores to restock by Friday'), L(`${o.replenish} de 80`, `${o.replenish} of 80`)]
          ])}
        </button>`; })}</div>
        ${callout({ tone: 'warn', icon: 'info', title: L('Lectura del agente', 'Agent’s reading'), body: L(`Un fin de semana normal deja ${eur(NORMAL_EUROS, 0)} de margen bruto en este artículo: las dos ofertas dejan menos y compran volumen y tráfico. A conserva más colchón sobre el margen mínimo; B se separa más del competidor y exige más reposición. Las ventas previstas son un supuesto.`, `A normal weekend earns ${eur(NORMAL_EUROS, 0)} gross margin on this article: both offers earn less and buy volume and footfall. A keeps more headroom over minimum margin; B undercuts further and needs more restocking. Forecast sales are an assumption.`) })}`,
      approval: (run) => {
        const o = OPTIONS[run.option];
        if (!o) return null;
        return {
          title: L(`${o.name}: AOVE 1 L a ${eur(o.price)} en 80 tiendas`, `${o.name}: EVOO 1 L at ${eur(o.price)} in 80 stores`),
          summary: L('Se programará la bajada nocturna con el programa de tarifas del ERP y la vuelta al precio actual el lunes. La reposición extra irá en un pedido aparte, con su propia aprobación.', 'The ERP price program will schedule the overnight change and the return to the current price on Monday. Extra restocking goes in a separate order with its own approval.'),
          scope: [
            { label: L('Precio', 'Price'), value: `${eur(PVP)} → ${eur(o.price)}` },
            { label: L('Vigencia', 'Validity'), value: L('Sábado 03/10 00:00 a domingo 04/10 23:59', 'Saturday 03/10 00:00 to Sunday 04/10 23:59') },
            { label: L('Alcance', 'Reach'), value: L('TPV, balanzas y etiquetas electrónicas de 80 tiendas', 'POS, scales and electronic shelf labels in 80 stores') }
          ],
          effects: [
            L('AS400: VALDELIB/PGM_UPDTAR programa la tarifa y su reversión', 'AS400: VALDELIB/PGM_UPDTAR schedules the price and its reversal'),
            L('Colas de datos DTAQ_TPV, DTAQ_BAL y DTAQ_ETIQ: bajada la noche del viernes 02/10', 'Data queues DTAQ_TPV, DTAQ_BAL and DTAQ_ETIQ: download on Friday night 02/10'),
            L('Registro de la decisión con coste, margen y supuestos', 'Decision recorded with cost, margin and assumptions')
          ]
        };
      },
      exec: (run) => {
        const o = OPTIONS[run.option];
        return [
          { agent: L('Pricing', 'Pricing'), system: 'AS400 (IBM i)', action: L(`Llama a PGM_UPDTAR con ${eur(o.price)} para el fin de semana`, `Calls PGM_UPDTAR with ${eur(o.price)} for the weekend`), result: L('Tarifa programada y reversión el lunes 05/10 00:00 · código 0000', 'Price scheduled, reverting Monday 05/10 00:00 · code 0000'), tone: 'ok', ms: 1300, ibmi: { method: 'POST', program: 'PGM_UPDTAR', sql: [['INSERT', 'TARPROMO', 1], ['UPDATE', 'TARIFA', 80]], dataq: ['DTAQ_TPV', 'DTAQ_BAL', 'DTAQ_ETIQ'], latency: 52 } },
          { agent: L('Pricing', 'Pricing'), system: 'AS400 (IBM i)', action: L('Verifica que la tarifa queda pendiente para las 80 tiendas', 'Checks the price is pending for all 80 stores'), result: L('80 de 80 tiendas con la bajada programada', '80 of 80 stores scheduled'), tone: 'ok', ms: 700, ibmi: { method: 'GET', path: '/iws/v1/tarifas/promo/0045892', program: 'PGM_CONTAR', sql: [['SELECT', 'TARPROMO', 1], ['SELECT', 'TARIFA', 80]] } }
        ];
      },
      done: (run) => L(`${OPTIONS[run.option].name} programada: AOVE 1 L a ${eur(OPTIONS[run.option].price)} el 3 y 4 de octubre en 80 tiendas.`, `${OPTIONS[run.option].name} scheduled: EVOO 1 L at ${eur(OPTIONS[run.option].price)} on 3–4 October in 80 stores.`)
    },

    /* Consulta libre de solo lectura */
    consulta: {
      icon: 'search',
      kicker: L('Consulta libre · solo lectura', 'Free query · read-only'),
      title: L('Stock y precio del AOVE 1 L', 'EVOO 1 L stock and price'),
      agent: L('Consultas', 'Queries'),
      readOnly: true,
      steps: () => [
        { agent: L('Consultas', 'Queries'), system: 'AS400 (IBM i)', action: L('Lee la ficha del artículo 0045892', 'Reads article 0045892’s record'), result: L(`PVP ${eur(PVP)} · coste medio ${eur(COST)}`, `Price ${eur(PVP)} · average cost ${eur(COST)}`), ms: 600, ibmi: { method: 'GET', path: '/iws/v1/articulos/0045892', program: 'PGM_CONART', sql: [['SELECT', 'ARTMAEST', 1]] } },
        { agent: L('Consultas', 'Queries'), system: 'AS400 WMS', action: L('Lee el stock en plataforma y tiendas', 'Reads stock at the distribution centre and stores'), result: L(`${num(STOCK_PLAT + STOCK_SHOPS)} unidades en la red`, `${num(STOCK_PLAT + STOCK_SHOPS)} units across the network`), tone: 'ok', ms: 700, ibmi: { method: 'GET', path: '/iws/v1/stock/articulo/0045892', program: 'PGM_CONSTK', sql: [['SELECT', 'STKALM01', 3], ['SELECT', 'STKTDA', 80]] } }
      ],
      view: () => card({ title: 'AOVE Coop. Sierra Clara 1 L · 0045892', icon: 'box', body: kv([
        [L('PVP actual', 'Current price'), eur(PVP)], [L('Coste medio ponderado', 'Weighted average cost'), eur(COST)],
        [L('Margen sobre venta', 'Margin on sales'), `${num(((PVP / 1.04 - COST) / (PVP / 1.04)) * 100, 1)} %`],
        [L('Plataforma', 'Distribution centre'), num(STOCK_PLAT)], [L('En 80 tiendas', 'In 80 stores'), num(STOCK_SHOPS)]
      ], { cols: 2 }) })
    }
  };
  const MAIN = ['logistica', 'comercial', 'pricing'];

  /* ================================================================ Petición libre */

  const fold = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const INTENTS = {
    logistica: /camion|villaserena|reparto|reparte|rotura|35|fruta|refrigerad|reasign|lorry|truck|shortage|allocat/g,
    comercial: /atalaya|4300892|cliente|rappel|pedido|hosteler|mayorval|restaurante|riesgo|customer|order|rebate|credit/g,
    pricing: /oferta|promoc|promo\b|flash|competencia|competidor|bajar|rebaja|offer|promotion|competitor/g
  };
  /* Una sola palabra basta si identifica el escenario; si es genérica («pedido», «cliente») hacen falta dos. */
  const STRONG = /atalaya|4300892|rappel|rebate|villaserena|camion|lorry|truck|oferta|promocion|flash|\boffer\b|promotion/;
  function route(text) {
    const t = fold(text);
    const scores = MAIN.map((k) => ({ k, found: Array.from(new Set(t.match(INTENTS[k]) || [])) }))
      .map((x) => ({ k: x.k, n: x.found.length, strong: x.found.some((w) => STRONG.test(w)) }))
      .sort((a, b) => b.n - a.n || Number(b.strong) - Number(a.strong));
    const about = /aove|aceite|0045892|olive|evoo/.test(t);
    const asksData = /stock|precio|pvp|coste|margen|cuanto|price|cost|margin|how (much|many)/.test(t);
    if (about && asksData && !scores.some((s) => s.strong)) return 'consulta';
    return scores[0].n >= 2 || scores[0].strong ? scores[0].k : null;
  }
  const YES = /^\s*(ok|okay|vale|confirmo|confirmado|apruebo|aprobado|aprobar|adelante|ejecuta|si|yes|confirm|approve|approved|go ahead)\b/;
  const NO = /^\s*(no|rechazo|rechazar|rechazado|cancela|cancelar|reject|cancel)\b/;
  const PICK = /^\s*(?:opcion|option)?\s*([ab])\s*$|(?:opcion|option)\s*([ab])\b/;

  /* ================================================================ Escena del orquestador */

  const iso = () => App.now().toISOString().slice(0, 19);
  const bubble = (who, body) => html`<div class="vd-msg is-${who}"><span class="vd-avatar" aria-hidden="true">${who === 'user' ? icon('user', 16) : icon('cpu', 16)}</span><div class="vd-bubble">${body}</div></div>`;

  App.scene({
    id: 'orquestador', order: 1, section: 'AS400 (IBM i)', nav: L('Orquestador AS400', 'AS400 Orchestrator'), title: L('Sistema Central de Agentes IA · Valdelinde (IBM i)', 'Central AI Agent System · Valdelinde (IBM i)'), icon: 'cpu',
    presenter: {
      say: [
        L('Cada respuesta tiene dos caras: la vista de negocio y la traza de lo que se ha llamado en el AS400.', 'Every answer has two sides: the business view and the trace of what was called on the AS400.'),
        L('Los agentes no escriben en las tablas: llaman a los mismos programas RPG del ERP, con sus validaciones y permisos.', 'Agents do not write to tables: they call the same ERP RPG programs, with their validations and permissions.'),
        L('Nada se modifica sin un OK. Se puede pulsar el botón o escribir «OK» en la caja.', 'Nothing changes without an OK. Press the button or type “OK” in the box.')
      ],
      next: L('Lanza el escenario 1, enseña la consola y aprueba escribiendo «OK».', 'Run scenario 1, show the console and approve by typing “OK”.')
    },
    render(rootEl, ctx) {
      const runs = ctx.local.runs || [];
      const busy = runs.some((r) => r.status === 'running' || r.status === 'executing');
      const pending = runs.slice().reverse().find((r) => r.status === 'await');
      const save = (list) => ctx.setLocal({ runs: list });
      const patch = (id, p) => save((ctx.local.runs || []).map((r) => (r.id === id ? Object.assign({}, r, p) : r)));

      const intro = bubble('bot', html`<p><strong>${L('Buenos días. Soy el Sistema Central de Agentes IA de Valdelinde (IBM i).', 'Good morning. I am Valdelinde’s Central AI Agent System (IBM i).')}</strong></p>
        <p>${L('Consulto el AS400 mediante servicios web y pido tu OK antes de modificar stock, precios o pedidos. Elige un escenario o escribe tu petición.', 'I query the AS400 through web services and ask for your OK before changing stock, prices or orders. Pick a scenario or type your request.')}</p>
        <div class="vd-cards">${MAIN.map((k) => { const s = SCENARIOS[k]; return html`<button type="button" class="vd-card" data-vd-start="${k}" ${busy ? raw('disabled') : ''}><span class="vd-card-icon">${icon(s.icon, 18)}</span><span class="vd-card-kicker">${s.kicker}</span><span class="vd-card-title">${s.title}</span><span class="vd-card-desc">${s.desc}</span></button>`; })}</div>`);

      const renderRun = (r) => {
        if (r.sc === 'none') {
          return html`${bubble('user', r.text)}${bubble('bot', html`<p>${L('Esa petición no tiene datos preparados en esta demo. Puedo enseñarte los tres escenarios o consultar el stock y el precio del AOVE 1 L.', 'That request has no data prepared in this demo. I can show the three scenarios or look up stock and price for EVOO 1 L.')}</p><p class="muted small">${L('En un piloto, el orquestador compondría la respuesta con los servicios publicados en el AS400.', 'In a pilot, the orchestrator would compose the answer from the services published on the AS400.')}</p>`)}`;
        }
        const S = SCENARIOS[r.sc];
        const analysed = r.status !== 'running';
        const ap = analysed && !S.readOnly ? S.approval(r) : null;
        const decided = ['executing', 'approved', 'rejected'].includes(r.status);
        return html`${bubble('user', r.text)}
          ${bubble('bot', html`
            <div class="vd-run-head"><span class="vd-card-kicker">${S.kicker}</span><strong>${S.title}</strong></div>
            <div class="vd-label">${icon('activity', 14)}${L('Acción del agente (vista de negocio)', 'Agent action (business view)')}</div>
            <div id="vd-a-${r.id}"></div>
            ${analysed ? html`<div class="vd-view">${S.view(r)}</div>` : ''}
            ${analysed && S.choose && r.status === 'await' && !r.option ? callout({ tone: 'brand', icon: 'arrow-right', title: L('Elige una opción', 'Choose an option'), body: L('Pulsa una tarjeta o escribe «opción A» u «opción B». Después te pido el OK.', 'Click a card or type “option A” or “option B”. Then I will ask for your OK.') }) : ''}
            ${ap ? App.approvalCard(Object.assign({ id: r.id, status: decided ? (r.status === 'rejected' ? 'rejected' : 'approved') : 'pending', approver: S.approver, decidedBy: S.approver, decidedAt: r.decidedAt, policy: L('Aprobación humana · sin escritura directa en tablas', 'Human approval · no direct table writes'), approveLabel: L('OK · Aprobar y ejecutar', 'OK · Approve and run'), rejectLabel: L('Rechazar', 'Reject') }, ap)) : ''}
            ${r.status === 'executing' || r.status === 'approved' ? html`<div class="vd-label">${icon('activity', 14)}${L('Acción del agente (ejecución en el AS400)', 'Agent action (execution on the AS400)')}</div><div id="vd-x-${r.id}"></div>` : ''}
            ${r.status === 'approved' ? html`${callout({ tone: 'ok', icon: 'check-circle', title: S.done(r), body: L('Zero-Touch: el agente no ha escrito en ninguna tabla; lo ha hecho el programa RPG del ERP con sus reglas.', 'Zero-Touch: the agent wrote to no table; the ERP’s RPG program did, under its own rules.') })}${S.after ? S.after(r) : ''}` : ''}
            ${r.status === 'rejected' ? callout({ tone: 'warn', icon: 'x-circle', title: L('No se ha ejecutado ningún programa de escritura', 'No write program has been run'), body: L('El stock, los pedidos y los precios del AS400 quedan como estaban. El rechazo consta en la auditoría.', 'Stock, orders and prices on the AS400 are unchanged. The rejection is in the audit log.') }) : ''}
          `)}`;
      };

      rootEl.innerHTML = String(html`
        ${pageHead({ title: L('Sistema Central de Agentes IA · Valdelinde (IBM i)', 'Central AI Agent System · Valdelinde (IBM i)'), desc: L('Los agentes consultan y actúan sobre el AS400 por servicios web y programas RPG. Datos inventados; nada sale de este navegador.', 'Agents query and act on the AS400 through web services and RPG programs. Made-up data; nothing leaves this browser.'), actions: runs.length ? button({ label: L('Nueva conversación', 'New conversation'), icon: 'rotate-ccw', size: 'sm', attrs: { 'data-vd-clear': '1' } }) : '' })}
        <div class="vd-chat">${intro}${runs.map(renderRun)}</div>
        <form class="vd-composer" data-vd-form autocomplete="off">
          <label class="sr-only" for="vd-input">${L('Tu petición', 'Your request')}</label>
          <input id="vd-input" class="input" name="q" maxlength="400" ${busy ? raw('disabled') : ''} placeholder="${busy ? L('El agente está trabajando…', 'The agent is working…') : pending ? (SCENARIOS[pending.sc].choose && !pending.option ? L('Escribe «opción A» u «opción B», u otra petición', 'Type “option A” or “option B”, or another request') : L('Escribe «OK» para aprobar o «rechazar», u otra petición', 'Type “OK” to approve or “reject”, or another request')) : L('Escribe tu petición: p. ej. «¿Cuánto stock hay de AOVE 1 L?»', 'Type your request, e.g. “How much EVOO 1 L stock is there?”')}">
          ${button({ label: L('Enviar', 'Send'), icon: 'send', variant: 'primary', type: 'submit', disabled: busy })}
        </form>`);

      /* ---- registros de agente */
      const mount = (r, sel, steps, title, live, then) => {
        const el = ctx.$(sel);
        if (!el) return;
        const stream = App.reasoningStream(el, steps, { title, signal: ctx.signal, maxHeight: 300, instant: !live, start: sel.startsWith('#vd-x') ? r.decidedAt : r.at });
        if (live) {
          setTimeout(() => el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 80);
          stream.done.then(() => { if (ctx.alive()) then(); });
        }
      };
      runs.filter((r) => r.sc !== 'none').forEach((r) => {
        const S = SCENARIOS[r.sc];
        mount(r, `#vd-a-${r.id}`, S.steps(), `${S.agent} · ${S.title}`, r.status === 'running', () => {
          patch(r.id, { status: S.readOnly ? 'info' : 'await' });
          ctx.audit(L('Análisis de agente sobre el AS400', 'Agent analysis on the AS400'), `${S.title} · ${L('solo lectura', 'read-only')}`);
          ctx.rerender();
          const card_ = rootEl.querySelector(`[data-approval-card="${r.id}"]`) || rootEl.querySelector('.vd-options');
          if (card_) card_.scrollIntoView({ block: 'center', behavior: 'smooth' });
        });
        if (r.status === 'executing' || r.status === 'approved') {
          mount(r, `#vd-x-${r.id}`, S.exec(r), `${S.agent} · ${S.program}`, r.status === 'executing', () => {
            patch(r.id, { status: 'approved' });
            ctx.audit(L(`Programa ${S.program} ejecutado en el AS400`, `Program ${S.program} run on the AS400`), S.done(r));
            App.toast(S.done(r), { tone: 'ok', icon: 'check-circle' });
            ctx.rerender();
          });
        }
      });

      /* ---- acciones */
      const start = (sc, text) => {
        const list = ctx.local.runs || [];
        const n = (ctx.local.n || 0) + 1;
        ctx.setLocal({ n, runs: list.concat([{ id: `vd${n}`, sc, text: text || SCENARIOS[sc].request, at: iso(), status: sc === 'none' ? 'info' : 'running' }]) });
        ctx.rerender();
        if (sc === 'none') { const m = rootEl.querySelector('.vd-chat'); if (m && m.lastElementChild) m.lastElementChild.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      };
      const approve = (id) => {
        const r = (ctx.local.runs || []).find((x) => x.id === id);
        if (!r || r.status !== 'await' || (SCENARIOS[r.sc].choose && !r.option)) return;
        patch(id, { status: 'executing', decidedAt: iso() });
        ctx.audit(L('OK humano a una escritura en el AS400', 'Human OK to a write on the AS400'), `${SCENARIOS[r.sc].title} · ${SCENARIOS[r.sc].program}`, SCENARIOS[r.sc].approver);
        ctx.rerender();
      };
      const reject = (id) => {
        const r = (ctx.local.runs || []).find((x) => x.id === id);
        if (!r || r.status !== 'await') return;
        patch(id, { status: 'rejected', decidedAt: iso() });
        ctx.audit(L('Propuesta rechazada', 'Proposal rejected'), `${SCENARIOS[r.sc].title} · ${L('sin escrituras', 'no writes')}`, SCENARIOS[r.sc].approver);
        ctx.rerender();
      };
      const choose = (id, k) => {
        patch(id, { option: k });
        ctx.rerender();
        const el = rootEl.querySelector(`[data-approval-card="${id}"]`);
        if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      };

      ctx.on('click', '[data-vd-start]', (e, t) => start(t.getAttribute('data-vd-start')));
      ctx.on('click', '[data-vd-clear]', () => { save([]); ctx.rerender(); window.scrollTo(0, 0); });
      ctx.on('click', '[data-vd-option]', (e, t) => choose(t.getAttribute('data-run'), t.getAttribute('data-vd-option')));
      ctx.on('click', '[data-approval]', (e, t) => {
        const id = t.getAttribute('data-approval-id');
        if (t.getAttribute('data-approval') === 'approve') approve(id); else reject(id);
      });
      ctx.on('submit', '[data-vd-form]', (e, form) => {
        e.preventDefault();
        const text = form.querySelector('input').value.trim();
        if (!text) return;
        const f = fold(text);
        if (pending) {
          const m = SCENARIOS[pending.sc].choose && PICK.exec(f);
          if (m) { choose(pending.id, (m[1] || m[2]).toUpperCase()); return; }
          if (YES.test(f)) {
            if (SCENARIOS[pending.sc].choose && !pending.option) App.toast(L('Primero elige la opción A o B', 'Choose option A or B first'), { tone: 'warn' });
            else approve(pending.id);
            return;
          }
          if (NO.test(f)) { reject(pending.id); return; }
        }
        if (YES.test(f) && f.length < 20) { App.toast(L('No hay ninguna acción pendiente de aprobar', 'There is nothing waiting for approval'), { tone: 'warn' }); return; }
        start(route(text) || 'none', text);
      });
    }
  });

  /* ================================================================ Capa agéntica sobre AS400 */

  /* [programa, qué hace, tablas, escribe, quién aprueba] */
  const CATALOG = [
    ['PGM_CONSTK', L('Consulta de stock por almacén y tienda', 'Stock query by warehouse and store'), 'STKALM01, STKTDA', false],
    ['PGM_CONART', L('Ficha de artículo, coste y margen mínimo', 'Article record, cost and minimum margin'), 'ARTMAEST', false],
    ['PGM_CONCLI', L('Ficha de cliente profesional', 'Professional customer record'), 'CLIMAE', false],
    ['PGM_CHKRIE', L('Riesgo contable de un cliente', 'Customer credit check'), 'CLIMAE, CARTERA', false],
    ['PGM_TARCLI', L('Tarifa personalizada y rappel', 'Customer price list and rebate'), 'TARIFA, RAPPEL', false],
    ['PGM_ROTTDA', L('Rotación por tienda', 'Rotation by store'), 'VTAHIST', false],
    ['PGM_LOTCAD', L('Lotes y caducidades', 'Lots and expiry dates'), 'LOTSTK', false],
    ['PGM_REASIG', L('Reasignación de líneas de pedido', 'Order line reallocation'), 'PEDLIN, STKALM01', true, L('Jefe de plataforma', 'DC Manager')],
    ['PGM_ALTPED', L('Alta de pedido y albarán', 'Order and delivery note creation'), 'PEDCAB, PEDLIN, ALBCAB', true, L('Jefe de Mayorval', 'Mayorval Manager')],
    ['PGM_UPDTAR', L('Programación de tarifas', 'Price scheduling'), 'TARIFA, TARPROMO', true, L('Dirección Comercial', 'Sales Management')],
    ['PGM_BLQSTK', L('Bloqueo de stock por calidad', 'Quality stock block'), 'STKALM01, PEDLIN', true, L('Responsable de Calidad', 'Head of Quality')]
  ].map(([program, what, tables, write, approver]) => ({ program, what, tables, write, approver }));

  const APPS = [
    { id: 'pedidos', label: L('Pedidos de hostelería', 'Hospitality orders'), what: L('Un cliente profesional pide por correo o mensaje y recibe confirmación con precio, stock y rappel.', 'A professional customer orders by email or message and gets price, stock and rebate confirmed.'),
      reuse: ['PGM_CONCLI', 'PGM_CHKRIE', 'PGM_CONSTK', 'PGM_TARCLI', 'PGM_ALTPED'], publish: [],
      build: [L('Agente que entiende el mensaje y propone el pedido', 'Agent that reads the message and proposes the order'), L('Reglas de sustitución y entrega desde otro Mayorval', 'Substitution and cross-Mayorval delivery rules'), L('Aprobación del comercial y respuesta al cliente', 'Sales approval and customer reply')] },
    { id: 'fefo', label: L('Caducidades en plataforma', 'Expiry control'), what: L('Cada mañana, lista de lotes en riesgo y propuesta de salida priorizada.', 'Every morning, a list of lots at risk and a prioritised dispatch proposal.'),
      reuse: ['PGM_LOTCAD', 'PGM_CONSTK', 'PGM_ROTTDA', 'PGM_REASIG'], publish: [['PGM_PRIPIC', L('Prioridad de picking por lote', 'Picking priority by lot')]],
      build: [L('Agente programado que cruza caducidad y rotación', 'Scheduled agent crossing expiry and rotation'), L('Cuadro de lotes en riesgo', 'At-risk lot board'), L('Aprobación del jefe de plataforma', 'DC manager approval')] },
    { id: 'reposicion', label: L('Reposición propuesta', 'Suggested replenishment'), what: L('Pedido sugerido por tienda según venta, stock y calendario de entregas.', 'Suggested order per store from sales, stock and delivery calendar.'),
      reuse: ['PGM_ROTTDA', 'PGM_CONSTK', 'PGM_ALTPED'], publish: [['PGM_CALENT', L('Calendario de entregas por tienda', 'Delivery calendar by store')]],
      build: [L('Agente de previsión sobre el histórico', 'Forecast agent over sales history'), L('Pantalla de revisión para el encargado', 'Review screen for the store manager'), L('Aprobación antes de crear el pedido', 'Approval before creating the order')] },
    { id: 'albaranes', label: L('Albaranes de proveedor', 'Supplier delivery notes'), what: L('Lee el albarán en PDF, lo compara con el pedido y la recepción y avisa de diferencias.', 'Reads the PDF delivery note, compares it with order and goods-in, and flags differences.'),
      reuse: ['PGM_CONART', 'PGM_CONSTK'], publish: [['PGM_PEDPRV', L('Consulta de pedidos a proveedor', 'Supplier order query')], ['PGM_RECEP', L('Registro de recepción', 'Goods-in recording')]],
      build: [L('Agente que lee documentos', 'Document-reading agent'), L('Reglas de tolerancia por proveedor', 'Tolerance rules by supplier'), L('Aprobación antes de registrar la recepción', 'Approval before recording goods-in')] }
  ];

  App.scene({
    id: 'capa', order: 2, section: 'AS400 (IBM i)', nav: L('Capa agéntica', 'Agentic layer'), title: L('Una capa agéntica sobre el AS400', 'An agentic layer on top of the AS400'), icon: 'layers',
    presenter: {
      say: [
        L('El AS400 sigue siendo el ERP. No se migra ni se reescribe: se publican sus programas como servicios.', 'The AS400 remains the ERP. No migration or rewrite: its programs are published as services.'),
        L('El RPG se toca para publicar cada servicio, una vez. Las aplicaciones nuevas se montan por encima combinando servicios, agentes y aprobaciones.', 'RPG is touched once to publish each service. New applications are assembled on top from services, agents and approvals.'),
        L('Sigue haciendo falta alguien que conozca RPG; el objetivo es que deje de ser el cuello de botella de cada aplicación.', 'Someone who knows RPG is still needed; the aim is that they stop being the bottleneck for every application.')
      ],
      next: L('Elige una aplicación pendiente y enseña qué se reutiliza y qué falta.', 'Pick a pending application and show what is reused and what is missing.')
    },
    render(rootEl, ctx) {
      const app = APPS.find((a) => a.id === ctx.local.app) || APPS[0];
      const nodes = [
        { id: 'p', kind: 'trigger', label: L('Personas y canales', 'People and channels'), sub: L('Chat, Teams, correo', 'Chat, Teams, email') },
        { id: 'o', label: L('Orquestador', 'Orchestrator'), sub: L('Reparte el trabajo', 'Splits the work') },
        { id: 'a', label: L('Agentes', 'Agents'), sub: L('Logística, B2B, pricing, calidad', 'Logistics, B2B, pricing, quality') },
        { id: 'h', kind: 'approval', label: L('OK humano', 'Human OK'), sub: L('Antes de escribir', 'Before writing') },
        { id: 'w', kind: 'action', label: 'IWS REST', sub: L('Usuario AGENT_AI', 'User AGENT_AI') },
        { id: 'i', kind: 'output', label: 'IBM i (AS400)', sub: 'ILE RPG · DB2 · DTAQ' }
      ];
      rootEl.innerHTML = String(html`
        ${pageHead({ title: L('Una capa agéntica sobre el AS400', 'An agentic layer on top of the AS400'), desc: L('Para construir las aplicaciones pendientes sobre el ERP actual sin depender de un desarrollador RPG en cada una.', 'To build pending applications on the current ERP without needing an RPG developer for each one.') })}
        ${card({ title: L('Cómo viaja una petición', 'How a request travels'), sub: L('Las lecturas van directas; las escrituras pasan siempre por el OK', 'Reads go straight through; writes always pass the OK'), icon: 'workflow', body: planGraph({ nodes, edges: [['p', 'o'], ['o', 'a'], ['a', 'h'], ['h', 'w'], ['w', 'i']], title: L('Arquitectura', 'Architecture') }) })}
        <div class="grid cols-4 section">
          ${[
            ['shield-check', 'Zero-Touch', L('Ningún agente escribe en tablas. Llama al programa RPG que ya valida la operación.', 'No agent writes to tables. It calls the RPG program that already validates the operation.')],
            ['user-check', L('OK humano', 'Human OK'), L('Stock, precios, pedidos y albaranes solo cambian tras una aprobación.', 'Stock, prices, orders and delivery notes change only after approval.')],
            ['key', L('Permisos mínimos', 'Least privilege'), L('Un perfil propio, AGENT_AI, con autoridad solo sobre los objetos publicados.', 'A dedicated profile, AGENT_AI, with authority only over published objects.')],
            ['history', L('Todo trazado', 'Fully traced'), L('Petición, trabajo del AS400, programa, tablas, aprobador y resultado.', 'Request, AS400 job, program, tables, approver and result.')]
          ].map(([ic, t, b]) => card({ title: t, icon: ic, body: html`<p class="slate small">${b}</p>` }))}
        </div>
        <div class="section">${card({ title: L('Aplicaciones pendientes: de proyecto RPG a agente', 'Pending applications: from RPG project to agent'), sub: L('Ejemplos propuestos para la conversación; la lista real la pone Valdelinde', 'Examples to start the conversation; Valdelinde sets the real list'), icon: 'cpu', body: html`
          ${segmented({ name: 'app', label: L('Aplicación', 'Application'), value: app.id, options: APPS.map((a) => ({ value: a.id, label: a.label })) })}
          <p class="slate mt-3">${app.what}</p>
          <div class="grid cols-3 mt-3 vd-compose">
            <div class="vd-col is-ok"><h3>${L('Servicios que se reutilizan', 'Services reused')} (${app.reuse.length})</h3><ul>${app.reuse.map((p) => html`<li><code data-no-translate>${p}</code><span>${(CATALOG.find((c) => c.program === p) || {}).what || ''}</span></li>`)}</ul></div>
            <div class="vd-col is-warn"><h3>${L('Por publicar (trabajo RPG)', 'To publish (RPG work)')} (${app.publish.length})</h3>${app.publish.length ? html`<ul>${app.publish.map(([p, w]) => html`<li><code data-no-translate>${p}</code><span>${w}</span></li>`)}</ul>` : html`<p class="slate small">${L('Nada nuevo: se monta con lo ya publicado en los escenarios.', 'Nothing new: it is built from what the scenarios already publish.')}</p>`}</div>
            <div class="vd-col is-brand"><h3>${L('Se construye en la plataforma', 'Built in the platform')}</h3><ul>${app.build.map((b) => html`<li><span>${b}</span></li>`)}</ul></div>
          </div>
          <div class="mt-3">${button({ label: L('Describirla con palabras', 'Describe it in words'), icon: 'workflow', size: 'sm', attrs: { 'data-vd-go': 'workflow' } })}</div>` })}</div>
        <div class="section">${card({ title: L('Catálogo de servicios del AS400 en esta demo', 'AS400 service catalogue in this demo'), sub: L('Biblioteca de programas VALDELIB · datos en VALDEDTA · nombres inventados, de 10 caracteres como máximo', 'Program library VALDELIB · data in VALDEDTA · made-up names, 10 characters at most'), icon: 'database', flush: true, body: table({ dense: true, rows: CATALOG, cols: [
          { label: L('Programa', 'Program'), render: (c) => html`<code data-no-translate>VALDELIB/${c.program}</code>` },
          { label: L('Qué hace', 'What it does'), render: (c) => c.what },
          { label: L('Tablas', 'Tables'), render: (c) => html`<span class="muted xs" data-no-translate>${c.tables}</span>` },
          { label: L('Tipo', 'Type'), render: (c) => (c.write ? chip('warn', L('Escritura', 'Write')) : chip('ok', L('Lectura', 'Read'))) },
          { label: L('Aprueba', 'Approves'), render: (c) => c.approver || '—' }
        ] }) })}</div>`);
      ctx.on('segchange', '.seg', (e) => { ctx.setLocal({ app: e.detail.value }); ctx.rerender(); });
      ctx.on('click', '[data-vd-go]', (e, t) => App.go(t.getAttribute('data-vd-go')));
    }
  });

  window.VD.demo = { SHOPS, ORDERED, ARRIVING, OUT_FLAT, OUT_NEW, TOTAL, AVAILABLE, OPTIONS, route };
})();
