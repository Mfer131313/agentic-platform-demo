/* Levante Motor Valencia · «Cómo encaja Agentic Platform»: arquitectura, demo frente a piloto, calculadora de horas y preguntas.
 * Planta ficticia a efectos de la demo; datos sintéticos de demostración (MFM). */
agenticPack('automocion', {
  plataforma: {
    nav: 'Cómo encaja en Levante Motor Valencia',
    title: 'Cómo encaja en Levante Motor Valencia',
    actor: 'quality',
    site: { kind: 'Planta', name: 'Planta de Vallmora (Valencia)', realm: 'Calidad · Vallmora' },
    pageMeta: [
      { icon: 'factory', text: 'Planta de Vallmora (Valencia)' },
      { icon: 'server', text: 'Instalación en su infraestructura' },
      { icon: 'user-check', text: 'Aprobación humana antes de escribir' }
    ],
    kpis: [
      { label: 'Piloto propuesto', value: '6–8', unit: 'semanas', sub: '1 caso · Vallmora · realm de Calidad', icon: 'calendar' },
      { label: 'Sistemas conectados en el piloto', value: '1–2', unit: 'solo lectura', sub: 'Por API o réplica de base de datos', icon: 'database' },
      { label: 'Usuarios del piloto', value: '5–10', sub: 'SSO con Microsoft Entra ID', icon: 'users' }
    ],
    arch: {
      title: 'Arquitectura de referencia en la planta de Vallmora',
      sso: 'Acceso con SSO · Microsoft Entra ID',
      ssoShort: 'SSO de Microsoft Entra ID',
      console: 'Consola web y avisos en Microsoft Teams',
      consoleShort: 'Consola web y Teams'
    },
    deploy: {
      cpd: { seg: 'CPD propio', label: 'CPD propio · máquina virtual con Docker Compose', zone: 'CPD de la planta de Vallmora · VM con Docker Compose', text: 'Una máquina virtual en su CPD de Vallmora con Docker Compose: aplicación, base de datos Postgres y almacén vectorial Qdrant.' },
      k8s: { seg: 'Kubernetes', label: 'Kubernetes · Helm', zone: 'Clúster Kubernetes de Levante Motor Valencia · Helm', text: 'Despliegue con Helm en su clúster Kubernetes: aplicación, base de datos Postgres y almacén vectorial Qdrant.' },
      cloud: { seg: 'Nube propia', label: 'Nube de Levante Motor Valencia (Azure, AWS o GCP)', zone: 'Suscripción en la nube de Levante Motor Valencia (Azure, AWS o GCP)', text: 'La misma instalación en su suscripción de nube, en la región que elijan (UE).' }
    },
    llm: {
      azure: { seg: 'Azure OpenAI', name: 'Azure OpenAI', local: false, place: 'Región UE, con el contrato de Levante Motor Valencia', exit: 'Sale de su red solo el texto de cada petición', note: 'Conexión por la pasarela LiteLLM de Agentic Platform; se confirma en las semanas 1–2.' },
      gemini: { seg: 'Gemini', name: 'Google Gemini', local: false, place: 'Con la cuenta y la región que contrate Levante Motor Valencia', exit: 'Sale de su red solo el texto de cada petición', note: 'Proveedor incluido de serie en el catálogo de modelos de Agentic Platform.' },
      local: { seg: 'Modelo local', name: 'Modelo local', local: true, place: 'Servidor con GPU en su CPD (Ollama, LM Studio o llama.cpp)', exit: 'La inferencia se ejecuta dentro de su red', note: 'La calidad y la velocidad se dimensionan con su servidor. Sistemas revisa también los flujos de conectores y telemetría.' }
    },
    people: ['quality', 'quality_shift', 'maintenance', 'production', 'after_sales', 'purchasing'],
    peopleShort: ['Calidad', 'Calidad de turno', 'Mantenimiento', 'Producción', 'Calidad de cliente', 'Proveedores (STA)'],
    modules: [
      { icon: 'workflow', title: 'Workflows (Routines)', text: 'Editor visual, versiones y prueba en seco' },
      { icon: 'cpu', title: 'Agentes de planta', text: 'Pintura, soldadura, aprietes, proveedores, calidad de cliente y G8D', agents: true },
      { icon: 'user-check', title: 'Aprobación humana', text: 'Nada se escribe en un sistema sin su responsable', approval: true },
      { icon: 'book-open', title: 'Procedimientos con citas', text: 'Cada respuesta enlaza su fuente; sin fuente, lo dice' },
      { icon: 'history', title: 'Registro de auditoría', text: 'De solo añadir y exportable' },
      { icon: 'key', title: 'Permisos por rol y realm', text: 'Cada taller o departamento ve lo suyo' },
      { icon: 'euro', title: 'Coste por petición y de calidad', text: 'USD por petición y coste de no calidad por caso' },
      { icon: 'shield', title: 'Pasarela de modelos', text: 'Enmascara datos personales antes del modelo', gateway: true }
    ],
    tiles: [
      { name: 'SAP S/4HANA', icon: 'database', text: 'Lee órdenes, lotes, VIN y pedidos. Propone la retención en QM.', write: true },
      { name: 'MES de planta', icon: 'factory', text: 'Lee secuencias, órdenes de producción y vehículos por línea y turno.', write: false },
      { name: 'Atalaya', icon: 'activity', text: 'Lee las alertas predictivas y los datos de proceso. No cambia modelos ni umbrales.', write: false },
      { name: 'Visión artificial', icon: 'eye', text: 'Lee la tasa de defectos de pintura y sus alarmas. No actúa sobre las cabinas.', write: false },
      { name: 'Autómatas PLC', icon: 'cpu', text: 'Compara la configuración leída con la copia aprobada. No escribe en los PLC.', write: false },
      { name: 'GMAO', icon: 'wrench', text: 'Lee el historial de equipos. Prepara órdenes de trabajo y de cambio.', write: true },
      { name: 'PLM', icon: 'layers', text: 'Lee listas de materiales, PPAP y revisiones.', write: false },
      { name: 'Microsoft 365', icon: 'mail', text: 'Avisos en Teams y borradores en Outlook. El envío al cliente se aprueba.', write: true }
    ],
    decisions: {
      deploy: ['No depende de servicios de MFM en la nube. Lo opera su equipo de Sistemas o un servicio gestionado. La red de planta (OT) no se abre: la visión artificial, los AGV y los PLC se leen desde la DMZ industrial.'],
      llm: 'Se cambia de modelo por configuración, sin tocar los workflows; también admite OpenAI o AWS Bedrock en la UE.',
      access: [
        'SSO con Microsoft Entra ID (OIDC) o SAML 2.0. Permisos por rol y por realm: el realm «Calidad · Vallmora» solo ve sus procedimientos y sus datos.',
        'La pasarela enmascara datos personales (nombres de contacto de clientes y técnicos) antes de llamar al modelo; los planos y las especificaciones de producto no salen de su red: el agente cita la revisión, no envía el plano.'
      ],
      hitl: 'Retener carrocerías o vehículos en SAP QM, abrir una OT en el GMAO, reordenar una secuencia de producción o enviar un correo al cliente requiere la aprobación de su responsable. Rechazar no aplica nada y queda registrado con el motivo.',
      limits: [
        'No sustituye SAP S/4HANA, el MES, Atalaya, el GMAO ni PLM.',
        'No actúa sobre robots, AGV, cabinas ni PLC: la visión artificial, Atalaya y los autómatas solo se leen.',
        'No libera vehículos ni decide una campaña de servicio: lo decide Calidad (PR-CAL-004 y PR-POS-005).',
        'No asigna tareas ni evalúa a personas: trabaja con máquinas, secuencias, lotes y documentos.'
      ]
    },
    faqTitle: 'Preguntas habituales de Sistemas, Calidad y Dirección',
    faqSub: 'Respuestas cortas para la conversación con el equipo técnico',
    faq: [
      { topic: 'Integración', q: '¿Dónde se instala?', a: 'En una máquina virtual de su CPD con Docker Compose o en Kubernetes con Helm, o en su suscripción de nube. No depende de servicios de MFM en la nube.' },
      { topic: 'Seguridad', q: '¿Cómo entran los usuarios?', a: 'Con SSO de Microsoft Entra ID (OIDC) o SAML 2.0. Los permisos van por rol y por realm (taller o departamento). Las cuentas de servicio de los conectores son de solo lectura.' },
      { topic: 'Seguridad', q: '¿Toca la red de planta o las máquinas?', a: 'No. La visión artificial, Atalaya y los PLC se leen desde la DMZ industrial, con la segmentación por zonas y conductos de IEC 62443; Agentic Platform no escribe en PLC, robots ni AGV. Cualquier parada la decide y la ejecuta el personal de planta.' },
      { topic: 'Integración', q: '¿Compite con Atalaya?', a: 'No. Atalaya es la plataforma de datos y de calidad predictiva de la planta. Agentic Platform lee sus alertas y se ocupa de lo que viene después: cruzarlas con órdenes, lotes y procedimientos, proponer la acción y pedir la aprobación. Cómo se accede a Atalaya (API o exportación) se confirma en el piloto.' },
      { topic: 'Datos', q: '¿Qué datos salen de nuestra red?', a: 'Con un modelo local, la inferencia se ejecuta en su red. Con uno externo, sale solo el texto de cada petición, sin planos ni especificaciones de producto; se revisa el contrato del proveedor (sin entrenamiento con sus datos y región UE). Los flujos de conectores, telemetría y enmascarado se validan con Sistemas.' },
      { topic: 'Datos', q: '¿Quién es dueño de los datos y de los agentes?', a: 'Levante Motor Valencia. Los datos, los procedimientos indexados y los workflows viven en su base de datos y se exportan. MFM no recibe copia salvo que se acuerde para soporte.' },
      { topic: 'Modelo de lenguaje', q: '¿Qué modelo de lenguaje usa y se puede cambiar?', a: 'El que elijan: Azure OpenAI, Gemini, OpenAI, AWS Bedrock en la UE o un modelo local. El catálogo de Agentic Platform permite fijar un modelo por realm y cambiarlo por configuración, sin tocar los workflows.' },
      { topic: 'Modelo de lenguaje', q: '¿Y si el modelo se equivoca?', a: 'Cada respuesta cita su fuente (procedimiento, orden, lectura de la cámara) y, si no la encuentra, lo dice. Ninguna acción se aplica sin aprobación. En el piloto se mide la exactitud con 20–30 casos históricos antes de usarlo en real.' },
      { topic: 'Integración', q: '¿Hay conectores de SAP, el MES, el GMAO o PLM?', a: 'No de serie. En el piloto se construyen para 1–2 sistemas, por API (OData de SAP, REST del GMAO y de PLM) o réplica de base de datos de solo lectura; la lectura de bases de datos Postgres ya funciona.' },
      { topic: 'Integración', q: '¿Cuántos usuarios soporta?', a: 'La concurrencia se dimensiona y se verifica con pruebas de carga. Cada realm tiene límites de peticiones por minuto, de tokens al día y de presupuesto.' },
      { topic: 'Coste', q: '¿Cuánto cuesta cada consulta?', a: 'Agentic Platform mide el coste de cada petición en USD por realm, usuario y caso, con presupuesto diario y mensual. Un caso como la alarma de CP-ACB-2 son céntimos de modelo; el coste real se mide en el piloto.' },
      { topic: 'Coste', q: '¿Cómo ayuda a bajar el coste de la planta?', a: 'En tres frentes que se miden en el piloto: menos horas de trabajo repetitivo de Calidad y Mantenimiento, menos coste de no calidad al contener antes (la alarma de pintura y la campaña del lote se estiman en euros) y una priorización de inversiones (robótica, fabricación aditiva, visión artificial y AGV) por su retorno.' },
      { topic: 'Coste', q: '¿Licencia y precio?', a: 'Se concretan en la propuesta comercial (SOW).' },
      { topic: 'Integración', q: '¿En qué idioma trabaja?', a: 'El chat y los agentes, en español; las respuestas al cliente, en su idioma (los 9 destinos de la campaña están en España, Portugal, Francia, Italia, Alemania y Reino Unido). La consola de administración de Agentic Platform está en inglés.' }
    ],
    seen: [
      { scene: 'turno', label: 'Resumen del turno', icon: 'activity', title: 'Parte del turno de noche', text: 'Estado de prensas, carrocerías, pintura, montaje, motores y logística; el agente prepara el parte diario de calidad y lo deja para revisar.', agents: ['Agente del turno'], approver: 'production', outcome: 'parte' },
      { scene: 'workflow', label: 'De palabras a workflow', icon: 'workflow', title: 'Procedimiento escrito → workflow publicado', text: 'El procedimiento de vigilancia de la suciedad en pintura (PR-PIN-012) se convierte en un workflow con disparo, pasos, aprobación y prueba en seco.', agents: ['Generador de workflows'], approver: 'production' },
      { scene: 'alarma', label: 'Alarma CP-ACB-2', icon: 'eye', title: 'Suciedad en acabado de CP-ACB-2', text: '9,8 % de carrocerías con motas frente al 4,0 %: 38 carrocerías de SEC-4412 retenidas en QM, OT del filtro en el GMAO, secuencia a CP-ACB-1 y el coste de no calidad evitado.', agents: ['Mantenimiento', 'Calidad', 'Secuenciación JIT'], approver: 'production', outcome: 'alarma' },
      { scene: 'reclamacion', label: 'Reclamación VSLCXXWPDC9A04127', icon: 'mail', title: 'Entrada de agua en una Meridia', text: 'Correo de Calidad de cliente: ficha, traza del VIN hasta el lote de perfiles PS-2609-044, borrador de G8D y acuse en 24 h.', agents: ['Calidad de cliente', 'Calidad'], approver: 'quality', outcome: 'reclamacion' },
      { scene: 'retirada', label: 'Campaña PS-2609-044', icon: 'git-branch', title: 'Simulacro de campaña de servicio', text: '3.000 perfiles → 3 lotes de producción → 1.370 vehículos en 9 destinos de 6 países, trazados en minutos frente al objetivo de 4 h y con el coste de contener frente a esperar.', agents: ['Trazabilidad', 'Calidad de cliente'], approver: 'quality', outcome: 'retirada' },
      { scene: 'cuestionario', label: 'Cuestionario MQ-14 de Levante Europa', icon: 'list-checks', title: 'Autoevaluación de planta', text: 'Respuestas con evidencias citadas (IATF 16949, PPAP, G8D, Atalaya) y huecos marcados para Calidad, como continuidad del suministro y ciberseguridad de planta.', agents: ['Cuestionarios'], approver: 'quality', outcome: 'cuestionario' },
      { scene: 'procedimientos', label: 'Procedimientos', icon: 'book-open', title: 'Preguntas con citas', text: 'Pintura, G8D, proveedores, autómatas y campañas de servicio: cada respuesta enlaza el apartado del procedimiento vigente y, si no hay fuente, lo dice.', agents: ['Procedimientos'] },
      { scene: 'predictiva', label: 'Calidad predictiva · Atalaya', icon: 'activity', title: 'Alerta predictiva en soldadura', text: 'Atalaya anticipa la deriva de corriente del robot SOL-LT-14; el agente cruza la alerta con la vida del electrodo, propone la OT en la parada programada y estima el coste de la parada evitada.', agents: ['Calidad predictiva', 'Mantenimiento'], approver: 'maintenance' },
      { scene: 'plc', label: 'Auditoría del PLC', icon: 'cpu', title: 'Consigna de par distinta de la aprobada', text: 'La auditoría continua detecta 72 N·m en lugar de 85 N·m en el puesto 42; el agente localiza los vehículos afectados, propone retenerlos y restaurar la copia aprobada.', agents: ['Auditoría de autómatas', 'Calidad'], approver: 'maintenance' },
      { scene: 'coste', label: 'Coste de calidad', icon: 'euro', title: 'Cuadro de coste y palancas', text: 'Coste de no calidad por taller con la explicación de cada desviación y las palancas (robótica, fabricación aditiva, visión artificial y AGV) ordenadas por retorno.', agents: ['Control de gestión', 'Calidad'], approver: 'decider' }
    ],
    honesty: [
      { aspect: 'Consola, workflows (Routines) y editor', demo: 'Esta consola, en el navegador, con los workflows publicados en la sesión', pilot: 'Agentic Platform instalado en su infraestructura; Routines con editor visual, versiones y prueba en seco', origin: 'serie' },
      { aspect: 'Workflow a partir de un procedimiento escrito', demo: 'Generador simulado en el navegador, con tres plantillas', pilot: 'Se integra en Agentic Platform y se valida con sus procedimientos; cada workflow se revisa antes de publicarlo', origin: 'demo' },
      { aspect: 'Agentes de Levante Motor Valencia', demo: 'Pintura, calidad, secuenciación, trazabilidad, calidad de cliente, calidad predictiva, auditoría de autómatas y parte diario, sobre datos sintéticos', pilot: 'Los del caso elegido, adaptados a sus datos y procedimientos', origin: 'demo' },
      { aspect: 'Conectores (SAP S/4HANA, MES, Atalaya, visión artificial, PLC, GMAO y PLM)', demo: 'Simulados en el navegador', pilot: 'Lectura de 1–2 sistemas por API o réplica de base de datos de solo lectura. No hay conectores de serie para SAP, el MES, Atalaya, el GMAO ni PLM; el acceso a Atalaya y a los PLC se define con Sistemas y Automatización', origin: 'piloto' },
      { aspect: 'Alertas predictivas y auditoría de PLC', demo: 'Alertas y desviaciones preparadas, con cifras sintéticas', pilot: 'Se leen las alertas reales de Atalaya y la comparación de configuración de los PLC; Agentic Platform no entrena modelos predictivos ni compara configuraciones por sí mismo', origin: 'piloto' },
      { aspect: 'Coste de calidad y palancas', demo: 'Importes estimados a coste estándar con supuestos editables', pilot: 'Los costes estándar y los supuestos los confirma Control de gestión; el retorno de cada palanca es una estimación, no una promesa', origin: 'datos' },
      { aspect: 'Disparo por alarma', demo: 'Al abrir la alarma de pintura de CP-ACB-2', pilot: 'Webhook desde la plataforma de visión artificial o consulta periódica (cron): Agentic Platform no tiene planificador propio de agentes', origin: 'piloto' },
      { aspect: 'Modelo de lenguaje', demo: 'Ninguna llamada: las respuestas están preparadas', pilot: 'El que elija Levante Motor Valencia (Azure OpenAI, Gemini o local), a través de la pasarela de Agentic Platform', origin: 'serie' },
      { aspect: 'Aprobación humana', demo: 'Tarjetas de aprobación; rechazar no aplica nada', pilot: 'Igual, con SSO y permisos por rol. En el piloto no se escribe en SAP: borradores y tickets que aprueba una persona', origin: 'serie' },
      { aspect: 'Procedimientos con citas', demo: '6 documentos sintéticos (PR-PIN-012, PR-CAL-008, PR-STA-003, PR-AUT-007, PR-CAL-004 y PR-POS-005)', pilot: 'Sus procedimientos e instrucciones vigentes, con permisos por realm; objetivo ≥90 % de citas correctas', origin: 'serie' },
      { aspect: 'Registro de auditoría', demo: 'De esta sesión, guardado en el navegador y exportable a JSON o CSV', pilot: 'En la base de datos de Agentic Platform, de solo añadir, con la identidad SSO de cada persona; exportable a CSV', origin: 'serie' },
      { aspect: 'Datos y acciones', demo: 'Sintéticos y coherentes entre sí, preparados por MFM; las acciones no salen del navegador', pilot: 'Sus datos en modo lectura y 20–30 casos históricos, anonimizados si hace falta', origin: 'datos' }
    ],
    writes: 'Ninguna en SAP durante el piloto: borradores y tickets que aprueba una persona',
    cases: {
      A: {
        label: 'Caso A', short: 'Caso A · Reclamación de cliente', title: 'Reclamación de cliente: G8D y respuesta',
        systems: ['Sistema de garantía', 'SAP S/4HANA', 'PLM'], systemsText: 'el sistema de garantía, SAP S/4HANA y PLM',
        trigger: 'Correo entrante en el buzón de Calidad de cliente (Outlook) o caso nuevo en el sistema de garantía',
        output: 'Ficha de la reclamación, traza del VIN hasta el lote de componente, borrador de G8D (D0–D4) y acuse en el idioma del cliente, para aprobar',
        scene: 'reclamacion', sceneLabel: 'Reclamación VSLCXXWPDC9A04127',
        accuracy: '≥90 % de 30 reclamaciones históricas bien extraídas (VIN, modelo, defecto, componente y plazo)',
        accuracyHow: 'Comparación con los casos cerrados en el sistema de garantía'
      },
      B: {
        label: 'Caso B', short: 'Caso B · Alarma de pintura', title: 'Alarma de suciedad en pintura: carrocerías, retención con aprobación y OT',
        systems: ['Visión artificial', 'MES de planta', 'GMAO'], systemsText: 'la visión artificial, el MES de planta y el GMAO',
        trigger: 'Alarma de la plataforma de visión artificial por webhook o consulta periódica (cron)',
        output: 'Carrocerías pintadas en la ventana de la alarma, propuesta de retención para aprobar, borrador de OT, coste de no calidad evitado y aviso en Teams',
        scene: 'alarma', sceneLabel: 'Alarma CP-ACB-2',
        accuracy: '100 % de las carrocerías afectadas identificadas en 20 episodios históricos de suciedad',
        accuracyHow: 'Comparación con las operaciones registradas en el MES en cada episodio'
      }
    },
    phases: [
      { from: 1, to: 2, title: 'Accesos, instalación y línea base', detail: 'Accesos de lectura, instalación y medición del tiempo y del coste actuales', result: 'Criterios firmados y línea base medida' },
      { from: 3, to: 5, title: 'Conectores, agentes y workflow', detail: 'Pruebas con 20–30 casos históricos', result: 'Exactitud medida con casos históricos' },
      { from: 6, to: 7, title: 'Uso en paralelo', detail: 'Casos reales, con el proceso actual como respaldo', result: 'Aceptación de los borradores por Calidad' },
      { from: 8, to: 8, title: 'Evaluación y decisión', detail: 'Criterios medidos e informe final', result: 'Informe final y decisión' }
    ],
    criteria: [
      { name: 'Tiempo', target: 'Traza y borrador en menos de 15 min', how: 'Cronometrado frente a la línea base de las semanas 1–2' },
      { name: 'Utilidad', target: 'Calidad acepta el borrador con ediciones menores en ≥70 % de los casos', how: 'Revisión de cada borrador por Calidad' },
      { name: 'Citas', target: '≥90 % de 50 preguntas de referencia con la cita correcta', how: 'Herramienta de evaluación incluida en Agentic Platform' },
      { name: 'Control', target: 'Ninguna acción sin aprobación; el 100 % en el registro de auditoría', how: 'Revisión del registro exportado' },
      { name: 'Coste', target: 'Coste de no calidad evitado por caso medido frente a la línea base, y coste del modelo dentro del presupuesto del realm', how: 'Informe de coste de calidad y de coste por realm (USD, estimación)' }
    ],
    gives: {
      client: ['Responsable en Calidad y contacto de Sistemas', 'Accesos de lectura a 1–2 sistemas', '20–30 casos históricos, anonimizados si hace falta', 'Procedimientos e instrucciones vigentes', '2–3 h a la semana de Calidad y Mantenimiento'],
      mfm: ['Instalación en su infraestructura', 'Conectores de lectura', 'Agentes y workflow del caso', 'Formación de los usuarios', 'Informe final con los criterios medidos']
    },
    pilot: {
      sub: 'Un caso, una planta (Vallmora), un realm (Calidad) y 5–10 usuarios, en su infraestructura y con su modelo',
      after: 'Después del piloto: alertas de Atalaya cruzadas con órdenes y procedimientos, auditoría continua de autómatas y cuadro de coste de calidad con las palancas de robótica, fabricación aditiva, visión artificial y AGV.',
      nextTitle: 'Siguiente paso: taller de 2 horas con Calidad, Mantenimiento y Sistemas',
      nextBody: 'Para elegir el caso, confirmar los accesos de lectura y fijar la línea base con la que se medirá el piloto.'
    },
    calc: {
      fteHours: 1736,
      note: 'Horas de trabajo repetitivo que Calidad, Mantenimiento, Calidad de cliente y los responsables de turno pueden dedicar a otras tareas.',
      rows: [
        { id: 'reclamacion', label: 'Reclamación de cliente: traza, G8D y respuesta', who: 'Calidad y Calidad de cliente', scene: 'reclamacion', seen: 'Reclamación VIN', n: 8, before: 240, after: 60, basis: 'Ficha, traza del VIN y D0–D4 del G8D' },
        { id: 'alarma', label: 'Alarma de proceso: carrocerías, retención y OT', who: 'Mantenimiento y Calidad de turno', scene: 'alarma', seen: 'Alarma CP-ACB-2', n: 6, before: 120, after: 15, basis: 'Cruce visión × MES, retención QM y OT en el GMAO' },
        { id: 'cuestionario', label: 'Cuestionario de autoevaluación de planta', who: 'Calidad', scene: 'cuestionario', seen: 'Cuestionario de cliente', n: 3, before: 480, after: 120, basis: 'Levante Europa, certificadores y clientes; con evidencias citadas' },
        { id: 'traza', label: 'Traza por VIN o campaña de servicio', who: 'Calidad y Calidad de cliente', scene: 'retirada', seen: 'Simulacro de campaña', n: 2, before: 360, after: 30, basis: 'Lote de componente → vehículos → concesionarios' },
        { id: 'consultas', label: 'Consultas a procedimientos e instrucciones', who: 'Producción, mantenimiento y Calidad', scene: 'procedimientos', seen: 'Procedimientos', n: 120, before: 12, after: 3, basis: 'Búsqueda en carpetas y en PLM' },
        { id: 'parte', label: 'Parte del turno y de equipos', who: 'Responsables de turno', scene: 'turno', seen: 'Resumen del turno', n: 66, before: 25, after: 8, basis: '3 turnos × 22 días' },
        { id: 'plc', label: 'Revisión de desviaciones de autómatas', who: 'Automatización y Calidad de turno', scene: 'plc', seen: 'Auditoría del PLC', n: 24, before: 90, after: 20, basis: 'Comparación con la copia aprobada, órdenes de cambio y vehículos afectados' },
        { id: 'predictiva', label: 'Revisión de alertas predictivas', who: 'Mantenimiento', scene: 'predictiva', seen: 'Calidad predictiva', n: 40, before: 30, after: 10, basis: 'Cruce de alertas de Atalaya con órdenes y vida de herramientas' }
      ]
    },
    auditEmpty: 'Genera el parte del turno, publica un workflow o aprueba la retención de CP-ACB-2: cada paso aparecerá aquí con su hora, su actor y su vista.',
    auditPilot: 'El registro vive en la base de datos de Agentic Platform, identifica a cada persona por su SSO, se filtra por persona, acción y fecha y se exporta a CSV. En esta demo vive en este navegador y se borra con «Reiniciar demo».',
    proposal: {
      code: 'PIL-ALM-2026-01',
      filename: 'propuesta-piloto-agentic-levante-motor',
      objective: 'Medir, con un caso real y criterios firmados, cuánto tiempo y cuánto coste de no calidad libera Agentic Platform en Calidad, Mantenimiento y Calidad de cliente y con qué exactitud, sin cambiar SAP S/4HANA, el MES, Atalaya, el GMAO ni PLM. Agentic Platform lee de esos sistemas, razona con los procedimientos y propone; una persona aprueba antes de escribir.',
      signatures: [{ role: 'quality', note: 'Conforme con el alcance y los criterios' }, { role: 'Sistemas · Levante Motor Valencia', note: 'Conforme con los accesos y el despliegue' }]
    },
    presenter: {
      arquitectura: [
        'Agentic Platform no sustituye nada: va encima de SAP, el MES, Atalaya, el GMAO y PLM. Lee, razona con vuestros procedimientos y propone; antes de escribir en un sistema, aprueba una persona.',
        'Se instala en vuestra infraestructura, con vuestro SSO de Microsoft Entra ID y el modelo que elijáis. Con un modelo local, la inferencia queda en vuestra red; Sistemas valida los demás flujos.',
        'Las líneas discontinuas en ámbar son las únicas escrituras, y siempre tras aprobación. La visión artificial, Atalaya y los PLC solo se leen: no se toca ningún robot ni la red de planta.'
      ],
      piloto: [
        'Esto es lo que habéis visto hoy: diez casos de la planta, cada uno con sus agentes y su aprobador. Pulsad cualquiera para volver a él.',
        'Lo honesto: los datos de hoy son sintéticos y la demo no llama a ningún modelo. De serie en Agentic Platform: Routines, aprobación humana, auditoría, citas y coste por petición. Los conectores de SAP, el MES o el GMAO se construyen en el piloto, en modo lectura.',
        'Piloto de 6–8 semanas: un caso, Vallmora, realm de Calidad, 5–10 usuarios. Los criterios de aceptación se firman en la semana 1 y se miden en la 8, incluido el coste de no calidad evitado.'
      ],
      horas: [
        'Preguntad cuántas reclamaciones, alarmas de proceso o cuestionarios tienen al mes y escribidlo: la calculadora es suya.',
        '«Con Agentic Platform» incluye la revisión y la aprobación de una persona. Son horas de trabajo repetitivo que Calidad y Mantenimiento pueden dedicar a otras tareas.',
        'Son supuestos para conversar: la línea base real se mide en las semanas 1–2 del piloto.'
      ],
      registro: [
        'Todo lo que hemos hecho hoy está aquí: {n}, de personas y de agentes, con hora, actor y vista.',
        'Filtrad por «Decisiones»: cada aprobación y cada rechazo, con su motivo. Nada se edita ni se borra desde la consola; se exporta a JSON o CSV.',
        'Cierre: proponemos un taller de 2 horas con Calidad, Mantenimiento y Sistemas para elegir el caso y fijar la línea base.'
      ],
      next: {
        arquitectura: 'Pulsar «Modelo local» para enseñar que el modelo entra en su red; después, pestaña «Demo y piloto».',
        piloto: 'Elegir con ellos el caso A o B y abrir la pestaña «Calculadora de horas».',
        horas: 'Escribir sus casos al mes y abrir «Registro de auditoría» para cerrar.',
        registro: 'Pulsar «Descargar propuesta de piloto (PDF)» y proponer fecha para el taller de 2 horas.'
      }
    },
    tour: [
      'Agentic Platform va encima de SAP, el MES, Atalaya, el GMAO y PLM: lee, prepara propuestas y una persona aprueba antes de escribir.',
      'Con un modelo local, la inferencia entra en su infraestructura; los demás flujos se validan con Sistemas.',
      'Los casos de hoy, de la alarma de CP-ACB-2 a la campaña de los perfiles PS-2609-044, la calidad predictiva, la auditoría de PLC y el coste de calidad, y qué es de serie y qué se construye en el piloto.',
      'Piloto de 6–8 semanas: un caso, la planta de Vallmora, realm de Calidad y criterios de aceptación firmados en la semana 1.',
      'Horas liberadas con supuestos editables; la línea base real se mide en el piloto.',
      'Todo lo hecho en la sesión queda en el registro de auditoría: decisiones humanas, pasos de los agentes y exportación.'
    ]
  }
});
