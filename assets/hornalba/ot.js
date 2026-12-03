/* Hornalba · conectividad OT: pasarela vNode por planta, broker MQTT y OPC UA.
 * Se carga entre core.js y las escenas. 1) Bajo cada registro de agente que toca vNode, MQTT u OPC UA aparece la
 * traza de protocolo. 2) Pantalla «Conectividad OT». Instancias, temas, nodos y valores son inventados (MFM). */
(function () {
  'use strict';
  const App = window.App;
  const HB = window.HB;
  const { html, raw, icon, fmt, chip, card, kpi, table, pageHead, button, callout, kv, segmented, planGraph } = App;
  const EN = !!(window.CN_I18N && window.CN_I18N.english);
  const L = (es, en) => (EN ? en : es);

  /* ---------------------------------------------------------------- Modelo de conexión */
  const BROKER = 'mqtts://mqtt-ot.central.example:8883';
  const DRIVER = {
    Siemens: { driver: 'Siemens S7', proto: 'S7 (ISO-on-TCP 102)', module: L('Driver Siemens S7 de vNode', 'vNode Siemens S7 driver') },
    Rockwell: { driver: 'EtherNet/IP Client', proto: 'EtherNet/IP (CIP 44818)', module: L('Módulo EtherNet/IP Client de vNode', 'vNode EtherNet/IP Client module') },
    Schneider: { driver: 'vNode Modbus Client', proto: 'Modbus TCP (502)', module: 'vNode Modbus Client' },
    Beckhoff: { driver: L('Cliente OPC UA de vNode', 'vNode OPC UA client'), proto: 'OPC UA (TwinCAT, 4840)', module: L('Módulo cliente vNode OPC UA', 'vNode OPC UA client module') },
    Mitsubishi: { driver: L('Cliente OPC UA de vNode', 'vNode OPC UA client'), proto: L('OPC UA del PLC (driver SLMP a confirmar)', 'PLC OPC UA server (SLMP driver to confirm)'), module: L('Módulo cliente vNode OPC UA', 'vNode OPC UA client module'), confirm: true }
  };
  const slug = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const gateway = (p) => `VN-${p.cc}-${p.code}-01`;
  const host = (p) => gateway(p).toLowerCase();
  const endpoint = (p) => `opc.tcp://${host(p)}:4840`;
  const topic = (m, t) => `hornalba/${HB.plant(m.plant).cc.toLowerCase()}/${m.plant}/${slug(m.line)}/${m.id}/senales/${t.name.replace(/\./g, '/')}`;
  const nodeId = (m, t) => `ns=3;s=${m.id}.${t.name}`;
  const nativeAddr = (m, t, i) => {
    if (m.vendor === 'Siemens') return t.addr;
    if (m.vendor === 'Rockwell') return `Program:MainProgram.${t.name.split('.').map((x) => x[0].toUpperCase() + x.slice(1)).join('_')}`;
    if (m.vendor === 'Schneider') return `HR ${40101 + i * 2} (FLOAT32)`;
    if (m.vendor === 'Beckhoff') return `ns=4;s=MAIN.${t.name.replace(/\./g, '_')}`;
    return `ns=2;s=D${1000 + i * 2}`;
  };
  const isNum = (t) => typeof t.value === 'number';
  const val = (t) => (isNum(t) ? Math.round(t.value * 100) / 100 : t.value);
  const payload = (m, t, at) => JSON.stringify({ ts: at, value: val(t), unit: t.unit || undefined, quality: 'GOOD', source: { gateway: gateway(HB.plant(m.plant)), driver: DRIVER[m.vendor].driver, address: nativeAddr(m, t, HB.tagsFor(m).indexOf(t)) } });

  /* Estado de cada pasarela: [mensajes/min, latencia ms, mensajes en cola store & forward, estado] */
  const LINK = {
    valdecierzo: [12840, 38, 0, 'ok'], robledal: [10120, 41, 0, 'ok'], montalbar: [6710, 44, 0, 'ok'], ribera: [11380, 36, 0, 'ok'],
    puertosur: [4950, 2900, 1240, 'warn'], saintaubin: [4280, 52, 0, 'ok'], nowawola: [13460, 47, 0, 'ok'], colverde: [4140, 49, 0, 'ok'],
    eschenfeld: [2610, 63, 0, 'ok'], pinewood: [7720, 96, 0, 'ok'], redfield: [2980, 104, 0, 'onboarding'], valleazul: [5190, 121, 0, 'ok'],
    binhlac: [5420, 188, 0, 'ok']
  };

  /* ---------------------------------------------------------------- Traza de protocolo bajo los registros */
  const OT = /^(vNode|OPC UA|MQTT|Histórico de series)$/;
  const MACHINE_RE = /\b[A-Z]{3}-(?:L\d|SV)-[A-Z]{3}-\d{2}\b/;
  const pad = (n) => String(n).padStart(2, '0');
  const clock = (ms) => { const d = new Date(ms); return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`; };

  function machineIn(text) {
    const id = (MACHINE_RE.exec(text) || [])[0];
    if (id && HB.machine(id)) return HB.machine(id);
    const sel = document.querySelector('#dr-plant');
    const p = HB.PLANTS.find((x) => text.includes(x.name)) || (sel && /^#\/?caida/.test(location.hash) ? HB.plant(sel.value) : null);
    return p ? HB.MACHINES.find((m) => m.plant === p.id) : null;
  }
  function describe(s) {
    if (!OT.test(String(s.system || ''))) return null;
    const text = `${s.action || ''} ${s.result || ''}`;
    const m = (s.plant && !MACHINE_RE.test(text) && HB.MACHINES.find((x) => x.plant === s.plant)) || machineIn(text) || HB.machine('VCZ-L3-ESP-01');
    const p = HB.plant(m.plant);
    const tags = HB.tagsFor(m);
    const D = DRIVER[m.vendor];
    const lines = [];
    const sys = s.system;
    if (/consigna|escrib|setpoint|write|activar|activate|aplicar|apply|deshacer|undo/i.test(s.action || '') && sys !== 'Histórico de series') {
      const t = tags.find((x) => /setpoint/.test(x.name)) || tags[0];
      const v = (/(\d{2,3}) ?%/.exec(text) || [])[1] || '92';
      lines.push(['OPC UA', `CreateSession ${endpoint(p)} · SignAndEncrypt · Basic256Sha256 · user AGENT_OT`]);
      lines.push(['OPC UA', `Write ${nodeId(m, t)} = ${v} (Float) · StatusCode Good`]);
      lines.push(['vNode', `${gateway(p)} · ${D.driver} → ${nativeAddr(m, t, tags.indexOf(t))} = ${v}`]);
      lines.push(['OPC UA', `Read ${nodeId(m, t)} → ${v} · ${L('verificado', 'verified')}`]);
      lines.push(['MQTT PUB', `${topic(m, t)} · QoS 1 · retain`]);
    } else if (sys === 'Histórico de series' || sys === 'MQTT') {
      const plantWide = !MACHINE_RE.test(text);
      const t = tags[0];
      lines.push(['MQTT', `CONNECT ${BROKER} · TLS 1.3 · client agent-${slug(s.agent || 'agente')}`]);
      lines.push(['MQTT SUB', plantWide ? `hornalba/+/+/+/+/senales/# · QoS 1` : `${topic(m, t).replace(/senales\/.*/, 'senales/#')} · QoS 1`]);
      lines.push(['MQTT MSG', `${topic(m, t)} ${payload(m, t, App.nowISO ? App.nowISO() : '')}`]);
      lines.push(['MQTT', plantWide ? L(`${fmt.int(Object.values(LINK).reduce((a, x) => a + x[0], 0))} mensajes/min de 13 pasarelas vNode`, `${fmt.int(Object.values(LINK).reduce((a, x) => a + x[0], 0))} messages/min from 13 vNode gateways`) : L(`${tags.length} temas · ${fmt.int(LINK[p.id][0])} mensajes/min en ${p.name}`, `${tags.length} topics · ${fmt.int(LINK[p.id][0])} messages/min at ${p.name}`)]);
    } else if (/red|recorr|descubr|identific|network|discover|scan/i.test(s.action || '')) {
      lines.push(['vNode', `${gateway(p)} · ${L('exploración de solo lectura', 'read-only scan')} · ${D.driver}`]);
      lines.push(['vNode', `Browse ${p.vlan || 'OT'} · ${L('46 autómatas · 19 variadores', '46 controllers · 19 drives')}`]);
      lines.push(['OPC UA', `Browse ${endpoint(p)} · Objects/Hornalba/${p.cc}/${p.name}`]);
    } else if (/bater|red cae|cae la red|WAN|conexi|power|battery|link/i.test(text)) {
      lines.push(['vNode', `${gateway(p)} · ${L('enlace con el broker perdido', 'broker link lost')} · ${L('sigue leyendo el PLC', 'keeps reading the PLC')}`]);
      lines.push(['S&F', L(`Store & forward activo · ${fmt.int(LINK[p.id][0])} mensajes/min guardados con su marca de tiempo`, `Store & forward on · ${fmt.int(LINK[p.id][0])} messages/min stored with timestamps`)]);
      lines.push(['S&F', L('Al volver el enlace se reenvían en orden', 'Forwarded in order when the link returns')]);
    } else {
      const t = tags[0];
      lines.push(['vNode', `${gateway(p)} · ${D.driver} · read ${nativeAddr(m, t, 0)} = ${val(t)} · GOOD`]);
      lines.push(['OPC UA', `Read ${nodeId(m, t)} @ ${endpoint(p)} → ${val(t)} ${t.unit} · Good`]);
      lines.push(['MQTT PUB', `${topic(m, t)} · QoS 1 · TLS 1.3`]);
    }
    return lines;
  }
  const HEAD = () => L('Consola OT · vNode, MQTT y OPC UA (traza simulada)', 'OT console · vNode, MQTT and OPC UA (simulated trace)');
  const fmtLines = (lines, at) => lines.map(([k, t]) => `[${clock(at)}] ${k.padEnd(9)} -> ${t}`).join('\n');
  function shell(text) {
    return `<div class="hb-ot-console" data-no-translate><div class="hb-ot-head">${String(icon('route', 15))}<span>${App.esc(HEAD())}</span><button type="button" class="hb-ot-copy" data-ot-copy>${App.esc(L('Copiar', 'Copy'))}</button></div><pre class="hb-ot-term" tabindex="0">${App.esc(text)}</pre></div>`;
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-ot-copy]');
    if (b) App.copyText(b.closest('.hb-ot-console').querySelector('pre').textContent);
  });
  const toMs = (v) => (!v ? App.now().getTime() : v instanceof Date ? v.getTime() : typeof v === 'number' ? v : (Date.parse(/[zZ]|[+-]\d\d:\d\d$/.test(v) ? v : `${v}Z`) || App.now().getTime()));
  const base = App.reasoningStream;
  App.reasoningStream = function (el, steps, opts) {
    const calls = steps.map(describe);
    if (!calls.some(Boolean)) return base(el, steps, opts);
    const o = Object.assign({}, opts);
    const t0 = toMs(o.start);
    const off = [];
    steps.reduce((a, s, i) => { off[i] = a; return a + (Number(s.ms) || 0); }, 0);
    const after = o.onStep;
    o.onStep = (s, k) => {
      if (calls[k]) {
        let pre = el.querySelector(':scope > .hb-ot-console pre');
        if (!pre) { el.insertAdjacentHTML('beforeend', shell('')); pre = el.querySelector(':scope > .hb-ot-console pre'); }
        pre.textContent += (pre.textContent ? '\n\n' : '') + fmtLines(calls[k], t0 + off[k]);
        pre.scrollTop = o.instant ? 0 : pre.scrollHeight;
      }
      if (after) after(s, k);
    };
    return base(el, steps, o);
  };

  /* ---------------------------------------------------------------- Pantalla «Conectividad OT» */
  const FILTERS = ['all', 'valdecierzo', 'pinewood', 'binhlac', 'saintaubin'];
  App.scene({
    id: 'conectividad', order: 35, section: 'Operación global', nav: L('Conectividad OT', 'OT connectivity'), title: L('Conectividad OT: vNode, MQTT y OPC UA', 'OT connectivity: vNode, MQTT and OPC UA'), icon: 'route',
    presenter: {
      say: [
        L('Una pasarela vNode en cada planta habla con cada PLC en su idioma: S7, EtherNet/IP, Modbus u OPC UA.', 'A vNode gateway in each plant talks to each PLC in its own protocol: S7, EtherNet/IP, Modbus or OPC UA.'),
        L('Todo se publica en un broker MQTT con TLS, con un tema por variable. Los agentes se suscriben; no abren conexiones a los PLC.', 'Everything is published to an MQTT broker over TLS, one topic per variable. Agents subscribe; they never open connections to PLCs.'),
        L('Para escribir una consigna, el agente usa OPC UA y solo tras una aprobación. Si cae la red, vNode guarda los datos y los reenvía.', 'To write a setpoint, the agent uses OPC UA, and only after approval. If the network drops, vNode stores data and forwards it later.')
      ],
      next: L('Pulsa «Probar el recorrido de un agente» y enseña la consola OT.', 'Click “Run an agent end to end” and show the OT console.')
    },
    render(root, ctx) {
      const st = ctx.local;
      const filter = st.filter || 'all';
      const mid = st.machine || 'VCZ-L3-ESP-01';
      const m = HB.machine(mid);
      const p = HB.plant(m.plant);
      const tags = HB.tagsFor(m);
      const total = Object.values(LINK).reduce((a, x) => a + x[0], 0);
      const queued = Object.values(LINK).reduce((a, x) => a + x[2], 0);
      const vendorsOf = (pl) => Array.from(new Set(HB.MACHINES.filter((x) => x.plant === pl.id).map((x) => x.vendor).concat(pl.vendor)));
      const graph = planGraph({
        title: L('Recorrido de los datos y las órdenes', 'Data and command path'), layout: 'auto', nodeWidth: 168,
        nodes: [
          { id: 'plc', kind: 'trigger', kindLabel: L('Planta', 'Plant'), label: L('PLC de cada máquina', 'Machine PLCs'), sub: 'S7 · EtherNet/IP · Modbus · OPC UA', status: 'done' },
          { id: 'vn', kind: 'action', kindLabel: L('Planta', 'Plant'), label: L('Pasarela vNode', 'vNode gateway'), sub: L('Drivers nativos · store & forward', 'Native drivers · store & forward'), systems: ['vNode'], icon: 'server', status: 'done' },
          { id: 'mq', kind: 'action', kindLabel: L('Transporte', 'Transport'), label: L('Broker MQTT', 'MQTT broker'), sub: L('TLS · un tema por variable', 'TLS · one topic per variable'), systems: ['MQTT'], icon: 'route', status: 'done' },
          { id: 'ag', kind: 'agent', kindLabel: L('Decisión', 'Decision'), label: L('Agentes', 'Agents'), sub: L('Se suscriben y proponen', 'Subscribe and propose'), status: 'done' },
          { id: 'ok', kind: 'approval', kindLabel: L('Aprobación', 'Approval'), label: L('OK humano', 'Human OK'), sub: L('Solo para escribir', 'Only for writes'), status: 'done' },
          { id: 'ua', kind: 'output', kindLabel: L('Orden', 'Command'), label: L('Consigna por OPC UA', 'Setpoint over OPC UA'), sub: L('Lista cerrada · lectura de vuelta', 'Closed list · read-back'), systems: ['OPC UA'], icon: 'activity', status: 'done' }
        ],
        edges: [['plc', 'vn', L('lee', 'reads')], ['vn', 'mq', L('publica', 'publishes')], ['mq', 'ag', L('suscribe', 'subscribe')], ['ag', 'ok'], ['ok', 'ua']]
      });

      const plantRows = HB.PLANTS.map((pl) => ({ pl, link: LINK[pl.id] }));
      const plantTable = table({ dense: true, rows: plantRows, cols: [
        { label: L('Planta', 'Plant'), render: (r) => html`<strong>${r.pl.name}</strong><span class="sub">${r.pl.country}</span>` },
        { label: L('Pasarela', 'Gateway'), render: (r) => html`<span class="code">${gateway(r.pl)}</span>` },
        { label: L('Drivers', 'Drivers'), render: (r) => vendorsOf(r.pl).map((v) => DRIVER[v].driver).join(' · ') },
        { label: L('Variables', 'Tags'), num: true, render: (r) => fmt.int(r.link[3] === 'onboarding' ? 4180 : r.pl.tags) },
        { label: L('Mensajes/min', 'Messages/min'), num: true, render: (r) => fmt.int(r.link[0]) },
        { label: L('Latencia', 'Latency'), num: true, render: (r) => `${fmt.int(r.link[1])} ms` },
        { label: 'Store & forward', render: (r) => (r.link[2] ? chip('warn', L(`${fmt.int(r.link[2])} en cola`, `${fmt.int(r.link[2])} queued`)) : chip('ok', L('Vacío', 'Empty'))) },
        { label: L('Estado', 'Status'), render: (r) => (r.link[3] === 'ok' ? chip('ok', L('Conectada', 'Connected')) : r.link[3] === 'warn' ? chip('warn', L('Reenviando', 'Forwarding')) : chip('brand', L('En alta', 'Onboarding'))) }
      ] });

      const uaRows = tags.map((t, i) => ({ t, i }));
      const uaTable = table({ dense: true, rows: uaRows, cols: [
        { label: 'NodeId', render: (r) => html`<span class="code" data-no-translate>${nodeId(m, r.t)}</span><span class="sub">${r.t.desc}</span>` },
        { label: L('Origen en el PLC', 'PLC source'), render: (r) => html`<span class="code" data-no-translate>${nativeAddr(m, r.t, r.i)}</span>` },
        { label: L('Tipo', 'Type'), render: (r) => (isNum(r.t) ? 'Float' : 'String') },
        { label: L('Valor', 'Value'), num: true, render: (r) => html`<span class="hb-live">${isNum(r.t) ? fmt.num(r.t.value, r.t.dec) : r.t.value}</span> ${r.t.unit}` },
        { label: L('Acceso del agente', 'Agent access'), render: (r) => (/setpoint/.test(r.t.name) ? chip('warn', L('Escritura con aprobación', 'Write with approval')) : chip('ok', L('Lectura', 'Read'))) }
      ] });

      root.innerHTML = String(html`
        ${pageHead({ title: L('Conectividad OT: vNode, MQTT y OPC UA', 'OT connectivity: vNode, MQTT and OPC UA'), desc: L('Cómo llegan los datos de cada PLC a los agentes y cómo vuelve, con aprobación, una consigna a la máquina.', 'How data from each PLC reaches the agents, and how an approved setpoint goes back to the machine.'), actions: button({ label: L('Probar el recorrido de un agente', 'Run an agent end to end'), icon: 'play', variant: 'primary', attrs: { 'data-ot-run': '1' } }) })}
        <div class="kpis">
          ${kpi({ label: L('Pasarelas vNode', 'vNode gateways'), value: '13', sub: L('12 conectadas · 1 en alta (Redfield)', '12 connected · 1 onboarding (Redfield)'), icon: 'server' })}
          ${kpi({ label: L('Mensajes MQTT por minuto', 'MQTT messages per minute'), value: fmt.int(total), sub: L('Broker central · TLS 1.3 · QoS 1', 'Central broker · TLS 1.3 · QoS 1'), icon: 'route' })}
          ${kpi({ label: L('En cola de store & forward', 'Queued in store & forward'), value: fmt.int(queued), sub: L('Puerto Sur: enlace lento, reenviando', 'Puerto Sur: slow link, forwarding'), icon: 'clock', tone: queued ? 'warn' : '' })}
          ${kpi({ label: L('Conexiones de agentes a PLC', 'Agent connections to PLCs'), value: '0', sub: L('Leen del broker; escriben por OPC UA con aprobación', 'They read from the broker; they write over OPC UA with approval'), icon: 'shield-check', tone: 'ok' })}
        </div>
        <div class="section">${card({ title: L('Recorrido de los datos y las órdenes', 'Data and command path'), icon: 'workflow', body: graph })}</div>
        <div id="ot-run" class="section"></div>
        <div class="section">${card({ title: L('Pasarelas vNode por planta', 'vNode gateways by plant'), sub: L('Una instancia por planta en la zona intermedia (DMZ industrial); solo conexiones salientes hacia el broker', 'One instance per plant in the industrial DMZ; outbound connections to the broker only'), icon: 'server', flush: true, body: plantTable })}</div>
        <div class="grid cols-2 section">
          ${card({ title: L('Explorador MQTT', 'MQTT explorer'), sub: html`<span data-no-translate>${BROKER}</span> · ${L('mensajes simulados en vivo', 'simulated live messages')}`, icon: 'route',
            actions: button({ label: st.paused ? L('Reanudar', 'Resume') : L('Pausar', 'Pause'), size: 'sm', icon: st.paused ? 'play' : 'pause', attrs: { 'data-ot-pause': '1' } }),
            body: html`${segmented({ name: 'ot-filter', label: L('Planta', 'Plant'), value: filter, options: FILTERS.map((f) => ({ value: f, label: f === 'all' ? L('Todas', 'All') : HB.plant(f).name })) })}
              <ol class="hb-mqtt" id="ot-feed" data-no-translate></ol>` })}
          ${card({ title: L('Explorador OPC UA', 'OPC UA explorer'), sub: html`<span data-no-translate>${endpoint(p)}</span> · SignAndEncrypt · Basic256Sha256`, icon: 'activity', flush: true,
            actions: html`<label class="sr-only" for="ot-m">${L('Máquina', 'Machine')}</label><select id="ot-m" class="input hb-ot-select">${HB.MACHINES.map((x) => html`<option value="${x.id}" ${x.id === mid ? raw('selected') : ''}>${x.id}</option>`)}</select>`,
            body: html`<div class="hb-ua-path" data-no-translate>Objects / Hornalba / ${p.cc} / ${p.name} / ${m.line} / ${m.id}</div>
              <div class="hb-ua-meta">${kv([[L('Driver de vNode', 'vNode driver'), DRIVER[m.vendor].module], [L('Protocolo hacia el PLC', 'Protocol to the PLC'), DRIVER[m.vendor].proto], [L('Tema MQTT base', 'Base MQTT topic'), html`<span class="code" data-no-translate>${topic(m, tags[0]).replace(/senales\/.*/, 'senales/#')}</span>`]], { cols: 2 })}</div>
              ${DRIVER[m.vendor].confirm ? html`<div class="hb-ua-note">${callout({ tone: 'warn', body: L('vNode no lista un driver nativo para este fabricante en su página de PLC a MQTT: en la demo se lee el servidor OPC UA del PLC con el cliente OPC UA de vNode.', 'vNode does not list a native driver for this vendor on its PLC-to-MQTT page: the demo reads the PLC’s OPC UA server with vNode’s OPC UA client.') })}</div>` : ''}
              ${uaTable}` })}
        </div>
        <div class="grid cols-3 section">
          ${card({ title: L('Qué hace vNode', 'What vNode does'), icon: 'server', body: html`<p class="slate small">${L('Lee los PLC con su protocolo nativo sin tocar su programa, publica en el broker MQTT con TLS y certificados, y guarda los datos con su marca de tiempo si cae el enlace. Se configura desde su interfaz web y corre en Windows o Linux.', 'Reads PLCs with their native protocol without touching their program, publishes to the MQTT broker with TLS and certificates, and stores time-stamped data if the link drops. Configured from its web interface; runs on Windows or Linux.')}</p>` })}
          ${card({ title: L('Qué hacen los agentes', 'What the agents do'), icon: 'users', body: html`<p class="slate small">${L('Se suscriben a los temas que necesitan, leen nodos OPC UA para diagnosticar y proponen. Una consigna solo se escribe por OPC UA, de una lista cerrada, con aprobación y lectura de vuelta.', 'Subscribe to the topics they need, read OPC UA nodes to diagnose, and propose. A setpoint is only written over OPC UA, from a closed list, with approval and read-back.')}</p>` })}
          ${card({ title: L('A confirmar con vNode', 'To confirm with vNode'), icon: 'info', body: html`<ul class="hb-ot-list"><li>${L('Escritura de consignas: su página de PLC a MQTT solo describe lectura. Opciones: módulo OPC UA Server de vNode o servidor OPC UA del propio PLC.', 'Setpoint writes: its PLC-to-MQTT page only describes reading. Options: vNode’s OPC UA Server module or the PLC’s own OPC UA server.')}</li><li>${L('Sparkplug B y QoS: no figuran en esa página; la demo usa temas con JSON y QoS 1.', 'Sparkplug B and QoS: not on that page; the demo uses JSON topics and QoS 1.')}</li><li>${L('Drivers para Mitsubishi y licencias por planta.', 'Mitsubishi drivers and per-plant licensing.')}</li></ul>` })}
        </div>`);

      /* ---- explorador MQTT en vivo */
      const feed = ctx.$('#ot-feed');
      const pool = HB.MACHINES.filter((x) => filter === 'all' || x.plant === filter && LINK[x.plant][3] !== 'onboarding');
      let n = 0;
      const push = () => {
        if (!feed || st.paused || !pool.length) return;
        const mm = pool[(n * 7 + 3) % pool.length];
        const tt = HB.tagsFor(mm);
        const t = tt[n % Math.min(tt.length, 4)];
        const at = App.nowISO();
        const li = document.createElement('li');
        li.innerHTML = `<span class="hb-mqtt-t">${App.esc(at.slice(11))}</span><span class="hb-mqtt-topic">${App.esc(topic(mm, t))}</span><code>${App.esc(payload(mm, t, at))}</code>`;
        feed.prepend(li);
        while (feed.children.length > 8) feed.lastChild.remove();
        n += 1;
      };
      for (let i = 0; i < 6; i += 1) push();
      ctx.every(1600, push);

      ctx.on('segchange', '[data-seg="ot-filter"]', (e) => { ctx.setLocal({ filter: e.detail.value }); ctx.rerender(); });
      ctx.on('click', '[data-ot-pause]', () => { ctx.setLocal({ paused: !st.paused }); ctx.rerender(); });
      ctx.on('change', '#ot-m', (e, el) => { ctx.setLocal({ machine: el.value }); ctx.rerender(); });
      ctx.on('click', '[data-ot-run]', (e, b) => {
        b.disabled = true;
        const host_ = ctx.$('#ot-run');
        host_.innerHTML = String(card({ title: L('Recorrido de un agente: congelador espiral de Valdecierzo', 'Agent run: Valdecierzo spiral freezer'), icon: 'activity', body: html`<div id="ot-stream"></div>` }));
        host_.scrollIntoView({ block: 'start', behavior: 'smooth' });
        ctx.audit(L('Recorrido OT de un agente', 'Agent OT run'), 'VCZ-L3-ESP-01 · MQTT · OPC UA · vNode (simulado)');
        App.reasoningStream(ctx.$('#ot-stream'), [
          { agent: L('Vigilancia de señales', 'Signal monitoring'), system: 'MQTT', action: L('Suscribirse a las señales de VCZ-L3-ESP-01', 'Subscribe to VCZ-L3-ESP-01 signals'), result: L('Vibración 7,62 mm/s: por encima del aviso', 'Vibration 7.62 mm/s: above warning'), tone: 'warn', ms: 700 },
          { agent: L('Diagnóstico', 'Diagnosis'), system: 'OPC UA', action: L('Leer en VCZ-L3-ESP-01 intensidad y temperatura del rodamiento', 'Read current and bearing temperature on VCZ-L3-ESP-01'), result: L('Intensidad +23 %: patrón de rodamiento', 'Current +23 %: bearing pattern'), tone: 'warn', ms: 900 },
          { agent: L('Diagnóstico', 'Diagnosis'), system: 'Histórico de series', action: L('Comparar con las gemelas de la red (VCZ-L3-ESP-01)', 'Compare with twin machines (VCZ-L3-ESP-01)'), result: L('Mismo patrón que PNW-L2-ESP-01 antes de su avería', 'Same pattern as PNW-L2-ESP-01 before its failure'), ms: 1000 },
          { agent: L('Orquestador', 'Orchestrator'), system: 'Agentic Platform', action: L('Proponer bajar la velocidad de banda al 92 %', 'Propose lowering belt speed to 92 %'), result: L('Propuesta enviada a aprobación: no se escribe nada todavía', 'Sent for approval: nothing written yet'), tone: 'warn', ms: 600 }
        ], { signal: ctx.signal, title: L('Agentes · VCZ-L3-ESP-01', 'Agents · VCZ-L3-ESP-01') }).done.then(() => {
          if (!ctx.alive()) return;
          ctx.$('#ot-stream').insertAdjacentHTML('beforeend', String(callout({ tone: 'brand', title: L('La escritura espera la aprobación', 'The write awaits approval'), body: L('Al aprobarla en «Decisión pendiente», el agente escribe la consigna por OPC UA, vNode la lleva al PLC y se verifica leyendo de vuelta.', 'Once approved in “Pending decision”, the agent writes the setpoint over OPC UA, vNode takes it to the PLC and it is verified by reading back.'), actions: button({ label: L('Ir a la decisión', 'Go to the decision'), size: 'sm', icon: 'arrow-right', attrs: { 'data-ot-go': '1' } }) })));
          b.disabled = false;
        });
      });
      ctx.on('click', '[data-ot-go]', () => App.go('incidente'));
    }
  });

  HB.OT = { gateway, topic, nodeId, endpoint, DRIVER, BROKER, describe };
})();
