/* Levante Motor Valencia · registros de trazabilidad (lotes de proveedor, lotes de producción, VIN y secuencias de pintura).
 * Los lee App.traceModal desde CN_DATA.trace[código]. Datos sintéticos de demostración (MFM). */
agenticPack('automocion', {
  trace: (function () {
    'use strict';

    /* Muestra de vehículos con perfiles del lote PS-2609-044: [VIN, lote de producción, concesionario o destino, país, fecha, estado] */
    const FLEET = [
      ['VSLCXXWPDC9A04101', 'PRD-2609-04', 'Autolevante · Murcia', 'ES', '11/09/2026', 'field'],
      ['VSLCXXWPDC9A04115', 'PRD-2609-04', 'Autolevante · Murcia', 'ES', '09/09/2026', 'field'],
      ['VSLCXXWPDC9A04127', 'PRD-2609-04', 'Autolevante · Murcia', 'ES', '11/09/2026', 'claim'],
      ['VSLCXXWPDC9A04163', 'PRD-2609-04', 'Motor Ibérica · Madrid y Sevilla', 'ES', '13/09/2026', 'field'],
      ['VSLCXXWPDC9A04240', 'PRD-2609-04', 'Motor Ibérica · Madrid y Sevilla', 'ES', '13/09/2026', 'field'],
      ['VSLCXXWPDC9A04311', 'PRD-2609-04', 'Automóviles del Ebro · Zaragoza', 'ES', '18/09/2026', 'field'],
      ['VSLCXXWPDC9A04406', 'PRD-2609-04', 'Autolevante · Valencia', 'ES', '14/09/2026', 'field'],
      ['VSLCXXWPDC9A04518', 'PRD-2609-04', 'Garage Lyonnais · Lyon', 'FR', '16/09/2026', 'field'],
      ['VSLCXXWPDC9A04602', 'PRD-2609-04', 'Britannia Cars · Southampton', 'GB', '12/09/2026', 'field'],
      ['VSLCXXWPDC9A04688', 'PRD-2609-11', 'Motor Ibérica · Madrid y Sevilla', 'ES', '24/09/2026', 'field'],
      ['VSLCXXWPDC9A04755', 'PRD-2609-11', 'Automóviles del Ebro · Zaragoza', 'ES', '21/09/2026', 'field'],
      ['VSLCXXWPDC9A04833', 'PRD-2609-11', 'Autolevante · Valencia', 'ES', '19/09/2026', 'field'],
      ['VSLCXXWPDC9A04907', 'PRD-2609-11', 'Garage Lyonnais · Lyon', 'FR', '23/09/2026', 'field'],
      ['VSLCXXWPDC9A05012', 'PRD-2609-11', 'Autohaus Rhein · Colonia', 'DE', '18/09/2026', 'field'],
      ['VSLCXXWPDC9A05098', 'PRD-2609-11', 'Britannia Cars · Southampton', 'GB', '', 'transit'],
      ['VSLCXXWPDC9A05160', 'PRD-2609-11', 'Autohaus Rhein · Colonia', 'DE', '', 'transit'],
      ['VSLCXXWPDC9A05224', 'PRD-2609-11', 'Auto Sud Italia · Bari', 'IT', '', 'transit'],
      ['VSLCXXWPDC9A05260', 'PRD-2609-23', 'Auto Sud Italia · Bari', 'IT', '', 'transit'],
      ['VSLCXXWPDC9A05301', 'PRD-2609-23', 'Britannia Cars · Southampton', 'GB', '', 'transit'],
      ['VSLCXXWPDC9A05349', 'PRD-2609-23', 'Lusitana Motor · Lisboa', 'PT', '', 'transit'],
      ['VSLCXXWPDC9A05388', 'PRD-2609-23', 'Campa de expedición · Vallmora', '—', '', 'plant'],
      ['VSLCXXWPDC9A05412', 'PRD-2609-23', 'Campa de expedición · Vallmora', '—', '', 'leak'],
      ['VSLCXXWPDC9A05419', 'PRD-2609-23', 'Campa de expedición · Vallmora', '—', '', 'leak'],
      ['VSLCXXWPDC9A05437', 'PRD-2609-23', 'Campa de expedición · Vallmora', '—', '', 'plant'],
      ['VSLCXXWPDC9A05470', 'PRD-2609-23', 'Campa de expedición · Vallmora', '—', '', 'plant']
    ];
    const COUNTRY = { ES: 'España', FR: 'Francia', IT: 'Italia', DE: 'Alemania', PT: 'Portugal', GB: 'Reino Unido', '—': 'En planta' };
    const STATUS = {
      field: { status: 'shipped', label: 'Entregado' },
      claim: { status: 'critical', label: 'Entrada de agua reclamada' },
      transit: { status: 'pending', label: 'En tránsito' },
      leak: { status: 'hold', label: 'Retenido · entrada de agua en ESTQ-1' },
      plant: { status: 'hold', label: 'Retenido en campa' }
    };
    const unitRow = (f) => ({
      vin: f[0], model: 'Meridia', prd: f[1], seals: 2, client: f[2], final: '', country: COUNTRY[f[3]], delivered: f[4] || '—', status: STATUS[f[5]]
    });
    const UNIT_COLS = [
      { key: 'vin', label: 'VIN', mono: true, sub: 'model' },
      { key: 'prd', label: 'Lote de producción', mono: true },
      { key: 'seals', label: 'Perfiles del lote' },
      { key: 'client', label: 'Destino', sub: 'final' },
      { key: 'country', label: 'País', sub: 'delivered' },
      { key: 'status', label: 'Estado', chip: true }
    ];
    const fleetOf = (prd) => FLEET.filter((f) => f[1] === prd).map(unitRow);

    function prdRecord(code, o) {
      const rows = fleetOf(code);
      return {
        kind: 'Lote de producción',
        title: `Lote de producción ${code}`,
        summary: [['Línea', 'Línea de montaje 2 · Meridia'], ['Producción', o.dates], ['Vehículos', `${o.cars.toLocaleString('es-ES')} con perfiles del lote`], ['Perfiles PS-2609-044', `${(o.cars * 2).toLocaleString('es-ES')} (2 por vehículo, puertas traseras)`], ['Entregados', `${o.field.toLocaleString('es-ES')} vehículos`], ['Pruebas', o.tests], ['Lote de perfiles', 'PS-2609-044'], ['Responsable', 'Jefe de Producción de Montaje']],
        back: [
          { when: '2026-09-03', stage: 'Recepción del lote de perfiles', detail: 'PS-2609-044 · Perfiles y Juntas del Mediterráneo, S.A. · 3.000 perfiles · inspección por muestreo conforme', ref: 'PS-2609-044', tone: 'brand' },
          { when: o.kitting, stage: 'Abastecimiento a línea', detail: `${(o.cars * 2).toLocaleString('es-ES')} perfiles a la línea de puertas por AGV (ruta 5)`, ref: o.kitRef },
          { when: o.start, stage: 'Montaje de puertas traseras', detail: o.assembly, ref: code },
          { when: o.test, stage: 'Prueba de estanqueidad (túnel de agua)', detail: o.tests, ref: o.testRef, tone: o.testTone || 'ok' }
        ],
        forward: {
          title: `Muestra de ${rows.length} vehículos del lote de producción`,
          cols: UNIT_COLS,
          rows,
          note: { title: 'Expedición', body: o.note, icon: 'truck' }
        },
        quality: o.quality,
        notes: o.notes || []
      };
    }

    const ps = {
      kind: 'Lote de componente',
      title: 'Lote de perfiles de sellado PS-2609-044',
      summary: [
        ['Componente', 'Perfil de sellado de puerta trasera (EPDM) · ref. PS-RD-4410'],
        ['Proveedor', 'Perfiles y Juntas del Mediterráneo, S.A. (Tier 1) · colada EP-26-2231'],
        ['Recibidos', '3.000 perfiles · 03/09/2026'],
        ['Balance', '2.740 montados · 180 en almacén · 80 desechados'],
        ['Vehículos', '1.370 montados · 940 entregados · 310 en tránsito · 120 en campa'],
        ['Destinos', '9 concesionarios y campas en 6 países'],
        ['En almacén', '180 perfiles · ubicación A-07'],
        ['Objetivo de campaña', 'Concesionarios avisados en 4 h']
      ],
      back: [
        { when: '2026-08-27', stage: 'Fabricación en el proveedor', detail: 'Perfiles y Juntas del Mediterráneo extruye la colada EP-26-2231 (EPDM 65 Shore A). Certificado de material 3.1 adjunto.', ref: 'EP-26-2231' },
        { when: '2026-09-03 08:40', stage: 'Recepción en Vallmora', detail: 'Pedido 4500418877 · 3.000 perfiles en 30 cajas · albarán PJM-AL-26-7710', ref: 'EM 5000931288', tone: 'brand' },
        { when: '2026-09-03 11:15', stage: 'Inspección de recepción (SAP QM)', detail: 'Muestreo ISO 2859-1 nivel II (80 perfiles): dimensiones conformes; 3 en el límite superior de dureza. 80 perfiles desechados por labio deformado.', ref: 'Lote QM 010000612044', tone: 'warn' },
        { when: '2026-09-04', stage: 'Liberación a almacén', detail: '2.920 perfiles a la ubicación A-07', ref: 'A-07', tone: 'ok' },
        { when: '2026-09-04', stage: 'Consumo en montaje', detail: 'Primer consumo en el lote de producción PRD-2609-04', ref: 'PRD-2609-04' }
      ],
      forward: {
        title: 'Consumo del lote (balance de masas)',
        cols: [
          { key: 'dest', label: 'Destino', mono: true, sub: 'what' },
          { key: 'date', label: 'Fecha' },
          { key: 'qty', label: 'Perfiles' },
          { key: 'equip', label: 'Vehículos' },
          { key: 'status', label: 'Estado', chip: true }
        ],
        rows: [
          { dest: 'PRD-2609-04', what: 'Montaje · línea 2', date: '04–10/09/2026', qty: '1.040', equip: '520 Meridia', status: { status: 'shipped', label: '520 entregados' } },
          { dest: 'PRD-2609-11', what: 'Montaje · línea 2', date: '11–22/09/2026', qty: '1.220', equip: '610 Meridia', status: { status: 'warning', label: '420 entregados · 190 en tránsito' } },
          { dest: 'PRD-2609-23', what: 'Montaje · línea 2', date: '23–28/09/2026', qty: '480', equip: '240 Meridia', status: { status: 'warning', label: '120 en tránsito · 120 en campa' } },
          { dest: 'A-07', what: 'Almacén de recepción', date: 'Hoy', qty: '180', equip: '—', status: { status: 'pending', label: 'Sin bloquear' } },
          { dest: 'Desecho', what: 'Inspección de recepción', date: '03/09/2026', qty: '80', equip: '—', status: { status: 'closed', label: 'Desechados' } }
        ],
        note: { title: 'Balance cerrado', body: '3.000 recibidos = 2.740 montados + 180 en almacén + 80 desechados. Diferencia: 0 perfiles.', icon: 'scale' }
      },
      units: { label: 'Vehículos (muestra de 25 de 1.370)', cols: UNIT_COLS, rows: FLEET.map(unitRow) },
      quality: [
        'Certificado 3.1 del proveedor: EPDM 65 ± 3 Shore A, deformación remanente por compresión ≤ 25 %.',
        'Inspección de recepción: 80 perfiles muestreados, 3 en el límite superior de dureza (69 Shore A); 80 desechados por labio deformado.',
        'Prueba de estanqueidad en el túnel de agua: muestreo del 10 % en las dos primeras producciones, sin entradas de agua.',
        'Prueba de hoy en ESTQ-1: entrada de agua en 2 de 96 vehículos de PRD-2609-23 (VSLCXXWPDC9A05412 y VSLCXXWPDC9A05419).',
        'Proveedor homologado desde 2018 (STA); última auditoría de proceso el 18/03/2026 (sin no conformidades mayores).'
      ],
      notes: [
        { title: 'Dos señales del mismo lote', body: 'Entrada de agua reclamada en VSLCXXWPDC9A04127 (REC-2026-0214) y en dos vehículos en planta. PR-POS-005 pide valorar una campaña de servicio de los 940 vehículos entregados en 4 h.', tone: 'crit', icon: 'alert-triangle' },
        { title: 'Perfiles pendientes de bloquear', body: 'Los 180 perfiles de A-07 siguen disponibles para montaje: bloquearlos en SAP QM requiere la aprobación de Calidad.', tone: 'warn', icon: 'lock' }
      ]
    };

    const vin = {
      kind: 'VIN',
      title: 'Meridia · VIN VSLCXXWPDC9A04127',
      summary: [
        ['Modelo', 'Meridia híbrido enchufable · acabado Premium'],
        ['Lote de producción', 'PRD-2609-04 · línea de montaje 2'],
        ['Perfil de sellado puerta trasera', 'PS-2609-044 (Perfiles y Juntas del Mediterráneo)'],
        ['Concesionario', 'Autolevante · Murcia'],
        ['Cliente final', 'Particular · matriculado el 14/09/2026'],
        ['Entrega al concesionario', '11/09/2026 · garantía 24 meses'],
        ['Prueba de estanqueidad', 'No incluida en el muestreo del 10 %'],
        ['Reclamación', 'REC-2026-0214 · NC-2026-0412']
      ],
      back: [
        { when: '2026-09-03', stage: 'Recepción de perfiles', detail: 'Lote PS-2609-044 de Perfiles y Juntas del Mediterráneo (3.000 perfiles)', ref: 'PS-2609-044' },
        { when: '2026-09-05', stage: 'Pintura de la carrocería', detail: 'Cabina CP-ACB-1, color blanco polar; inspección de visión sin defectos', ref: 'SEC-4388' },
        { when: '2026-09-06', stage: 'Montaje de puertas traseras', detail: 'Perfil de sellado montado en las dos puertas traseras con el lote PS-2609-044; par de los herrajes conforme', ref: 'PRD-2609-04' },
        { when: '2026-09-07 09:20', stage: 'Control final', detail: 'Inspección final y prueba dinámica en pista conformes; sin prueba de túnel de agua (muestreo 10 %)', ref: 'AUD-26-09-0231', tone: 'ok' },
        { when: '2026-09-08 14:00', stage: 'Expedición', detail: 'Transporte por carretera a Murcia · albarán 90077412', ref: '90077412' },
        { when: '2026-09-11', stage: 'Entrega al concesionario', detail: 'Recibido en Autolevante (Murcia)', ref: 'Acta ENT-26-5521', tone: 'ok' },
        { when: '2026-09-28 17:42', stage: 'Reclamación', detail: 'Entrada de agua en el suelo, detrás del asiento derecho, tras lluvia intensa', ref: 'REC-2026-0214', tone: 'crit' }
      ],
      forward: {
        title: 'Servicio y posventa',
        cols: [
          { key: 'date', label: 'Fecha' },
          { key: 'event', label: 'Evento' },
          { key: 'ref', label: 'Referencia', mono: true },
          { key: 'status', label: 'Estado', chip: true }
        ],
        rows: [
          { date: '14/09/2026', event: 'Entrega al cliente final', ref: 'ENT-26-5744', status: 'done' },
          { date: '22/09/2026', event: 'Visita de taller por ruido en la puerta trasera (sin intervención)', ref: 'OR-26-3318', status: 'done' },
          { date: '28/09/2026', event: 'Reclamación por entrada de agua', ref: 'REC-2026-0214', status: 'open' },
          { date: '28/09/2026', event: 'No conformidad de cliente', ref: 'NC-2026-0412', status: 'open' }
        ],
        note: { title: 'Otros vehículos del mismo concesionario', body: 'Autolevante (Murcia) tiene otros dos vehículos con perfiles PS-2609-044: VSLCXXWPDC9A04101 y VSLCXXWPDC9A04163 (Zaragoza, otro concesionario).', icon: 'users' }
      },
      quality: [
        'Inspección final del 07/09/2026 (AUD-26-09-0231): sin defectos de ajuste de puertas; prueba dinámica en pista conforme.',
        'Prueba de túnel de agua no aplicada a este VIN: el plan de control exige muestreo del 10 %.',
        'Pintura sin defectos (SEC-4388): no hay relación con la alarma de CP-ACB-2.',
        'Primera inspección en concesionario (PDI) conforme el 11/09/2026.'
      ],
      notes: [
        { title: 'Plazos de respuesta', body: 'Acuse en 24 h (antes del 29/09 17:42) e informe G8D antes del 13/10/2026 (PR-CAL-008).', tone: 'warn', icon: 'clock' }
      ]
    };

    const sec = {
      kind: 'Secuencia de pintura',
      title: 'Secuencia de pintura SEC-4412',
      summary: [
        ['Producto', 'Carrocería Meridia · gris metalizado Magnetic'],
        ['Secuencia', 'SEC-4412 · 120 carrocerías'],
        ['Cabina', 'CP-ACB-2 · visión artificial VIS-PIN-03'],
        ['Pintadas', '76 (38 antes de las 03:40 · 38 entre las 03:40 y las 05:50)'],
        ['Pendientes', '44 carrocerías (propuesta: pasar a CP-ACB-1)'],
        ['Destino', 'Montaje línea 2 · turno de tarde'],
        ['Pintura', 'Laca bicapa · lote LC-26-4420 · Pinturas Turia'],
        ['Alarma', 'ALM-PIN-0550 · 05:50']
      ],
      back: [
        { when: '2026-09-28', stage: 'Recepción de laca', detail: 'Lote LC-26-4420 de Pinturas Turia con certificado de análisis', ref: 'LC-26-4420' },
        { when: '2026-09-28 22:00', stage: 'Liberación de la secuencia', detail: 'SEC-4412 liberada en el MES y asignada a CP-ACB-2', ref: 'SEC-4412' },
        { when: '2026-09-29 01:30', stage: 'Inicio de la pintura', detail: 'Primera carrocería sin defectos en la visión artificial (cambio de color con limpieza)', ref: 'VIS-PIN-03', tone: 'ok' },
        { when: '2026-09-29 03:40', stage: 'Suciedad por encima del límite', detail: 'La tasa de motas supera el 4,0 %; la cabina sigue pintando', ref: 'VIS-PIN-03', tone: 'warn' },
        { when: '2026-09-29 05:50', stage: 'Alarma escalada', detail: '9,8 % de carrocerías con motas; 38 carrocerías pintadas en la ventana', ref: 'ALM-PIN-0550', tone: 'crit' }
      ],
      forward: {
        title: 'Estado de las carrocerías',
        cols: [
          { key: 'range', label: 'Carrocerías', mono: true },
          { key: 'window', label: 'Pintura' },
          { key: 'qty', label: 'Cantidad' },
          { key: 'where', label: 'Ubicación' },
          { key: 'status', label: 'Estado', chip: true }
        ],
        rows: [
          { range: '001–012', window: '01:30–02:10 · cabina en rango', qty: '12', where: 'Montaje línea 2 · desde las 04:20', status: { status: 'ok', label: 'Conformes (muestreo 1/10)' } },
          { range: '013–038', window: '02:10–03:40 · cabina en rango', qty: '26', where: 'BUF-P y estación de repaso', status: { status: 'ok', label: 'Conformes (muestreo 1/10)' } },
          { range: '039–076', window: '03:40–05:50 · suciedad alta', qty: '38', where: 'Salida de CP-ACB-2 · BUF-P', status: { status: 'evaluate', label: 'A inspección 100 %' } },
          { range: '077–120', window: 'Sin pintar', qty: '44', where: 'Carrocerías en imprimación · almacén previo', status: { status: 'pending', label: 'Reasignar a CP-ACB-1' } }
        ],
        note: { title: 'Ninguna carrocería de la ventana ha entrado en montaje', body: 'Las 38 carrocerías pintadas entre las 03:40 y las 05:50 siguen en BUF-P, IN-2 o a la salida de la cabina; las 12 primeras de la secuencia ya están en montaje.', icon: 'box' }
      },
      units: {
        label: 'Carrocerías en la ventana',
        cols: [
          { key: 'sn', label: 'Carrocería', mono: true },
          { key: 'time', label: 'Fin de pintura' },
          { key: 'specks', label: 'Motas por carrocería' },
          { key: 'status', label: 'Estado', chip: true }
        ],
        rows: Array.from({ length: 38 }, (_, i) => {
          const min = 220 + Math.round((i * 130) / 38) + 3;
          const specks = Math.round(7 + (i / 37) * 12);
          return { sn: `SEC-4412-${String(39 + i).padStart(3, '0')}`, time: `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`, specks: `${specks} motas`, status: { status: 'evaluate', label: 'A inspección' } };
        })
      },
      quality: [
        'Plan de control de pintura: inspección de visión al 100 % y revisión manual de 1 de cada 10 (criterio: ≤ 5 motas en zona A reparables en línea).',
        'Carrocerías 010, 020, 030 y 038 revisadas: conformes.',
        'Carrocería 046 (04:14): 9 motas en zona A; reparable con pulido.',
        'Con 12 o más motas la carrocería va a repintado: PR-PIN-012 pide inspección al 100 % de lo pintado con la tasa por encima del límite.'
      ],
      notes: [
        { title: 'Retención propuesta', body: 'Retener en SAP QM las carrocerías 039–076 hasta su inspección al 100 %. Requiere la aprobación de la Responsable de Calidad o del Jefe de Producción de Pintura.', tone: 'crit', icon: 'lock' }
      ]
    };

    return {
      'PS-2609-044': ps,
      'VSLCXXWPDC9A04127': vin,
      'SEC-4412': sec,
      'PRD-2609-04': prdRecord('PRD-2609-04', {
        dates: '04–10/09/2026', cars: 520, field: 520, kitting: '2026-09-04 06:30', kitRef: 'AGV R5 · 0081277', start: '2026-09-04',
        assembly: '520 Meridia con perfiles de sellado de puerta trasera del lote PS-2609-044 y fijaciones con par controlado', test: '2026-09-10',
        tests: 'Túnel de agua en el 10 % de los vehículos · todos conformes', testRef: 'EST-26-09-0101…0152',
        note: 'Los 520 vehículos se entregaron entre el 08/09 y el 18/09/2026 en España, Francia, Italia, Alemania y Portugal.',
        quality: ['Muestreo de túnel de agua conforme.', 'Torque de herrajes de puerta registrado en el MES (100 % conforme).', 'VSLCXXWPDC9A04127, de este lote, es el vehículo reclamado (REC-2026-0214).'],
        notes: [{ title: 'Incluye el vehículo reclamado', body: 'VSLCXXWPDC9A04127 (Autolevante · Murcia).', tone: 'warn', icon: 'alert-triangle' }]
      }),
      'PRD-2609-11': prdRecord('PRD-2609-11', {
        dates: '11–22/09/2026', cars: 610, field: 420, kitting: '2026-09-11 06:30', kitRef: 'AGV R5 · 0081402', start: '2026-09-11',
        assembly: '610 Meridia con perfiles del lote PS-2609-044', test: '2026-09-22',
        tests: 'Túnel de agua en el 10 % de los vehículos · todos conformes', testRef: 'EST-26-09-0201…0261',
        note: '420 vehículos entregados entre el 16/09 y el 25/09/2026; 190 en tránsito hacia concesionarios de Reino Unido, Francia y Alemania.',
        quality: ['Muestreo de túnel de agua conforme.', 'Sin reclamaciones de cliente hasta hoy.']
      }),
      'PRD-2609-23': prdRecord('PRD-2609-23', {
        dates: '23–28/09/2026', cars: 240, field: 0, kitting: '2026-09-23 06:30', kitRef: 'AGV R5 · 0081530', start: '2026-09-23',
        assembly: '240 Meridia con perfiles del lote PS-2609-044', test: '2026-09-28',
        tests: 'Túnel de agua del 28/09: entrada de agua en 2 de 96 vehículos', testRef: 'EST-26-09-0301…0396', testTone: 'crit',
        note: '120 vehículos en tránsito a Italia, Reino Unido y Portugal; 120 siguen en la campa de expedición de Vallmora.',
        quality: ['Muestreo del túnel de agua de la noche del 28/09: VSLCXXWPDC9A05412 y VSLCXXWPDC9A05419 con entrada de agua por la puerta trasera derecha.', 'No conformidad abierta NC-2026-0412.'],
        notes: [{ title: 'Entrada de agua en prueba', body: 'Dos vehículos de este lote rezuman en el túnel de agua: mismo perfil que el vehículo reclamado.', tone: 'crit', icon: 'droplet' }]
      })
    };
  })()
});
