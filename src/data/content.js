// All landing-page text lives here so you can edit it in one place.
// Module names, roles, plans and FAQ answers are taken from the Beas Suite app itself.

export const APP_URL = 'https://crm-saas.asynk.in/login'
export const SIGNUP_URL = 'https://crm-saas.asynk.in/'
export const CONTACT_EMAIL = 'sales@asynk.in' // TODO: change to your real sales / support email

export const nav = [
  { label: 'Why Beas', href: '#why' },
  { label: 'Modules', href: '#modules' },
  { label: 'Product Tour', href: '#tour' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const heroWords = ['Leads', 'Quotations', 'Orders', 'Deliveries', 'Invoices', 'Collections', 'Staff']

export const grad = {
  green: 'from-emerald-500 to-emerald-700',
  darkGreen: 'from-green-700 to-green-900',
  orange: 'from-amber-400 to-amber-500',
  purple: 'from-violet-500 to-purple-700',
  blue: 'from-sky-600 to-blue-700',
  indigo: 'from-indigo-500 to-indigo-700',
  pink: 'from-rose-500 to-pink-600',
  teal: 'from-teal-500 to-cyan-700',
  wa: 'from-green-400 to-green-600',
}

export const industriesStrip = [
  '💧 Water Distribution', '🏬 Wholesale Distributors', '🛒 Retail Shops', '🏭 Manufacturers',
  '🚚 Delivery & Logistics', '💊 Pharma Distributors', '🧰 Service Companies', '🛞 Vehicle & Spares Dealers', '📦 FMCG Stockists',
]

export const stats = [
  { value: 8, suffix: '', label: 'connected modules' },
  { value: 50, suffix: '+', label: 'screens ready to use' },
  { value: 4, suffix: '', label: 'ready financial reports' },
  { value: 0, prefix: '₹', label: 'to start on the Free plan' },
]

// myBillBook-style numbered list (Why Beas Suite)
export const whyItems = [
  { id: 'dash', tag: 'SMART DASHBOARD', tagCls: 'bg-violet-100 text-violet-700', title: 'See your whole business at a glance',
    text: "Today's Sales, Profit Summary, Cashflow, Receivables vs Payables and a Business Health Score — filter by period, company, warehouse, customer or supplier.",
    visual: { type: 'img', src: '/screens/dashboard.webp', alt: 'Beas Suite dashboard' } },
  { id: 'crm', tag: 'CRM', tagCls: 'bg-green-100 text-green-700', title: 'Turn every enquiry into a customer',
    text: 'Leads from WhatsApp, website form & calls land in one feed. Convert a lead to a customer, send a quotation, and turn an accepted quotation into an order in one click.',
    visual: { type: 'crm' } },
  { id: 'delivery', tag: 'ORDERS & DELIVERY', tagCls: 'bg-blue-100 text-blue-700', title: 'Deliver on time, every time',
    text: 'Confirming an order reserves stock automatically. Load vehicles, deliver in parts if needed, capture Proof of Delivery (photo or signature) and record cash collected on the spot.',
    visual: { type: 'delivery' } },
  { id: 'invoice', tag: 'INVOICES & PAYMENTS', tagCls: 'bg-amber-100 text-amber-700', title: 'Get paid faster',
    text: 'Generate GST invoices from confirmed orders and send a Razorpay payment link. The invoice is marked paid automatically once the customer pays.',
    visual: { type: 'invoice' } },
  { id: 'reports', tag: 'REPORTS', tagCls: 'bg-pink-100 text-pink-700', title: 'Know your real profit',
    text: 'Profit and Loss Sheet, Balance Sheet, Cash Flow Sheet and GST Filing Sheet — always up to date. Export PDF or Excel for your CA in one click.',
    visual: { type: 'img', src: '/screens/profit-loss.webp', alt: 'Profit and Loss report' } },
  { id: 'team', tag: 'EMPLOYEE MANAGEMENT', tagCls: 'bg-teal-100 text-teal-700', title: 'Run your team without paperwork',
    text: 'Staff, Attendance with check-in time, Leaves and Roles & Permissions. Every person only sees the data meant for them.',
    visual: { type: 'img', src: '/screens/attendance.webp', alt: 'Attendance screen' } },
]

// Vyapar-style "a day with Beas Suite"
export const dayTimeline = [
  { time: '08:00 AM', phase: 'MORNING LOAD', icon: 'truck', title: 'Load the vehicles',
    text: 'Delivery partners load stock onto their vehicles. Vehicle Stock is tracked apart from warehouse stock.', foot: 'Vehicle Stock' },
  { time: '11:00 AM', phase: 'BUSY HOURS', icon: 'lead', title: 'Leads & orders pour in',
    text: 'WhatsApp, website and call leads arrive. Sales Officers send quotations and confirm orders from their own login.', foot: 'Role-based access' },
  { time: '03:00 PM', phase: 'ON THE ROAD', icon: 'check', title: 'Proof of Delivery',
    text: 'Each drop is confirmed with a photo or signature. Part deliveries are fine — the rest stays on the vehicle.', foot: 'POD & partial delivery' },
  { time: '08:00 PM', phase: 'CLOSING TIME', icon: 'shield', title: 'Day-End Approvals',
    text: 'Cash collected on deliveries is checked and approved by the Admin or Accountant before the day closes.', foot: 'Cash control' },
]

export const flow = [
  { icon: 'lead', color: 'bg-green-500', title: 'Lead', text: 'From WhatsApp, website form or call' },
  { icon: 'doc', color: 'bg-violet-600', title: 'Quotation', text: 'Items, pricing & terms' },
  { icon: 'cart', color: 'bg-blue-600', title: 'Order', text: 'Stock reserved on confirm' },
  { icon: 'truck', color: 'bg-amber-500', title: 'Delivery', text: 'Vehicle load + POD' },
  { icon: 'invoice', color: 'bg-rose-600', title: 'Sales Invoice', text: 'GST invoice + payment link' },
  { icon: 'rupee', color: 'bg-emerald-700', title: 'Collection', text: 'Day-End approved' },
]

// Every sidebar group in the app
export const appModules = [
  { title: 'Dashboard', icon: 'dashboard', g: grad.indigo, items: ["Today's Sales", 'Profit Summary', 'Cashflow', 'Sales Trend', 'Expense Breakdown', 'Business Health Score'] },
  { title: 'CRM', icon: 'lead', g: grad.purple, items: ['Leads', 'Quotations', 'Customers'] },
  { title: 'ERP', icon: 'box', g: grad.green, items: ['Brands', 'Categories', 'Products', 'Suppliers', 'Inventory', 'Warehouses', 'Purchases', 'Purchase Returns'] },
  { title: 'Sales & Delivery Management', icon: 'truck', g: grad.blue, items: ['Orders', 'Sales Returns', 'Deliveries', 'Sales', 'Vehicle Stock', 'Vehicles'] },
  { title: 'Finance Management', icon: 'wallet', g: grad.teal, items: ['Receivables', 'Accounts Payable', 'Supplier Payments', 'Collections', 'Day-End Approvals', 'Expenses', 'Reports'] },
  { title: 'Reports', icon: 'trend', g: grad.pink, items: ['Profit and Loss Sheet', 'Balance Sheet', 'Cash Flow Sheet', 'GST Filing Sheet'] },
  { title: 'Invoice Management', icon: 'invoice', g: grad.orange, items: ['Sales Invoices', 'Supplier Invoices', 'Invoice Changes'] },
  { title: 'Employee Management', icon: 'users', g: grad.purple, items: ['Staff', 'Attendance', 'Leaves', 'Roles & Permissions'] },
]

// Real screenshots for the product tour
export const tour = [
  { id: 'dash', label: 'Dashboard', icon: 'dashboard', src: '/screens/dashboard.webp', caption: 'Live KPIs, cashflow and receivables with company, warehouse, customer and supplier filters.' },
  { id: 'pl', label: 'Profit & Loss', icon: 'trend', src: '/screens/profit-loss.webp', caption: 'Gross sales, COGS, gross profit, net profit and margins — export to PDF or Excel.' },
  { id: 'bs', label: 'Balance Sheet', icon: 'sliders', src: '/screens/balance.webp', caption: 'Assets, liabilities and equity by account code, as of any date.' },
  { id: 'att', label: 'Attendance', icon: 'cal', src: '/screens/attendance.webp', caption: 'Present, on leave, week off, check-in time and late marks for every staff member.' },
  { id: 'roles', label: 'Roles & Permissions', icon: 'shield', src: '/screens/roles.webp', caption: 'Accountant, Delivery Partner and Sales Officer roles with module-level access and data scope.' },
  { id: 'theme', label: 'Appearance & Branding', icon: 'palette', src: '/screens/theme.webp', caption: 'Light or dark mode, background image and your own accent colour — with live preview.' },
]

// "Smart rules built in" — from the app's Help & FAQ
export const smarts = [
  { icon: 'box', title: 'Stock reservation', text: 'Confirming an order reserves stock so it can never be double-sold.' },
  { icon: 'chart', title: 'Available stock', text: 'Always shows stock on hand minus what is already reserved.' },
  { icon: 'doc', title: 'GRN on purchases', text: 'Goods Receipt Note records what you actually received and updates warehouse stock.' },
  { icon: 'truck', title: 'Vehicle stock', text: 'Stock on a vehicle is tracked separately until it is delivered or returned.' },
  { icon: 'check', title: 'Proof of Delivery', text: 'Photo and/or signature from the customer for every delivery.' },
  { icon: 'rupee', title: 'Razorpay payment links', text: 'Send a link from any invoice; it is marked paid automatically.' },
  { icon: 'wallet', title: 'Expense claims', text: 'Staff submit claims with receipts; managers approve, reject and reimburse.' },
  { icon: 'log', title: 'Lead history kept', text: 'Converting a lead keeps its full history and links it to the customer.' },
]

export const roles = [
  { name: 'Admin', icon: 'settings', g: grad.indigo, scope: 'All data', text: 'Full control of company settings, plans, roles, approvals and every report.' },
  { name: 'Sales Officer', icon: 'lead', g: grad.purple, scope: 'Own records', text: 'Leads, quotations, customers and orders — sees only their own pipeline.' },
  { name: 'Delivery Partner', icon: 'truck', g: grad.orange, scope: 'Own records', text: 'Vehicle loads, deliveries, POD and cash collected on the route.' },
  { name: 'Accountant', icon: 'wallet', g: grad.green, scope: 'All records', text: 'Receivables, payables, collections, expenses and financial reports.' },
]

export const industries = [
  { icon: 'drop', g: 'from-sky-500 to-blue-700', title: 'Water Distribution', text: 'Daily routes, jar stock on vehicles, collections.' },
  { icon: 'box', g: 'from-emerald-500 to-teal-700', title: 'Distributors & Wholesale', text: 'Bulk orders, credit tracking, many warehouses.' },
  { icon: 'store', g: 'from-amber-400 to-orange-600', title: 'Retail & Kirana', text: 'Fast billing, GST invoices, daily cash close.' },
  { icon: 'factory', g: 'from-violet-500 to-purple-700', title: 'Manufacturing', text: 'Purchases, GRN, supplier invoices and profit.' },
  { icon: 'pill', g: 'from-rose-500 to-rose-700', title: 'Pharma & FMCG', text: 'Order taking, deliveries and outstanding control.' },
  { icon: 'truck', g: 'from-indigo-500 to-indigo-800', title: 'Logistics', text: 'Vehicles, delivery partners, POD and expenses.' },
  { icon: 'tool', g: 'from-teal-500 to-cyan-700', title: 'Service Businesses', text: 'Leads, quotations, jobs and invoices.' },
  { icon: 'building', g: 'from-pink-500 to-pink-800', title: 'Multi-branch Groups', text: 'Many companies and branches, one owner view.' },
]

export const compareRows = [
  ['GST sales invoices', 'yes', 'no', 'yes'],
  ['Leads, quotations & pipeline value', 'no', 'yes', 'yes'],
  ['WhatsApp + website form + calls in one feed', 'no', 'Add-on', 'yes'],
  ['Stock reservation, GRN & warehouses', 'Basic', 'no', 'yes'],
  ['Vehicle stock, POD & partial delivery', 'no', 'no', 'yes'],
  ['Day-End Approvals & expense claims', 'no', 'no', 'yes'],
  ['Staff, attendance, leaves & roles', 'no', 'Paid plan', 'yes'],
  ['P&L, Balance Sheet, Cash Flow, GST sheet', 'yes', 'no', 'yes'],
]

// Taken from the Plans page in the app. TODO: confirm these before going live.
export const plans = [
  {
    name: 'Free', desc: 'Try Beas Suite with no cost', price: '₹0', old: null, limits: '1 user · 1 warehouse · 50 orders/month',
    features: ['1 Admin User', '1 Warehouse', 'Customers & Core CRM', 'Core ERP', 'Orders & Deliveries', 'Invoice Management', 'Basic Reports', 'Unlimited storage'],
    cta: 'Start for Free', style: 'ghost',
  },
  {
    name: 'Basic', desc: 'For a single shop or small team', price: '₹499', old: '₹799', limits: '1 user · 1 warehouse · 1,000 orders/month',
    features: ['Everything in Free', '1,000 orders every month', 'Customers & Core CRM', 'Core ERP', 'Orders & Deliveries', 'Invoice Management', 'Basic Reports'],
    cta: 'Choose Basic', style: 'navy',
  },
  {
    name: 'Enterprise', desc: 'For growing distributors & teams', price: '₹599', old: '₹1,499', popular: true, limits: 'Unlimited users · Unlimited warehouses · Unlimited orders',
    features: ['Unlimited Users', 'Unlimited Warehouses', 'Customers, Leads & Quotations', 'Orders, Deliveries & Vehicle Tracking', 'Advanced Financial Reports incl. Balance Sheet', 'Employee Management', 'Unlimited storage'],
    cta: 'Choose Enterprise', style: 'brand',
  },
]

export const faqs = [
  { q: 'What is Beas Suite?', a: 'Beas Suite is a cloud business app with CRM, ERP, Sales & Delivery Management, Finance Management, Invoice Management and Employee Management. You run sales, stock, money and people from one login.' },
  { q: 'How do I convert a lead into a customer?', a: "Open the lead and use the convert action. This creates a linked customer record from the lead's details. The lead stays in your Leads list with its full history." },
  { q: 'What happens when an order is confirmed?', a: 'Confirming an order reserves the stock needed for it and moves it into the fulfilment and delivery pipeline. If stock is short or a required field like the delivery address is missing, the order will not confirm.' },
  { q: 'How does vehicle stock work?', a: 'A delivery partner loads stock onto their vehicle for a round of deliveries. That stock is tracked separately from warehouse stock until it is delivered or returned at the end of the day.' },
  { q: 'What is POD?', a: 'POD (Proof of Delivery) is the photo and/or signature captured from the customer confirming the order was delivered.' },
  { q: 'How do online invoice payments work?', a: 'If you connect Razorpay (Settings → Online Payments), you can send a customer a payment link from an invoice, and it is marked paid automatically once they pay.' },
  { q: 'Can staff see all organization data?', a: 'Not necessarily. Data visibility can be scoped by role, so a Sales Officer or Delivery Partner may only see their own leads or deliveries.' },
  { q: 'Can I use my own colours and theme?', a: 'Yes. From Appearance & Branding, Admins can turn on a custom theme with colours, dark mode and an optional background image. It applies to everyone in your organization.' },
  { q: 'How do I upgrade my plan?', a: 'Go to Plans, choose a plan and pay online, or send an upgrade request. Billing History lists all your past subscription payments.' },
]

export const footerCols = [
  { title: 'Product', links: [['CRM', '#modules'], ['ERP & Inventory', '#modules'], ['Sales & Delivery', '#modules'], ['Finance Management', '#modules'], ['Employee Management', '#modules']] },
  { title: 'Solutions', links: [['Distributors', '#industries'], ['Retail', '#industries'], ['Manufacturing', '#industries'], ['Logistics', '#industries']] },
  { title: 'Company', links: [['Pricing', '#pricing'], ['Help & FAQ', '#faq'], ['Login', APP_URL], ['Contact', `mailto:${CONTACT_EMAIL}`]] },
  { title: 'Legal', links: [['Terms & Conditions', '#'], ['Privacy Policy', '#'], ['View All Policies', '#']] },
]
