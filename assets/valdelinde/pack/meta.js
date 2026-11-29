/* Valdelinde · datos de la demostración. */
/* Valdelinde · datos generales. Datos inventados para la demo; datos sintéticos de demostración (MFM). */
agenticPack('valdelinde', {
  meta: {
    id: 'valdelinde',
    industry: 'Gran consumo y retail',
    company: 'Valdelinde',
    legal: 'Distribuciones Valdelinde, S.A.',
    short: 'VD',
    site: 'Plataforma de Villaserena · 80 tiendas',
    user_role: 'Directora de Operaciones',
    user_initials: 'DO',
    user_sub: 'Turno de mañana',
    today: '2026-09-29',
    weekday: 'martes',
    clock_title: 'Hora de la plataforma (Villaserena)',
    theme: { brand: '#2F6F73', dark: '#1F5155', deep: '#13302F', tint: '#EAF3F3' },
    connectors: ['AS400 (IBM i)', 'AS400 WMS', 'Sensores de frío', 'TPV tiendas', 'CRM Fidelización', 'ServiceNow', 'Microsoft Teams', 'Outlook'],
    data_nouns: 'Tiendas, productos, lotes, ventas, clientes de fidelización y procedimientos',
    system_icons: { 'AS400 (IBM i)': 'database', 'AS400 WMS': 'warehouse', 'AS400 WMS': 'warehouse', 'Sensores de frío': 'thermometer', 'TPV tiendas': 'barcode', 'TPV': 'barcode', 'CRM Fidelización': 'users', 'CRM': 'users', 'ServiceNow': 'ticket' },
    trace: { noun: 'lote', systems: 'AS400 (IBM i), AS400 WMS y TPV de tiendas', systems_short: 'AS400 + WMS + TPV', example: 'L26214', quality_tab: 'Calidad' },
    doc_org: 'Valdelinde · Calidad',
    report_org: 'Valdelinde · Plataforma de Villaserena'
  },
  roles: {
    decider: 'Directora de Operaciones',
    quality: 'Responsable de Calidad',
    quality_shift: 'Técnico de Calidad de guardia',
    store_ops: 'Jefe de zona de tiendas',
    maintenance: 'Mantenimiento de frío',
    logistics: 'Jefe de plataforma',
    customer_service: 'Atención al consumidor',
    supplier_quality: 'Calidad de proveedores'
  }
});
