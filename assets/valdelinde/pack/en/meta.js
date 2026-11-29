/* Valdelinde · datos de la demostración. */
/* Valdelinde · general data (English). Made-up demo data; synthetic demo data (MFM). */
agenticPackEn('valdelinde', {
  meta: {
    id: 'valdelinde',
    industry: 'Grocery and retail',
    company: 'Valdelinde',
    legal: 'Distribuciones Valdelinde, S.A.',
    short: 'VD',
    site: 'Villaserena distribution centre · 80 stores',
    user_role: 'Director of Operations',
    user_initials: 'DO',
    user_sub: 'Morning shift',
    today: '2026-09-29',
    weekday: 'Tuesday',
    clock_title: 'Distribution centre time (Villaserena)',
    theme: { brand: '#2F6F73', dark: '#1F5155', deep: '#13302F', tint: '#EAF3F3' },
    connectors: ['AS400 (IBM i)', 'AS400 WMS', 'Sensores de frío', 'TPV tiendas', 'CRM Fidelización', 'ServiceNow', 'Microsoft Teams', 'Outlook'],
    data_nouns: 'Stores, products, lots, sales, loyalty customers and procedures',
    system_icons: { 'AS400 (IBM i)': 'database', 'AS400 WMS': 'warehouse', 'AS400 WMS': 'warehouse', 'Sensores de frío': 'thermometer', 'TPV tiendas': 'barcode', 'TPV': 'barcode', 'CRM Fidelización': 'users', 'CRM': 'users', 'ServiceNow': 'ticket' },
    trace: { noun: 'lot', systems: 'AS400 (IBM i), AS400 WMS and store POS', systems_short: 'AS400 + WMS + POS', example: 'L26214', quality_tab: 'Quality' },
    doc_org: 'Valdelinde · Quality',
    report_org: 'Valdelinde · Villaserena distribution centre'
  },
  roles: {
    decider: 'Director of Operations',
    quality: 'Head of Quality',
    quality_shift: 'On-call Quality Technician',
    store_ops: 'Area Store Manager',
    maintenance: 'Refrigeration Maintenance',
    logistics: 'Distribution Centre Manager',
    customer_service: 'Consumer Care',
    supplier_quality: 'Supplier Quality'
  }
});
