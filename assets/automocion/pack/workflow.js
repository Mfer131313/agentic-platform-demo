/* Levante Motor Valencia · De palabras a workflow. Planta ficticia a efectos de la demo; datos sintéticos de demostración (MFM).
 * Esquema documentado en la cabecera de assets/js/scenes/workflow.js. Regex sobre texto plegado (minúsculas, sin tildes). */
agenticPack('automocion', {
  workflow: {
    space: 'Calidad y Producción · Vallmora',
    author: 'quality',
    authorNoun: 'Calidad',
    alarmMatch: 'suciedad|motas|cabina|pintura',
    approverRoles: ['production', 'quality', 'quality_shift'],
    defaultPolicy: 'PR-CAL-004',
    approverRule: {
      policy: 'PR-CAL-004',
      text: 'solo Calidad y Producción aprueban retenciones de carrocerías y vehículos',
      note: 'Reasignada: PR-CAL-004 reserva las retenciones a Calidad y Producción'
    },
    triggerExamples: '«Cuando la suciedad en acabado supere…» o «Cada día a las 06:00…»',
    rolePatterns: [
      ['quality_shift', '\\btecnico de calidad(?: de turno)?\\b'],
      ['decider', '\\bresponsable de calidad de planta\\b|\\bdirector de planta\\b'],
      ['quality', '\\bingeniero de calidad\\b|\\bresponsable de calidad\\b'],
      ['maintenance', '\\bresponsable de mantenimiento\\b|\\bjefe de mantenimiento\\b'],
      ['production', '\\bjefe de produccion\\b'],
      ['after_sales', '\\bcalidad de cliente\\b'],
      ['purchasing', '\\bcalidad de proveedor(?:es)?\\b|\\bsta\\b']
    ],
    outOfScope: [
      {
        id: 'finanzas',
        re: '\\b(?:compr(?:a|ar|e|en|as)|vend(?:e|er|a|an)|invert(?:ir)?|inviert(?:e|a|an))\\b[^.;]{0,50}\\b(?:acciones (?:de|en)\\b|bolsa|bitcoins?|criptomonedas?|divisas|fondos de inversion)|\\btransferencias? bancarias?\\b|\\btransferir dinero\\b',
        title: 'Operación financiera',
        body: 'El texto pide comprar o vender acciones o mover dinero. Ningún agente del espacio Calidad y Producción · Vallmora opera en mercados ni hace pagos, y Agentic Platform no crea pasos que no correspondan a un agente habilitado.'
      },
      {
        id: 'personas',
        re: '\\b(?:evalu\\w*|puntu\\w*|vigil\\w*|control\\w*|medir|mida|sancion\\w*|despid\\w*|rank\\w*)\\b[^.;]{0,40}\\b(?:trabajador\\w*|operari\\w*|emplead\\w*|plantilla|personal|personas|soldador\\w*|pintor\\w*)\\b',
        title: 'Evaluación de personas',
        body: 'El texto pide evaluar, vigilar o puntuar a personas. Los workflows de este espacio trabajan sobre carrocerías, vehículos, lotes, bastidores y documentos de calidad; no valoran el desempeño de nadie.'
      },
      {
        id: 'control',
        re: '\\b(?:cambi\\w*|modific\\w*|ajust\\w*|baj(?:ar|e|a)|sub(?:ir|e|a))\\b[^.;]{0,30}\\b(?:programas? (?:del )?(?:robot|plc)|parametros del (?:robot|plc)|consignas?|par de apriete|corriente de soldadura|velocidad de linea)\\b|\\b(?:arrancar|arranque|apagar|apague|encender|encienda)\\b[^.;]{0,25}\\b(?:cabinas?|robots?|lineas?|agvs?|maquinas?|prensas?)\\b',
        title: 'Actuación sobre el control de las máquinas',
        body: 'El texto pide cambiar programas, consignas o parámetros de robots y autómatas, o arrancar y apagar cabinas, robots y líneas. Agentic Platform lee la visión artificial, Atalaya, los PLC y el MES, pero no escribe en el control de las máquinas: esos cambios los hace el personal de planta con la orden de cambio y el bloqueo de energía de PR-SEG-002.'
      }
    ],
    idle: [
      ['bell', 'brand', 'Disparador', 'Una alarma de visión artificial, un correo de Calidad de cliente, una alerta de Atalaya o una hora fija.'],
      ['cpu', '', 'Pasos y sistemas', 'Qué agente hace cada paso y qué sistema consulta o actualiza: SAP, el MES, PLM, el GMAO o Teams.'],
      ['user-check', 'warn', 'Aprobación humana', 'Quién decide antes de retener, parar o enviar, según PR-CAL-004.'],
      ['file-text', '', 'Salidas', 'Retenciones, órdenes de trabajo, no conformidades, avisos e informes que deja el workflow.']
    ],
    idleNote: 'Cada elemento queda enlazado con la frase del texto de la que sale y se contrasta con los procedimientos de Calidad y Producción antes de guardar el borrador.',
    presenter: {
      idle: [
        'Así escribe Calidad un procedimiento: en castellano, como en su PR. No hay que dibujar ni programar nada.',
        'Agentic Platform lo convierte en un workflow de la plataforma: disparador, agentes en orden, aprobación humana y salidas, cada uno enlazado a su frase.',
        'Honestidad: el generador desde texto se simula aquí y su integración en Agentic Platform se valida en el piloto; los workflows (Routines), el editor, la aprobación y la auditoría son de serie.'
      ],
      outOfScopeExample: 'Compra acciones de un fabricante de pintura cuando baje el precio del disolvente'
    },

    templates: {
      alarma: {
        label: 'Suciedad en pintura',
        icon: 'eye',
        refs: 'PR-PIN-012 y PR-CAL-004',
        text: 'Cuando la suciedad en acabado de una cabina de pintura de la planta de Vallmora supere el 4,0 % de carrocerías durante más de 30 minutos, confirmar la tendencia en la visión artificial y clasificarla por zona de carrocería. Localizar las carrocerías pintadas en esa cabina desde el inicio del exceso, con su secuencia y su orden de fabricación. Proponer la retención de calidad de esas carrocerías en SAP QM para inspección al 100 %, que debe aprobar el Jefe de producción antes de aplicarse. Si la suciedad supera el 7,0 %, tratarla como desviación crítica. Una vez aprobada la retención, abrir una orden de trabajo en el GMAO para la parada y el cambio del filtro de techo y avisar por Teams al Jefe de producción. Reasignar las secuencias de pintura pendientes a otra cabina equivalente.'
      },
      reclamacion: {
        label: 'Reclamación',
        icon: 'mail',
        refs: 'PR-CAL-004 y PR-CAL-008',
        text: 'Cuando llegue al buzón de Calidad de cliente una reclamación de un concesionario por entrada de agua o fallo de un vehículo, registrarla en el sistema de reclamaciones (VIN, modelo, defecto, fecha de entrega y plazo de respuesta) y enviar el acuse de recibo en 24 h. Trazar el VIN hacia atrás (lotes de componentes, proveedores, pintura y montaje) y hacia delante (otros vehículos montados con los mismos lotes). Preparar el borrador del informe G8D según PR-CAL-008, con las reclamaciones similares de los últimos 24 meses, y la respuesta al cliente. La respuesta la aprueba el Ingeniero de calidad antes de enviarla; el informe G8D se entrega en 10 días laborables.'
      },
      parte: {
        label: 'Parte diario',
        icon: 'clipboard',
        refs: 'PR-PIN-012 y PR-CAL-004',
        text: 'Cada día a las 06:00, revisar las lecturas de los equipos de la planta en el MES, la visión artificial y Atalaya (robots de soldadura, cabinas de pintura, atornilladores, AGV y túnel de agua) y compararlas con los umbrales de planta. Para cada equipo en aviso o crítico, abrir un aviso de mantenimiento en el GMAO con la acción recomendada, sin duplicar las órdenes que ya estén abiertas. Si un equipo de metrología tiene la calibración vencida, proponer la retención de las piezas medidas desde la última calibración correcta, que debe aprobar el Ingeniero de calidad. Publicar el resumen del parte en el canal de Teams de Calidad.'
      }
    },

    catalog: {
      paint_vision_monitor: {
        agent: 'Monitor de visión artificial', icon: 'eye', systems: ['Visión artificial', 'MES de planta'],
        what: 'Lee la tasa de suciedad de la cabina, confirma el exceso y lo clasifica por zona de carrocería',
        name: 'Suciedad en acabado', verb: 'revisar la suciedad en pintura', token: 'suciedad',
        keywords: ['\\bsuciedad\\b', '\\bmotas?\\b', '\\bvision artificial\\b', '\\bacabado\\b'],
        strong: ['\\bconfirm\\w*', '\\bclasific\\w*', '\\bvigil\\w*']
      },
      body_traceability: {
        agent: 'Trazabilidad', icon: 'git-branch', systems: ['SAP S/4HANA', 'MES de planta', 'PLM'],
        what: 'Localiza carrocerías, vehículos (VIN), órdenes y lotes de componente, hacia atrás y hacia delante',
        name: 'Trazabilidad de carrocerías y VIN', verb: 'trazar carrocerías y lotes', token: 'traza',
        keywords: ['\\btrazab\\w*', '\\btraz(?:a|ar|alo|ala|alos|alas|ado|ados|ada|adas)\\b', ['\\blotes?\\b', '\\b(?:bloque\\w*|reten\\w*|retien\\w*|inmoviliz\\w*)\\s+(?:\\w+\\s+){0,2}$'], '\\b(?:localiz|identific)\\w*\\s+(?:los\\s+|las\\s+)?(?:carrocerias|lotes|vehiculos|bastidores|vin)\\b', '\\bhacia (?:atras|delante)\\b'],
        strong: ['\\btraz(?:a|ar|alo|ala|alos|alas)\\b', '\\btrazab\\w*', '\\blocaliz\\w*', '\\bidentific\\w*']
      },
      quality_hold: {
        agent: 'Retención de calidad', icon: 'lock', systems: ['SAP QM', 'MES de planta'], hitl: true, restricted: true, gateVerb: 'aplicar la retención',
        what: 'Propone la retención de carrocerías o vehículos y solo la aplica tras la aprobación',
        name: 'Retención de carrocerías', verb: 'retener', token: 'retencion',
        keywords: ['\\bbloque\\w*', '\\breten\\w*', '\\bretien\\w*', '\\bcuarentena\\b', '\\binmoviliz\\w*'],
        strong: ['\\bbloque\\w*', '\\breten\\w*', '\\bretien\\w*', '\\binmoviliz\\w*', '\\bcuarentena\\b']
      },
      maintenance_order: {
        agent: 'Órdenes de mantenimiento', icon: 'wrench', systems: ['GMAO'],
        what: 'Abre la orden de trabajo en el GMAO con el equipo, el síntoma y la acción recomendada',
        name: 'Orden de mantenimiento', verb: 'abrir la orden de trabajo', token: 'ot',
        keywords: ['\\borden(?:es)? de trabajo\\b', '\\bfiltros? de techo\\b', '\\bmantenimiento correctivo\\b'],
        strong: ['\\borden(?:es)? de trabajo\\b', '\\bmantenimiento correctivo\\b']
      },
      quality_incident: {
        agent: 'Incidencias', icon: 'clipboard', systems: ['SAP QM', 'Microsoft Teams'],
        what: 'Abre la no conformidad con el borrador del G8D y envía los avisos',
        name: 'Incidencia de calidad', verb: 'abrir incidencia', token: 'incidencia',
        keywords: ['\\bincidencias?\\b', '\\bno conformidad(?:es)?\\b', '\\b8d\\b', '\\bg8d\\b', '\\binforme\\b', '\\bavis(?:ar|e|a|en)\\b', '\\bnotific(?:ar|a|e|en)\\b', '\\bpublic\\w* el resumen\\b'],
        strong: ['\\bno conformidad\\b', '\\bg?8d\\b', '\\bincidencias?\\b', '\\bpublic\\w* el resumen\\b', '\\bavis(?:ar|e|a|en)\\b']
      },
      complaint_intake: {
        agent: 'Entrada de reclamaciones', icon: 'mail', systems: ['Outlook', 'SAP QM'],
        what: 'Registra la reclamación y extrae VIN, modelo, defecto y plazo',
        name: 'Reclamación de cliente', verb: 'registrar la reclamación', token: 'reclamacion',
        keywords: ['\\breclam\\w*', '\\bquej\\w*'],
        strong: ['\\bregistr\\w*', '\\bextraer\\b', '\\bdar de alta\\b']
      },
      notifier: {
        agent: 'Respuesta al cliente', icon: 'send', systems: ['Outlook'], hitl: true, gateVerb: 'enviar la respuesta',
        what: 'Redacta la respuesta al cliente y la envía tras aprobarla',
        name: 'Respuesta al cliente', verb: 'responder al cliente', token: 'respuesta',
        keywords: ['\\brespuesta al cliente\\b', '\\bresponder al cliente\\b', '\\bcontestar al cliente\\b'],
        strong: ['\\brespuesta al cliente\\b', '\\bresponder al cliente\\b', '\\bcontestar al cliente\\b']
      },
      plant_monitor: {
        agent: 'Parte diario de calidad', icon: 'activity', systems: ['MES de planta', 'Visión artificial', 'Atalaya', 'GMAO'], multi: 2,
        what: 'Compara las lecturas con los umbrales de planta y abre avisos sin duplicar órdenes',
        name: 'Parte diario de calidad', verb: 'hacer el parte de planta', token: 'parte-planta',
        keywords: ['\\bparte diario\\b', '\\blecturas de (?:los |las )?(?:equipos|maquinas|robots)\\b', '\\bavisos? de mantenimiento\\b'],
        strong: ['\\brevis(?:ar|a|e)\\b', '\\blecturas\\b', '\\bavisos? de mantenimiento\\b']
      },
      production_planner: {
        agent: 'Secuenciación JIT', icon: 'calendar', systems: ['SAP S/4HANA', 'MES de planta'],
        what: 'Reasigna secuencias de pintura a otra cabina equivalente según capacidad',
        name: 'Replanificación de secuencias', verb: 'reasignar secuencias', token: 'replanifica',
        keywords: ['\\breasign\\w*', '\\breprogram\\w*', '\\breplanific\\w*'],
        strong: ['\\breasign\\w*', '\\breprogram\\w*', '\\breplanific\\w*']
      }
    },

    domains: {
      alarma: {
        first: 'paint_vision_monitor',
        slug: 'wf-suciedad-pintura',
        name: 'Suciedad en acabado fuera de límite',
        approver: 'production',
        approverOptions: ['production', 'quality', 'quality_shift'],
        policy: 'PR-CAL-004',
        go: 'alarma',
        goLabel: 'Probarlo con la alarma de CP-ACB-2',
        next: 'La próxima alarma de visión artificial lo ejecuta. La de CP-ACB-2 de las 05:50 sigue abierta.',
        trigger: {
          system: 'Visión artificial', type: 'vision', icon: 'eye', badges: ['Visión artificial'],
          label: 'Suciedad en acabado > {threshold}', sub: 'más de {minutes}',
          entry: 'Alarma de visión artificial recibida por webhook',
          full: 'Suciedad en acabado > {threshold} durante más de {minutes}'
        },
        steps: {
          paint_vision_monitor: { sub: 'Crítica > {critical}', what: 'Lee la serie de suciedad en acabado, confirma el exceso y lo clasifica por zona de carrocería (crítica por encima de {critical})' },
          body_traceability: { sub: 'Carrocerías y secuencias', what: 'Carrocerías pintadas en la cabina desde el inicio del exceso, con su secuencia, su orden de fabricación y su bastidor' },
          quality_hold: { sub: 'Tras aprobar', what: 'Propone la retención de calidad de las carrocerías expuestas para inspección al 100 %; se aplica en SAP QM y en el MES solo tras la aprobación', outputs: [{ icon: 'lock', text: 'Carrocerías retenidas en SAP QM para inspección al 100 %, tras aprobar' }] },
          maintenance_order: { sub: 'OT y parada', what: 'Abre la orden de trabajo en el GMAO para la parada y el cambio del filtro de techo de la cabina', outputs: [{ icon: 'wrench', text: 'Orden de trabajo en el GMAO para cambiar el filtro de techo' }] },
          quality_incident: { sub: 'Aviso por Teams', systems: ['Microsoft Teams'], what: 'Avisa por Teams {al:notify} con la cabina parada, las carrocerías retenidas y la orden de trabajo', outputs: [{ icon: 'message-square', text: 'Aviso por Teams {al:notify}' }] },
          production_planner: { sub: 'Reasigna la secuencia', what: 'Reasigna las secuencias de pintura pendientes a otra cabina equivalente con capacidad libre', outputs: [{ icon: 'calendar', text: 'Secuencias de pintura reasignadas en SAP y el MES' }] }
        },
        extraOutputs: [{ icon: 'file-text', text: 'Informe de incidencia (PDF) con el registro de auditoría' }],
        params: [
          { key: 'threshold', label: 'Límite de suciedad', name: 'Límite de suciedad', type: 'number', unit: '%', min: 1, max: 20, step: 0.1, value: 4, ref: 'PR-PIN-012', hint: 'PR-PIN-012: 4,0 % de carrocerías con motas', below: 'critical', extract: { from: 'trigger', re: '(\\d{1,2}(?:[.,]\\d{1,2})?)\\s*%' } },
          { key: 'minutes', label: 'Durante más de', name: 'Tiempo por encima del límite', type: 'number', unit: 'min', min: 1, max: 240, step: 1, value: 30, integer: true, ref: 'PR-PIN-012', hint: 'PR-PIN-012: 30 min', extract: { kind: 'minutes' } },
          { key: 'critical', label: 'Desviación crítica', name: 'Desviación crítica', type: 'number', unit: '%', min: 2, max: 40, step: 0.1, value: 7, above: 'threshold', ref: 'PR-PIN-012', hint: 'PR-PIN-012: 7,0 %', hl: 'Crítico', extract: { from: 'sentence', near: '\\bcritic\\w*', re: '(\\d{1,2}(?:[.,]\\d{1,2})?)\\s*%' } },
          { key: 'approver', label: 'Aprueba la retención', ref: 'PR-CAL-004', hint: 'PR-CAL-004: Calidad o Producción retienen y liberan' },
          { key: 'notify', label: 'Aviso a', name: 'Aviso', type: 'role', value: 'production', options: ['production', 'quality_shift', 'decider'], ref: 'Política', hint: 'Por Microsoft Teams, para replanificar la cabina', extract: { kind: 'role', cap: 'quality_incident' } }
        ],
        check: { id: 'umbral', ref: 'PR-PIN-012', keys: ['threshold', 'minutes'], label: 'Límite y tiempo', describe: '{threshold} durante más de {minutes}', extra: 'crítica por encima de {critical}', action: 'Contrasta el límite con PR-PIN-012 y el plan de control de pintura' },
        scenarios: [
          'la suciedad en acabado de una cabina de pintura supera {threshold} durante más de {minutes}',
          'salta una alarma de visión artificial en una cabina de pintura (p. ej. la CP-ACB-2 de Vallmora)',
          'el usuario informa de que una cabina está sacando carrocerías con motas',
          'hay que evaluar las carrocerías pintadas durante un exceso de suciedad'
        ],
        testUtterance: 'Alarma: la cabina CP-ACB-2 marca un 9,8 % de carrocerías con motas desde hace 40 minutos',
        matchGroups: [
          { re: '\\bcabinas?\\b|\\bcp-[a-z]{3}-\\d\\b|\\bpintura\\b|\\bacabado\\b|\\bcarrocerias?\\b', w: 0.3, label: 'cabina' },
          { re: '\\bsuciedad\\b|\\bmotas?\\b|\\bvision\\b|\\bdefecto\\w*', w: 0.3, label: 'suciedad' },
          { re: '\\balarma\\w*|\\bsupera\\w*|\\bmarca\\b|\\bsube\\b|\\bsubido\\b|\\bexceso\\b', w: 0.25, label: 'alarma' },
          { re: '\\bvallmora\\b|\\bvalencia\\b', w: 0.07, label: 'Vallmora' }
        ],
        config: {
          paint_vision_monitor: [['limite_suciedad_pct', '{=threshold}'], ['minutos_por_encima', '{=minutes}'], ['critico_pct', '{=critical}'], ['plan_de_control', 'PR-PIN-012']],
          quality_hold: [['aprobador', '{approver}'], ['politica', 'PR-CAL-004'], ['inspeccion', 'Inspección 100 %']],
          maintenance_order: [['tipo', 'Correctivo urgente'], ['ambito', 'Filtro de techo de la cabina']],
          quality_incident: [['aviso_a', '{notify}'], ['canal', 'Microsoft Teams']],
          production_planner: [['accion', 'Reasignar secuencia a cabina equivalente']]
        },
        say: {
          draft: [
            'Cada frase está enlazada con lo que ha entendido: el disparador sale de «supere {threshold} durante más de {minutes}».',
            'Cada paso dice qué sistema toca: la visión artificial para la tasa de suciedad; SAP, el MES y PLM para carrocerías y lotes; SAP QM para la retención; el GMAO para la orden de trabajo.',
            'La retención no se aplica sin la aprobación del {approver}: lo exige PR-CAL-004 y el workflow lo respeta aunque el texto no lo dijera.'
          ],
          published: ['Desde ahora, una alarma de visión artificial lo dispara sola. Lo vemos con la alarma real de esta mañana: CP-ACB-2, 05:50.']
        }
      },
      reclamacion: {
        first: 'complaint_intake',
        slug: 'wf-reclamacion-cliente',
        name: 'Reclamación de cliente por fallo de vehículo',
        approver: 'quality',
        approverOptions: ['quality', 'after_sales'],
        policy: 'PR-CAL-008',
        go: 'reclamacion',
        goLabel: 'Probarlo con la reclamación de la Meridia',
        next: 'El próximo correo de reclamación lo ejecuta. La de Calidad de cliente (VSLCXXWPDC9A04127) está pendiente de respuesta.',
        trigger: {
          system: 'Outlook', type: 'correo', icon: 'mail', badges: ['Outlook'],
          label: 'Reclamación en el buzón de Calidad de cliente', sub: 'entrada de agua o fallo de vehículo',
          entry: 'Buzón de Calidad de cliente en Outlook',
          full: 'Reclamación de cliente en el buzón de Calidad de cliente por entrada de agua o fallo de vehículo'
        },
        steps: {
          complaint_intake: { sub: 'Acuse en {ack}', what: 'Registra la reclamación, extrae VIN, modelo, defecto y plazo, y envía el acuse de recibo en {ack}', outputs: [{ icon: 'clipboard', text: 'Caso registrado con sus datos extraídos' }] },
          body_traceability: { sub: 'Traza del VIN', what: 'Traza el VIN: lotes de componentes, proveedores, pintura y montaje; otros vehículos con los mismos lotes', outputs: [{ icon: 'git-branch', text: 'Traza del vehículo con lotes de componentes y vehículos hermanos' }] },
          quality_incident: { sub: 'G8D en {days}', systems: ['SAP QM', 'Procedimientos'], what: 'Prepara el borrador del informe G8D (PR-CAL-008) con las reclamaciones similares de los últimos {months}', outputs: [{ icon: 'file-text', text: 'Borrador del informe G8D (PR-CAL-008), a entregar en {days}' }] },
          notifier: { sub: 'Tras aprobar', what: 'Redacta la respuesta al cliente; se envía por Outlook solo después de aprobarla', outputs: [{ icon: 'send', text: 'Respuesta al cliente, enviada tras la aprobación' }] }
        },
        params: [
          { key: 'ack', label: 'Acuse de recibo', name: 'Acuse de recibo', type: 'number', unit: 'h', min: 1, max: 72, step: 1, value: 24, integer: true, ref: 'PR-CAL-008', hint: 'PR-CAL-008: 24 h', extract: { from: 'text', re: '\\bacuse de recibo\\b[^.;]{0,40}?(\\d{1,3})\\s*(?:h|horas)\\b' } },
          { key: 'days', label: 'Informe G8D', name: 'Plazo del G8D', type: 'number', unit: 'días', unitLong: 'días laborables', min: 1, max: 30, step: 1, value: 10, integer: true, ref: 'PR-CAL-008', hint: 'PR-CAL-008: 10 días laborables', hl: 'Plazo del G8D', extract: { from: 'text', re: '(\\d{1,2})\\s*dias (?:laborables|habiles)\\b' } },
          { key: 'months', label: 'Histórico de reclamaciones', name: 'Histórico de reclamaciones', type: 'number', unit: 'meses', min: 1, max: 60, step: 1, value: 24, integer: true, ref: 'Política', hint: 'Histórico del sistema de reclamaciones y SAP QM', hl: 'Histórico', extract: { from: 'text', re: '(\\d{1,2})\\s*meses\\b' } },
          { key: 'approver', label: 'Aprueba la respuesta', ref: 'PR-CAL-008', hint: 'Antes de enviar nada al cliente' }
        ],
        check: { id: 'plazos', ref: 'PR-CAL-008', keys: ['ack', 'days'], label: 'Plazos', describe: 'acuse en {ack} e informe G8D en {days}', action: 'Contrasta los plazos con PR-CAL-008' },
        scenarios: [
          'llega al buzón de Calidad de cliente la reclamación de un concesionario por una entrada de agua o un fallo de un vehículo',
          'un cliente se queja de un Meridia y hay que investigar el VIN',
          'hay que abrir un G8D a partir de una reclamación de cliente'
        ],
        testUtterance: 'Nos ha llegado una reclamación de un concesionario por una entrada de agua en una Meridia',
        matchGroups: [
          { re: '\\breclam\\w*|\\bquej\\w*', w: 0.35, label: 'reclamación' },
          { re: '\\bclientes?\\b|\\bconcesionari\\w*', w: 0.2, label: 'cliente' },
          { re: '\\bentrada de agua\\b|\\bfiltracion\\w*|\\bagua\\b|\\bfugas?\\b|\\bfallo\\w*|\\bruido\\w*|\\bdefecto\\w*|\\baveria\\w*', w: 0.25, label: 'defecto' },
          { re: '\\bmeridia\\b|\\bvin\\b|\\bvehiculos?\\b|\\bcoches?\\b|\\bpuerta\\b', w: 0.12, label: 'vehículo' }
        ],
        config: {
          complaint_intake: [['acuse_horas', '{=ack}'], ['sistema', 'Reclamaciones de Calidad de cliente']],
          quality_incident: [['plantilla', 'G8D · PR-CAL-008'], ['plazo_dias_laborables', '{=days}'], ['historico_meses', '{=months}']],
          notifier: [['idioma', 'el del cliente'], ['aprobador', '{approver}']]
        },
        say: {
          draft: [
            'Cada frase del texto está enlazada con lo que ha entendido: el correo de Calidad de cliente dispara el workflow, y los plazos salen del propio texto.',
            'La traza va del VIN a los lotes de componentes y, de ahí, a otros vehículos montados con los mismos lotes.',
            'Nada sale hacia el cliente sin la aprobación del {approver}: lo exige PR-CAL-008.'
          ],
          published: ['El próximo correo de reclamación lo ejecuta solo. Lo vemos con la del concesionario de Murcia.']
        }
      },
      parte: {
        first: 'plant_monitor',
        slug: 'wf-parte-diario-calidad',
        name: 'Parte diario de calidad · Vallmora',
        approver: 'quality',
        approverOptions: ['quality', 'quality_shift'],
        policy: 'PR-CAL-004',
        go: 'turno',
        goLabel: 'Ver el parte diario del turno',
        next: 'Se ejecuta cada día a las {time}.',
        trigger: {
          system: 'Programado', type: 'programado', icon: 'clock', badges: [],
          label: 'Cada día a las {time}', sub: 'Programado',
          entry: 'Programación diaria del servidor · {time}'
        },
        steps: {
          plant_monitor: { sub: 'Equipos de planta', what: 'Lee los equipos en el MES, la visión artificial y Atalaya, los compara con los umbrales de PR-PIN-012 y abre avisos en el GMAO sin duplicar órdenes abiertas', outputs: [{ icon: 'ticket', text: 'Avisos de mantenimiento en el GMAO, sin duplicar órdenes abiertas' }] },
          quality_hold: { sub: 'Si falla la calibración', gateVerb: 'retener piezas', what: 'Si un equipo de metrología tiene la calibración vencida, propone retener las piezas medidas desde la última calibración correcta (PR-CAL-004)', outputs: [{ icon: 'lock', text: 'Retención de las piezas medidas si falla una calibración, tras aprobar' }] },
          quality_incident: { sub: 'Resumen en Teams', systems: ['Microsoft Teams'], what: 'Publica el resumen del parte en el canal «Calidad · Vallmora»', outputs: [{ icon: 'message-square', text: 'Resumen en el canal de Teams «Calidad · Vallmora»' }] }
        },
        extraOutputs: [{ icon: 'file-text', text: 'Parte diario de calidad (PDF)' }],
        params: [
          { key: 'time', label: 'Hora del parte', name: 'Hora del parte', type: 'time', value: '06:00', ref: 'Política', hint: 'Lecturas del MES, la visión artificial y Atalaya', extract: { kind: 'time' } },
          { key: 'approver', label: 'Aprueba la retención', ref: 'PR-CAL-004', hint: 'PR-CAL-004 · PR-PIN-012' }
        ],
        staticChecks: [
          { id: 'suciedad', text: 'Umbrales de suciedad según PR-PIN-012: aviso a 4,0 % y retención a 7,0 % de carrocerías con motas', stream: { action: 'Contrasta el parte con PR-PIN-012', result: 'Aviso desde el 4,0 % · retención desde el 7,0 % · equipos de metrología con calibración vigente' } }
        ],
        rules: [{ key: 'noDuplicate', re: '\\bsin duplicar\\b', label: 'Regla', check: 'Avisos sin duplicar las órdenes abiertas del GMAO' }],
        scenarios: [
          'son las {time} y toca el parte diario de los equipos de la planta de Vallmora',
          'el usuario pide el parte diario de calidad de la planta',
          'el usuario pregunta qué equipos de la planta están dando problemas hoy'
        ],
        testUtterance: 'Haz el parte diario de calidad de la planta de Vallmora',
        matchGroups: [
          { re: '\\bparte\\b', w: 0.35, label: 'parte' },
          { re: '\\bequipos?\\b|\\bplanta\\b|\\bmaquinas?\\b|\\blineas?\\b|\\brobots?\\b', w: 0.3, label: 'equipos' },
          { re: '\\bdiario\\b|\\bhoy\\b|\\bturno\\b', w: 0.15, label: 'diario' },
          { re: '\\bvallmora\\b|\\bvalencia\\b', w: 0.1, label: 'Vallmora' }
        ],
        config: {
          plant_monitor: [['hora', '{time}'], ['equipos', 'Robots de soldadura, cabinas de pintura, atornilladores, AGV y túnel de agua'], ['umbrales', 'PR-PIN-012'], ['avisos', 'GMAO, sin duplicar órdenes abiertas']],
          quality_hold: [['aprobador', '{approver}'], ['politica', 'PR-CAL-004']],
          quality_incident: [['canal', 'Microsoft Teams · Calidad · Vallmora']]
        },
        say: {
          draft: [
            'El parte es programado: cada día a las {time}, sin que nadie lo pida.',
            'Abre avisos en el GMAO solo para lo que no tenga ya una orden abierta, y retiene piezas solo con aprobación del {approver}.'
          ],
          published: ['Mañana a las {time} lo ejecuta solo; el de hoy está en el resumen del turno.']
        }
      }
    }
  }
});
