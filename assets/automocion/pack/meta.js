/* Levante Motor Valencia · datos generales. Planta de automoción ficticia a efectos de la demo; datos sintéticos de demostración (MFM). */
agenticPack('automocion', {
  meta: {
    id: 'automocion',
    href: 'automocion.html',
    industry: 'Automoción · Levante Motor Valencia',
    company: 'Levante Motor Valencia',
    legal: 'Levante Motor España, S.L. · Planta de Vallmora',
    short: 'LM',
    site: 'Planta de Vallmora (Valencia)',
    user_role: 'Responsable de Calidad de planta',
    user_initials: 'RC',
    user_sub: 'Turno de mañana',
    today: '2026-09-29',
    weekday: 'martes',
    clock_title: 'Hora de la planta (Valencia)',
    theme: { brand: '#1F4E8C', dark: '#163A68', deep: '#0C2240', tint: '#EAF0F8' },
    connectors: ['SAP S/4HANA', 'MES de planta', 'Atalaya', 'Visión artificial', 'Autómatas PLC', 'GMAO', 'PLM', 'Microsoft Teams', 'Outlook'],
    data_nouns: 'Vehículos (VIN), carrocerías, lotes de proveedor, autómatas, órdenes de fabricación, no conformidades y procedimientos',
    system_icons: { 'SAP S/4HANA': 'database', 'MES de planta': 'factory', 'Atalaya': 'activity', 'Visión artificial': 'eye', 'Autómatas PLC': 'cpu', 'GMAO': 'wrench', 'PLM': 'layers', 'Teams': 'users', 'Microsoft Teams': 'users' },
    trace: { noun: 'lote', systems: 'SAP S/4HANA, MES de planta y PLM', systems_short: 'SAP + MES + PLM', example: 'PS-2609-044', quality_tab: 'Inspección' },
    doc_org: 'Levante Motor Valencia · Calidad',
    report_org: 'Levante Motor Valencia · Planta de Vallmora'
  },
  roles: {
    decider: 'Responsable de Calidad de planta',
    quality: 'Ingeniero de Calidad',
    quality_shift: 'Técnico de Calidad de turno',
    maintenance: 'Responsable de Mantenimiento y Automatización',
    production: 'Jefe de Producción de Pintura',
    after_sales: 'Calidad de cliente',
    purchasing: 'Calidad de proveedores (STA)',
    customer_quality: 'Calidad de cliente de Levante Europa'
  }
});
