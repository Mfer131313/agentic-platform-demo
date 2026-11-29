/* Valdelinde · consola IBM i / IWS simulada.
 * Se carga entre core.js y las escenas: cada paso de un agente que toca el AS400 deja debajo su traza técnica,
 * y las escrituras aprobadas de la reclamación también. Nombres, programas y tablas inventados para la demo. */
(function () {
  'use strict';
  const App = window.App;
  const { html, raw, icon } = App;
  const EN = !!(window.CN_I18N && window.CN_I18N.english);
  const L = (es, en) => (EN ? en : es);

  const JOB = '519284/QUSER/QZRCSRVS';
  const USER = 'AGENT_AI';
  const AS400 = /^AS400/;

  const pad = (n) => String(n).padStart(2, '0');
  const clock = (ms) => { const d = new Date(ms); return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`; };
  const hash = (s) => { let h = 7; for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) % 100003; return h; };

  /* [expresión sobre la acción (ES o EN), programa, tablas, recurso] — la primera que encaja */
  const READS = [
    [/planograma|surtido|planogram|assortment|\brange\b/i, 'PGM_SURTID', ['PLANOGR', 'STKTDA'], 'tiendas/surtido'],
    [/caducidad|use-by|expiry|best.before/i, 'PGM_LOTCAD', ['LOTSTK'], 'lotes/caducidad'],
    [/roturas de vidrio|glass break/i, 'PGM_INCPRV', ['RECCAB', 'PROVMAE'], 'proveedores/incidencias'],
    [/hacia atr[aá]s|backwards|materias primas|raw material/i, 'PGM_TRZATR', ['LOTTRZ', 'PROVMAE'], 'lotes/origen'],
    [/otros lotes|other (lots|batches)/i, 'PGM_LOTREL', ['LOTTRZ'], 'lotes/relacionados'],
    [/ficha del fabricante|manufacturer.*(record|file|profile)|supplier (record|file)/i, 'PGM_FICPRV', ['PROVMAE', 'LOTTRZ'], 'proveedores/ficha'],
    [/mismas referencias|same (lines|references|products)/i, 'PGM_CONSTK', ['STKALM01', 'STKTDA'], 'stock/referencias'],
    [/expedici|shipment|dispatch/i, 'PGM_EXPTDA', ['ENVCAB', 'ENVLIN'], 'expediciones'],
    [/recepci|goods.?in|receipt|received/i, 'PGM_RECEP', ['RECCAB', 'STKALM01'], 'almacen/recepciones'],
    [/movimientos|movements/i, 'PGM_MOVLOT', ['MOVSTK'], 'lotes/movimientos'],
    [/preparaci|picking|muelles|docks/i, 'PGM_ESTALM', ['PEDCAB', 'ENVCAB'], 'almacen/estado'],
    [/punto de partida|starting point/i, 'PGM_CONLOT', ['ARTMAEST', 'LOTTRZ'], 'lotes/consulta'],
    [/lote|\blot\b|batch|producto|product|art[ií]culo|article/i, 'PGM_CONLOT', ['ARTMAEST', 'LOTTRZ'], 'lotes/consulta'],
    [/pedido|order/i, 'PGM_PEDTDA', ['PEDCAB', 'PEDLIN'], 'pedidos']
  ];
  const WRITES = [
    [/acci[oó]n correctiva|corrective action|APPCC|HACCP/i, 'PGM_ACCCOR', [['INSERT', 'CALREG']], null],
    [/merma|shrink|waste|reposici|replenish/i, 'PGM_MERMA', [['INSERT', 'MERMAS'], ['INSERT', 'PEDCAB']], 'DTAQ_PICK'],
    [/bloque|retira|inmoviliz|block|withdraw|remove|hold|quality block/i, 'PGM_BLQSTK', [['UPDATE', 'STKALM01'], ['UPDATE', 'PEDLIN']], 'DTAQ_PICK']
  ];

  /** Convierte un paso de agente en llamadas al AS400; null si el paso no lo toca. */
  function describe(s) {
    if (s.ibmi) return [].concat(s.ibmi);
    if (!AS400.test(String(s.system || ''))) return null;
    const text = `${s.action || ''}`;
    const write = /^(Aplicando|Applying)$/.test(s.verb || '');
    if (write) {
      const w = WRITES.find((x) => x[0].test(text)) || [null, 'PGM_ACTREG', [['UPDATE', 'ARTMAEST']], null];
      return [{ method: 'POST', program: w[1], sql: w[2], dataq: w[3] }];
    }
    const r = READS.find((x) => x[0].test(text)) || [null, 'PGM_CONSTK', ['STKALM01', 'ARTMAEST'], 'stock'];
    return [{ method: 'GET', path: `/iws/v1/${r[3]}`, program: r[1], sql: r[2].map((t) => ['SELECT', t]) }];
  }

  /** Líneas de traza en el formato de la demo. at: milisegundos (hora de planta en campos UTC). */
  function lines(c, at) {
    const t = `[${clock(at)}]`;
    const seed = hash(`${c.program}|${c.path || ''}|${(c.sql || []).map((q) => q[1]).join()}`);
    const path = c.method === 'GET' ? c.path : (c.path || `/ibmi/iws/services/VALDEDTA/${c.program}`);
    const out = [
      `${t} IWS-REST  -> ${c.method} ${path}`,
      `${t} AUTH-IBMi -> User: ${USER} | Job: ${JOB}`,
      `${t} RPG-EXEC  -> Calling ILE RPG Program VALDELIB/${c.program}`
    ];
    (c.sql || []).forEach(([op, table, rows], i) => {
      const n = rows != null ? rows : (op === 'SELECT' ? 1 + ((seed + i * 37) % 180) : 1 + ((seed + i * 11) % 6));
      out.push(`${t} DB2-SQL   -> ${op} VALDEDTA.${table} (Rows affected: ${n})`);
    });
    [].concat(c.dataq || []).forEach((q) => out.push(`${t} DATAQ     -> Enqueued message in VALDEDTA/${q}`));
    out.push(`${t} STATUS    -> HTTP 200 OK | Return Code: 0000 | Latency: ${c.latency || 18 + (seed % 55)}ms`);
    return out.join('\n');
  }

  const HEAD = () => L('Consola IBM i / IWS (log técnico simulado)', 'IBM i / IWS console (simulated technical log)');
  function shell(text, writes) {
    return `<div class="vd-console${writes ? ' has-writes' : ''}" data-no-translate>
      <div class="vd-console-head">${String(icon('server', 15))}<span>${App.esc(HEAD())}</span><button type="button" class="vd-copy" data-vd-copy>${App.esc(L('Copiar', 'Copy'))}</button></div>
      <pre class="vd-term" tabindex="0">${App.esc(text)}</pre>
    </div>`;
  }
  /** Bloque ya completo, para tarjetas fuera de un registro de agente. */
  function block(calls, at) { return raw(shell(calls.map((c, i) => lines(c, at + i * 1000)).join('\n\n'))); }

  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-vd-copy]');
    if (b) App.copyText(b.closest('.vd-console').querySelector('pre').textContent);
  });

  const toMs = (v) => {
    if (!v) return App.now().getTime();
    if (v instanceof Date) return v.getTime();
    if (typeof v === 'number') return v;
    return Date.parse(/[zZ]|[+-]\d\d:\d\d$/.test(v) ? v : `${v}Z`) || App.now().getTime();
  };

  const baseStream = App.reasoningStream;
  App.reasoningStream = function (el, steps, opts) {
    const calls = steps.map(describe);
    if (!calls.some(Boolean)) return baseStream(el, steps, opts);
    const o = Object.assign({}, opts);
    const t0 = toMs(o.start);
    const offsets = [];
    steps.reduce((a, s, i) => { offsets[i] = a; return a + (Number(s.ms) || 0); }, 0);
    const after = o.onStep;
    o.onStep = (s, k) => {
      if (calls[k]) {
        let pre = el.querySelector(':scope > .vd-console pre');
        if (!pre) {
          el.insertAdjacentHTML('beforeend', shell(''));
          pre = el.querySelector(':scope > .vd-console pre');
        }
        const text = calls[k].map((c, i) => lines(c, t0 + offsets[k] + i * 400)).join('\n\n');
        pre.textContent += (pre.textContent ? '\n\n' : '') + text;
        pre.scrollTop = o.instant ? 0 : pre.scrollHeight;
      }
      if (after) after(s, k);
    };
    return baseStream(el, steps, o);
  };

  /* En la reclamación, lo que se aplica al aprobar no pasa por un registro de agente: se muestra en la tarjeta. */
  const baseCard = App.approvalCard;
  App.approvalCard = function (o) {
    if (o && o.status === 'approved' && /^#\/?reclamacion/.test(location.hash)) {
      const writes = (o.effects || []).map((e) => String(e && e.text ? e.text : e)).filter((t) => /AS400/.test(t));
      if (writes.length) {
        const calls = writes.map((t) => describe({ system: 'AS400', verb: 'Aplicando', action: t })[0]);
        o = Object.assign({}, o, { extra: html`${o.extra || ''}${block(calls, toMs(o.decidedAt))}` });
      }
    }
    return baseCard(o);
  };

  window.VD = { EN, L, ibmi: { describe, lines, block, JOB, USER }, toMs };
})();
