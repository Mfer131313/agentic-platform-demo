/* Levante Motor Valencia · cuestionario de autoevaluación de planta MQ-14 de Levante Europa · Calidad de fabricación. Datos sintéticos (MFM). */
agenticPack('automocion', {
  cuestionario: {
    agent: 'Cuestionarios de cliente',
    lang: 'es',
    default_sel: 'D2',
    reviewer: 'Responsable de Calidad de planta',
    assignee: 'Dirección de Operaciones',
    assignee_short: 'Dirección de Operaciones',
    team: 'Calidad',
    assign_due: '2026-10-06',
    responder: 'Levante Motor Valencia (Planta de Vallmora)',
    site: 'Planta de Vallmora (Valencia)',
    site_label: 'Planta',
    page_title: 'Autoevaluación de planta · Levante Europa, Calidad de fabricación',
    report_title: 'Respuesta a cuestionario de autoevaluación de planta',
    discard_placeholder: 'Por ejemplo: se responde con el certificado adjunto',
    save_system: 'SAP S/4HANA',
    qn: {
      code: 'CUE-2026-027',
      title: 'Cuestionario de autoevaluación de planta MQ-14 (2026)',
      customer: 'Levante Europa · Calidad de fabricación',
      via: 'Calidad de fabricación de Levante Europa',
      received: '2026-09-28T11:40',
      due: '2026-10-09',
      file: 'LevanteEuropa_MQ-14_Autoevaluacion_planta_2026.xlsx',
      scope: 'procesos de fabricación de la Meridia en la Planta de Vallmora (prensas, carrocerías, pintura y montaje) y control de proveedores STA',
      scope_short: 'Meridia · Vallmora',
      scope_label: '4 talleres de fabricación y calidad de proveedores'
    },
    email: {
      mailbox: 'buzón de Calidad',
      headers: {
        From: 'Calidad de fabricación, Levante Europa <mq@levante-europa.example>',
        To: 'Calidad, Levante Motor Valencia <calidad@levante-motor.example>',
        Date: 'lun, 28 sep 2026 11:40',
        Subject: 'MQ-14 · Autoevaluación de planta 2026 previa a la auditoría de proceso · respuesta antes del 9 de octubre'
      },
      text: 'Buenos días:\n\nDentro del plan anual de auditorías de proceso de las plantas europeas, os enviamos el cuestionario de autoevaluación MQ-14 previo a la visita de noviembre. Aplica a los procesos de fabricación de la Meridia en Vallmora: prensas, carrocerías, pintura y montaje, y al control de proveedores.\n\nSon 15 preguntas en cinco bloques: sistema de gestión, calidad de proveedores, calidad en proceso y medición, trazabilidad e incidencias, y continuidad y sostenibilidad.\n\nPara cada respuesta indicad el procedimiento, registro o certificado que la respalda. Las respuestas sin evidencia se puntúan como no conformes en la evaluación.\n\nNecesitamos el cuestionario cumplimentado antes del viernes 9 de octubre de 2026.\n\nUn saludo,\n\nCalidad de fabricación\nLevante Europa',
      highlights: [
        { text: 'procesos de fabricación de la Meridia en Vallmora', label: 'Alcance', tone: 'brand' },
        { text: '15 preguntas', label: 'Preguntas', tone: 'brand' },
        { text: 'indicad el procedimiento, registro o certificado que la respalda', label: 'Requisito' },
        { text: 'Las respuestas sin evidencia se puntúan como no conformes', label: 'Criterio' },
        { text: 'viernes 9 de octubre de 2026', label: 'Plazo' }
      ]
    },
    sections: [
      { id: 'A', es: 'Sistema de gestión y certificaciones' },
      { id: 'B', es: 'Calidad de proveedores (STA)' },
      { id: 'C', es: 'Calidad en proceso y medición' },
      { id: 'D', es: 'Trazabilidad e incidencias' },
      { id: 'E', es: 'Continuidad y sostenibilidad' }
    ],
    kpi: { label: 'Auditorías en 2025', value: 22, sub: '16 internas y 6 de cliente o certificación · 0 no conformidades mayores · revisión por la dirección 2025', icon: 'shield-check' },
    sources_sub: 'Manual, procedimientos, certificados e informe de revisión',
    identify_result: 'Levante Europa · Calidad de fabricación · Meridia en Vallmora · visita de proceso en noviembre',
    search_scope: 'manual de calidad, procedimientos, certificados e informe de revisión por la dirección',
    lookups: [
      { system: 'PLM', action: 'Lee el expediente de homologación y el PPAP de la pieza nueva más reciente', result: 'PPAP-PS-RD-4410 nivel 3 aprobado el 14/05/2026 · Cpk inicial 1,74 en el perfil del labio', ms: 540 },
      { system: 'GMAO', action: 'Consulta el estado del plan de calibración y de la auditoría de autómatas', result: '1.186 equipos de medida · 1.179 en vigor · 7 vencidos y bloqueados · 1 desviación de PLC abierta', ms: 380 },
      { system: 'Atalaya', action: 'Lee las alertas predictivas de soldadura y aprietes de las últimas 24 h', result: '3 alertas · SOL-LT-14 con riesgo 0,78 · 41.206 puntos soldados monitorizados hoy', ms: 520 },
      { system: 'SAP S/4HANA', action: 'Reconstruye la genealogía de un VIN reciente', result: 'VSLCXXWPDC9A04127: carrocería SEC-4388, perfil de puerta PS-2609-044 y montaje PRD-2609-04', ms: 460 },
      { system: 'Sistema de garantía', action: 'Busca reclamaciones y campañas abiertas', result: '1 reclamación abierta: entrada de agua en una Meridia (perfiles PS-2609-044)', ms: 360, tone: 'warn' },
      { system: 'Visión artificial', action: 'Cruza las referencias del cuestionario con las alarmas de hoy', result: 'CP-ACB-2 en alarma desde las 03:40 · 38 carrocerías de la secuencia SEC-4412', ms: 340, tone: 'warn' }
    ],
    compare: {
      people: '3–4: Calidad, Ingeniería de proceso, Mantenimiento y Calidad de proveedores',
      systems: '7–9: correo, Excel del cliente, SAP, PLM, GMAO, MES, Atalaya, carpeta de certificados y procedimientos',
      steps: 'Buscar la evidencia de cada pregunta, copiar respuestas de autoevaluaciones anteriores, pedir datos a cada taller y montar el Excel',
      time: '6–8 h de trabajo de Calidad, repartidas en 3–5 días'
    },
    presenter: {
      before: [
        'Levante Europa manda a cada planta su autoevaluación antes de auditar el proceso. En 2025 Vallmora recibió 6 auditorías de cliente o certificación y 16 internas: es trabajo de fondo que se come horas de Calidad.',
        'Esta llega de Calidad de fabricación: {total} preguntas sobre los cuatro talleres y los proveedores STA, y la regla es dura: lo que no tenga evidencia puntúa como no conforme.',
        'Al pulsar, Agentic Platform busca en el manual, los procedimientos y los certificados, y en los registros de PLM, el GMAO, el MES, Atalaya, SAP y el sistema de garantía, y redacta cada respuesta con su fuente.'
      ],
      during: [
        '{drafted} de {total} con borrador y cita, con documento y apartado; cada cita se comprueba contra el texto de la fuente. {flagged} quedan sin responder: continuidad del suministro, huella de carbono y ciberseguridad de planta. Sin documento, no se inventa nada.',
        'D2: además de responder, avisa de que hay una reclamación abierta por entrada de agua con perfiles del lote PS-2609-044, que también va en 1.370 Meridia. Hoy eso depende de que alguien se acuerde.',
        'C2: cruza la pregunta de pintura y visión artificial con la alarma de esta mañana en CP-ACB-2. El cuestionario no vive aislado del resto de la planta.',
        'Nada sale sin aprobación: en bloque solo las de confianza alta; IATF y trazabilidad se revisan una a una.'
      ],
      next_during: 'Enseñar D2 (citas y aviso de la reclamación) y E3 (sin evidencia). Después «Aprobar las {alta} de confianza alta», aprobar {media_ids} una a una y «Asignar las {flagged} sin fuente».'
    },
    sources: {
      'CERT-IATF': {
        type: 'doc', kind: 'Certificado', code: 'CERT-IATF16949', title: 'Certificado IATF 16949:2016 · Levante Motor Valencia', system: 'Procedimientos',
        org: 'Organismo de certificación reconocido por IATF · certificado n.º ES-IATF-24-0412', date: '2024-05-20',
        sections: [
          { id: 'alc', heading: 'Alcance', text: 'Estampación, carrocería, pintura, montaje de vehículos y fabricación de motores en la Planta de Vallmora (Valencia).' },
          { id: 'vig', heading: 'Vigencia', text: 'Emitido el 20/05/2024; válido hasta el 19/05/2027. Auditoría de vigilancia del 12/05/2026 superada sin no conformidades mayores.' }
        ]
      },
      'CERT-14001': {
        type: 'doc', kind: 'Certificado', code: 'CERT-ISO14001', title: 'Certificado ISO 14001:2015 · Levante Motor Valencia', system: 'Procedimientos',
        org: 'Entidad de certificación acreditada por ENAC · certificado n.º ES-EM-24-0413', date: '2024-05-20',
        sections: [
          { id: 'alc', heading: 'Alcance', text: 'Fabricación de vehículos y motores en la Planta de Vallmora.' },
          { id: 'vig', heading: 'Vigencia', text: 'Emitido el 20/05/2024; válido hasta el 19/05/2027.' }
        ]
      },
      'MAN-CAL-001': {
        type: 'doc', kind: 'Manual', code: 'MAN-CAL-001', title: 'Manual del sistema de gestión de calidad', system: 'Procedimientos', version: '11', date: '2026-01-20', owner: 'Responsable de Calidad de planta',
        org: 'Levante Motor Valencia · Calidad',
        sections: [
          { id: '2', heading: '2. Alcance y certificaciones', page: 4, text: 'El sistema está certificado según IATF 16949:2016 y el sistema ambiental según ISO 14001:2015. Los requisitos específicos de Levante se incorporan al sistema como requisitos específicos del cliente (CSR).' },
          { id: '5', heading: '5. Planificación de la calidad', page: 7, text: 'Para vehículos y piezas nuevos o modificados se aplican APQP, AMFE de diseño y de proceso, plan de control, MSA, SPC y PPAP según el manual AIAG.' },
          { id: '6', heading: '6. Requisitos específicos de cliente', page: 8, text: 'Los CSR de Levante se registran en SAP S/4HANA y se revisan en cada lanzamiento y en cada cambio de revisión del cliente.' }
        ]
      },
      'PR-CAL-012': {
        type: 'doc', kind: 'Procedimiento', code: 'PR-CAL-012', title: 'Auditorías internas y de proceso por capas', system: 'Procedimientos', version: '6', date: '2025-06-02', owner: 'Responsable de Calidad de planta',
        sections: [
          { id: '4', heading: '4. Programa de auditorías', page: 2, text: 'El programa anual cubre todos los procesos del sistema; cada taller recibe al menos una auditoría de proceso al año y auditorías por capas semanales a pie de línea (Gemba), con cuestionario basado en VDA 6.3.' },
          { id: '6', heading: '6. Auditores', page: 3, text: 'Los auditores internos están cualificados y no auditan su propio trabajo.' }
        ]
      },
      'INF-RD-2025': {
        type: 'doc', kind: 'Informe', code: 'INF-RD-2025', title: 'Informe de revisión por la dirección 2025', system: 'Procedimientos', date: '2026-02-24', owner: 'Dirección de planta',
        sections: [
          { id: '3', heading: '3. Auditorías', page: 4, text: 'En 2025 se realizaron 16 auditorías internas (sistema, proceso y producto) y 6 auditorías de cliente o certificación, con 11 no conformidades menores, todas cerradas dentro de plazo, y ninguna mayor.' },
          { id: '4', heading: '4. Indicadores', page: 5, text: 'Calidad de proveedores: 96 ppm. Reclamaciones de cliente en 2025: 41, todas con G8D cerrado. Vehículos conformes a la primera en control final: 94,8 %.' },
          { id: '7', heading: '7. Medio ambiente', page: 9, text: 'Consumo eléctrico 2025: 118 GWh, el 41 % de origen renovable con garantía de origen. No se ha calculado todavía la huella de carbono de producto.' }
        ]
      },
      'PR-STA-001': {
        type: 'doc', kind: 'Procedimiento', code: 'PR-STA-001', title: 'Homologación de piezas nuevas (PPAP)', system: 'Procedimientos', version: '5', date: '2026-01-12', owner: 'Calidad de proveedores (STA)',
        sections: [
          { id: '3', heading: '3. Presentación PPAP', page: 2, text: 'Ninguna pieza nueva o modificada de un proveedor Tier 1 o Tier 2 se utiliza en serie sin PPAP aprobado y evaluación del proceso por el equipo de Calidad de proveedores (STA).' },
          { id: '5', heading: '5. Capacidad inicial', page: 3, text: 'Criterio de capacidad inicial de las características especiales: Ppk de al menos 1,67 en la presentación y Cpk de al menos 1,33 en serie.' }
        ]
      },
      'PR-STA-003': {
        type: 'doc', kind: 'Procedimiento', code: 'PR-STA-003', title: 'Contención de proveedor y asistencia técnica (STA)', system: 'Procedimientos', version: '4', date: '2025-10-08', owner: 'Calidad de proveedores (STA)',
        sections: [
          { id: '3', heading: '3. Auditoría de procesos de proveedor', page: 2, text: 'El equipo STA audita los procesos de los proveedores Tier 1 y Tier 2 del parque industrial y de su entorno con operación Just In Time, con al menos una auditoría de proceso al año por proveedor.' },
          { id: '5', heading: '5. Desviación en recepción', page: 3, text: 'Ante una desviación en recepción se aplica contención inmediata en la planta y en el proveedor; un lote con más del 1 % de piezas desechadas en la inspección se bloquea en SAP QM hasta decidir su destino.' }
        ]
      },
      'PR-CAL-015': {
        type: 'doc', kind: 'Procedimiento', code: 'PR-CAL-015', title: 'Control de equipos de medición y análisis del sistema de medición (MSA)', system: 'Procedimientos', version: '7', date: '2025-11-04', owner: 'Responsable de Calidad de planta',
        sections: [
          { id: '4', heading: '4. Calibración', page: 2, text: 'Los equipos de medición, incluidas las máquinas de medir por coordenadas (CMM) y los escáneres láser 3D, se calibran en laboratorios acreditados por ENAC según ISO/IEC 17025, con trazabilidad a patrones nacionales.' },
          { id: '6', heading: '6. Equipo fuera de tolerancia', page: 3, text: 'Un equipo vencido o fuera de tolerancia se bloquea en el GMAO y se evalúa el producto medido desde la última calibración correcta.' },
          { id: '7', heading: '7. Análisis del sistema de medición', page: 4, text: 'Criterio de R&R: hasta el 10 % aceptable; del 10 % al 30 %, aceptable condicionado a la aprobación de Calidad; por encima del 30 %, no aceptable.' }
        ]
      },
      'PR-PIN-012': {
        type: 'doc', kind: 'Procedimiento', code: 'PR-PIN-012', title: 'Vigilancia de la suciedad en acabado con visión artificial', system: 'Procedimientos', version: '3', date: '2026-02-16', owner: 'Jefe de Producción de Pintura',
        sections: [
          { id: '3', heading: '3. Inspección por visión', page: 2, text: 'Cada carrocería se inspecciona con visión artificial al 100 % en busca de motas, descuelgues y variaciones de espesor y tonalidad, con revisión manual de 1 de cada 10.' },
          { id: '4', heading: '4. Límites de proceso', page: 3, text: 'Más del 4,0 % de carrocerías con motas durante 30 min obliga a retener e inspeccionar al 100 % lo pintado; por encima del 7,0 % se detiene la entrada a la cabina.' }
        ]
      },
      'PR-AUT-007': {
        type: 'doc', kind: 'Procedimiento', code: 'PR-AUT-007', title: 'Auditoría continua de autómatas y gestión de cambios', system: 'Procedimientos', version: '2', date: '2026-03-23', owner: 'Responsable de Mantenimiento y Automatización',
        sections: [
          { id: '3', heading: '3. Auditoría continua', page: 2, text: 'La configuración de cada autómata programable (PLC) se compara de forma continua con la copia aprobada para detectar cambios no autorizados o desviaciones.' },
          { id: '5', heading: '5. Orden de cambio', page: 3, text: 'Todo cambio de consigna, parámetro o programa de un PLC requiere una orden de cambio aprobada antes de implantarse.' }
        ]
      },
      'PR-CAL-004': {
        type: 'doc', kind: 'Procedimiento', code: 'PR-CAL-004', title: 'No conformidades', system: 'Procedimientos', owner: 'Responsable de Calidad de planta',
        sections: [
          { id: '4', heading: '4. Tratamiento', page: 2, text: 'Toda no conformidad se registra en SAP S/4HANA (QM), con contención inmediata del producto sospechoso y decisión de destino por Calidad.' }
        ]
      },
      'PR-CAL-008': {
        type: 'doc', kind: 'Procedimiento', code: 'PR-CAL-008', title: 'Metodología Global 8D (G8D)', system: 'Procedimientos', owner: 'Responsable de Calidad de planta',
        sections: [
          { id: '3', heading: '3. Plazos', page: 2, text: 'Acuse de recibo al cliente en 24 h, acción provisional de contención (D3) en 48 h e informe G8D completo en 10 días laborables, salvo plazo distinto pactado con el cliente.' },
          { id: '5', heading: '5. Causa raíz y eficacia', page: 3, text: 'La causa raíz se analiza con 5 porqués e Ishikawa, separando causa de ocurrencia y de escape, y se verifica la eficacia de las acciones a los 90 días.' }
        ]
      },
      'PR-POS-005': {
        type: 'doc', kind: 'Procedimiento', code: 'PR-POS-005', title: 'Campañas de servicio', system: 'Procedimientos', owner: 'Calidad de cliente',
        sections: [
          { id: '4', heading: '4. Alcance de una campaña', page: 2, text: 'El alcance se determina por VIN a partir de la genealogía de SAP S/4HANA y del MES: lote de componente, vehículos montados, concesionarios y países. Objetivo: identificar todos los vehículos y destinos afectados en 4 h.' }
        ]
      },
      'PR-ING-007': {
        type: 'doc', kind: 'Procedimiento', code: 'PR-ING-007', title: 'Gestión de cambios de producto y proceso', system: 'Procedimientos', version: '3', owner: 'Responsable de Ingeniería de proceso',
        sections: [
          { id: '3', heading: '3. Cambios que requieren aprobación del cliente', page: 2, text: 'Los cambios de proceso, de lugar de fabricación o de proveedor de un componente con característica especial se notifican a Levante antes de implantarse y no se utilizan en serie hasta la aprobación del PPAP correspondiente.' },
          { id: '4', heading: '4. Registro', page: 3, text: 'Cada cambio se gestiona como orden de cambio en PLM, con análisis de impacto en el AMFE de proceso y el plan de control.' }
        ]
      },
      'PLM-PPAP': {
        type: 'record', kind: 'PPAP', code: 'PPAP-PS-RD-4410', title: 'Perfil de sellado de puerta trasera PS-RD-4410 · PPAP nivel 3', system: 'PLM',
        org: 'PLM · aprobaciones de pieza',
        sections: [
          { id: 'env', heading: 'Presentación', text: 'PPAP nivel 3 del perfil PS-RD-4410 presentado por Perfiles y Juntas del Mediterráneo el 20/04/2026; aprobado por Calidad de proveedores el 14/05/2026.' },
          { id: 'cont', heading: 'Elementos incluidos', list: ['AMFE de proceso y plan de control del proveedor', 'Diagrama de flujo y resultados dimensionales y de material', 'Estudio R&R del calibre de labio: 7,9 %', 'Capacidad inicial: Cpk 1,74 en el perfil del labio'] }
        ]
      },
      'GMAO-CAL': {
        type: 'record', kind: 'Plan de calibración', code: 'Plan de calibración 2026', title: 'Equipos de medición · estado de calibración', system: 'GMAO',
        org: 'GMAO · calibraciones',
        sections: [
          { id: 'est', heading: 'Estado a 29/09/2026', list: ['1.186 equipos en el plan de calibración', '1.179 con calibración en vigor', '7 vencidos, bloqueados y retirados de uso hasta su calibración', '0 equipos usados con calibración vencida en los últimos 12 meses'] }
        ]
      },
      'ATALAYA-SOL': {
        type: 'record', kind: 'Calidad predictiva', code: 'Atalaya · soldadura', title: 'Soldadura por puntos · monitorización en tiempo real y alertas predictivas', system: 'Atalaya',
        org: 'Atalaya · plataforma de calidad predictiva',
        sections: [
          { id: 'fuentes', heading: 'Datos', text: 'Atalaya integra datos de más de 550 fuentes (sensores, autómatas, mantenimiento, parámetros de máquina y registros de inspección) y los analiza con algoritmos predictivos.' },
          { id: 'sol', heading: 'Soldadura', list: ['Corriente, presión y tiempo de cada punto de soldadura monitorizados desde una única fuente de datos', '41.206 puntos soldados monitorizados hoy en la línea de laterales', 'SOL-LT-14: riesgo de fallo a 24 h de 0,78 por deriva de la corriente; cambio de electrodos propuesto'] }
        ]
      },
      'MES-SPC': {
        type: 'record', kind: 'Control estadístico', code: 'SPC · Meridia', title: 'Meridia · control estadístico de características especiales', system: 'MES de planta',
        org: 'MES de planta · SPC',
        sections: [
          { id: 'cc', heading: 'Características especiales', list: ['Diámetro de cilindro de bloque (CC) · Cpk 1,61 en las últimas 125 piezas', 'Espesor de película de imprimación (SC) · Cpk 1,82 en las últimas 125 carrocerías', 'Par y ángulo de la fijación del subchasis (CC) · control al 100 % con bloqueo del avance si no cumple'] },
          { id: 'reg', heading: 'Regla de reacción', text: 'Punto fuera de límites de control: parada, contención del lote y aviso a Calidad en el MES.' }
        ]
      },
      'SAP-VIN': {
        type: 'record', kind: 'Genealogía de VIN', code: 'VSLCXXWPDC9A04127', title: 'Meridia VIN VSLCXXWPDC9A04127 · genealogía', system: 'SAP S/4HANA',
        org: 'SAP S/4HANA · genealogía de VIN',
        sections: [
          { id: 'gen', heading: 'Componentes', text: 'VSLCXXWPDC9A04127: carrocería de la secuencia SEC-4388, perfil de puerta trasera del lote PS-2609-044 y montaje PRD-2609-04.' },
          { id: 'exp', heading: 'Control final y expedición', text: 'Control final el 07/09/2026; expedido a Autolevante (Murcia) el 08/09/2026 con el albarán 90077412.' }
        ]
      },
      'GAR-RCL': {
        type: 'record', kind: 'Reclamaciones', code: 'Reclamaciones 12 meses', title: 'Reclamaciones de cliente · últimos 12 meses', system: 'Sistema de garantía',
        org: 'Sistema de garantía · casos de cliente',
        sections: [
          { id: 'res', heading: 'Resumen', text: '6 reclamaciones de cliente con G8D en los últimos 12 meses en la muestra de Calidad de cliente: 5 cerradas con verificación de eficacia; 1 abierta (entrada de agua en una Meridia de Autolevante, Murcia).' },
          { id: 'sel', heading: 'Sellado de carrocería', text: 'Reclamaciones por sellado de carrocería en los últimos 12 meses: 2 cerradas (cordón de sellado fuera de posición y perfil de puerta delantera mal posicionado), más 1 abierta.' }
        ]
      }
    },
    questions: [
      {
        id: 'A1', ref: 'MQ-14 1.1', sec: 'A', topic: 'Certificaciones del sistema de gestión', conf: 'alta',
        qEs: 'Indique las certificaciones de sistema de gestión vigentes (IATF 16949, ISO 14001 u otras) de la planta, con alcance y fecha de caducidad.',
        es: 'La Planta de Vallmora está certificada en IATF 16949:2016 para la estampación, la carrocería, la pintura, el montaje de vehículos y la fabricación de motores [1]; el certificado es válido hasta el 19/05/2027 y la auditoría de vigilancia del 12/05/2026 se superó sin no conformidades mayores [2]. El sistema ambiental está certificado en ISO 14001:2015, también con validez hasta el 19/05/2027 [3]. Se adjuntan copias de ambos certificados.',
        cites: [
          { src: 'CERT-IATF', q: 'Estampación, carrocería, pintura, montaje de vehículos y fabricación de motores en la Planta de Vallmora (Valencia).' },
          { src: 'CERT-IATF', q: 'válido hasta el 19/05/2027. Auditoría de vigilancia del 12/05/2026 superada sin no conformidades mayores.' },
          { src: 'CERT-14001', q: 'Emitido el 20/05/2024; válido hasta el 19/05/2027.' }
        ]
      },
      {
        id: 'A2', ref: 'MQ-14 1.2', sec: 'A', topic: 'Herramientas básicas y requisitos específicos de Levante', conf: 'media',
        qEs: '¿Aplica las herramientas básicas (APQP, AMFE, plan de control, MSA, SPC, PPAP) y los requisitos específicos de cliente de Levante? ¿Cómo se mantienen actualizados?',
        es: 'Sí. Para vehículos y piezas nuevos o modificados aplicamos APQP, AMFE de diseño y de proceso, plan de control, MSA, SPC y PPAP según el manual AIAG [1]. Los requisitos específicos de Levante se incorporan al sistema como CSR [2] y se registran en SAP S/4HANA, con revisión en cada lanzamiento y en cada cambio de revisión del cliente [3].',
        cites: [
          { src: 'MAN-CAL-001', q: 'se aplican APQP, AMFE de diseño y de proceso, plan de control, MSA, SPC y PPAP según el manual AIAG' },
          { src: 'MAN-CAL-001', q: 'Los requisitos específicos de Levante se incorporan al sistema como requisitos específicos del cliente (CSR)' },
          { src: 'MAN-CAL-001', q: 'Los CSR de Levante se registran en SAP S/4HANA y se revisan en cada lanzamiento y en cada cambio de revisión del cliente' }
        ],
        gap: 'El cliente pregunta cómo se verifica que cada CSR se cumple en cada taller y no hay una matriz de cumplimiento de CSR en las fuentes indexadas. Confírmalo con Calidad antes de enviar.'
      },
      {
        id: 'A3', ref: 'MQ-14 1.3', sec: 'A', topic: 'Auditorías internas y por capas', conf: 'alta',
        qEs: 'Describa su programa de auditorías internas y de proceso por capas. ¿Cuántas auditorías y no conformidades tuvo el último año?',
        es: 'El programa anual cubre todos los procesos del sistema; cada taller recibe al menos una auditoría de proceso al año y auditorías por capas semanales a pie de línea (Gemba), con cuestionario basado en VDA 6.3 [1]; los auditores están cualificados y no auditan su propio trabajo [2]. En 2025 se hicieron 16 auditorías internas y 6 de cliente o certificación, con 11 no conformidades menores, todas cerradas en plazo, y ninguna mayor [3].',
        cites: [
          { src: 'PR-CAL-012', q: 'cada taller recibe al menos una auditoría de proceso al año y auditorías por capas semanales a pie de línea (Gemba), con cuestionario basado en VDA 6.3' },
          { src: 'PR-CAL-012', q: 'Los auditores internos están cualificados y no auditan su propio trabajo.' },
          { src: 'INF-RD-2025', q: 'En 2025 se realizaron 16 auditorías internas (sistema, proceso y producto) y 6 auditorías de cliente o certificación, con 11 no conformidades menores, todas cerradas dentro de plazo, y ninguna mayor.' }
        ]
      },
      {
        id: 'B1', ref: 'MQ-14 2.1', sec: 'B', topic: 'Homologación de piezas nuevas (PPAP)', conf: 'alta',
        qEs: '¿Cómo se aprueban las piezas nuevas de proveedores Tier 1 y Tier 2? Indique el criterio de capacidad inicial y un ejemplo reciente de PPAP aprobado.',
        es: 'Ninguna pieza nueva o modificada de un proveedor Tier 1 o Tier 2 se utiliza en serie sin PPAP aprobado y evaluación del proceso por Calidad de proveedores (STA) [1]. El criterio de capacidad es un Ppk de al menos 1,67 en la presentación y un Cpk de al menos 1,33 en serie [2]. Ejemplo reciente: el PPAP nivel 3 del perfil de sellado PS-RD-4410 se presentó el 20/04/2026 y se aprobó el 14/05/2026 [3], con un R&R del calibre de labio del 7,9 % [4] y un Cpk inicial de 1,74 [5].',
        cites: [
          { src: 'PR-STA-001', q: 'Ninguna pieza nueva o modificada de un proveedor Tier 1 o Tier 2 se utiliza en serie sin PPAP aprobado y evaluación del proceso por el equipo de Calidad de proveedores (STA).' },
          { src: 'PR-STA-001', q: 'Ppk de al menos 1,67 en la presentación y Cpk de al menos 1,33 en serie' },
          { src: 'PLM-PPAP', q: 'PPAP nivel 3 del perfil PS-RD-4410 presentado por Perfiles y Juntas del Mediterráneo el 20/04/2026; aprobado por Calidad de proveedores el 14/05/2026.' },
          { src: 'PLM-PPAP', q: 'Estudio R&R del calibre de labio: 7,9 %' },
          { src: 'PLM-PPAP', q: 'Capacidad inicial: Cpk 1,74 en el perfil del labio' }
        ]
      },
      {
        id: 'B2', ref: 'MQ-14 2.2', sec: 'B', topic: 'Auditoría y asistencia técnica a proveedores (STA)', conf: 'alta',
        qEs: '¿Cómo audita los procesos de sus proveedores en el parque industrial y cómo gestiona una desviación en recepción?',
        es: 'El equipo STA audita los procesos de los proveedores Tier 1 y Tier 2 del parque industrial y de su entorno con operación Just In Time, con al menos una auditoría de proceso al año por proveedor [1]. Ante una desviación en recepción se aplica contención inmediata en la planta y en el proveedor [2], y un lote con más del 1 % de piezas desechadas en la inspección se bloquea en SAP QM hasta decidir su destino [3].',
        cites: [
          { src: 'PR-STA-003', q: 'El equipo STA audita los procesos de los proveedores Tier 1 y Tier 2 del parque industrial y de su entorno con operación Just In Time, con al menos una auditoría de proceso al año por proveedor.' },
          { src: 'PR-STA-003', q: 'Ante una desviación en recepción se aplica contención inmediata en la planta y en el proveedor' },
          { src: 'PR-STA-003', q: 'un lote con más del 1 % de piezas desechadas en la inspección se bloquea en SAP QM hasta decidir su destino' }
        ],
        note: {
          tone: 'warn', icon: 'link', title: 'Lote de perfiles en recepción · desecho del 2,7 %',
          text: 'El lote [[lot:PS-2609-044]] de perfiles de sellado tuvo un 2,7 % de desecho en la inspección del 03/09/2026 y se liberó el resto a almacén sin bloquear el lote. Es justo lo que describe el apartado 5 de PR-STA-003, así que conviene revisar con Calidad de proveedores si esta respuesta es coherente con lo ocurrido.',
          go: 'retirada', goLabel: 'Hacer un simulacro del lote'
        }
      },
      {
        id: 'B3', ref: 'MQ-14 2.3', sec: 'B', topic: 'Cambios de proveedor y de proceso', conf: 'alta',
        qEs: '¿Notifica a Levante los cambios de proceso, lugar de fabricación o proveedor de componentes con características especiales antes de implantarlos? ¿Cómo se gestionan?',
        es: 'Sí. Los cambios de proceso, de lugar de fabricación o de proveedor de un componente con característica especial se notifican a Levante antes de implantarse y no se utilizan en serie hasta la aprobación del PPAP correspondiente [1]. Cada cambio se gestiona como orden de cambio en PLM, con análisis de impacto en el AMFE de proceso y el plan de control [2].',
        cites: [
          { src: 'PR-ING-007', q: 'Los cambios de proceso, de lugar de fabricación o de proveedor de un componente con característica especial se notifican a Levante antes de implantarse y no se utilizan en serie hasta la aprobación del PPAP correspondiente.' },
          { src: 'PR-ING-007', q: 'Cada cambio se gestiona como orden de cambio en PLM, con análisis de impacto en el AMFE de proceso y el plan de control.' }
        ]
      },
      {
        id: 'C1', ref: 'MQ-14 3.1', sec: 'C', topic: 'Soldadura y calidad predictiva (Atalaya)', conf: 'alta',
        qEs: '¿Cómo controla en proceso la soldadura de carrocerías y cómo anticipa los fallos antes de que afecten a la estructura?',
        es: 'Cada punto de soldadura se monitoriza en tiempo real (corriente, presión y tiempo) desde una única fuente de datos [1]. Atalaya integra datos de más de 550 fuentes y los analiza con algoritmos predictivos [2]; hoy ha monitorizado 41.206 puntos en la línea de laterales [3] y ha detectado una deriva de corriente en el robot SOL-LT-14, con riesgo de fallo a 24 h de 0,78 y cambio de electrodos propuesto [4].',
        cites: [
          { src: 'ATALAYA-SOL', q: 'Corriente, presión y tiempo de cada punto de soldadura monitorizados desde una única fuente de datos' },
          { src: 'ATALAYA-SOL', q: 'Atalaya integra datos de más de 550 fuentes (sensores, autómatas, mantenimiento, parámetros de máquina y registros de inspección) y los analiza con algoritmos predictivos.' },
          { src: 'ATALAYA-SOL', q: '41.206 puntos soldados monitorizados hoy en la línea de laterales' },
          { src: 'ATALAYA-SOL', q: 'SOL-LT-14: riesgo de fallo a 24 h de 0,78 por deriva de la corriente; cambio de electrodos propuesto' }
        ]
      },
      {
        id: 'C2', ref: 'MQ-14 3.2', sec: 'C', topic: 'Pintura: visión artificial y SPC', conf: 'alta',
        qEs: '¿Cómo controla la calidad del acabado de pintura? Indique los límites de proceso, la reacción ante desviaciones y la capacidad de las características especiales.',
        es: 'Cada carrocería se inspecciona con visión artificial al 100 % en busca de motas, descuelgues y variaciones de espesor y tonalidad, con revisión manual de 1 de cada 10 [1]. Más del 4,0 % de carrocerías con motas durante 30 min obliga a retener e inspeccionar al 100 % lo pintado, y por encima del 7,0 % se detiene la entrada a la cabina [2]. El espesor de película de imprimación tiene un Cpk de 1,82 [3] y un punto fuera de límites supone parada, contención del lote y aviso a Calidad [4].',
        cites: [
          { src: 'PR-PIN-012', q: 'Cada carrocería se inspecciona con visión artificial al 100 % en busca de motas, descuelgues y variaciones de espesor y tonalidad, con revisión manual de 1 de cada 10.' },
          { src: 'PR-PIN-012', q: 'Más del 4,0 % de carrocerías con motas durante 30 min obliga a retener e inspeccionar al 100 % lo pintado; por encima del 7,0 % se detiene la entrada a la cabina.' },
          { src: 'MES-SPC', q: 'Espesor de película de imprimación (SC) · Cpk 1,82 en las últimas 125 carrocerías' },
          { src: 'MES-SPC', q: 'Punto fuera de límites de control: parada, contención del lote y aviso a Calidad en el MES.' }
        ],
        note: {
          tone: 'warn', icon: 'eye', title: 'Alarma de hoy en la cabina de acabado CP-ACB-2',
          text: 'Desde las 03:40 la cabina CP-ACB-2 supera el 4,0 % de carrocerías con motas (9,8 % a las 05:52) y en esa ventana se pintaron 38 carrocerías de la secuencia [[lot:SEC-4412]]. La respuesta describe el sistema de control, no el caso de hoy.',
          outcome: 'alarma', with: { approved: 'En la alarma: {label}.', any: 'En la alarma se ha rechazado la propuesta del agente.' },
          without: 'La decisión sobre esas carrocerías se toma en la escena de la alarma.',
          go: 'alarma', goLabel: 'Abrir la alarma'
        }
      },
      {
        id: 'C3', ref: 'MQ-14 3.3', sec: 'C', topic: 'Metrología y análisis del sistema de medición', conf: 'alta',
        qEs: '¿Cómo garantiza la calibración de los equipos de medición, incluidas las CMM y los escáneres 3D, y qué criterio aplica en los estudios R&R?',
        es: 'Los equipos de medición, incluidas las CMM y los escáneres láser 3D, se calibran en laboratorios acreditados por ENAC según ISO/IEC 17025 con trazabilidad a patrones nacionales [1]. Hoy hay 1.186 equipos en el plan [2], 1.179 con calibración en vigor [3] y 7 vencidos, bloqueados y retirados de uso [4]. Un equipo vencido o fuera de tolerancia se bloquea y se evalúa el producto medido desde la última calibración correcta [5]. En los R&R aceptamos hasta el 10 %; entre el 10 % y el 30 % solo con aprobación de Calidad [6].',
        cites: [
          { src: 'PR-CAL-015', q: 'se calibran en laboratorios acreditados por ENAC según ISO/IEC 17025, con trazabilidad a patrones nacionales' },
          { src: 'GMAO-CAL', q: '1.186 equipos en el plan de calibración' },
          { src: 'GMAO-CAL', q: '1.179 con calibración en vigor' },
          { src: 'GMAO-CAL', q: '7 vencidos, bloqueados y retirados de uso hasta su calibración' },
          { src: 'PR-CAL-015', q: 'Un equipo vencido o fuera de tolerancia se bloquea en el GMAO y se evalúa el producto medido desde la última calibración correcta.' },
          { src: 'PR-CAL-015', q: 'Criterio de R&R: hasta el 10 % aceptable; del 10 % al 30 %, aceptable condicionado a la aprobación de Calidad' }
        ]
      },
      {
        id: 'D1', ref: 'MQ-14 4.1', sec: 'D', topic: 'Trazabilidad por VIN', conf: 'media',
        qEs: '¿Pueden trazar cada vehículo por VIN hasta los lotes de sus componentes y, en sentido inverso, de un lote de componente a los vehículos y destinos afectados? Indique el tiempo objetivo y el resultado del último simulacro.',
        es: 'Sí. Cada vehículo queda vinculado en SAP S/4HANA a los lotes de sus componentes; por ejemplo, el VSLCXXWPDC9A04127 lleva la carrocería de la secuencia SEC-4388, el perfil de puerta trasera del lote PS-2609-044 y el montaje PRD-2609-04 [1], y se expidió a Autolevante (Murcia) el 08/09/2026 con el albarán 90077412 [2]. En sentido inverso, el alcance de una campaña se determina por VIN desde la genealogía de SAP y del MES, con el objetivo de identificar todos los vehículos y destinos afectados en 4 h [3].',
        cites: [
          { src: 'SAP-VIN', q: 'VSLCXXWPDC9A04127: carrocería de la secuencia SEC-4388, perfil de puerta trasera del lote PS-2609-044 y montaje PRD-2609-04.' },
          { src: 'SAP-VIN', q: 'Control final el 07/09/2026; expedido a Autolevante (Murcia) el 08/09/2026 con el albarán 90077412.' },
          { src: 'PR-POS-005', q: 'Objetivo: identificar todos los vehículos y destinos afectados en 4 h.' }
        ],
        gap: 'La fecha y el resultado del último simulacro de campaña de servicio no están en las fuentes indexadas.',
        gapGo: 'retirada', gapGoLabel: 'Hacer un simulacro ahora', gapOutcome: 'retirada',
        gapOutcomeText: 'En esta sesión ya hay un simulacro: {label}. Añádelo a la respuesta si procede.'
      },
      {
        id: 'D2', ref: 'MQ-14 4.2', sec: 'D', topic: 'No conformidades y G8D', conf: 'alta',
        qEs: 'Describa el tratamiento de no conformidades y reclamaciones: plazos de respuesta, método de análisis de causa raíz y verificación de eficacia. ¿Cuántas reclamaciones de sellado de carrocería tuvo en los últimos 12 meses?',
        es: 'Toda no conformidad se registra en SAP S/4HANA (QM), con contención inmediata del producto sospechoso y decisión de destino por Calidad [1]. Ante una reclamación hacemos acuse en 24 h, acción provisional de contención (D3) en 48 h e informe G8D completo en 10 días laborables, salvo otro plazo pactado [2]. La causa raíz se analiza con 5 porqués e Ishikawa, separando ocurrencia y escape, y la eficacia se verifica a los 90 días [3]. En los últimos 12 meses hemos tenido 2 reclamaciones de sellado de carrocería cerradas, más 1 abierta [4].',
        cites: [
          { src: 'PR-CAL-004', q: 'Toda no conformidad se registra en SAP S/4HANA (QM), con contención inmediata del producto sospechoso y decisión de destino por Calidad.' },
          { src: 'PR-CAL-008', q: 'Acuse de recibo al cliente en 24 h, acción provisional de contención (D3) en 48 h e informe G8D completo en 10 días laborables' },
          { src: 'PR-CAL-008', q: 'La causa raíz se analiza con 5 porqués e Ishikawa, separando causa de ocurrencia y de escape, y se verifica la eficacia de las acciones a los 90 días.' },
          { src: 'GAR-RCL', q: 'Reclamaciones por sellado de carrocería en los últimos 12 meses: 2 cerradas (cordón de sellado fuera de posición y perfil de puerta delantera mal posicionado), más 1 abierta.' }
        ],
        note: {
          tone: 'warn', icon: 'link', title: 'Reclamación abierta {rec_code} · componente común',
          text: 'Calidad de cliente tiene abierta una reclamación por entrada de agua en la Meridia VSLCXXWPDC9A04127; el perfil de la puerta trasera es del lote [[lot:PS-2609-044]] de Perfiles y Juntas del Mediterráneo, que también va montado en 1.370 vehículos. Revisad que esta respuesta sea coherente con el informe G8D antes de enviarla.',
          outcome: 'reclamacion', tone_done: 'brand', with: { any: 'Estado de la reclamación: {label}.' },
          go: 'reclamacion', goLabel: 'Abrir la reclamación'
        }
      },
      {
        id: 'D3', ref: 'MQ-14 4.3', sec: 'D', topic: 'Auditoría de autómatas y gestión de cambios', conf: 'alta',
        qEs: '¿Cómo detecta cambios no autorizados en la configuración de los autómatas y cómo gestiona los cambios de consigna o de programa en las máquinas de proceso?',
        es: 'La configuración de cada autómata programable (PLC) se compara de forma continua con la copia aprobada para detectar cambios no autorizados o desviaciones [1], y todo cambio de consigna, parámetro o programa de un PLC requiere una orden de cambio aprobada antes de implantarse [2]. En los puestos de montaje con control de par, el avance se bloquea al 100 % si el tornillo no cumple par y ángulo [3].',
        cites: [
          { src: 'PR-AUT-007', q: 'La configuración de cada autómata programable (PLC) se compara de forma continua con la copia aprobada para detectar cambios no autorizados o desviaciones.' },
          { src: 'PR-AUT-007', q: 'Todo cambio de consigna, parámetro o programa de un PLC requiere una orden de cambio aprobada antes de implantarse.' },
          { src: 'MES-SPC', q: 'Par y ángulo de la fijación del subchasis (CC) · control al 100 % con bloqueo del avance si no cumple' }
        ],
        note: {
          tone: 'warn', icon: 'cpu', title: 'Desviación de PLC detectada hoy · puesto 42',
          text: 'La auditoría continua ha detectado una consigna de par distinta de la aprobada en el atornillador del puesto 42 (72 N·m en lugar de 85 N·m), sin orden de cambio asociada. Se trata en la escena de auditoría del autómata.',
          go: 'plc', goLabel: 'Abrir la auditoría del PLC'
        }
      },
      {
        id: 'E1', ref: 'MQ-14 5.1', sec: 'E', topic: 'Continuidad del suministro JIT', conf: 'none',
        qEs: '¿Dispone de un plan de continuidad que cubra la parada de una línea, la pérdida de un proveedor único Just In Time y la caída de los sistemas de planta? Indique el plazo de recuperación comprometido y la fecha de la última prueba.',
        flag: {
          reason: 'Ninguno de los {doc_count} documentos indexados describe un plan de continuidad ni un análisis de impacto (BIA).',
          partial: [
            { src: 'PR-STA-003', q: 'El equipo STA audita los procesos de los proveedores Tier 1 y Tier 2 del parque industrial y de su entorno con operación Just In Time, con al menos una auditoría de proceso al año por proveedor.', why: 'Cubre la vigilancia de los proveedores; no es un plan de continuidad ni fija un plazo de recuperación.' }
          ],
          missing: ['Plan de continuidad y análisis de impacto (BIA)', 'Fuentes alternativas de componentes críticos con suministro JIT', 'Plazo de recuperación (RTO) comprometido para la línea de montaje', 'Fecha y resultado de la última prueba del plan']
        }
      },
      {
        id: 'E2', ref: 'MQ-14 5.2', sec: 'E', topic: 'Huella de carbono y energía', conf: 'none',
        qEs: 'Indique sus emisiones de gases de efecto invernadero de alcance 1, 2 y 3, la huella de carbono de los vehículos fabricados y sus objetivos de reducción.',
        flag: {
          reason: 'Solo hay evidencia indirecta: el informe de revisión por la dirección indica que la huella de carbono de producto no se ha calculado y ningún documento recoge un inventario de emisiones.',
          partial: [
            { src: 'INF-RD-2025', q: 'Consumo eléctrico 2025: 118 GWh, el 41 % de origen renovable con garantía de origen.', why: 'Es un dato de energía, no un inventario de emisiones de alcance 1, 2 y 3.' },
            { src: 'CERT-14001', q: 'Fabricación de vehículos y motores en la Planta de Vallmora.', why: 'ISO 14001 no exige calcular la huella de carbono.' }
          ],
          missing: ['Inventario de emisiones de alcance 1, 2 y 3 (GHG Protocol)', 'Huella de carbono por vehículo fabricado (ISO 14067)', 'Objetivos de reducción y su validación (por ejemplo, SBTi)']
        }
      },
      {
        id: 'E3', ref: 'MQ-14 5.3', sec: 'E', topic: 'Ciberseguridad de planta (OT) y TISAX', conf: 'none',
        qEs: '¿Dispone de una evaluación TISAX vigente? Indique el nivel de evaluación, la etiqueta y cómo protege los autómatas, los robots y los datos de planta frente a accesos no autorizados.',
        flag: {
          reason: 'Ninguno de los {doc_count} documentos indexados trata la seguridad de la información ni una evaluación TISAX.',
          context: 'Levante Europa intercambia datos de producto y de calidad con la planta, por eso lo pregunta. Agentic Platform no supone que exista una evaluación ni describe medidas que no estén documentadas.',
          partial: [],
          missing: ['Evaluación TISAX: nivel (AL2 o AL3), etiqueta y fecha de caducidad', 'Política de seguridad de la información y de ciberseguridad industrial (IEC 62443)', 'Medidas de protección de autómatas, robots y datos de planta']
        }
      }
    ]
  }
});
