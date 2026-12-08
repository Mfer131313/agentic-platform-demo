/* Levante Motor Valencia · resumen del turno (escena «turno»). Datos sintéticos de demostración (MFM). */
agenticPack('automocion', {
  turno: (function () {
    'use strict';
    const hhmm = (i) => `${String(Math.floor((i * 5) / 60)).padStart(2, '0')}:${String((i * 5) % 60).padStart(2, '0')}`;
    /* Tasa de carrocerías con suciedad (motas) en la cabina de acabado CP-ACB-2, media cada 5 min, de 00:00 a 05:50 (visión artificial VIS-PIN-03). */
    const RATE = [];
    for (let i = 0; i < 71; i += 1) {
      if (i < 44) RATE.push(+(2.1 + 0.18 * Math.sin(i * 1.7)).toFixed(1));
      else if (i < 66) RATE.push(+(4.0 + (i - 44) * 0.33).toFixed(1));
      else RATE.push([11.2, 11.4, 10.6, 10.2, 9.8][i - 66]);
    }
    RATE[67] = 11.4;
    const AGENT = 'Parte diario de calidad';
    const ROLE = { maint: 'Responsable de Mantenimiento y Automatización', quality: 'Ingeniero de Calidad', prod: 'Jefe de Producción de Pintura', qshift: 'Técnico de Calidad de turno', sta: 'Calidad de proveedores (STA)' };

    const items = [
      { code: 'CP-ACB-2', name: 'Cabina de acabado CP-ACB-2 · visión artificial VIS-PIN-03', tag: 'Equipo crítico', area: 'Pintura · cabina de acabado', metric: 'carrocerías con suciedad (motas)', reading: '9,8 %', baseline: '2,1 %', limits: 'aviso > 4,0 · crítico > 7,0 %', status: 'critical',
        note: 'Por encima del 4,0 % desde las 03:40; pico de 11,4 % a las 05:35. 38 carrocerías pintadas en la ventana. La presión diferencial del filtro de techo cae desde las 03:15.' },
      { code: 'ESTQ-1', name: 'Túnel de agua · prueba de estanqueidad ESTQ-1', tag: 'Control final', area: 'Montaje · fin de línea', metric: 'vehículos con entrada de agua', reading: '2 de 96', baseline: '0 de 96 (≤ 0,5 %)', limits: 'aviso ≥ 1 · crítico ≥ 2 vehículos', status: 'critical',
        note: 'Entrada de agua por la puerta trasera derecha en los VIN VSLCXXWPDC9A05412 y VSLCXXWPDC9A05419. Ambos llevan perfiles de sellado del lote PS-2609-044 (turno de noche).' },
      { code: 'SOL-LT-14', name: 'Robot de soldadura por puntos SOL-LT-14', tag: 'Alerta predictiva', area: 'Carrocerías · línea de laterales', metric: 'puntos fuera de ventana de corriente', reading: '1,9 %', baseline: '0,4 %', limits: 'aviso > 1,0 · crítico > 3,0 %', status: 'warning',
        note: 'Atalaya detecta una deriva de la corriente de soldadura en el robot 14 (electrodos al 82 % de su vida). Aún no hay defecto en la estructura, pero el patrón precede a las paradas.' },
      { code: 'ATN-M42', name: 'Atornillador electrónico del puesto 42', tag: 'Auditoría de autómata', area: 'Montaje · chasis', metric: 'par objetivo en el PLC', reading: '72 N·m', baseline: '85 N·m (especificación)', limits: 'desviación > 0 respecto de la configuración aprobada', status: 'warning',
        note: 'La auditoría continua del PLC detecta un cambio de consigna de par sin orden de cambio asociada (sábado 26/09, 22:14). El tornillo es de la fijación del subchasis.' },
      { code: 'REC-STA', name: 'Recepción de perfiles de sellado · STA', tag: 'Proveedor', area: 'Logística · recepción', metric: 'dureza Shore A del perfil', reading: '69 Shore A', baseline: '65 ± 3 Shore A', limits: 'aviso > 68 · crítico > 70 Shore A', status: 'warning',
        note: 'Lote PS-2609-044 de Perfiles y Juntas del Mediterráneo: 3 de 80 muestras en el límite superior. Calidad de proveedores pide el certificado del lote.' },
      { code: 'AGV-FLOTA', name: 'Flota de AGV de línea (24 vehículos)', tag: 'Logística interna', area: 'Logística · abastecimiento a línea', metric: 'retraso medio de entrega a línea', reading: '6,8 min', baseline: '2,1 min', limits: 'aviso > 4 · crítico > 8 min', status: 'warning',
        note: 'El AGV-12 y el AGV-17 han quedado en carga lenta y la ruta 5 (puertas traseras) acumula retraso. Riesgo para el abastecimiento JIT del puesto de puertas.' },
      { code: 'PR-L3', name: 'Línea de prensas L3 (4.800 t)', area: 'Prensas · nave 1', metric: 'tonelaje de la prensa de embutición', reading: '2.480 t', baseline: '2.470 t', limits: 'aviso > 2.700 · crítico > 2.900 t', status: null, note: '' },
      { code: 'SOL-LT-09', name: 'Robot de soldadura por puntos SOL-LT-09', area: 'Carrocerías · línea de laterales', metric: 'puntos fuera de ventana de corriente', reading: '0,3 %', baseline: '0,4 %', limits: 'aviso > 1,0 · crítico > 3,0 %', status: null, note: '' },
      { code: 'CP-IMP-1', name: 'Cabina de imprimación CP-IMP-1', area: 'Pintura', metric: 'espesor de película (µm)', reading: '24,6 µm', baseline: '24,0 ± 3 µm', limits: 'fuera de 20–30 µm', status: null, note: '' },
      { code: 'ROB-SEL-05', name: 'Robot de sellado de PVC ROB-SEL-05', area: 'Pintura · sellado', metric: 'cordones fuera de tolerancia', reading: '0,5 %', baseline: '0,6 %', limits: 'aviso > 2 · crítico > 4 %', status: null, note: '' },
      { code: 'ATN-M17', name: 'Atornillador electrónico del puesto 17', area: 'Montaje · chasis', metric: 'aprietes fuera de par y ángulo', reading: '0,3 %', baseline: '0,4 %', limits: 'aviso > 1 · crítico > 3 %', status: null, note: '' },
      { code: 'MOT-L1', name: 'Línea de bloques de motor MOT-L1', area: 'Planta de motores', metric: 'Cpk del diámetro de cilindro', reading: '1,61', baseline: '≥ 1,67', limits: 'aviso < 1,33 · crítico < 1,00', status: null, note: '' },
      { code: 'CMM-2', name: 'Máquina de medir por coordenadas CMM-2', area: 'Metrología', metric: 'desviación de la pieza patrón', reading: '1,4 µm', baseline: '≤ 2,0 µm', limits: 'aviso > 2,5 · crítico > 4 µm', status: null, note: '' },
      { code: 'ADD-01', name: 'Impresoras 3D de utillaje (fabricación aditiva)', area: 'Taller de utillaje', metric: 'trabajos de utillaje fuera de tolerancia', reading: '0 de 7', baseline: '0 de 7', limits: 'aviso ≥ 1 · crítico ≥ 2', status: null, note: '' }
    ];

    const news = [
      { id: 'NC-2026-0412', equipment: 'ESTQ-1', priority: 'Alta · calidad', tone: 'crit', owner: `${ROLE.quality} y ${ROLE.sta}`,
        action: 'Abrir no conformidad por entrada de agua en 2 de 96 vehículos con perfiles del lote PS-2609-044. Pedir a Perfiles y Juntas del Mediterráneo el certificado del lote y la dureza por colada, y retener los perfiles que quedan en el almacén (PR-STA-003).' },
      { id: 'OT-2026-52871', equipment: 'CP-ACB-2', priority: 'Urgente · parada de cabina', tone: 'crit', owner: `${ROLE.maint} y Mantenimiento de pintura`,
        action: 'Cambiar el filtro de techo de CP-ACB-2 (presión diferencial en caída) y revisar la ionización. La parada de la cabina requiere aprobación (alarma ALM-PIN-0550).' },
      { id: 'OT-2026-52872', equipment: 'SOL-LT-14', priority: 'Media · predictiva', tone: 'warn', owner: 'Mantenimiento de carrocerías',
        action: 'Cambiar los electrodos del robot SOL-LT-14 en la próxima parada programada, antes de las 14:00, y verificar la primera estructura con CMM-2. Evita una parada no planificada de la línea de laterales.' },
      { id: 'CC-2026-1138', equipment: 'ATN-M42', priority: 'Alta · configuración', tone: 'warn', owner: `${ROLE.maint} y ${ROLE.qshift}`,
        action: 'Restaurar la consigna de 85 N·m del atornillador del puesto 42 desde la copia aprobada del PLC y revisar los vehículos del subchasis montados desde el sábado a las 22:14 (PR-AUT-007).' }
    ];
    const updates = [
      { id: 'OT-2026-52790', equipment: 'AGV-FLOTA', priority: 'Alta (propuesta)', tone: 'warn', owner: 'Mantenimiento de logística',
        action: 'Se añade el retraso de hoy (6,8 min) a la orden abierta por la carga lenta de los AGV 12 y 17. Se propone subir la prioridad: la ruta 5 abastece las puertas traseras.' },
      { id: 'NC-2026-0398', equipment: 'REC-STA', priority: 'Sin cambios', tone: 'warn', owner: ROLE.sta,
        action: 'Se añade la dureza de hoy (69 Shore A) a la no conformidad abierta del proveedor de perfiles. No se crea una orden duplicada.' }
    ];

    return {
      title: 'Planta de Vallmora · turno de mañana',
      nav: 'Resumen del turno',
      clockLabel: 'Hora de planta',
      decider: 'la Responsable de Calidad de planta',
      kpis: [
        { label: 'Carrocerías pintadas con suciedad alta', value: 38, sub: 'CP-ACB-2 · ventana 03:40–05:50 · retenidas a la espera de decisión', icon: 'box', tone: 'crit', href: '#alarma' },
        { label: 'Coste de no calidad en riesgo hoy', value: '64.900 €', sub: 'Repintado de 38 carrocerías y contención · estimación a coste estándar', icon: 'euro', tone: 'crit', href: '#alarma' },
        { label: 'Reclamaciones abiertas', value: 1, sub: 'REC-2026-0214 · entrada de agua en puerta trasera · acuse antes de las 17:42 de hoy', icon: 'mail', href: '#reclamacion' },
        { label: 'Equipos con alerta', value: '6 de 14', sub: '2 críticos · 4 avisos · lecturas de las 06:00', icon: 'gauge', action: 'scroll-parte' }
      ],
      map: {
        title: 'Mapa de la planta · Vallmora',
        sub: 'Lecturas del parte de las 06:00, de visión artificial a las 05:50 y de Atalaya · pulsa un elemento para ver su ficha',
        icon: 'factory',
        readonly: 'Agentic Platform lee MES, SAP, Atalaya, visión artificial y los autómatas; no actúa sobre los robots, los AGV ni las líneas',
        zones: [
          { id: 'pre', title: 'Prensas', sub: 'Nave 1', items: [
            { code: 'PR-L3', name: 'Línea L3 · 4.800 t', reading: '2.480 t', status: 'ok', kv: [['Pieza en curso', 'Aleta delantera Meridia · 62 golpes/min'], ['Disponibilidad', '93 % esta semana']] },
            { code: 'PR-L1', name: 'Línea L1 · capós', reading: '2.310 t', status: 'ok', kv: [['Pieza en curso', 'Capó · aluminio']] },
            { code: 'ADD-01', name: 'Utillaje aditivo', reading: '0 de 7 NOK', status: 'ok', note: 'Galgas y poka-yoke impresos en 3D para el puesto de puertas; trabajos conformes en CMM-2.', kv: [['Trabajos hoy', '7'], ['Material', 'PA12 reforzado']] }
          ] },
          { id: 'car', title: 'Carrocerías', sub: 'Nave 2 · 312 robots', items: [
            { code: 'SOL-LT-14', name: 'Soldadura · laterales', reading: '1,9 %', status: 'warn', tags: ['Atalaya'], go: 'predictiva', goLabel: 'Abrir la alerta predictiva',
              note: 'Atalaya ve la deriva de corriente antes de que haya defecto: electrodos al 82 % de vida. Agentic Platform propone el cambio en la parada programada.', kv: [['Puntos soldados hoy', '41.206'], ['Vida del electrodo', '82 %'], ['Riesgo a 24 h', 'Alto (0,78)']] },
            { code: 'SOL-LT-09', name: 'Soldadura · laterales', reading: '0,3 %', status: 'ok', kv: [['Puntos soldados hoy', '38.940']] },
            { code: 'CMM-2', name: 'Metrología · estructura', reading: '1,4 µm', status: 'ok', note: 'Libre desde las 07:00 para el escaneo de las carrocerías retenidas.', kv: [['Capacidad', '≈ 5 carrocerías por hora']] }
          ] },
          { id: 'pin', title: 'Pintura', sub: 'Nave 3', items: [
            { code: 'CP-ACB-2', name: 'Cabina de acabado', reading: '9,8 %', status: 'crit', tags: ['VIS-PIN-03'], go: 'alarma', goLabel: 'Abrir la alarma',
              note: 'Suciedad en acabado desde las 03:40. Agentic Platform propone retener las 38 carrocerías, cambiar el filtro de techo y pasar la secuencia a CP-ACB-1.',
              kv: [['Carrocerías en la ventana', '38 (03:40–05:50)'], ['Pico', '11,4 % a las 05:35'], ['Presión diferencial del filtro', '142 Pa (mínimo 180 Pa)']] },
            { code: 'CP-IMP-1', name: 'Imprimación', reading: '24,6 µm', status: 'ok', kv: [['Objetivo', '24 ± 3 µm']] },
            { code: 'ROB-SEL-05', name: 'Sellado de PVC', reading: '0,5 %', status: 'ok', kv: [['Cordones fuera de tolerancia', '0,5 %']] }
          ] },
          { id: 'mon', title: 'Montaje', sub: 'Nave 4', items: [
            { code: 'ATN-M42', name: 'Atornillador · puesto 42', reading: '72 N·m', status: 'warn', tags: ['PLC'], go: 'plc', goLabel: 'Abrir la auditoría del PLC',
              note: 'La consigna del PLC no coincide con la copia aprobada: 72 N·m en lugar de 85 N·m desde el sábado a las 22:14.', kv: [['Cambio detectado', 'sáb 26/09 · 22:14'], ['Orden de cambio', 'Ninguna']] },
            { code: 'ATN-M17', name: 'Atornillador · puesto 17', reading: '0,3 % NOK', status: 'ok', kv: [['Referencia', '0,4 %']] },
            { code: 'ESTQ-1', name: 'Túnel de agua', reading: '2 entradas', status: 'crit', tags: ['PS-2609-044'], go: 'reclamacion', goLabel: 'Abrir la reclamación',
              note: 'Entrada de agua por la puerta trasera derecha en dos vehículos de la última hora de la noche. Mismo lote de perfiles que el vehículo de la reclamación.', kv: [['Pruebas ayer', '96 (2 con entrada de agua)'], ['Lote de perfiles', 'PS-2609-044']] },
            { code: 'AGV-FLOTA', name: 'Flota de AGV', reading: '6,8 min', status: 'warn', note: 'AGV-12 y AGV-17 en carga lenta; la ruta 5 abastece puertas traseras.', kv: [['AGV operativos', '22 de 24'], ['Retraso medio', '6,8 min (referencia 2,1)']] }
          ] },
          { id: 'mot', title: 'Motores y logística', sub: 'Naves 5 y 6', items: [
            { code: 'MOT-L1', name: 'Línea de bloques', reading: 'Cpk 1,61', status: 'ok', kv: [['Cota crítica', 'Diámetro de cilindro Ø 79,0']] },
            { code: 'REC-STA', name: 'Recepción STA', reading: '69 Shore A', status: 'warn', tags: ['PS-2609-044'], note: 'Perfiles de sellado de puerta del lote PS-2609-044; quedan 180 en el almacén de recepción A-07.', go: 'retirada', goLabel: 'Simulacro de campaña', kv: [['Perfiles en almacén', '180'], ['Proveedor', 'Perfiles y Juntas del Mediterráneo, S.A.']] },
            { code: 'EXP', name: 'Campa de expedición', reading: '120 vehículos', status: null, tags: ['PS-2609-044'], kv: [['Pendientes de transporte', '120 vehículos con perfiles del lote']] }
          ] }
        ]
      },
      inbox: {
        alarm: {
          icon: 'eye',
          title: 'CP-ACB-2 · suciedad en acabado (visión artificial)',
          meta: ['Alarma 05:50 · ALM-PIN-0550'],
          systems: ['Visión artificial'],
          body: '9,8 % de carrocerías con motas frente al límite de 4,0 % desde las 03:40; pico de 11,4 % a las 05:35. En la ventana se pintaron 38 carrocerías Meridia y la presión del filtro de techo está por debajo del mínimo.'
        },
        complaint: {
          icon: 'mail',
          title: 'Reclamación REC-2026-0214 · entrada de agua por puerta trasera',
          meta: ['28/09 17:42', 'Calidad de cliente de Levante Europa', 'Ref. CQ-ES-77310'],
          body: 'Entrada de agua en el interior del vehículo',
          trace: 'VSLCXXWPDC9A04127',
          after: 'entregado el 11/09/2026 por el concesionario Autolevante (Murcia). Perfil de sellado del lote PS-2609-044 (Perfiles y Juntas del Mediterráneo). Acuse en 24 h e informe G8D antes del 13/10/2026.',
          due: 'Acuse hoy 17:42',
          goLabel: 'Abrir reclamación'
        }
      },
      chart: {
        title: 'CP-ACB-2 · suciedad en acabado',
        sub: 'Cabina de acabado 2 · visión artificial VIS-PIN-03 · ahora 9,8 % de carrocerías (05:50)',
        icon: 'eye',
        tabLabel: 'Suciedad',
        chart: {
          series: RATE.map((v, i) => ({ time: hhmm(i), value: v })),
          unit: '%',
          threshold: { value: 4.0, label: 'Límite 4,0 %', legend: 'Límite 4,0 % · 130 min por encima' },
          critical: { value: 7.0, label: 'Crítico 7,0 %', legend: 'Crítico 7,0 % · 80 min por encima' },
          peak: { x: '05:35', y: 11.4, label: '11,4 % · 05:35' },
          yTicks: [0, 3, 6, 9, 12],
          xTicks: ['00:00', '01:00', '02:00', '03:00', '04:00', '05:00'],
          annotations: [{ x: '03:40', label: 'Aviso 03:40' }],
          bands: [
            { from: '01:10', to: '01:30', label: 'Cambio de color', tone: 'warn' },
            { from: '01:30', to: '05:50', label: 'Secuencia 4412' }
          ],
          seriesLabel: 'Carrocerías con motas (VIS-PIN-03)',
          shadeLabel: 'Por encima del límite 03:40–05:50'
        },
        events: [
          { time: '01:10', end: '01:30', text: 'Cambio de color de la secuencia (blanco a gris metalizado) con limpieza de pistolas', tone: 'brand', tag: 'CP-ACB-2' },
          { time: '01:30', text: 'Inicio de la secuencia 4412: primera carrocería sin defectos en la inspección de visión', tone: 'ok', tag: 'VIS-PIN-03' },
          { time: '03:15', text: 'La presión diferencial del filtro de techo baja de 180 Pa y no se recupera', tone: 'warn', tag: 'FT-ACB-2' },
          { time: '03:40', text: 'Tasa de suciedad por encima del 4,0 %: aviso en el panel de la cabina', tone: 'crit', tag: 'CP-ACB-2' },
          { time: '04:10', text: 'Soplado de la carrocería y cambio del paño de limpieza: la tasa no baja', tone: 'warn', tag: 'CP-ACB-2' },
          { time: '04:30', text: 'Supera el nivel crítico del 7,0 %', tone: 'crit', tag: 'CP-ACB-2' },
          { time: '05:35', text: 'Pico del 11,4 % de carrocerías con motas', tone: 'crit', tag: 'VIS-PIN-03' },
          { time: '05:50', text: 'Alarma ALM-PIN-0550: 130 min por encima del límite; se escala a la Responsable de Calidad', tone: 'crit', tag: 'ALM-PIN-0550' }
        ],
        cause: 'Hipótesis a confirmar por Mantenimiento de pintura: filtro de techo saturado con pérdida de presión diferencial (142 Pa frente a un mínimo de 180 Pa), lo que deja entrar partículas al flujo laminar. La tasa subió tras el cambio de color y la limpieza de la cabina no la redujo, lo que descarta la contaminación de las pistolas.',
        system: 'Visión artificial',
        footer: 'Media cada 5 min sobre las carrocerías inspeccionadas · el pico del 11,4 % es de la ventana de 5 min'
      },
      parte: {
        agent: AGENT,
        title: 'Parte diario de calidad',
        sub: 'Lecturas de las 06:00 · 14 equipos de la Planta de Vallmora · umbrales de planta',
        colItem: 'Equipo',
        systems: ['MES de planta', 'Visión artificial', 'Atalaya'],
        inboxTitle: 'Parte diario de calidad · lecturas de las 06:00',
        inboxCount: '14 equipos',
        inboxPending: '2 críticos (CP-ACB-2 y el túnel de agua ESTQ-1) y 4 avisos pendientes de revisar.',
        items,
        news,
        updates,
        steps: [
          { agent: AGENT, system: 'MES de planta', action: 'Lee las lecturas de las 06:00 de 14 equipos (prensas, carrocerías, pintura, montaje, motores y logística)', result: '14 lecturas recibidas, sin huecos', ms: 640 },
          { agent: AGENT, system: 'Visión artificial', action: 'Consulta la tasa de suciedad de las cabinas de pintura de las últimas 6 h', result: 'CP-ACB-2 al 9,8 % (por encima del 4,0 % desde las 03:40); CP-IMP-1 normal', ms: 520, tone: 'crit' },
          { agent: AGENT, system: 'Atalaya', action: 'Pide las alertas predictivas de soldadura y aprietes de las últimas 24 h', result: '3 alertas: SOL-LT-14 (riesgo 0,78) y dos de baja prioridad', ms: 480, tone: 'warn' },
          { agent: AGENT, system: 'Agentic Platform', action: 'Compara cada lectura con sus umbrales de planta (14 indicadores)', result: '2 críticos · 4 avisos · 8 sin incidencias', ms: 60, tone: 'crit' },
          { agent: AGENT, system: 'MES de planta', action: 'Cruza la ventana de CP-ACB-2 con las secuencias de producción', result: 'Secuencia 4412: 38 carrocerías Meridia pintadas entre las 03:40 y las 05:50', ms: 410, tone: 'warn' },
          { agent: AGENT, system: 'SAP S/4HANA', action: 'Revisa los resultados de la prueba de estanqueidad ESTQ-1 en QM', result: 'Entrada de agua en VSLCXXWPDC9A05412 y VSLCXXWPDC9A05419', ms: 380, tone: 'crit' },
          { agent: AGENT, system: 'PLM', action: 'Abre la lista de materiales de los dos vehículos con entrada de agua', result: 'Perfil de sellado de puerta trasera del lote PS-2609-044 · Perfiles y Juntas del Mediterráneo, S.A.', ms: 330 },
          { agent: AGENT, system: 'Outlook', action: 'Cruza las alertas con las reclamaciones abiertas de Calidad de cliente', result: 'Entrada de agua en VSLCXXWPDC9A04127 (REC-2026-0214): mismo lote de perfiles', ms: 360, tone: 'warn' },
          { agent: AGENT, system: 'GMAO', action: 'Busca órdenes abiertas de los equipos con alerta', result: 'OT-2026-52790 (AGV) y NC-2026-0398 (STA) ya abiertas', ms: 450 },
          { agent: AGENT, system: 'Modelo de lenguaje', action: 'Redacta la acción recomendada de cada alerta (6 llamadas)', result: '6 borradores, cada uno con su procedimiento de referencia (PR-PIN-012, PR-STA-003, PR-AUT-007)', ms: 5800 },
          { agent: AGENT, system: 'GMAO', action: 'Crea OT-2026-52871 para CP-ACB-2 · prioridad urgente · parada de cabina', result: 'Creada y asignada a Mantenimiento y Automatización (la parada queda pendiente de aprobación)', ms: 260, tone: 'ok' },
          { agent: AGENT, system: 'SAP S/4HANA', action: 'Abre la no conformidad NC-2026-0412 para ESTQ-1 · prioridad alta', result: 'Creada y asignada a Calidad y a Calidad de proveedores (STA)', ms: 290, tone: 'ok' },
          { agent: AGENT, system: 'GMAO', action: 'Crea OT-2026-52872 para SOL-LT-14 · prioridad media · predictiva', result: 'Creada y asignada a Mantenimiento de carrocerías', ms: 230, tone: 'ok' },
          { agent: AGENT, system: 'GMAO', action: 'Crea la orden de cambio CC-2026-1138 para ATN-M42', result: 'Creada y asignada a Automatización y al Técnico de Calidad de turno', ms: 230, tone: 'ok' },
          { agent: AGENT, system: 'GMAO', action: 'Actualiza OT-2026-52790 (carga lenta de los AGV 12 y 17) con el retraso de hoy', result: 'Retraso añadido · prioridad alta propuesta · sin orden duplicada', ms: 210 },
          { agent: AGENT, system: 'Microsoft Teams', action: 'Publica el resumen en el canal «Calidad · Planta de Vallmora»', result: 'Enviado: 2 críticos, 4 avisos y 4 tickets', ms: 400, tone: 'ok' }
        ],
        stats: [
          { label: 'Equipos revisados', value: 14 },
          { label: 'Tickets creados', value: 4, tone: 'ok' },
          { label: 'Órdenes actualizadas, sin duplicar', value: 2 },
          { label: 'Carrocerías retenidas pendientes de decisión', value: 38, tone: 'crit' }
        ],
        relation: {
          title: 'Posible relación con la reclamación REC-2026-0214',
          body: 'El túnel de agua ESTQ-1 ha detectado entrada de agua por la puerta trasera derecha en dos vehículos (VSLCXXWPDC9A05412 y VSLCXXWPDC9A05419). Según PLM, ambos llevan perfiles de sellado del lote PS-2609-044 de Perfiles y Juntas del Mediterráneo, el mismo lote que el vehículo VSLCXXWPDC9A04127, cuya entrada de agua reclama Calidad de cliente desde un concesionario de Murcia.',
          more: 'Con 1.370 vehículos montados con el lote, PR-POS-005 pide valorar una campaña de servicio. A confirmar por Calidad y Calidad de cliente.',
          plain: 'ESTQ-1 encontró entrada de agua en dos vehículos con perfiles del lote PS-2609-044, el mismo del vehículo VSLCXXWPDC9A04127 reclamado desde Murcia. Con 1.370 vehículos montados con el lote, PR-POS-005 pide valorar una campaña de servicio. A confirmar por Calidad y Calidad de cliente.',
          go: 'reclamacion',
          goLabel: 'Abrir la reclamación'
        },
        policy: 'Política aplicada: las órdenes de mantenimiento, las órdenes de cambio y las no conformidades se crean sin aprobación previa; parar una cabina, retener vehículos en SAP QM o reordenar la secuencia de producción requiere la aprobación de la Responsable de Calidad o del Jefe de Producción (PR-CAL-004).',
        channel: 'Calidad · Planta de Vallmora',
        resultSummary: '3 órdenes creadas en GMAO, 1 no conformidad en SAP QM, 2 órdenes existentes actualizadas y resumen publicado en Microsoft Teams.',
        auditRequest: 'Planta de Vallmora · lecturas de las 06:00 · 14 equipos',
        auditNew: 'Ticket creado',
        auditUpdate: 'Orden de mantenimiento actualizada',
        reportTitle: 'Parte diario de calidad · Planta de Vallmora',
        reportCode: 'PD-ALM-20260929',
        reportMeta: [['Planta', 'Vallmora (Valencia)'], ['Turno', 'Mañana'], ['Equipos revisados', '14'], ['Críticos · avisos', '2 · 4']],
        reportSummary: 'De 14 equipos revisados, 2 están en estado crítico y 4 en aviso. La cabina de acabado CP-ACB-2 supera el 4,0 % de suciedad desde las 03:40 y ha pintado 38 carrocerías en esa ventana. El túnel de agua ha detectado entrada de agua en dos vehículos con perfiles del lote PS-2609-044. Se han creado 3 órdenes de mantenimiento o de cambio y 1 no conformidad, y se han actualizado 2 órdenes existentes, sin duplicarlas.',
        signatures: [{ role: 'Responsable de Calidad de planta', note: 'Revisado' }, { role: 'Responsable de Mantenimiento y Automatización', note: 'Recibido' }]
      },
      presenter: {
        say: [
          'Así empieza el turno la Responsable de Calidad en Vallmora: lo que pide una decisión, en una sola bandeja.',
          'Los datos llegan de sus sistemas: visión artificial de pintura, Atalaya, los autómatas, órdenes del MES, lotes y calidad de SAP y órdenes del GMAO. Aquí son sintéticos, pero coherentes entre sí.',
          'El mapa resume la planta de un vistazo: gris lo normal, color lo que pide atención. CP-ACB-2 está en rojo; al pulsarlo se ven la secuencia y las 38 carrocerías afectadas.',
          'Tres asuntos: la suciedad en CP-ACB-2 desde las 03:40 (38 carrocerías y 64.900 € de coste de no calidad en riesgo), la entrada de agua que reclama Calidad de cliente y el parte con 2 críticos.'
        ],
        sayBefore: ['Generar parte diario: revisa 14 equipos, no duplica órdenes abiertas y crea los tickets. Fijaos en el tiempo.'],
        sayAfter: [
          'Relación que encuentra Agentic Platform: los dos vehículos con entrada de agua en el túnel llevan perfiles del mismo lote que el vehículo reclamado. Nadie ha tenido que cruzar SAP, PLM y el correo de Calidad de cliente.',
          'Y no duplica: dos órdenes ya abiertas se actualizan en lugar de abrir tickets nuevos.'
        ],
        next: 'Pulsar «Generar parte diario» y comentar el registro mientras se ejecuta.',
        nextAfter: 'Ir a «De palabras a workflow» (flecha derecha) para crear la respuesta a la alarma de pintura a partir del procedimiento escrito.'
      }
    };
  })()
});
