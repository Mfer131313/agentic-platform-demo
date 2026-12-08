/* Levante Motor Valencia · reclamación REC-2026-0214 (entrada de agua por la puerta trasera derecha de una Meridia, VIN VSLCXXWPDC9A04127).
 * Empresa, concesionarios y personas a efectos de la demo; datos sintéticos de demostración (MFM). */
agenticPack('automocion', {
  reclamacion: {
    code: 'REC-2026-0214',
    nav: 'Reclamación REC-2026-0214',
    title: 'Reclamación REC-2026-0214',
    section: 'Calidad',
    agent: 'Reclamaciones de cliente',
    nc: 'NC-2026-0412',
    form: { code: 'REG-CAL-008-01', rev: '4' },
    received: { date: '2026-09-28', time: '17:42' },
    due: '2026-10-13',
    holidays: ['2026-10-12'],
    customer_line: 'Calidad de cliente de Levante Europa · Autolevante (concesionario, Murcia)',
    due_line: 'Acuse antes de las 17:42 del 29/09 · G8D antes del 13/10/2026',
    cust_name: 'Marta Quiles · Calidad de cliente, Levante Europa',
    cust_addr: 'calidadcliente@levante-europa.example',
    own_name: 'Calidad · Levante Motor Valencia',
    own_addr: 'calidad@levante-motor.example',
    mail_domain: 'levante-motor.example',
    mail_sub: 'calidadcliente@levante-europa.example · buzón calidad@levante-motor.example · español',
    mail_tab_label: 'Correo de Calidad de cliente',
    attachments: ['VSLCXXWPDC9A04127_agua_suelo_1.jpg', 'VSLCXXWPDC9A04127_agua_suelo_2.jpg', 'VSLCXXWPDC9A04127_perfil_puerta.jpg', 'informe_taller_AL-3318.pdf'],
    email_text: [
      'From: Marta Quiles · Calidad de cliente, Levante Europa <calidadcliente@levante-europa.example>',
      'To: Calidad · Levante Motor Valencia <calidad@levante-motor.example>',
      'Date: lun, 28 sep 2026 17:42',
      'Subject: Reclamación de cliente - Entrada de agua puerta trasera derecha - Meridia VIN VSLCXXWPDC9A04127 - Ref. CQ-ES-77310',
      '',
      'Buenas tardes:',
      '',
      'Os trasladamos una reclamación de un cliente a través del concesionario Autolevante (Murcia). Os pedimos que la tratéis con prioridad porque el cliente ha dejado de usar el coche y hay lluvias previstas toda la semana.',
      '',
      'Vehículo: Meridia PHEV Premium, VIN VSLCXXWPDC9A04127',
      'Fecha de entrega al concesionario: 11/09/2026',
      'Fecha de entrega al cliente: 14/09/2026',
      'Kilometraje: 1.240 km',
      'Concesionario: Autolevante (Murcia)',
      'Nuestra referencia: CQ-ES-77310',
      '',
      'El sábado 26/09/2026, tras lluvia intensa, el cliente encontró la moqueta del suelo trasero derecho empapada (aproximadamente un litro de agua) y el domingo se repitió. El taller del concesionario ha revisado hoy el vehículo: descarta el techo, la luneta y los desagües, y confirma que el agua entra por la esquina inferior de la puerta trasera derecha, donde el perfil de sellado tiene el labio deformado. No hay daños eléctricos ni accidente, y el concesionario ha comprobado que la batería de alta tensión no está afectada.',
      '',
      'Os adjuntamos tres fotos (agua en el suelo y perfil de la puerta) y el informe del taller.',
      '',
      'Como el vehículo está en garantía y el cliente no puede usarlo, os pedimos:',
      '- que nos confirméis la recepción y nos deis vuestra referencia de reclamación en 24 horas;',
      '- que nos digáis cómo reparar el vehículo en el concesionario en un plazo de 48 horas;',
      '- el informe G8D con la causa raíz y las acciones correctivas en un plazo de 10 días laborables, como dice el acuerdo de calidad de la región;',
      '- que nos digáis si puede afectar a otros vehículos: el concesionario tiene otro Meridia entregado el mismo día (VIN VSLCXXWPDC9A04101) y no queremos que le pase lo mismo.',
      '',
      'Os reenvío también, debajo, el correo que nos mandó el concesionario.',
      '',
      'Un saludo,',
      '',
      'Marta Quiles',
      'Calidad de cliente · Región Sur',
      'Levante Europa · Tel. 910 000 412'
    ].join('\n'),
    mail_extra: {
      label: 'Correo del concesionario (reenviado)',
      note: 'Mensaje original de Autolevante que Calidad de cliente reenvía debajo de su correo. Agentic Platform lo usa para contrastar fechas y síntomas.',
      headers: { From: 'Taller · Autolevante Murcia <taller@autolevante.example>', To: 'calidadcliente@levante-europa.example', Date: 'lun, 28 sep 2026 12:05', Subject: 'Meridia con agua en el suelo trasero derecho' },
      text: [
        'Hola, Marta:',
        '',
        'La Meridia PHEV de la clienta (VIN VSLCXXWPDC9A04127) tiene agua en el suelo trasero derecho tras la lluvia del sábado. La entregamos el 14/09 y tiene 1.240 km; el 22/09 la trajo por un ruido en la puerta trasera y entonces no vimos nada.',
        '',
        'Hoy la hemos probado con manguera: el agua entra por la esquina inferior de la puerta trasera derecha. El perfil de sellado tiene el labio deformado en ese tramo y no cierra del todo contra la carrocería. No hay restos de golpe ni reparaciones previas.',
        '',
        'Hemos secado la moqueta y la clienta se lleva un coche de sustitución. Necesitamos saber cómo repararlo cuanto antes, por favor, porque hay tormentas previstas toda la semana.',
        '',
        'Gracias,',
        'Jefe de taller · Autolevante Murcia'
      ].join('\n'),
      highlights: [
        { text: 'agua en el suelo trasero derecho', label: 'Síntoma', tone: 'crit' },
        { text: 'el agua entra por la esquina inferior de la puerta trasera derecha', label: 'Origen', tone: 'crit' },
        { text: 'No hay restos de golpe ni reparaciones previas', label: 'Sin golpes', tone: 'ok' }
      ]
    },
    highlights: [
      { text: 'Meridia PHEV Premium, VIN VSLCXXWPDC9A04127', label: 'Vehículo y VIN', tone: 'brand' },
      { text: '14/09/2026', label: 'Entrega al cliente', tone: 'brand' },
      { text: 'Autolevante (Murcia)', label: 'Concesionario' },
      { text: '1.240 km', label: 'Kilometraje', tone: 'brand' },
      { text: 'CQ-ES-77310', label: 'Ref. cliente' },
      { text: 'el perfil de sellado tiene el labio deformado', label: 'Defecto', tone: 'crit' },
      { text: 'esquina inferior de la puerta trasera derecha', label: 'Origen', tone: 'crit' },
      { text: 'No hay daños eléctricos ni accidente', label: 'Sin daños', tone: 'ok' },
      { text: 'en 24 horas', label: 'Plazo acuse' },
      { text: 'en un plazo de 48 horas', label: 'Plazo reparación' },
      { text: 'en un plazo de 10 días laborables', label: 'Plazo G8D' },
      { text: 'VIN VSLCXXWPDC9A04101', label: 'Otro vehículo' }
    ],
    run: {
      title: 'Workflow «Reclamación de cliente»',
      sub: 'Se lanza al entrar una reclamación en el buzón de Calidad · PR-CAL-004 y PR-CAL-008',
      graph_title: 'Workflow de reclamación de cliente',
      idle_footer: 'Lee el correo, extrae y valida los datos, traza el VIN y el lote de perfiles y prepara el G8D y la respuesta. Nada sale sin la aprobación de Calidad.',
      nodes: [
        { id: 'correo', kind: 'trigger', label: 'Correo de cliente', sub: 'Buzón de Calidad', systems: ['Outlook'], icon: 'mail' },
        { id: 'extraccion', label: 'Extracción y validación', systems: ['Modelo de lenguaje', 'Sistema de garantía'], icon: 'search' },
        { id: 'traza', label: 'Traza del VIN y del lote', systems: ['PLM', 'SAP S/4HANA', 'MES de planta', 'GMAO'], icon: 'git-branch' },
        { id: 'historico', label: 'Histórico, G8D y respuesta', systems: ['Sistema de garantía', 'Procedimientos'], icon: 'clipboard' },
        { id: 'aprobacion', kind: 'approval', label: 'Aprobación de Calidad', sub: 'Ingeniero de Calidad' },
        { id: 'salida', kind: 'output', label: 'Respuesta y contención', systems: ['Outlook', 'SAP S/4HANA', 'Sistema de garantía'], icon: 'send' }
      ],
      edges: [['correo', 'extraccion'], ['extraccion', 'traza'], ['traza', 'historico'], ['historico', 'aprobacion'], { from: 'aprobacion', to: 'salida', label: 'aprobado' }],
      graph_at: { 0: { correo: 'done', extraccion: 'active' }, 2: { extraccion: 'done', traza: 'active' }, 10: { traza: 'done', historico: 'active' }, 15: { historico: 'done', aprobacion: 'waiting' } },
      stats: [
        { label: 'Vehículos entregados con perfiles del lote · 9 destinos', value: 940 },
        { label: 'Vehículos con entrada de agua en el túnel de ayer · ESTQ-1', value: '2 de 96', tone: 'warn' },
        { label: 'Reclamaciones parecidas · REC-2025-0402', value: 2, tone: 'warn' },
        { label: 'Días hábiles para el G8D · vence el 13/10/2026', due: true }
      ]
    },
    steps: [
      { system: 'Outlook', action: 'Lee el correo de calidadcliente@levante-europa.example en el buzón calidad@levante-motor.example (28/09/2026 17:42)', result: 'Reclamación en garantía en español · 4 adjuntos (3 fotos y el informe del taller) · correo del concesionario reenviado', ms: 320 },
      { system: 'Modelo de lenguaje', action: 'Extrae los datos de la reclamación', result: 'Meridia PHEV VIN VSLCXXWPDC9A04127 · entrada de agua por la esquina inferior de la puerta trasera derecha · 1.240 km · sin daños eléctricos · ref. CQ-ES-77310 · acuse 24 h, reparación 48 h, G8D en 10 días laborables', ms: 2900 },
      { system: 'Sistema de garantía', action: 'Valida el VIN y la garantía', result: 'VIN VSLCXXWPDC9A04127: Meridia PHEV Premium, entregado a Autolevante el 11/09/2026 y al cliente el 14/09/2026 · garantía de 24 meses en vigor · visita de taller del 22/09 por ruido (OR-26-3318) sin intervención', ms: 410, tone: 'ok' },
      { system: 'PLM', action: 'Configuración as-built del vehículo', result: 'Meridia rev. 26.3 · perfil de sellado de puerta trasera PS-RD-4410 (2 por vehículo) del lote PS-2609-044 (Perfiles y Juntas del Mediterráneo, S.A.; colada EP-26-2231)', ms: 380 },
      { system: 'SAP S/4HANA', action: 'Recepción e inspección del lote PS-2609-044', result: '03/09/2026 · 3.000 perfiles · muestreo ISO 2859-1 nivel II (80 perfiles): dimensiones conformes, 3 en el límite superior de dureza · 80 desechados por labio deformado (2,7 %; habitual 0,4 %)', ms: 350, tone: 'warn' },
      { system: 'MES de planta', action: 'Lote de producción PRD-2609-04 y montaje de las puertas', result: 'Línea de montaje 2, 06/09/2026 · perfiles de puertas traseras montados con el lote · par de los herrajes registrado y conforme', ms: 520 },
      { system: 'MES de planta', action: 'Control final del 07/09/2026', result: 'AUD-26-09-0231 · ajuste de puertas y prueba dinámica conformes · sin prueba de túnel de agua (muestreo del 10 %)', ms: 430, tone: 'ok' },
      { system: 'MES de planta', action: 'Túnel de agua ESTQ-1 de la noche del 28/09', result: 'PRD-2609-23: entrada de agua por la puerta trasera derecha en VSLCXXWPDC9A05412 y VSLCXXWPDC9A05419 (2 de 96) · ambos con perfiles del mismo lote · retenidos en campa', ms: 460, tone: 'warn' },
      { system: 'GMAO', action: 'Busca órdenes abiertas en los puestos y útiles de la ruta', result: 'Sin órdenes abiertas en el puesto de puertas traseras · OT-2026-52790 (carga lenta de los AGV 12 y 17, ruta 5) sin relación probada con el perfil', ms: 380, tone: 'ok' },
      { system: 'SAP S/4HANA', action: 'Dónde está el resto del lote de perfiles', result: '3.000 recibidos: 2.740 montados en PRD-2609-04, PRD-2609-11 y PRD-2609-23 (1.370 vehículos) · 180 en el almacén de recepción (A-07), sin bloquear · 80 desechados', ms: 390 },
      { system: 'Sistema de garantía', action: 'Vehículos en campo con perfiles del lote', result: '1.370 vehículos: 940 entregados en 9 destinos de 6 países · 310 en tránsito · 120 en la campa de Vallmora · VIN VSLCXXWPDC9A04101 (Autolevante) incluido', ms: 540, tone: 'warn' },
      { system: 'Sistema de garantía', action: 'Busca reclamaciones parecidas en los últimos 12 meses', result: '6 reclamaciones con G8D o NC · 2 parecidas: REC-2025-0402 (entrada de agua por la luneta, cordón de sellado fuera de posición) y REC-2026-0133 (silbido por el perfil de la puerta delantera)', ms: 380, tone: 'warn' },
      { system: 'Procedimientos', action: 'Consulta PR-CAL-004, PR-CAL-008 y PR-POS-005', result: 'Acuse en 24 h · G8D en 10 días laborables: antes del 13/10/2026 (12/10 festivo) · PR-POS-005: campaña de servicio si la causa afecta a más vehículos', ms: 360 },
      { system: 'Modelo de lenguaje', action: 'Redacta el borrador G8D (D0–D8) con responsables por rol y fechas', result: 'Borrador completo · la relación con el lote PS-2609-044 queda como hipótesis por confirmar con el perfil desmontado', ms: 5200 },
      { system: 'SAP S/4HANA', action: 'Registra la no conformidad y la vincula a la reclamación', result: 'NC-2026-0412 (aviso de calidad Q2) abierta en borrador · vinculada a REC-2026-0214 y al caso de Calidad de cliente', ms: 300, tone: 'ok' },
      { system: 'Modelo de lenguaje', action: 'Redacta la respuesta a Calidad de cliente y el resumen para quien aprueba', result: 'Borrador listo: acuse, referencia NC-2026-0412, perfil de recambio y técnico en 48 h, fecha del G8D · pendiente de aprobación', ms: 3100, tone: 'warn' }
    ],
    lot: {
      code: 'VSLCXXWPDC9A04127',
      noun: 'VIN',
      label: 'VIN',
      fix_title: 'el VIN de la reclamación',
      systems: 'el sistema de garantía y PLM',
      systems_short: 'garantía y PLM',
      fix_text: 'Si Calidad de cliente ha copiado mal el VIN, escribe el correcto. Agentic Platform lo busca en la base de vehículos y comprueba que corresponde al vehículo y al concesionario de la reclamación antes de cambiar nada.',
      same_body: 'Existe en la base de vehículos: Meridia PHEV Premium entregada el 14/09/2026 por Autolevante (Murcia). Sin cambios.',
      unknown_hint: 'Si el VIN es dudoso, pide al concesionario una foto de la placa del bastidor (ya hay una foto del perfil adjunta).',
      mismatch_body: 'El código existe en los sistemas, pero no es el VIN del vehículo reclamado: no se cambia la ficha.',
      known: {
        'VSLCXXWPDC9A04101': { kind: 'same-product', title: 'VSLCXXWPDC9A04101 es otra Meridia del mismo concesionario', body: 'Es el segundo vehículo que cita el correo (también lleva perfiles del lote PS-2609-044), pero no es el que pierde agua. Para cambiar el VIN de una reclamación abierta, confírmalo con Calidad de cliente. No se cambia la ficha.' },
        'PS-2609-044': { kind: 'mismatch', title: 'PS-2609-044 es el lote de perfiles, no el VIN', body: 'Existe en SAP: perfil de sellado PS-RD-4410 de Perfiles y Juntas del Mediterráneo, recibido el 03/09/2026. La reclamación se registra por el VIN del vehículo; el lote ya está vinculado en la traza. No se cambia la ficha.' }
      }
    },
    sheet: {
      sub: 'Datos extraídos del correo y comprobados en el sistema de garantía, PLM y SAP',
      empty_text: 'Agentic Platform extraerá del correo el vehículo, el VIN, el defecto, el kilometraje, la referencia y los plazos, y los comprobará en la base de vehículos antes de preparar el G8D y la respuesta.',
      rows: [
        { k: 'Referencia', v: 'CQ-ES-77310', code: true, sub: 'Referencia de Calidad de cliente · caso REC-2026-0214' },
        { k: 'Cliente', v: 'Autolevante · Murcia (concesionario)', sub: 'Vía Calidad de cliente de Levante Europa · cliente final particular' },
        { k: 'Vehículo', v: 'Meridia PHEV Premium · rev. 26.3', ok: 'Coincide con la base de vehículos y con la ficha del taller' },
        { k: 'VIN', lot: true, ok: 'Existe en el sistema de garantía · montado en PRD-2609-04 (línea 2, 06/09/2026) · control final el 07/09/2026' },
        { k: 'Lote del perfil', v: 'Perfil PS-RD-4410 · Perfiles y Juntas del Mediterráneo, S.A.', trace: 'PS-2609-044', sub: 'Configuración as-built en PLM · colada EP-26-2231' },
        { k: 'Defecto', v: 'Entrada de agua por la esquina inferior de la puerta trasera derecha', sub: 'Perfil de sellado con el labio deformado · aprox. 1 l de agua tras lluvia intensa' },
        { k: 'Daños', v: 'No', sub: '«No hay daños eléctricos ni accidente» · batería de alta tensión no afectada' },
        { k: 'Uso', v: '1.240 km · 14 días con el cliente', ok: 'Visita de taller del 22/09/2026 (OR-26-3318) por ruido, sin intervención' },
        { k: 'Garantía', v: 'En vigor hasta el 14/09/2028 (24 meses)', ok: 'Acuerdo de calidad de la región Sur' },
        { k: 'Evidencias', v: '3 fotos · informe del taller · correo del concesionario' },
        { k: 'Plazos', v: 'Acuse antes de las 17:42 del 29/09 · G8D antes del 13/10/2026', due: true, sub: '10 días laborables desde la recepción (12/10 festivo) · PR-CAL-008' },
        { k: 'Registro', v: 'NC-2026-0412', code: true, sub: 'No conformidad (aviso Q2) en SAP, vinculada a la reclamación' }
      ]
    },
    requests: {
      items: [
        { icon: { pending: 'clock', approved: 'check-circle' }, tone: { pending: 'warn', approved: 'ok' }, title: 'Acuse de recibo y referencia en 24 horas', meta: ['Respuesta a Calidad de cliente · NC-2026-0412'], quote: 'que nos confirméis la recepción y nos deis vuestra referencia de reclamación en 24 horas', side: { pending: { status: 'waiting', label: 'Pendiente de aprobación' }, approved: { status: 'sent', label: 'Enviado' }, rejected: { status: 'rejected', label: 'No enviado' } } },
        { icon: { pending: 'clock', approved: 'check-circle' }, tone: { pending: 'warn', approved: 'ok' }, title: 'Reparación en el concesionario en 48 horas', meta: ['D3 · perfil PS-2609-051 inspeccionado al 100 % · técnico de posventa'], quote: 'que nos digáis cómo reparar el vehículo en el concesionario en un plazo de 48 horas', side: { pending: { status: 'pending', label: 'Propuesto' }, approved: { status: 'ok', label: 'Perfil y visita el 30/09' }, rejected: { status: 'rejected', label: 'No aplicado' } } },
        { icon: 'clock', tone: 'warn', title: 'Informe G8D con causa raíz y acciones correctivas', meta: ['D4, D5 y D7 del G8D'], quote: 'el informe G8D con la causa raíz y las acciones correctivas en un plazo de 10 días laborables', side: { status: 'review', label: 'Hipótesis' } },
        { icon: 'check-circle', tone: 'ok', title: '¿Puede afectar a otros vehículos?', meta: ['D3 · 940 entregados, 310 en tránsito, 120 en campa (2 con entrada de agua) y 180 perfiles en almacén'], quote: 'que nos digáis si puede afectar a otros vehículos', side: { pending: { status: 'ok', label: 'Localizados' }, approved: { status: 'hold', label: '120 vehículos y 180 perfiles retenidos' }, rejected: { status: 'ok', label: 'Localizados' } } },
        { icon: 'calendar', tone: 'warn', title: 'Plazo del G8D: 10 días laborables', meta: ['Envío del G8D (D0–D5) · seguimiento D6–D8'], quote: 'como dice el acuerdo de calidad de la región', side: { status: 'pending', label: 'Antes del 13/10' } }
      ]
    },
    trace: {
      title: 'Traza del VIN VSLCXXWPDC9A04127 y del lote de perfiles PS-2609-044',
      sub: 'Sistema de garantía · PLM · SAP S/4HANA · MES de planta · GMAO · hacia atrás y hacia delante',
      button_code: 'PS-2609-044',
      button_label: 'Traza completa del lote · 3.000 perfiles',
      back: [
        { time: '27/08', title: 'Fabricación en el proveedor', text: 'Perfiles y Juntas del Mediterráneo extruye la colada EP-26-2231 (EPDM 65 Shore A) · certificado de material 3.1', tone: 'brand', ref: 'EP-26-2231' },
        { time: '03/09', title: 'Recepción e inspección · lote PS-2609-044', text: '3.000 perfiles PS-RD-4410 · muestreo ISO 2859-1 nivel II (80): dimensiones conformes, 3 en el límite superior de dureza · 80 desechados por labio deformado (2,7 %)', tone: 'warn', ref: 'Lote QM 010000612044', chip: { status: 'warn', label: 'Labio 2,7 %' } },
        { time: '05/09', title: 'Pintura de la carrocería · SEC-4388', text: 'Cabina CP-ACB-1 · blanco polar · inspección de visión sin defectos', tone: 'brand', ref: 'SEC-4388' },
        { time: '06/09', timeSub: '10:20', title: 'Ruta y montaje de puertas', route: ['Prensas', 'Carrocerías', 'Pintura', 'Montaje', 'Control final'], route_mark: 'Montaje', text: 'Línea 2 · perfiles de puertas traseras del lote montados · par de los herrajes conforme · PRD-2609-04', tone: 'ok' },
        { time: '07/09', title: 'Control final', text: 'Ajuste de puertas y prueba dinámica conformes · sin túnel de agua (muestreo del 10 %) · AUD-26-09-0231', tone: 'ok', ref: 'AUD-26-09-0231' },
        { time: '11/09', title: 'Entrega al concesionario y al cliente', text: 'Recibido en Autolevante (Murcia) el 11/09 · entregado al cliente el 14/09', tone: 'brand', ref: 'Acta ENT-26-5521' },
        { time: '26/09', title: 'Fallo en campo', text: 'Entrada de agua por la esquina inferior de la puerta trasera derecha tras lluvia intensa · 1.240 km', tone: 'crit', ref: 'CQ-ES-77310' },
        { time: '28/09', title: 'Túnel de agua en planta · PRD-2609-23', text: 'Entrada de agua en VSLCXXWPDC9A05412 y VSLCXXWPDC9A05419, con perfiles del mismo lote', tone: 'warn', ref: 'ESTQ-1', chip: { status: 'hold', label: 'Retenidos' } }
      ],
      fwd_title: 'Hacia delante · perfiles del lote PS-2609-044',
      fwd_cols: { id: 'Destino', qty: 'Perfiles', when: 'Fecha', status: 'Estado' },
      fwd: [
        { id: 'PRD-2609-04', trace: true, dest: '520 Meridia', sub: 'incl. VSLCXXWPDC9A04127', qty: 1040, when: '04–10/09/2026', status: { status: 'shipped', label: '520 entregados' } },
        { id: 'PRD-2609-11', trace: true, dest: '610 Meridia', sub: '420 entregados · 190 en tránsito', qty: 1220, when: '11–22/09/2026', status: { status: 'shipped', label: '420 entregados' } },
        { id: 'PRD-2609-23', trace: true, dest: '120 Meridia en tránsito', sub: 'Italia, Reino Unido y Portugal', qty: 240, when: '23–28/09/2026', status: { status: 'shipped', label: 'En tránsito' } },
        { id: 'PRD-2609-23', trace: true, dest: '120 Meridia en la campa', sub: '2 con entrada de agua', qty: 240, when: 'En planta', status: { pending: { status: 'pending', label: 'Retención QM propuesta' }, approved: { status: 'hold', label: 'Retenidos en QM' }, rejected: { status: 'warn', label: 'Retenidos sin QM' } } },
        { id: 'A-07', dest: 'Almacén de recepción', sub: 'disponibles para montaje', qty: 180, when: 'En stock', status: { pending: { status: 'pending', label: 'Bloqueo propuesto' }, approved: { status: 'hold', label: 'Bloqueados' }, rejected: { status: 'pending', label: 'Sin bloquear' } } },
        { id: 'DESECHO', dest: 'Inspección de recepción', sub: 'labio deformado', qty: 80, when: '03/09/2026', status: { status: 'closed', label: 'Desechados' } }
      ],
      fwd_note: '3.000 perfiles recibidos · 2.740 montados en 1.370 vehículos (940 entregados, 310 en tránsito y 120 en la campa) · 180 en almacén · 80 desechados · cada Meridia lleva 2 perfiles de puerta trasera del lote.',
      hypothesis: {
        title: 'Hipótesis de causa probable · a confirmar por Calidad',
        paras: [
          'Hipótesis principal: un defecto de extrusión o de conformado del labio en el lote PS-2609-044. En la recepción se desecharon 80 perfiles por labio deformado (2,7 %, frente al 0,4 % habitual), 3 muestras quedaron en el límite superior de dureza y el túnel de agua de ayer encontró entrada de agua en 2 de 96 vehículos del mismo lote. REC-2025-0402 fue también un problema de sellado de la carrocería.',
          'Por aclarar: el muestreo de recepción dio dimensiones conformes y el vehículo pasó el control final sin entradas de agua en la prueba dinámica. No se descarta un montaje defectuoso del perfil en la esquina inferior (como en REC-2026-0133) ni un efecto de la ruta de abastecimiento de las puertas.',
          'Se confirma con el análisis del perfil desmontado (labio, dureza y compresión remanente), una muestra de los 180 perfiles del almacén y la respuesta del proveedor sobre la colada EP-26-2231. Hasta entonces no se comunica una causa al cliente ni se lanza una campaña de servicio (PR-POS-005).'
        ]
      }
    },
    history: {
      sub: 'Sistema de garantía y SAP QM · últimos 12 meses',
      col_product: 'Vehículo y VIN',
      rows: [
        { id: 'REC-2025-0402', date: '2025-12-02', product: 'Meridia PHEV', lot: 'VSLCXXWPDC8A91220 · PS-2511-018', description: 'Entrada de agua por la luneta trasera tras lavado a presión', category: 'Entrada de agua', customer_label: 'Motor Ibérica · Madrid', root_cause: 'Cordón de sellado fuera de posición del robot ROB-SEL-05 tras un cambio de boquilla', nc: 'NC-2025-0431', status: 'cerrado', similar: true },
        { id: 'REC-2026-0133', date: '2026-05-27', product: 'Meridia HEV', lot: 'VSLCXXWPDC9A00774 · PS-2603-009', description: 'Silbido en la puerta delantera a más de 100 km/h', category: 'Ruido', customer_label: 'Autohaus Rhein · Colonia', root_cause: 'Perfil de sellado de la puerta delantera mal posicionado en el montaje', nc: 'NC-2026-0166', status: 'cerrada', similar: true },
        { id: 'REC-2026-0176', date: '2026-07-14', product: 'Meridia HEV', lot: 'VSLCXXWPDC9A03308', description: 'Motas de pintura en el capó', category: 'Pintura', customer_label: 'Garage Lyonnais · Lyon', root_cause: 'Presión del filtro de techo de CP-ACB-1 por debajo del mínimo durante un turno', nc: 'NC-2026-0221', status: 'cerrada', similar: false },
        { id: 'REC-2026-0102', date: '2026-04-08', product: 'Meridia PHEV', lot: 'VSLCXXWPDC9A00311', description: 'Vibración en el volante a 120 km/h', category: 'Ruido', customer_label: 'Lusitana Motor · Lisboa', root_cause: 'Equilibrado de rueda fuera de tolerancia en la estación de neumáticos', nc: 'NC-2026-0128', status: 'cerrada', similar: false },
        { id: 'REC-2026-0061', date: '2026-02-19', product: 'Meridia HEV', lot: 'VSLCXXWPDC9A98114', description: 'Fallo del sensor de aparcamiento trasero', category: 'Electrónica', customer_label: 'Britannia Cars · Southampton', root_cause: 'Conector del sensor sin enclavar por la herramienta del puesto', nc: 'NC-2026-0079', status: 'cerrada', similar: false },
        { id: 'REC-2025-0377', date: '2025-10-22', product: 'Meridia PHEV', lot: 'VSLCXXWPDC8A88650', description: 'Tornillo de fijación del asiento con par bajo', category: 'Montaje', customer_label: 'Auto Sud Italia · Bari', root_cause: 'Atornillador con la consigna de par modificada en el PLC sin orden de cambio', nc: 'NC-2025-0398', status: 'cerrada', similar: false }
      ],
      note: {
        title: 'Dos problemas de sellado en el último año',
        body: 'REC-2025-0402 (02/12/2025) fue un cordón de sellado fuera de posición del robot y REC-2026-0133 (27/05/2026), un perfil de puerta mal posicionado en el montaje. Las dos causas siguen abiertas como hipótesis en esta reclamación. El G8D propone en D7 la prueba de túnel de agua al 100 % durante 30 días para los vehículos del lote y control de dureza por colada en recepción para este proveedor.'
      }
    },
    plan: {
      title: 'Borrador G8D · NC-2026-0412',
      sub: 'PR-CAL-008 · a Calidad de cliente antes del 13/10/2026 con D0–D5; D6–D8 en seguimiento',
      col_label: 'Disciplina',
      containment_status: { pending: { text: 'Pendiente de aprobación', tone: 'warn' }, approved: { text: 'Aplicada', tone: 'ok' }, rejected: { text: 'No aplicada', tone: 'neutral' } },
      rows: [
        { d: 'D0', title: 'Respuesta de emergencia (ERA)', owner: ['Calidad de cliente'], date: '2026-09-29', status: { text: 'Propuesto', tone: 'draft' }, lead: 'Proteger al cliente antes de abrir el informe formal.', items: ['Sustituir el perfil de la puerta trasera derecha del vehículo reclamado por uno inspeccionado al 100 % y repetir la prueba de manguera', 'Vehículo de sustitución para el cliente hasta la reparación (lo gestiona Autolevante)'], note: 'Contacto externo: Marta Quiles (Calidad de cliente, Levante Europa).' },
        { d: 'D1', title: 'Equipo', owner: ['Ingeniero de Calidad'], date: '2026-09-29', status: { text: 'Propuesto', tone: 'draft' }, lead: 'Líder: Ingeniero de Calidad.', items: ['Técnico de Calidad de turno: investigación y análisis del perfil desmontado', 'Calidad de cliente: contacto con Autolevante, perfil de recambio y visita técnica', 'Jefe de Producción de Montaje: línea 2, lotes de producción y prueba de túnel de agua', 'Calidad de proveedores (STA): Perfiles y Juntas del Mediterráneo y colada EP-26-2231'], note: 'Con autoridad para ejecutar cambios en el puesto de puertas traseras.' },
        { d: 'D2', title: 'Descripción del problema', owner: ['Técnico de Calidad de turno'], date: '2026-09-29', status: { text: 'Completo', tone: 'ok' }, lead: 'Entrada de agua por la esquina inferior de la puerta trasera derecha de la Meridia VSLCXXWPDC9A04127 a 1.240 km, tras lluvia intensa. Sin daños eléctricos ni accidente.', items: ['Es / No es: es la puerta trasera derecha, esquina inferior, con perfiles PS-2609-044; no es el techo, la luneta ni los desagües (descartado por el taller)', 'Montado en PRD-2609-04 (línea 2, 06/09/2026) con perfiles del lote PS-2609-044; control final conforme el 07/09 (sin túnel de agua)', 'Entregado el 14/09/2026 por Autolevante (Murcia) · detectado el 26/09/2026 · reclamación recibida el 28/09/2026 a las 17:42', 'Mismo lote: entrada de agua en 2 de 96 vehículos del túnel de ayer (VSLCXXWPDC9A05412 y VSLCXXWPDC9A05419)', 'Evidencias: 3 fotos, informe del taller y correo del concesionario; perfil pendiente de desmontar'] },
        { d: 'D3', title: 'Contención provisional (ICA)', owner: ['Ingeniero de Calidad', 'Calidad de cliente'], date: '2026-09-30', containment: true, items: ['Enviar un perfil de otro lote (PS-2609-051, inspeccionado al 100 %) y un técnico de posventa el 30/09 para cambiarlo y recuperar el desmontado', 'Bloquear en SAP QM los 180 perfiles del lote en A-07 para que no se monten más', 'Retener en SAP QM los 120 vehículos de la campa (2 con entrada de agua) hasta cambiar el perfil y repetir el túnel de agua', 'Aviso preventivo a los concesionarios de los 940 vehículos entregados para revisar el perfil y probar con agua si hay indicios (sin campaña hasta confirmar la causa)'] },
        { d: 'D4', title: 'Causa raíz y punto de escape', owner: ['Ingeniero de Calidad', 'Calidad de proveedores (STA)'], date: '2026-10-05', status: { text: 'Hipótesis', tone: 'warn' }, lead: 'Hipótesis de ocurrencia, a confirmar: defecto en el labio de los perfiles del lote PS-2609-044 (colada EP-26-2231).', items: ['A favor: 80 perfiles desechados en recepción por labio deformado (2,7 % frente al 0,4 %); 3 muestras en el límite de dureza; entrada de agua en 2 de 96 vehículos del mismo lote; REC-2025-0402 con un problema de sellado', 'Escape: el túnel de agua se aplica al 10 % de los vehículos y la inspección de recepción no obliga a bloquear el lote con un desecho superior al 1 %', 'Verificación: análisis del perfil desmontado y de 13 perfiles del almacén (labio, dureza, compresión remanente), informe del proveedor sobre EP-26-2231 y 5 porqués'] },
        { d: 'D5', title: 'Acciones correctivas permanentes (PCA)', owner: ['Calidad de proveedores (STA)', 'Jefe de Producción de Montaje'], date: '2026-10-07', status: { text: 'Planificado', tone: 'info' }, items: ['Reclamación al proveedor y devolución de los perfiles del lote que queden en planta', 'Cambiar los perfiles de los vehículos retenidos y repetir el túnel de agua', 'Si se confirma la causa en el lote: campaña de servicio según PR-POS-005 para los 940 vehículos entregados'] },
        { d: 'D6', title: 'Implantación y validación', owner: ['Técnico de Calidad de turno'], date: '2026-10-21', status: { text: 'Planificado', tone: 'info' }, items: ['Los vehículos con perfil nuevo superan el túnel de agua sin entrada de agua', 'Sin nuevas reclamaciones de entrada de agua con el lote durante 90 días (seguimiento en el sistema de garantía)'] },
        { d: 'D7', title: 'Prevención de la recurrencia', owner: ['Ingeniero de Calidad'], date: '2026-10-30', status: { text: 'Planificado', tone: 'info' }, items: ['Bloqueo automático del lote en SAP QM cuando el desecho en recepción supere el 1 % (hoy se libera el resto del lote)', 'Inspección reforzada de recepción para este proveedor durante 6 meses: labio al 100 % con visión artificial y dureza por colada', 'Actualizar el AMFE de proceso y el plan de control del puesto de puertas traseras y replicar en otras líneas'] },
        { d: 'D8', title: 'Cierre y reconocimiento', owner: ['Ingeniero de Calidad'], date: '2026-11-06', status: { text: 'Planificado', tone: 'info' }, items: ['Informe final a Calidad de cliente y cierre de NC-2026-0412 con la evidencia de eficacia', 'Reconocimiento al equipo'] }
      ]
    },
    reply: {
      to_label: 'a Calidad de cliente',
      subject: 'RE: Reclamación de cliente - Entrada de agua puerta trasera derecha - Meridia VIN VSLCXXWPDC9A04127 - Ref. CQ-ES-77310 - Ref. Levante Motor Valencia NC-2026-0412',
      sub: 'Para calidadcliente@levante-europa.example · en español',
      tab_label: 'Se envía',
      text: [
        'Buenos días, Marta:',
        '',
        'Gracias por vuestro correo del 28 de septiembre de 2026. Confirmamos la recepción de la reclamación CQ-ES-77310 por la entrada de agua en la puerta trasera derecha de la Meridia con VIN VSLCXXWPDC9A04127, entregada por Autolevante (Murcia). Sentimos las molestias del cliente, y tomamos nota de que no hay daños eléctricos ni la batería de alta tensión afectada.',
        '',
        'Nuestra referencia es NC-2026-0412. La reclamación se gestiona en garantía según nuestro procedimiento de no conformidades y se documentará en un informe G8D.',
        '',
        'Lo que sabemos por nuestros registros:',
        '- El vehículo se montó en nuestra planta de Vallmora el 06/09/2026, superó el control final el 07/09/2026 y se entregó al concesionario el 11/09/2026.',
        '- Hemos localizado el lote del perfil de sellado de la puerta y el resto de vehículos y perfiles del mismo lote. Los perfiles y los vehículos del lote que siguen en nuestra planta quedan retenidos mientras investigamos.',
        '',
        'Próximos pasos:',
        '- Mañana, 30/09/2026, enviamos a Autolevante un perfil de un lote inspeccionado al 100 % y un técnico de nuestro servicio de posventa irá al concesionario para cambiarlo junto con su taller y repetir la prueba con agua. Por favor, confirmadnos a qué hora puede entrar el vehículo.',
        '- Nos llevaremos el perfil desmontado para analizarlo en nuestro laboratorio; os rogamos que no se deseche si el concesionario lo cambia antes.',
        '- Os enviaremos el informe G8D, con la causa raíz y las acciones correctivas y preventivas, a más tardar el 13 de octubre de 2026.',
        '- Sobre el VIN VSLCXXWPDC9A04101: lleva perfiles del mismo lote. Mientras investigamos, os pedimos que el concesionario revise el perfil de las puertas traseras y nos avise de inmediato si ve deformación o entrada de agua. Si la investigación lo aconseja, os propondremos una revisión preventiva.',
        '',
        'Un saludo,',
        '',
        'Departamento de Calidad',
        'Levante Motor Valencia · Planta de Vallmora',
        'calidad@levante-motor.example'
      ].join('\n'),
      highlights: [
        { text: 'NC-2026-0412', label: 'Referencia', tone: 'brand' },
        { text: 'quedan retenidos mientras investigamos', label: 'Contención', tone: 'brand' },
        { text: 'un técnico de nuestro servicio de posventa irá al concesionario', label: 'Reparación 48 h', tone: 'brand' },
        { text: 'a más tardar el 13 de octubre de 2026', label: 'Compromiso', tone: 'brand' }
      ],
      llm_instructions: [
        'Tono profesional y cercano, entre colegas de la misma empresa: escribes a Calidad de cliente de Levante Europa (de tú en plural: «vuestro», «os»; saludo «Buenos días, Marta:»). Sin tecnicismos innecesarios.',
        'Confirma la recepción y da nuestra referencia NC-2026-0412; recuerda el VIN VSLCXXWPDC9A04127 y la referencia de Calidad de cliente CQ-ES-77310.',
        'Cuenta solo hechos comprobados en nuestros registros (montaje el 06/09/2026, control final el 07/09/2026, entrega al concesionario el 11/09/2026) y que los perfiles y vehículos del mismo lote que siguen en nuestra planta quedan retenidos mientras investigamos.',
        'Compromete el envío de un perfil de un lote inspeccionado al 100 % y la visita de un técnico de posventa el 30/09/2026; pide la hora de entrada del vehículo y que guarden el perfil desmontado para nuestro laboratorio.',
        'Compromete el informe G8D a más tardar el 13 de octubre de 2026.',
        'Sobre el VIN VSLCXXWPDC9A04101: lleva perfiles del mismo lote; pide que el concesionario revise el perfil de las puertas traseras y avise de inmediato. No anuncies una campaña de servicio ni una retirada.',
        'No adelantes la causa (el lote de perfiles es solo una hipótesis), no menciones la entrada de agua de los vehículos en planta, el proveedor ni códigos internos distintos de NC-2026-0412.',
        'Firma: Departamento de Calidad · Levante Motor Valencia · Planta de Vallmora · calidad@levante-motor.example'
      ],
      criterion: 'Criterio de redacción: confirma hechos de SAP, PLM y el MES y compromete fechas; no adelanta la causa (la relación con el lote de perfiles no está confirmada) ni habla de campaña de servicio.',
      control: {
        label: 'Resumen para quien aprueba',
        note: 'Resumen interno que acompaña a la aprobación; no se envía a Calidad de cliente.',
        edited_note: 'El resumen corresponde al borrador de Agentic Platform; la versión editada incluye cambios de Calidad en el texto que se envía.',
        subject: 'Resumen interno · REC-2026-0214 · NC-2026-0412',
        text: [
          'Qué se aprueba:',
          '1. Enviar la respuesta a Calidad de cliente (acuse dentro de las 24 h que pide: vence hoy a las 17:42).',
          '2. Bloqueo en SAP QM de los 180 perfiles del lote PS-2609-044 en A-07 (hoy siguen disponibles para montaje).',
          '3. Retención en SAP QM de los 120 vehículos de la campa (2 con entrada de agua en el túnel del 28/09), hoy retenidos solo por producción.',
          '4. Envío del perfil del lote PS-2609-051 y visita de posventa el 30/09 (orden de servicio en el sistema de garantía).',
          '',
          'Coste frente a esperar (estimación a coste estándar):',
          '- Contención: ≈ 38.400 € (inspección de 1.370 vehículos a 28 € y recambio de perfiles).',
          '- Si no se actúa y reclaman los 940 vehículos entregados: ≈ 320.000 € (340 € de media por reclamación de garantía), además del impacto en la satisfacción del cliente.',
          '',
          'Lo que la respuesta NO dice, a propósito:',
          '- No da una causa: el lote de perfiles es la hipótesis principal, pero falta analizar el perfil desmontado.',
          '- No habla de campaña de servicio: PR-POS-005 la exige solo si la causa afecta a más vehículos; se valora en «Simulacro de trazabilidad».',
          '- No menciona la entrada de agua de los vehículos en planta: es información interna hasta tener el análisis.',
          '',
          'Riesgo si no se aprueba hoy: se incumple el acuse de 24 h del acuerdo de calidad con la región y los perfiles del almacén pueden montarse en la producción de esta semana.'
        ].join('\n')
      }
    },
    approval: {
      title: 'Respuesta a Calidad de cliente y contención',
      approver: 'Ingeniero de Calidad',
      policy: 'PR-CAL-004 · PR-CAL-008',
      summary: {
        pending: 'Agentic Platform ha preparado la respuesta para calidadcliente@levante-europa.example, el envío del perfil y la visita técnica, y la retención de los perfiles y vehículos del lote que siguen en planta. No se envía ni se retiene nada hasta que Calidad lo apruebe.',
        approved: 'Calidad ha aprobado la respuesta y la contención. Agentic Platform ha enviado el correo a Calidad de cliente, ha retenido perfiles y vehículos en SAP QM, ha creado la orden de servicio y ha actualizado NC-2026-0412.',
        rejected: 'Calidad ha rechazado la propuesta: no se ha enviado la respuesta, ni el perfil, ni se ha retenido nada.'
      },
      scope: [
        { label: 'Respuesta a Calidad de cliente', state: { pending: { status: 'pending', chip: 'Enviar' }, approved: { status: 'sent', chip: 'Enviada' }, rejected: { status: 'rejected', chip: 'No enviada' } } },
        { label: 'Perfiles en A-07', value: '180 perfiles · lote PS-2609-044', state: { pending: { status: 'pending', chip: 'Bloquear' }, approved: { status: 'hold', chip: 'Bloqueados' }, rejected: { status: 'rejected', chip: 'Sin bloquear' } } },
        { label: 'Vehículos en la campa', value: '120 Meridia · PRD-2609-23', state: { pending: { status: 'pending', chip: 'Retener' }, approved: { status: 'hold', chip: 'Retenidos' }, rejected: { status: 'rejected', chip: 'Sin retención QM' } } },
        { label: 'Perfil de recambio y visita técnica', value: 'PS-2609-051 · 30/09', state: { pending: { status: 'pending', chip: 'Programar' }, approved: { status: 'ok', chip: 'Programada' }, rejected: { status: 'rejected', chip: 'No programada' } } },
        { label: 'Vehículos entregados', value: '940 vehículos · 9 destinos', state: { status: 'evaluate', chip: 'Aviso preventivo' } }
      ],
      effects: [
        'Outlook: respuesta enviada desde calidad@levante-motor.example',
        'SAP S/4HANA (QM): bloqueo de calidad de 180 perfiles del lote PS-2609-044 y retención de 120 vehículos de PRD-2609-23',
        'Sistema de garantía: orden de servicio de posventa para el 30/09 y caso REC-2026-0214 en curso',
        'SAP S/4HANA: NC-2026-0412 pasa a «En curso» con la respuesta adjunta'
      ],
      next_step: 'Siguiente paso: analizar el perfil desmontado el 30/09 (D4), valorar la campaña del lote y enviar el G8D antes del 13/10/2026.',
      toast_approved: 'Respuesta enviada a Calidad de cliente · 180 perfiles y 120 vehículos retenidos',
      reject_text: 'No se envía la respuesta, ni el perfil, ni se retiene nada. El motivo queda en el registro de auditoría.',
      reject_placeholder: 'Por ejemplo: esperar a que posventa confirme la visita antes de responder',
      reject_audit: 'no se envía ni se retiene nada',
      toast_rejected: 'Respuesta rechazada: no se ha enviado nada ni se ha retenido ningún perfil'
    },
    compare: {
      rows: [
        { k: 'Personas que intervienen', hoy: '4–5: Calidad, calidad de cliente, producción, logística y compras', pro_strong: '1', pro: ': Calidad revisa, corrige si hace falta y aprueba' },
        { k: 'Sistemas que hay que abrir', hoy: '6: Outlook, garantía, PLM, SAP, MES y GMAO', pro_strong: '1', pro: ': esta consola; Agentic Platform consulta los 6' }
      ],
      steps_today: '15–20 búsquedas, cruces y redacciones a mano',
      time_label: 'Traza, G8D en borrador y respuesta',
      time_today: '3–6 h de trabajo, repartidas en 1–2 días',
      footer: 'Criterio de aceptación propuesto para el piloto: traza y borrador en menos de 15 minutos, y Calidad acepta el borrador con ediciones menores en al menos el 70 % de los casos.'
    },
    audit: {
      requested: { action: 'Análisis de reclamación solicitado', detail: 'REC-2026-0214 · correo de calidadcliente@levante-europa.example del 28/09/2026 17:42' },
      analyzed: { action: 'Reclamación analizada', detail: 'REC-2026-0214 · VSLCXXWPDC9A04127 · lote PS-2609-044' },
      after_analysis: [
        { action: 'No conformidad registrada en borrador', detail: 'NC-2026-0412 · SAP QM (aviso Q2) · vinculada a REC-2026-0214' },
        { action: 'Borrador G8D preparado', detail: 'NC-2026-0412 · D0–D8 · lote de perfiles como hipótesis por confirmar' },
        { action: 'Respuesta al cliente redactada', detail: 'REC-2026-0214 · español · versión 1 · pendiente de aprobación' }
      ],
      approved: { action: 'Respuesta aprobada y enviada', detail: 'REC-2026-0214 · a calidadcliente@levante-europa.example · NC-2026-0412' },
      after_approval: [
        { action: 'Bloqueo de calidad aplicado', detail: 'SAP QM · 180 perfiles del lote PS-2609-044 en A-07' },
        { action: 'Retención de calidad aplicada', detail: 'SAP QM · 120 vehículos de PRD-2609-23 en la campa (incluye VSLCXXWPDC9A05412 y VSLCXXWPDC9A05419)' },
        { action: 'Orden de servicio creada', detail: 'Sistema de garantía · perfil PS-2609-051 y visita a Autolevante el 30/09' },
        { action: 'No conformidad actualizada', detail: 'NC-2026-0412 · En curso · respuesta adjunta' }
      ]
    },
    outcome_label: 'Respuesta enviada · NC-2026-0412 en curso',
    toast_analyzed: 'Reclamación analizada · G8D y respuesta en borrador',
    status_chips: { approved: 'Respuesta enviada · G8D en curso' },
    report: {
      button: 'Descargar informe G8D',
      title: 'Informe G8D · reclamación REC-2026-0214',
      subtitle: 'Entrada de agua por la puerta trasera derecha de la Meridia VIN VSLCXXWPDC9A04127 · lote de perfiles PS-2609-044 · Calidad de cliente de Levante Europa, Autolevante',
      filename: 'informe-G8D-NC-2026-0412-REC-2026-0214',
      meta: [['Planta', 'Vallmora (Valencia)'], ['Reclamación', 'REC-2026-0214 · 28/09/2026 · ref. cliente CQ-ES-77310'], ['Vehículo', 'Meridia PHEV · VSLCXXWPDC9A04127'], ['Informe al cliente', 'antes del 13/10/2026']],
      state: { pending: 'Borrador · pendiente de aprobación', approved: 'Aprobado para envío · D4 abierta', rejected: 'Borrador · respuesta rechazada' },
      summary: [
        'Reclamación en garantía trasladada por Calidad de cliente de Levante Europa desde Autolevante (Murcia): entrada de agua por la esquina inferior de la puerta trasera derecha de la Meridia PHEV VSLCXXWPDC9A04127 a 1.240 km. Sin daños eléctricos ni accidente.',
        'El vehículo se montó el 06/09/2026 con perfiles PS-RD-4410 del lote PS-2609-044 (Perfiles y Juntas del Mediterráneo, colada EP-26-2231). Del lote, 2.740 perfiles están montados en 1.370 vehículos (940 entregados, 310 en tránsito y 120 en la campa), 180 siguen en almacén y 80 se desecharon en recepción por labio deformado.',
        'Hipótesis de causa, pendiente de confirmar con el perfil desmontado: defecto en el labio de los perfiles del lote. El túnel de agua de la noche del 28/09 encontró entrada de agua en 2 de 96 vehículos del mismo lote.'
      ],
      trace_heading: 'Anexo A · Traza del vehículo y del lote',
      trace_rows: [
        { etapa: 'Proveedor', fecha: '27/08/2026', detalle: 'Perfiles y Juntas del Mediterráneo extruye la colada EP-26-2231 (EPDM 65 Shore A) · certificado 3.1', ref: 'EP-26-2231' },
        { etapa: 'Recepción', fecha: '03/09/2026', detalle: '3.000 perfiles PS-RD-4410 · muestreo ISO 2859-1 nivel II (80) conforme · 80 desechados por labio deformado', ref: 'PS-2609-044' },
        { etapa: 'Pintura', fecha: '05/09/2026', detalle: 'Cabina CP-ACB-1 · blanco polar · visión artificial sin defectos', ref: 'SEC-4388' },
        { etapa: 'Montaje', fecha: '06/09/2026', detalle: 'Perfiles de puertas traseras del lote · par de herrajes conforme', ref: 'PRD-2609-04' },
        { etapa: 'Control final', fecha: '07/09/2026 09:20', detalle: 'Ajuste de puertas y prueba dinámica conformes · sin túnel de agua (muestreo 10 %)', ref: 'AUD-26-09-0231' },
        { etapa: 'Expedición', fecha: '08/09/2026 14:00', detalle: 'Transporte por carretera a Murcia', ref: '90077412' },
        { etapa: 'Entrega', fecha: '11/09/2026', detalle: 'Recibido en Autolevante (Murcia); entregado al cliente el 14/09', ref: 'ENT-26-5521' },
        { etapa: 'Visita de taller', fecha: '22/09/2026', detalle: 'Ruido en la puerta trasera; sin intervención', ref: 'OR-26-3318' },
        { etapa: 'Fallo', fecha: '26/09/2026', detalle: 'Entrada de agua por la esquina inferior de la puerta trasera derecha a 1.240 km', ref: 'CQ-ES-77310' },
        { etapa: 'Túnel de agua', fecha: '28/09/2026', detalle: 'Entrada de agua en VSLCXXWPDC9A05412 y VSLCXXWPDC9A05419 (mismo lote de perfiles)', ref: 'PRD-2609-23' }
      ],
      units: {
        heading: 'Anexo B · Perfiles del lote PS-2609-044 por destino',
        cols: [{ label: 'Destino', key: 'dest', mono: true }, { label: 'Vehículos', key: 'eq' }, { label: 'Perfiles', key: 'n', num: true }, { label: 'Fecha', key: 'fecha' }, { label: 'Estado', key: 'estado', status: true }],
        rows: [
          { dest: 'PRD-2609-04', eq: '520 Meridia (incl. VSLCXXWPDC9A04127)', n: 1040, fecha: '04–10/09/2026', estado: 'Entregados' },
          { dest: 'PRD-2609-11', eq: '610 Meridia (420 entregados · 190 en tránsito)', n: 1220, fecha: '11–22/09/2026', estado: 'Entregados' },
          { dest: 'PRD-2609-23', eq: '120 Meridia en tránsito', n: 240, fecha: '23–28/09/2026', estado: 'En tránsito' },
          { dest: 'PRD-2609-23', eq: '120 Meridia en la campa (2 con entrada de agua)', n: 240, fecha: '23–28/09/2026', estado: 'Retenidos por producción', estado_after: 'Retenidos en QM' },
          { dest: 'A-07', eq: '—', n: 180, fecha: '04/09/2026', estado: 'En almacén', estado_after: 'Bloqueados en QM' },
          { dest: 'Desecho', eq: '—', n: 80, fecha: '03/09/2026', estado: 'Desechados en recepción' }
        ]
      },
      history_heading: 'Anexo C · Reclamaciones anteriores (12 meses)',
      approvals: [
        { paso: 'Borradores G8D y respuesta', rol: 'Agentic Platform · agente Reclamaciones de cliente', kind: 'agent' },
        { paso: 'Respuesta al cliente y contención (D0, D3)', rol: 'Ingeniero de Calidad', kind: 'reply' },
        { paso: 'Confirmación de la causa raíz (D4)', rol: 'Ingeniero de Calidad · STA', kind: 'pending' },
        { paso: 'Cierre del G8D (D8)', rol: 'Ingeniero de Calidad', kind: 'pending' }
      ],
      second_signer: { role: 'Calidad de cliente', note: 'Visita técnica y recuperación del perfil (D3) · pendiente' }
    },
    presenter: {
      running: 'Mientras corre: señalar la línea de SAP (80 perfiles del lote desechados por labio deformado en recepción), el túnel de agua del MES (entrada de agua en 2 vehículos del mismo lote) y la del sistema de garantía (dos problemas de sellado en un año). Si hace falta, «Acelerar».',
      idle: [
        'Correo de Calidad de cliente de Levante Europa: una Meridia entregada en septiembre en Murcia tiene agua en el suelo trasero tras la lluvia y la clienta no puede usarla. Llegó ayer a las 17:42 con dos plazos: acuse en 24 horas y G8D en 10 días laborables.',
        'En producción, Agentic Platform lo analiza en cuanto entra en el buzón de Calidad. Aquí lo lanzamos a mano para ver qué hace y qué sistemas consulta.'
      ],
      pending: [
        'Lo resaltado en el correo es lo que Agentic Platform ha extraído. El VIN se comprueba en la base de vehículos: existe, está en garantía y el concesionario coincide.',
        'La traza: del VIN a la configuración as-built de PLM, de ahí al lote de perfiles PS-2609-044 y hacia delante a los 940 vehículos entregados con perfiles del mismo lote, más 310 en tránsito, 120 en la campa y 180 perfiles aún en planta.',
        'El dato que cambia la investigación: en la recepción del lote se desechó un 2,7 % de perfiles por labio deformado, y el túnel de agua de ayer encontró entrada de agua en 2 de 96 vehículos del mismo lote. Es una hipótesis, no la causa: falta analizar el perfil.',
        'Histórico: en diciembre hubo otra entrada de agua por un cordón de sellado fuera de posición. El G8D propone en D7 bloquear automáticamente un lote cuando el desecho en recepción pase del 1 %.',
        'La respuesta confirma hechos y fechas, manda técnico en 48 horas y no adelanta la causa ni habla de campaña. No sale hasta que Calidad la aprueba. En la nota interna se compara el coste de contener (≈ 38.400 €) con el de esperar (≈ 320.000 €).'
      ],
      approved: [
        'Aprobada: respuesta enviada, 180 perfiles y 120 vehículos retenidos en SAP QM, visita técnica programada y NC-2026-0412 en curso. Todo queda en el registro de auditoría.',
        'La comparación de abajo: hoy, 4–5 personas y 6 sistemas durante horas; aquí, una revisión y una aprobación. La cifra de «hoy» la medimos en el piloto, no la inventamos.',
        'El informe G8D se descarga como documento controlado: código, revisión, estado, aprobaciones y número de página.'
      ],
      next: {
        pending: 'Pulsar «Revisar y aprobar» (arriba) o bajar hasta la respuesta y pulsar «Aprobar y enviar». Opcional: «Corregir» el VIN con uno inexistente para enseñar que no inventa datos.',
        approved: 'Pulsar «Descargar informe G8D» y enseñar la cabecera del documento. Después, pasar a «Simulacro de trazabilidad» para la campaña del lote PS-2609-044.'
      }
    }
  }
});
