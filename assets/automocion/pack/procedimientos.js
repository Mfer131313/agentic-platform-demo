/* Levante Motor Valencia · consulta de procedimientos con citas. Documentos ficticios, coherentes con las demás escenas de la consola. */
agenticPack('automocion', {
  procedimientos: {
    section: 'Calidad',
    nav: 'Procedimientos',
    title: 'Preguntar a los procedimientos',
    agent: 'Procedimientos',
    system: 'PLM',
    source: 'PLM · documentos controlados del sistema de gestión',
    indexed_at: '2026-09-29T06:00',
    doc_org: 'Levante Motor Valencia · Sistema de gestión',
    ui: {
      page_title: 'Consulta de procedimientos de planta',
      intro_title: 'Pregunta sobre los procedimientos de la planta de Vallmora',
      intro_text: 'Pintura, calidad, proveedores, automatización y posventa. Cada frase de la respuesta cita el documento y el apartado de donde sale. Si ningún documento indexado lo recoge, la consulta lo indica y no responde.',
      placeholder: 'Escribe una pregunta sobre los procedimientos de la planta',
      context_title: 'Aplicado a la planta de Vallmora hoy',
      permission: 'Calidad y Producción · Vallmora',
      asker_initials: 'TC',
      asker_role: 'Técnico de Calidad de turno',
      route_to: 'Ingeniero de Calidad'
    },
    report: { title: 'Consulta de procedimientos de planta', code_prefix: 'CON-PROC', filename: 'consulta-procedimientos', scope_label: 'Planta', scope: 'Vallmora (Valencia)' },
    presenter: {
      say: [
        'Consulta de los procedimientos de la planta: la respuesta sale solo de los documentos controlados en PLM, y cada frase lleva su cita al documento y al apartado.',
        'Hay seis documentos indexados: vigilancia de la suciedad en pintura, metodología G8D, contención de proveedor (STA), auditoría de autómatas, no conformidades y campañas de servicio. Aquí son sintéticos; en el piloto, los suyos vigentes.'
      ],
      say_empty: 'Sirve en auditorías de cliente e IATF 16949, para formar a operadores y técnicos nuevos y para contestar a Levante con la referencia exacta.',
      say_answered: 'Al pulsar una cita se abre el documento con el pasaje exacto resaltado. Y la respuesta se cruza con lo que pasa hoy en planta: la suciedad de CP-ACB-2, la entrada de agua de la Meridia o el PLC del puesto 42.',
      say_none: 'Cuando no hay fuente lo dice y no inventa: ni respuesta ni cita. Si el tema está en un documento que no está indexado, lo nombra (PR-COM-002) y permite derivar la pregunta a Calidad.',
      next_empty: 'Pulsar «¿Qué hay que hacer si la suciedad en acabado de una cabina supera el 4,0 %?» y después la cita 1 para ver el pasaje resaltado.',
      next_answered: 'Escribir una pregunta sin fuente, por ejemplo «¿Cada cuánto se calibran los calibres de labio?», y pulsar «Preguntar».',
      next_done: 'Pasar a la siguiente escena con la flecha derecha.'
    },

    docs: [
      {
        code: 'PR-PIN-012',
        title: 'Vigilancia de la suciedad en acabado con visión artificial',
        short: 'Suciedad en pintura',
        type: 'Procedimiento',
        version: '3',
        date: '2026-02-16',
        owner: 'Producción de Pintura',
        summary: 'Más del 4,0 % de carrocerías con motas durante más de 30 min (parada de la entrada a la cabina por encima del 7,0 %): retención en SAP QM de las carrocerías pintadas en la ventana, inspección al 100 %, OT en el GMAO y cambio del filtro de techo.',
        sections: [
          { id: '1', heading: '1. Objeto y alcance', text: [
            'Detectar a tiempo la suciedad en el acabado de las cabinas de pintura de la planta de Vallmora mediante la visión artificial, para evitar que carrocerías con defectos lleguen a montaje.',
            'Aplica a las cabinas de acabado CP-ACB-1 y CP-ACB-2 y a la cabina de imprimación CP-IMP-1, con túneles de visión artificial VIS-PIN-01 a VIS-PIN-03.'
          ] },
          { id: '2', heading: '2. Definiciones', list: [
            'Tasa de suciedad: porcentaje de carrocerías inspeccionadas con motas, descuelgues o defectos de espesor o tonalidad en una ventana de 5 min.',
            'Línea base: tasa media de la cabina en las cuatro semanas posteriores a su último cambio de filtro de techo.',
            'Ventana de exposición: periodo desde que la tasa supera el 4,0 % hasta que la cabina deja de recibir carrocerías.',
            'Presión diferencial: caída de presión en el filtro de techo; el mínimo de proceso es de 180 Pa.'
          ] },
          { id: '3', heading: '3. Responsabilidades', list: [
            'Jefe de Producción de Pintura: valora la alarma, decide la parada de la cabina y aprueba la retención.',
            'Técnico de Calidad de turno: retiene en SAP QM las carrocerías pintadas en la ventana de exposición y lanza su inspección al 100 %.',
            'Responsable de Mantenimiento y Automatización: abre la orden de trabajo en el GMAO y cambia el filtro.',
            'Secuenciación JIT: reasigna las secuencias de pintura de la cabina parada a otra con capacidad y color compatibles.',
            'Operador de la cabina: no rearma la cabina tras una parada sin autorización de Mantenimiento.'
          ] },
          { id: '4', heading: '4. Criterios de actuación', text: [
            'Tasa entre el 4,0 % y el 7,0 % mantenida durante más de 30 min seguidos: se retienen e inspeccionan al 100 % las carrocerías pintadas en la ventana de exposición y se avisa a Mantenimiento por Microsoft Teams.',
            'Tasa por encima del 7,0 %: se detiene la entrada de carrocerías a la cabina de inmediato, sin esperar a los 30 min.',
            'Presión diferencial del filtro de techo por debajo de 180 Pa durante más de 30 min: cambio de filtro en la siguiente parada, aunque la tasa siga en rango.',
            'Un aumento de más del 50 % sobre la línea base en una semana se trata como aviso aunque no llegue al 4,0 %.'
          ] },
          { id: '5', heading: '5. Carrocerías pintadas en la ventana', text: [
            'Todas las carrocerías pintadas en la ventana de exposición se retienen en SAP QM como no conformidad potencial según PR-CAL-004, aunque la inspección por visión haya sido correcta.',
            'Esas carrocerías pasan inspección al 100 % en la estación IN-2: motas por zona, espesor de laca y brillo.',
            'Con 5 motas o menos en zona A se repasa en línea; entre 6 y 11 se pule; con 12 o más va a repintado.',
            'Solo Calidad libera las carrocerías retenidas.'
          ] },
          { id: '6', heading: '6. Registro y comunicación', list: [
            'La visión artificial registra una lectura por minuto y abre la alarma con inicio, pico, fin y minutos por encima del límite.',
            'La orden de trabajo en el GMAO recoge la causa, el filtro sustituido y la presión diferencial tras la intervención.',
            'La retención se registra en SAP QM con la referencia de la alarma y la secuencia.',
            'Las alarmas repetidas en una misma cabina se analizan en la revisión mensual de fiabilidad.'
          ] },
          { id: '7', heading: '7. Referencias', refs: true, list: [
            'PR-CAL-004 · Gestión de no conformidades y retención de producto.',
            'PR-CAL-008 · Metodología Global 8D (G8D).',
            'IT-PIN-018 · Cambio del filtro de techo de las cabinas de pintura.'
          ] }
        ]
      },
      {
        code: 'PR-CAL-008',
        title: 'Metodología Global 8D (G8D)',
        short: 'Metodología G8D',
        type: 'Procedimiento',
        version: '6',
        date: '2025-09-15',
        owner: 'Calidad',
        summary: 'Acuse al cliente en 24 h, contención (D3) en 48 h e informe G8D completo en 10 días laborables; causa de ocurrencia y de escape; eficacia verificada a los 90 días.',
        sections: [
          { id: '1', heading: '1. Objeto', text: [
            'Resolver de forma estructurada y permanente los defectos graves de línea, las reclamaciones de cliente y los fallos de proveedor con la metodología Global 8D (G8D).'
          ] },
          { id: '2', heading: '2. Disciplinas', list: [
            'D0 · Respuesta de emergencia (ERA): evaluación del síntoma y protección inmediata del cliente antes de abrir el informe.',
            'D1 · Equipo multidisciplinar con conocimiento del proceso y autoridad para ejecutar cambios.',
            'D2 · Descripción del problema con 5W2H y análisis Es / No Es.',
            'D3 · Acción provisional de contención (ICA): inspección al 100 %, cuarentena de lotes y otras barreras temporales.',
            'D4 · Causa raíz y punto de escape con 5 porqués e Ishikawa.',
            'D5 y D6 · Acciones correctivas permanentes (PCA), validación estadística e implantación.',
            'D7 · Prevención de la recurrencia: AMFE, plan de control y réplica en otras líneas.',
            'D8 · Cierre y reconocimiento tras verificar la eficacia.'
          ] },
          { id: '3', heading: '3. Plazos', text: [
            'Acuse de recibo al cliente en 24 h, acción provisional de contención (D3) en 48 h e informe G8D completo en 10 días laborables, salvo plazo distinto pactado con el cliente.',
            'Las disciplinas D6 a D8 se siguen después del envío del informe y la eficacia se verifica a los 90 días.'
          ] },
          { id: '4', heading: '4. Causa raíz', text: [
            'Se identifican siempre dos causas: la de ocurrencia (por qué falló el proceso) y la de escape (por qué los controles existentes no lo detectaron).',
            'La causa se verifica con datos antes de dar el G8D por válido; una hipótesis no se comunica al cliente como causa confirmada.'
          ] },
          { id: '5', heading: '5. Responsabilidades', list: [
            'Ingeniero de Calidad: lidera el G8D y aprueba la respuesta al cliente.',
            'Técnico de Calidad de turno: investiga y mantiene la contención.',
            'Calidad de proveedores (STA): lidera D4 y D5 cuando la causa está en un proveedor.',
            'Calidad de cliente: contacto con el cliente y con el concesionario.'
          ] },
          { id: '6', heading: '6. Cierre', text: [
            'El G8D se cierra cuando la verificación de eficacia no muestra recurrencia durante 90 días y se han actualizado el AMFE y el plan de control.'
          ] }
        ]
      },
      {
        code: 'PR-STA-003',
        title: 'Contención de proveedor y asistencia técnica (STA)',
        short: 'Contención de proveedor',
        type: 'Procedimiento',
        version: '4',
        date: '2025-10-08',
        owner: 'Calidad de proveedores (STA)',
        summary: 'Auditoría anual de proceso a los proveedores Tier 1 y Tier 2; un lote con más del 1 % de piezas desechadas en recepción se bloquea en SAP QM y el proveedor entrega un G8D.',
        sections: [
          { id: '1', heading: '1. Objeto', text: [
            'Asegurar la calidad de las piezas de los proveedores Tier 1 y Tier 2 del parque industrial de Vallmora y de su entorno, que suministran con operación Just In Time.'
          ] },
          { id: '2', heading: '2. Definiciones', list: [
            'Desecho en recepción: porcentaje de piezas rechazadas en la inspección de recepción por muestreo ISO 2859-1.',
            'Contención en planta: retención del stock del lote en SAP QM.',
            'Contención en proveedor: inspección al 100 % y bloqueo de la colada en el proveedor.'
          ] },
          { id: '3', heading: '3. Auditoría de procesos de proveedor', text: [
            'El equipo STA audita los procesos de los proveedores Tier 1 y Tier 2 del parque industrial y de su entorno con operación Just In Time, con al menos una auditoría de proceso al año por proveedor.'
          ] },
          { id: '4', heading: '4. Responsabilidades', list: [
            'Calidad de proveedores (STA): decide la contención, audita al proveedor y exige el G8D.',
            'Calidad de recepción: inspecciona y registra el desecho de cada lote.',
            'Compras: gestiona la reclamación comercial.'
          ] },
          { id: '5', heading: '5. Desviación en recepción', text: [
            'Ante una desviación en recepción se aplica contención inmediata en la planta y en el proveedor; un lote con más del 1 % de piezas desechadas en la inspección se bloquea en SAP QM hasta decidir su destino.',
            'El proveedor entrega el G8D: D3 en 24 h y D4 y D5 en 10 días laborables.'
          ] },
          { id: '6', heading: '6. Referencias', refs: true, list: [
            'PR-CAL-008 · Metodología Global 8D (G8D).',
            'PR-STA-001 · Homologación de piezas nuevas (PPAP).'
          ] }
        ]
      },
      {
        code: 'PR-AUT-007',
        title: 'Auditoría continua de autómatas y gestión de cambios',
        short: 'Auditoría de autómatas',
        type: 'Procedimiento',
        version: '2',
        date: '2026-03-23',
        owner: 'Mantenimiento y Automatización',
        summary: 'La configuración de cada PLC se compara de forma continua con la copia aprobada; todo cambio de consigna, parámetro o programa requiere una orden de cambio y una desviación sin ella se trata como no conformidad potencial.',
        sections: [
          { id: '1', heading: '1. Objeto', text: [
            'Detectar cambios no autorizados o desviaciones en la configuración de los autómatas programables (PLC) de las máquinas de proceso y proteger el producto fabricado.'
          ] },
          { id: '2', heading: '2. Definiciones', list: [
            'Copia aprobada: configuración de PLC validada y almacenada en el repositorio de autómatas.',
            'Desviación: diferencia entre la configuración en máquina y la copia aprobada.',
            'Orden de cambio: registro aprobado que autoriza un cambio de consigna, parámetro o programa.'
          ] },
          { id: '3', heading: '3. Auditoría continua', text: [
            'La configuración de cada autómata programable (PLC) se compara de forma continua con la copia aprobada para detectar cambios no autorizados o desviaciones.'
          ] },
          { id: '4', heading: '4. Responsabilidades', list: [
            'Responsable de Mantenimiento y Automatización: custodia las copias aprobadas y decide la restauración.',
            'Técnico de Calidad de turno: evalúa el producto fabricado desde el cambio.',
            'Ingeniería de proceso: aprueba las órdenes de cambio de parámetros de proceso.'
          ] },
          { id: '5', heading: '5. Orden de cambio', text: [
            'Todo cambio de consigna, parámetro o programa de un PLC requiere una orden de cambio aprobada antes de implantarse.'
          ] },
          { id: '6', heading: '6. Actuación ante una desviación', text: [
            'Una desviación sin orden de cambio asociada se trata como no conformidad potencial: se restaura la copia aprobada y se evalúa el producto fabricado desde el cambio.',
            'Si la desviación afecta a una característica crítica (par, soldadura o presión), los vehículos fabricados desde el cambio se retienen hasta su verificación.'
          ] }
        ]
      },
      {
        code: 'PR-CAL-004',
        title: 'No conformidades',
        short: 'No conformidades',
        type: 'Procedimiento',
        version: '8',
        date: '2025-04-07',
        owner: 'Calidad',
        summary: 'Toda no conformidad se registra en SAP QM con contención inmediata; las de seguridad son críticas y no admiten concesión; solo Calidad libera producto retenido.',
        sections: [
          { id: '1', heading: '1. Objeto', text: [
            'Registrar, contener y resolver las no conformidades de producto y de proceso de la planta de Vallmora.'
          ] },
          { id: '2', heading: '2. Clasificación', list: [
            'Crítica: afecta a la seguridad o a requisitos legales; no admite concesión.',
            'Mayor: afecta a la función o al ajuste del vehículo o incumple un requisito del cliente.',
            'Menor: desviación estética o documental sin efecto en la función.'
          ] },
          { id: '3', heading: '3. Responsabilidades', list: [
            'Técnico de Calidad de turno: registra la no conformidad y aplica la contención.',
            'Ingeniero de Calidad: decide el destino y lidera el G8D cuando corresponde.',
            'Producción: ejecuta el repaso, el repintado o la reparación decididos.'
          ] },
          { id: '4', heading: '4. Tratamiento', text: [
            'Toda no conformidad se registra en SAP S/4HANA (QM), con contención inmediata del producto sospechoso y decisión de destino por Calidad.',
            'Toda pieza de seguridad con no conformidad se trata como crítica.'
          ] },
          { id: '5', heading: '5. Concesiones', text: [
            'Las concesiones no se admiten en no conformidades críticas.',
            'Una concesión en una no conformidad mayor requiere la aprobación del Responsable de Calidad de planta y del cliente cuando afecta a sus requisitos.'
          ] },
          { id: '6', heading: '6. Liberación', text: [
            'Solo Calidad libera producto retenido, con registro de la decisión por número de bastidor o por lote.'
          ] }
        ]
      },
      {
        code: 'PR-POS-005',
        title: 'Campañas de servicio',
        short: 'Campañas de servicio',
        type: 'Procedimiento',
        version: '3',
        date: '2026-01-26',
        owner: 'Calidad de cliente',
        summary: 'Una campaña se calcula por trazabilidad del lote de componente al VIN y al concesionario, con lista completa en 4 h; aviso en 24 h si es de seguridad; cierre con el 95 % de los vehículos intervenidos.',
        sections: [
          { id: '1', heading: '1. Objeto', text: [
            'Definir cuándo y cómo se lanza una campaña de servicio sobre vehículos ya entregados o en tránsito cuando una causa común puede afectar a más de uno.'
          ] },
          { id: '2', heading: '2. Decisión', text: [
            'Propone la campaña el Ingeniero de Calidad a la vista de la investigación (PR-CAL-008); la aprueba el Responsable de Calidad de planta junto con Calidad de cliente.'
          ] },
          { id: '3', heading: '3. Alcance y plazo', text: [
            'El alcance se calcula por trazabilidad: lote del componente → lotes de producción → VIN → concesionarios y países.',
            'Objetivo: lista completa de vehículos afectados y de sus destinos en 4 h desde la aprobación de la campaña.',
            'El stock del lote de componente en almacén y en recambios se bloquea en SAP QM en el mismo plazo.'
          ] },
          { id: '4', heading: '4. Avisos', text: [
            'Campaña de seguridad: aviso a cada concesionario en 24 h por teléfono y por escrito.',
            'Campaña de fiabilidad: aviso por escrito en 5 días laborables.',
            'Si el vehículo está en tránsito, se retiene la entrega en destino hasta revisarlo.'
          ] },
          { id: '5', heading: '5. Autoridades', text: [
            'Si la campaña es de seguridad, el Ingeniero de Calidad informa a la autoridad de homologación según PR-COM-002 (Comunicación con autoridades de homologación y vigilancia del mercado).'
          ] },
          { id: '6', heading: '6. Cierre', text: [
            'La campaña se cierra cuando se ha intervenido al menos el 95 % de los vehículos.'
          ] }
        ]
      }
    ],

    unindexed: {
      'PR-COM-002': { title: 'Comunicación con autoridades de homologación y vigilancia del mercado', mentionedIn: { doc: 'PR-POS-005', sec: '5', quote: 'según PR-COM-002 (Comunicación con autoridades de homologación y vigilancia del mercado)' } }
    },

    suggested: ['suciedad', 'carrocerias', 'plazos-g8d', 'contencion', 'plc', 'campana'],

    intents: [
      {
        id: 'suciedad', icon: 'eye', topic: 'Pintura · actuación ante suciedad en acabado', scope: 'local',
        q: '¿Qué hay que hacer si la suciedad en acabado de una cabina supera el 4,0 %?',
        anchors: ['suciedad', 'motas', 'acabado', 'cabina', 'visión artificial', 'cabinas'],
        terms: ['supera', 'sube', 'alarma', 'parar', 'parada', 'actuar', 'hacer', 'límite', '4,0', 'pintura'],
        min: 3,
        blocks: [
          { t: 'Si la tasa se mantiene entre el 4,0 % y el 7,0 % durante más de 30 min seguidos, se retienen e inspeccionan al 100 % las carrocerías pintadas en la ventana de exposición y se avisa a Mantenimiento por Teams.', c: [['PR-PIN-012', 4, 'Tasa entre el 4,0 % y el 7,0 % mantenida durante más de 30 min seguidos: se retienen e inspeccionan al 100 % las carrocerías pintadas en la ventana de exposición']] },
          { t: 'Por encima del 7,0 % se detiene la entrada de carrocerías a la cabina de inmediato, sin esperar a los 30 min.', c: [['PR-PIN-012', 4, 'Tasa por encima del 7,0 %: se detiene la entrada de carrocerías a la cabina de inmediato, sin esperar a los 30 min.']] },
          { t: 'Todas las carrocerías pintadas en la ventana se retienen en SAP QM, aunque la inspección por visión haya sido correcta, y pasan inspección al 100 % en IN-2.', c: [['PR-PIN-012', 5, 'Todas las carrocerías pintadas en la ventana de exposición se retienen en SAP QM como no conformidad potencial según PR-CAL-004'], ['PR-PIN-012', 5, 'Esas carrocerías pasan inspección al 100 % en la estación IN-2']] },
          { t: 'El Jefe de Producción de Pintura decide la parada y aprueba la retención; Mantenimiento cambia el filtro y la Secuenciación JIT pasa las secuencias a otra cabina.', c: [['PR-PIN-012', 3, 'Jefe de Producción de Pintura: valora la alarma, decide la parada de la cabina y aprueba la retención.'], ['PR-PIN-012', 3, 'Secuenciación JIT: reasigna las secuencias de pintura de la cabina parada a otra con capacidad y color compatibles.']] }
        ],
        context: {
          systems: ['Visión artificial', 'GMAO', 'SAP S/4HANA'],
          text: 'Alarma de hoy en CP-ACB-2: 9,8 % de carrocerías con motas desde las 03:40, con pico del 11,4 % a las 05:36. Más de 80 min por encima del 7,0 %: por el apartado 4 corresponde detener la entrada de carrocerías a la cabina. En la ventana se pintaron 38 carrocerías de la secuencia SEC-4412, que quedan para retención e inspección al 100 %.',
          outcome: 'alarma',
          go: 'alarma', goLabel: 'Abrir alarma CP-ACB-2'
        },
        followups: ['carrocerias', 'filtro']
      },
      {
        id: 'carrocerias', icon: 'layers', topic: 'Pintura · carrocerías pintadas en la ventana', scope: 'local',
        q: '¿Qué se hace con las carrocerías pintadas durante la desviación?',
        anchors: ['carrocerías', 'carrocería', 'pintadas', 'ventana de exposición', 'repintado', 'repaso', 'in-2'],
        terms: ['desviación', 'suciedad', 'cabina', 'retener', 'retención', 'liberar', 'inspección', 'hago', 'hacer', 'motas'],
        min: 2,
        blocks: [
          { t: 'Se retienen todas en SAP QM como no conformidad potencial, aunque la inspección por visión haya sido correcta.', c: [['PR-PIN-012', 5, 'Todas las carrocerías pintadas en la ventana de exposición se retienen en SAP QM como no conformidad potencial según PR-CAL-004, aunque la inspección por visión haya sido correcta.']] },
          { list: [
            { t: 'Pasan inspección al 100 % en IN-2: motas por zona, espesor de laca y brillo.', c: [['PR-PIN-012', 5, 'motas por zona, espesor de laca y brillo']] },
            { t: 'Con 5 motas o menos en zona A se repasa en línea; entre 6 y 11 se pule; con 12 o más va a repintado.', c: [['PR-PIN-012', 5, 'Con 5 motas o menos en zona A se repasa en línea; entre 6 y 11 se pule; con 12 o más va a repintado.']] },
            { t: 'Solo Calidad libera las carrocerías retenidas.', c: [['PR-PIN-012', 5, 'Solo Calidad libera las carrocerías retenidas.'], ['PR-CAL-004', 6, 'Solo Calidad libera producto retenido, con registro de la decisión por número de bastidor o por lote.']] }
          ] }
        ],
        context: {
          systems: ['SAP S/4HANA', 'MES de planta'],
          text: 'Las 38 carrocerías de la secuencia SEC-4412 se pintaron en CP-ACB-2 entre las 03:40 y las 05:52. Con un coste estándar de 1.480 € de repintado frente a 285 € de repaso, la inspección al 100 % decide cuántas se salvan con repaso.',
          outcome: 'alarma',
          go: 'alarma', goLabel: 'Abrir alarma CP-ACB-2'
        },
        followups: ['liberar', 'suciedad']
      },
      {
        id: 'filtro', icon: 'gauge', topic: 'Pintura · presión del filtro de techo', scope: 'local',
        q: '¿A qué presión diferencial hay que cambiar el filtro de techo de una cabina?',
        anchors: ['filtro de techo', 'filtro', 'presión diferencial', 'pa', '180 pa'],
        terms: ['presión', 'cambiar', 'cambio', 'mínimo', 'cabina', 'diferencial', 'cuándo'],
        min: 2,
        blocks: [
          { t: 'El mínimo de proceso de presión diferencial en el filtro de techo es de 180 Pa.', c: [['PR-PIN-012', 2, 'el mínimo de proceso es de 180 Pa']] },
          { t: 'Con menos de 180 Pa durante más de 30 min, el filtro se cambia en la siguiente parada, aunque la tasa de suciedad siga en rango.', c: [['PR-PIN-012', 4, 'Presión diferencial del filtro de techo por debajo de 180 Pa durante más de 30 min: cambio de filtro en la siguiente parada, aunque la tasa siga en rango.']] },
          { t: 'La OT en el GMAO recoge la causa, el filtro sustituido y la presión tras la intervención.', c: [['PR-PIN-012', 6, 'La orden de trabajo en el GMAO recoge la causa, el filtro sustituido y la presión diferencial tras la intervención.']] }
        ],
        context: {
          systems: ['GMAO', 'Visión artificial'],
          text: 'La presión diferencial del filtro FT-ACB-2 cayó a 142 Pa a las 05:36 y no se recuperó desde las 03:15: por el apartado 4 se cambiaba en la siguiente parada, mucho antes de llegar a la alarma.',
          go: 'alarma', goLabel: 'Abrir alarma CP-ACB-2'
        },
        followups: ['suciedad']
      },
      {
        id: 'plazos-g8d', icon: 'clock', topic: 'G8D · plazos', scope: 'local',
        q: '¿Qué plazos tiene un G8D después de una reclamación de cliente?',
        anchors: ['g8d', '8d', 'plazo', 'plazos', 'reclamación', 'acuse', 'informe g8d'],
        terms: ['cliente', 'días', 'horas', 'contención', 'cuánto', 'cuándo', 'entregar', 'respuesta'],
        min: 3,
        blocks: [
          { t: 'Acuse de recibo al cliente en 24 h, acción provisional de contención (D3) en 48 h e informe G8D completo en 10 días laborables, salvo otro plazo pactado.', c: [['PR-CAL-008', 3, 'Acuse de recibo al cliente en 24 h, acción provisional de contención (D3) en 48 h e informe G8D completo en 10 días laborables, salvo plazo distinto pactado con el cliente.']] },
          { t: 'D6 a D8 se siguen después del envío y la eficacia se verifica a los 90 días.', c: [['PR-CAL-008', 3, 'Las disciplinas D6 a D8 se siguen después del envío del informe y la eficacia se verifica a los 90 días.']] },
          { t: 'Lidera el G8D el Ingeniero de Calidad, que también aprueba la respuesta al cliente.', c: [['PR-CAL-008', 5, 'Ingeniero de Calidad: lidera el G8D y aprueba la respuesta al cliente.']] }
        ],
        context: {
          systems: ['Outlook', 'SAP S/4HANA'],
          text: 'Reclamación REC-2026-0214 recibida ayer a las 17:42: acuse antes de las 17:42 de hoy y G8D antes del 13/10/2026 (10 días laborables, con el 12/10 festivo).',
          outcome: 'reclamacion',
          go: 'reclamacion', goLabel: 'Abrir la reclamación'
        },
        followups: ['causa', 'contencion']
      },
      {
        id: 'causa', icon: 'search', topic: 'G8D · causa de ocurrencia y de escape', scope: 'local',
        q: '¿Qué dos causas hay que identificar en un G8D?',
        anchors: ['causa raíz', 'ocurrencia', 'escape', 'd4', '5 porqués', 'ishikawa'],
        terms: ['causa', 'causas', 'identificar', 'cuáles', 'analizar', 'g8d', 'dos'],
        min: 2,
        blocks: [
          { t: 'Siempre se identifican dos: la de ocurrencia (por qué falló el proceso) y la de escape (por qué los controles existentes no lo detectaron).', c: [['PR-CAL-008', 4, 'Se identifican siempre dos causas: la de ocurrencia (por qué falló el proceso) y la de escape (por qué los controles existentes no lo detectaron).']] },
          { t: 'D4 se apoya en los 5 porqués y el diagrama de Ishikawa.', c: [['PR-CAL-008', 2, 'D4 · Causa raíz y punto de escape con 5 porqués e Ishikawa.']] },
          { t: 'Una hipótesis no se comunica al cliente como causa confirmada: se verifica con datos antes de dar el G8D por válido.', c: [['PR-CAL-008', 4, 'La causa se verifica con datos antes de dar el G8D por válido; una hipótesis no se comunica al cliente como causa confirmada.']] }
        ],
        followups: ['plazos-g8d']
      },
      {
        id: 'contencion', icon: 'lock', topic: 'Proveedores · contención y desecho en recepción', scope: 'local',
        q: '¿Cuándo se bloquea un lote de un proveedor por el desecho en recepción?',
        anchors: ['lote', 'desecho', 'recepción', 'proveedor', 'proveedores', 'sta', 'bloquea'],
        terms: ['bloquear', 'bloqueo', 'más del 1 %', 'piezas', 'inspección', 'cuándo', 'contención'],
        min: 3,
        blocks: [
          { t: 'Ante una desviación en recepción se contiene de inmediato en la planta y en el proveedor; un lote con más del 1 % de piezas desechadas en la inspección se bloquea en SAP QM hasta decidir su destino.', c: [['PR-STA-003', 5, 'Ante una desviación en recepción se aplica contención inmediata en la planta y en el proveedor; un lote con más del 1 % de piezas desechadas en la inspección se bloquea en SAP QM hasta decidir su destino.']] },
          { t: 'El proveedor entrega el G8D: D3 en 24 h y D4 y D5 en 10 días laborables.', c: [['PR-STA-003', 5, 'El proveedor entrega el G8D: D3 en 24 h y D4 y D5 en 10 días laborables.']] },
          { t: 'Calidad de proveedores (STA) decide la contención, audita al proveedor y exige el G8D.', c: [['PR-STA-003', 4, 'Calidad de proveedores (STA): decide la contención, audita al proveedor y exige el G8D.']] }
        ],
        context: {
          systems: ['SAP S/4HANA', 'MES de planta'],
          text: 'El lote PS-2609-044 de perfiles de sellado tuvo un 2,7 % de desecho en la inspección del 03/09/2026 y no se bloqueó el lote: 1.370 vehículos llevan hoy perfiles de ese lote.',
          lot: 'PS-2609-044',
          go: 'retirada', goLabel: 'Abrir simulacro PS-2609-044'
        },
        followups: ['campana', 'plazos-g8d']
      },
      {
        id: 'plc', icon: 'cpu', topic: 'Autómatas · auditoría continua', scope: 'local',
        q: '¿Cómo se detectan cambios no autorizados en un autómata?',
        anchors: ['autómata', 'autómatas', 'plc', 'configuración', 'copia aprobada', 'desviación'],
        terms: ['cambios', 'cambio', 'detectan', 'auditoría', 'no autorizados', 'consigna', 'cómo'],
        min: 3,
        blocks: [
          { t: 'La configuración de cada PLC se compara de forma continua con la copia aprobada para detectar cambios no autorizados o desviaciones.', c: [['PR-AUT-007', 3, 'La configuración de cada autómata programable (PLC) se compara de forma continua con la copia aprobada para detectar cambios no autorizados o desviaciones.']] },
          { t: 'Una desviación sin orden de cambio asociada se trata como no conformidad potencial: se restaura la copia aprobada y se evalúa el producto fabricado desde el cambio.', c: [['PR-AUT-007', 6, 'Una desviación sin orden de cambio asociada se trata como no conformidad potencial: se restaura la copia aprobada y se evalúa el producto fabricado desde el cambio.']] },
          { t: 'Si afecta a una característica crítica (par, soldadura o presión), los vehículos fabricados desde el cambio se retienen hasta verificarlos.', c: [['PR-AUT-007', 6, 'Si la desviación afecta a una característica crítica (par, soldadura o presión), los vehículos fabricados desde el cambio se retienen hasta su verificación.']] }
        ],
        context: {
          systems: ['Autómatas PLC', 'GMAO', 'MES de planta'],
          text: 'La auditoría de hoy ha detectado que el atornillador del puesto 42 tiene una consigna de 72 N·m en lugar de los 85 N·m aprobados desde el sábado a las 22:14, sin orden de cambio asociada.',
          go: 'plc', goLabel: 'Abrir la auditoría del PLC'
        },
        followups: ['cambio-consigna']
      },
      {
        id: 'cambio-consigna', icon: 'edit', topic: 'Autómatas · órdenes de cambio', scope: 'local',
        q: '¿Qué hace falta para cambiar una consigna de un PLC?',
        anchors: ['consigna', 'orden de cambio', 'parámetro', 'programa', 'cambiar una consigna'],
        terms: ['cambiar', 'cambio', 'requiere', 'hace falta', 'aprobar', 'aprobación', 'plc', 'implantar'],
        min: 3,
        blocks: [
          { t: 'Todo cambio de consigna, parámetro o programa de un PLC requiere una orden de cambio aprobada antes de implantarse.', c: [['PR-AUT-007', 5, 'Todo cambio de consigna, parámetro o programa de un PLC requiere una orden de cambio aprobada antes de implantarse.']] },
          { t: 'Ingeniería de proceso aprueba las órdenes de cambio de parámetros de proceso.', c: [['PR-AUT-007', 4, 'Ingeniería de proceso: aprueba las órdenes de cambio de parámetros de proceso.']] }
        ],
        followups: ['plc']
      },
      {
        id: 'liberar', icon: 'unlock', topic: 'No conformidades · liberación y concesiones', scope: 'local',
        q: '¿Quién puede liberar producto retenido y cuándo se admite una concesión?',
        anchors: ['liberar', 'liberación', 'concesión', 'concesiones', 'retenido', 'bloqueado'],
        terms: ['quién', 'producto', 'puede', 'admite', 'seguridad', 'crítica', 'cuándo'],
        min: 2,
        blocks: [
          { t: 'Solo Calidad libera producto retenido, con registro de la decisión por número de bastidor o por lote.', c: [['PR-CAL-004', 6, 'Solo Calidad libera producto retenido, con registro de la decisión por número de bastidor o por lote.']] },
          { list: [
            { t: 'Las concesiones no se admiten en no conformidades críticas, y toda pieza de seguridad con no conformidad es crítica.', c: [['PR-CAL-004', 5, 'Las concesiones no se admiten en no conformidades críticas.'], ['PR-CAL-004', 4, 'Toda pieza de seguridad con no conformidad se trata como crítica.']] },
            { t: 'Una concesión en una no conformidad mayor requiere al Responsable de Calidad de planta y al cliente cuando afecta a sus requisitos.', c: [['PR-CAL-004', 5, 'Una concesión en una no conformidad mayor requiere la aprobación del Responsable de Calidad de planta y del cliente cuando afecta a sus requisitos.']] }
          ] }
        ],
        followups: ['carrocerias']
      },
      {
        id: 'campana', icon: 'truck', topic: 'Campañas de servicio · alcance y plazos', scope: 'local',
        q: '¿Cómo se determina el alcance de una campaña de servicio y en cuánto tiempo?',
        anchors: ['campaña', 'campañas', 'alcance', 'servicio', 'retirada', 'vin'],
        terms: ['cómo', 'determina', 'plazo', 'horas', 'concesionarios', 'trazabilidad', 'avisar', 'cuánto'],
        min: 3,
        blocks: [
          { t: 'La propone el Ingeniero de Calidad y la aprueban el Responsable de Calidad de planta y Calidad de cliente.', c: [['PR-POS-005', 2, 'Propone la campaña el Ingeniero de Calidad a la vista de la investigación (PR-CAL-008); la aprueba el Responsable de Calidad de planta junto con Calidad de cliente.']] },
          { t: 'El alcance sale por trazabilidad, del lote del componente al VIN y al concesionario, con la lista completa en 4 h; en ese plazo se bloquea también el stock del lote.', c: [['PR-POS-005', 3, 'El alcance se calcula por trazabilidad: lote del componente → lotes de producción → VIN → concesionarios y países.'], ['PR-POS-005', 3, 'Objetivo: lista completa de vehículos afectados y de sus destinos en 4 h desde la aprobación de la campaña.'], ['PR-POS-005', 3, 'El stock del lote de componente en almacén y en recambios se bloquea en SAP QM en el mismo plazo.']] },
          { t: 'Si es de seguridad, cada concesionario se avisa en 24 h; si es de fiabilidad, en 5 días laborables. Los vehículos en tránsito se retienen en destino.', c: [['PR-POS-005', 4, 'Campaña de seguridad: aviso a cada concesionario en 24 h por teléfono y por escrito.'], ['PR-POS-005', 4, 'Campaña de fiabilidad: aviso por escrito en 5 días laborables.'], ['PR-POS-005', 4, 'Si el vehículo está en tránsito, se retiene la entrega en destino hasta revisarlo.']] },
          { t: 'Se cierra con al menos el 95 % de los vehículos intervenidos.', c: [['PR-POS-005', 6, 'La campaña se cierra cuando se ha intervenido al menos el 95 % de los vehículos.']] }
        ],
        context: {
          systems: ['SAP S/4HANA', 'PLM', 'Sistema de garantía'],
          text: 'Simulacro con el lote de perfiles PS-2609-044: 2.740 perfiles montados en 3 lotes de producción, 1.370 vehículos (940 entregados en 9 destinos de 6 países, 310 en tránsito y 120 en la campa). Objetivo del apartado 3: lista completa en 4 h.',
          lot: 'PS-2609-044',
          go: 'retirada', goLabel: 'Abrir simulacro PS-2609-044'
        },
        followups: ['autoridades', 'liberar']
      },
      {
        id: 'autoridades', icon: 'building', topic: 'Campañas de servicio · autoridades', scope: 'all', kind: 'partial',
        q: '¿Hay que avisar a la autoridad en una campaña de seguridad?',
        anchors: ['autoridad', 'autoridades', 'homologación', 'vigilancia del mercado', 'notificar'],
        terms: ['avisar', 'campaña', 'seguridad', 'informar', 'comunicar', 'cómo', 'plazo'],
        min: 3,
        blocks: [
          { t: 'Sí: en una campaña de seguridad, el Ingeniero de Calidad informa a la autoridad de homologación según PR-COM-002.', c: [['PR-POS-005', 5, 'Si la campaña es de seguridad, el Ingeniero de Calidad informa a la autoridad de homologación según PR-COM-002']] }
        ],
        note: 'PR-COM-002 (Comunicación con autoridades de homologación y vigilancia del mercado) no está entre los documentos indexados: el canal, el plazo y el contenido de la comunicación no se pueden detallar desde esta consulta.',
        followups: ['campana']
      }
    ],

    gaps: [
      { id: 'calibracion', topic: 'Calibración de equipos de medida', anchors: ['calibración', 'calibrar', 'calibran', 'calibres', 'micrómetro', 'micrómetros', 'galgas', 'msa', 'r&r', 'cmm'],
        reason: 'Ningún documento indexado describe la calibración ni el análisis del sistema de medida (MSA) de los equipos de inspección.' },
      { id: 'notificacion', topic: 'Comunicación a autoridades', anchors: ['plazo para notificar', 'formulario', 'safety gate', 'rapex', 'pr-com-002'],
        reason: 'Ningún documento indexado describe cómo se comunica una campaña a las autoridades de homologación y vigilancia del mercado.', related: 'PR-COM-002' },
      { id: 'certificados', topic: 'Certificaciones y auditorías', anchors: ['iso 9001', 'iatf', '16949', 'certificado', 'certificados', 'certificación', 'auditoría', 'auditorías', 'ppap'],
        reason: 'Los certificados del sistema de gestión, los PPAP y los informes de auditoría no están entre los documentos indexados.' },
      { id: 'medioambiente', topic: 'Medio ambiente y sostenibilidad', anchors: ['iso 14001', 'medio ambiente', 'medioambiental', 'residuos', 'disolventes', 'huella', 'carbono', 'emisiones', 'esg'],
        reason: 'Ningún documento indexado trata la gestión ambiental, los residuos (disolventes, lodos de pintura) ni la huella de carbono.' },
      { id: 'precio', topic: 'Precios y costes', anchors: ['precio', 'precios', 'cuesta', 'coste', 'costes', 'tarifa', 'euros', 'presupuesto', 'garantía comercial'],
        reason: 'Precios, costes y condiciones comerciales no forman parte de los procedimientos indexados.' },
      { id: 'personal', topic: 'Condiciones laborales', anchors: ['vacaciones', 'nómina', 'salario', 'sueldo', 'convenio', 'contrato', 'horario', 'turnos de noche'],
        reason: 'Las condiciones laborales no forman parte de los procedimientos indexados.' }
    ]
  }
});

/* Resumen canónico por código (CN_DATA.procedures): se completa sin pisar lo que ya hayan puesto otros ficheros. */
(function (id) {
  'use strict';
  const pack = window.AGENTIC_INDUSTRIES[id];
  const procs = pack.procedures = pack.procedures || {};
  pack.procedimientos.docs.forEach((d) => {
    const cur = procs[d.code] = procs[d.code] || {};
    if (!cur.title) cur.title = d.title;
    if (!cur.summary) cur.summary = d.summary;
    if (!cur.version) cur.version = d.version;
  });
})('automocion');
