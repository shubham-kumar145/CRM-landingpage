// All landing-page text lives here so you can edit it in one place.
// Module names, roles, plans and FAQ answers are taken from the Beas Suite app itself.

export const APP_URL = 'https://crm-saas.asynk.in/login'
export const SIGNUP_URL = 'https://crm-saas.asynk.in/'
export const CONTACT_EMAIL = 'sales@asynk.in' // TODO: change to your real sales / support email

export const nav = [
  { label: 'Why Beas', href: '#why' },
  { label: 'Modules', href: '#modules' },
  { label: 'Product Tour', href: '#tour' },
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
    mobile: { src: '/screens/mobile/menu.webp', label: 'Role-based menu' },
    points: ['Sales, profit & cashflow in one view', 'Business Health Score', 'Filter by period, warehouse or customer'] },
  { id: 'crm', tag: 'CRM', tagCls: 'bg-green-100 text-green-700', title: 'Turn every enquiry into a customer',
    text: 'Leads from WhatsApp, website form & calls land in one feed. Convert a lead to a customer, send a quotation, and turn an accepted quotation into an order in one click.',
    mobile: { src: '/screens/mobile/customers.webp', label: 'Customers' },
    points: ['WhatsApp, website & call leads in one feed', 'Lead → Customer → Quotation → Order', 'See dues and last visit for every customer'] },
  { id: 'delivery', tag: 'ORDERS & DELIVERY', tagCls: 'bg-blue-100 text-blue-700', title: 'Deliver on time, every time',
    text: 'Confirming an order reserves stock automatically. Load vehicles, deliver in parts if needed, capture Proof of Delivery (photo or signature) and record cash collected on the spot.',
    mobile: { src: '/screens/mobile/deliveries.webp', label: 'Assigned Deliveries' },
    points: ['Stock reserved when an order is confirmed', 'Photo or signature Proof of Delivery', 'Partial delivery & vehicle stock tracking'] },
  { id: 'invoice', tag: 'INVOICES & PAYMENTS', tagCls: 'bg-amber-100 text-amber-700', title: 'Get paid faster',
    text: 'Generate GST invoices from confirmed orders and send a Razorpay payment link. The invoice is marked paid automatically once the customer pays.',
    mobile: { src: '/screens/mobile/collections.webp', label: 'Collections' },
    points: ['GST invoices from confirmed orders', 'Razorpay payment links', 'Collect payments in the field'] },
  { id: 'reports', tag: 'REPORTS', tagCls: 'bg-pink-100 text-pink-700', title: 'Know your real profit',
    text: 'Profit and Loss Sheet, Balance Sheet, Cash Flow Sheet and GST Filing Sheet — always up to date. Export PDF or Excel for your CA in one click.',
    mobile: { src: '/screens/mobile/expenses.webp', label: 'Expenses' },
    points: ['P&L, Balance Sheet & Cash Flow', 'GST Filing Sheet', 'Export PDF or Excel in one click'] },
  { id: 'team', tag: 'EMPLOYEE MANAGEMENT', tagCls: 'bg-teal-100 text-teal-700', title: 'Run your team without paperwork',
    text: 'Staff, Attendance with check-in time, Leaves and Roles & Permissions. Every person only sees the data meant for them.',
    mobile: { src: '/screens/mobile/attendance.webp', label: 'My Attendance' },
    points: ['Check-in, departure & return-to-office times', 'Leave requests & approvals', 'Expense claims with receipts'] },
]

// Mobile app screens (Delivery Partner app)
export const mobileScreens = [
  { src: '/screens/mobile/deliveries.webp', icon: 'truck', tone: 'blue', title: 'Deliveries', text: 'Filter by status, call or navigate to the customer, and mark orders delivered.' },
  { src: '/screens/mobile/customers.webp', icon: 'users', tone: 'violet', title: 'Customers', text: 'Dues, area, contact person and last visit for every customer.' },
  { src: '/screens/mobile/collections.webp', icon: 'wallet', tone: 'rose', title: 'Collections', text: 'See what is due and record payments on the spot.' },
  { src: '/screens/mobile/vehicle-stock.webp', icon: 'box', tone: 'amber', title: 'Vehicle Stock', text: 'Loaded, delivered and remaining stock for each vehicle.' },
  { src: '/screens/mobile/attendance.webp', icon: 'log', tone: 'emerald', title: 'Attendance', text: 'Check in, departure, return to office and check out.' },
  { src: '/screens/mobile/leaves.webp', icon: 'cal', tone: 'orange', title: 'Leaves', text: 'Apply for leave and follow its approval status.' },
  { src: '/screens/mobile/expenses.webp', icon: 'invoice', tone: 'teal', title: 'Expenses', text: 'Submit fuel and travel claims with receipts attached.' },
  { src: '/screens/mobile/menu.webp', icon: 'shield', tone: 'indigo', title: 'Role-based Menu', text: 'Every role sees only the screens meant for them.' },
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
  { id: 'dash', label: 'Dashboard', icon: 'dashboard', src: '/screens/dashboard.webp', caption: 'Live KPIs, cashflow and receivables with company, warehouse, customer and supplier filters.',
    size: [1918, 948],
    spots: [
      { box: [240, 258, 560, 578], title: "Today's Sales", text: "Today's sales with received and pending amounts, plus orders, deliveries and pending orders." },
      { box: [576, 258, 786, 478], title: "This Month Sales", text: "Sales for this month, compared with last month." },
      { box: [798, 258, 1007, 478], title: "Purchases", text: "Total purchases for the selected period, with a link to the purchase report." },
      { box: [1019, 258, 1229, 478], title: "Expenses", text: "Business expenses for the period, with a link to the expense report." },
      { box: [1241, 258, 1451, 478], title: "Profit Summary", text: "Gross profit and net profit at a glance." },
      { box: [1463, 258, 1672, 478], title: "New Customers", text: "How many new customers you added in this period." },
      { box: [1684, 258, 1894, 478], title: "Sales Growth", text: "How your sales grew compared with last month." },
      { box: [240, 594, 560, 670], title: "Quick Actions", text: "One-tap shortcuts: New Sale, New Purchase, Collect Payment and Pending Orders." },
      { box: [240, 686, 560, 948], title: "Business Health Score", text: "One score built from sales growth, cash flow and inventory health." },
      { box: [576, 494, 1396, 804], title: "Cashflow", text: "Money coming in and going out, day by day." },
      { box: [1412, 494, 1894, 804], title: "Receivables vs Payables", text: "What customers owe you and what you owe suppliers, including overdue amounts." },
    ] },
  { id: 'pl', label: 'Profit & Loss', icon: 'trend', src: '/screens/profit-loss.webp', caption: 'Gross sales, COGS, gross profit, net profit and margins — export to PDF or Excel.',
    size: [1907, 915],
    spots: [
      { box: [12, 482, 262, 758], title: "Financial Reports", text: "Profit and Loss, Balance Sheet, Cash Flow and GST Filing sheets in one menu." },
      { box: [323, 182, 643, 232], title: "Choose a Report", text: "Switch between reports from one drop-down." },
      { box: [1096, 184, 1858, 230], title: "Filter & Export", text: "Pick the period, filter, refresh, and export to PDF or Excel." },
      { box: [1660, 302, 1872, 850], title: "Amounts", text: "Every line with its amount: Gross Sales, COGS, Gross Profit, Net Profit and margins." },
    ] },
  { id: 'bs', label: 'Balance Sheet', icon: 'sliders', src: '/screens/balance.webp', caption: 'Assets, liabilities and equity by account code, as of any date.',
    size: [1890, 900],
    spots: [
      { box: [323, 180, 643, 230], title: "Choose a Report", text: "Switch between financial reports." },
      { box: [915, 183, 1145, 227], title: "As of Any Date", text: "See your balance sheet as of any date you pick." },
      { box: [1151, 183, 1858, 228], title: "Search & Export", text: "Search the report and export it to PDF or Excel." },
      { box: [298, 334, 860, 891], title: "Assets, Liabilities & Equity", text: "Every line grouped by section and classification, with its account code." },
      { box: [1290, 286, 1810, 891], title: "Balance, Debits & Credits", text: "Balance, total debits and total credits for every account." },
    ] },
  { id: 'att', label: 'Attendance', icon: 'cal', src: '/screens/attendance.webp', caption: 'Present, on leave, week off, check-in time and late marks for every staff member.',
    size: [1900, 902],
    spots: [
      { box: [300, 160, 616, 320], title: "Total Staff", text: "How many staff members you have." },
      { box: [617, 160, 933, 320], title: "Present Today", text: "Who is present today, as a count and a percentage." },
      { box: [935, 160, 1251, 320], title: "On Leave", text: "Staff on leave today." },
      { box: [1252, 160, 1568, 320], title: "Week Off", text: "Staff on their weekly off." },
      { box: [1569, 160, 1885, 320], title: "Avg. Working Hours", text: "Average hours worked by your team." },
      { box: [1216, 370, 1860, 415], title: "Filter & Download", text: "Search, filter and download attendance records." },
      { box: [980, 444, 1340, 876], title: "Status & Check-in", text: "Present status with exact check-in time and on-time or late marks." },
    ] },
  { id: 'invoices', label: 'Invoicing', icon: 'invoice', src: '/screens/invoices.webp', caption: 'GST-ready invoices with payment status, due dates and online payment links for customers.',
    size: [1907, 907],
    spots: [
      { box: [300, 159, 1885, 319], title: "Receivables Summary", text: "Total receivables, overdue, due soon and paid this month." },
      { box: [1064, 368, 1683, 415], title: "Search & Filter", text: "Find any invoice, filter the list or change invoice settings." },
      { box: [1694, 366, 1860, 416], title: "New Invoice", text: "Create a new sales invoice." },
      { box: [1180, 443, 1485, 906], title: "Total, Paid & Due", text: "What was billed, what has been paid and what is still due." },
      { box: [1488, 443, 1778, 906], title: "Payment & Invoice Status", text: "See at a glance which invoices are paid, unpaid or overdue." },
    ] },
  { id: 'reports', label: 'Reports', icon: 'chart', src: '/screens/reports.webp', caption: 'Sales, purchase, expense, stock and GST reports — filter by date and export to PDF or Excel.',
    size: [1916, 903],
    spots: [
      { box: [324, 191, 644, 241], title: "Choose a Report", text: "Switch between reports from one drop-down." },
      { box: [808, 166, 1859, 266], title: "Filter & Export", text: "Pick the period, search, filter and export to PDF or Excel." },
      { box: [320, 288, 1862, 643], title: "Daily Sales Trend", text: "How your sales moved day by day." },
      { box: [299, 677, 1884, 902], title: "Transaction Details", text: "Subtotal, discount, tax, total, paid and outstanding for every invoice." },
    ] },
  { id: 'roles', label: 'Roles & Permissions', icon: 'shield', src: '/screens/roles.webp', caption: 'Accountant, Delivery Partner and Sales Officer roles with module-level access and data scope.',
    size: [1634, 630],
    spots: [
      { box: [1157, 172, 1599, 217], title: "Create Roles", text: "Search roles or add a new custom role." },
      { box: [21, 317, 363, 545], title: "Roles", text: "Accountant, Delivery Partner and Sales Officer, each with its own set of modules." },
      { box: [523, 268, 963, 545], title: "Workspace & Data Scope", text: "Each role has its own workspace and sees all records or only its own." },
    ] },
  { id: 'fields', label: 'Objects & Fields', icon: 'settings', src: '/screens/fields.webp', caption: 'Choose which fields appear on every form — Company, Lead, Customer, Quotation, Product, Sales Order and more.',
    size: [1886, 901],
    spots: [
      { box: [1578, 136, 1886, 188], title: "Save or Reset", text: "Save your field setup or reset it to default." },
      { box: [300, 208, 1886, 276], title: "Every Object", text: "Set up fields separately for Company, Lead, Customer, Quotation, Product, Sales Order, Supplier, Purchase and Expense." },
      { box: [300, 310, 1886, 367], title: "Safe by Design", text: "Mandatory and conditional fields always show and can't be hidden." },
      { box: [300, 388, 1886, 516], title: "Mandatory Fields", text: "Required fields like Company Name are locked and always visible." },
      { box: [320, 592, 1866, 892], title: "Optional Fields", text: "Turn fields like GST Number, PAN, CIN or Financial Year on or off with one toggle." },
    ] },
  { id: 'theme', label: 'Appearance & Branding', icon: 'palette', src: '/screens/theme.webp', caption: 'Light or dark mode, background image and your own accent colour — with live preview.',
    size: [1912, 895],
    spots: [
      { box: [1297, 136, 1897, 188], title: "Save or Reset", text: "Save your changes, discard them or reset to default." },
      { box: [298, 209, 1226, 368], title: "Light or Dark Mode", text: "Switch the whole app between light and dark mode." },
      { box: [298, 390, 1226, 614], title: "Background", text: "Plain background, or a photo with a blurred glass effect." },
      { box: [298, 636, 1226, 858], title: "Accent Colour", text: "Pick a preset or your own brand colour for buttons and links." },
      { box: [1248, 209, 1896, 621], title: "Live Preview", text: "See your changes instantly before saving." },
    ] },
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

export const faqs = [
  { q: 'What is Beas Suite?', a: 'Beas Suite is a cloud business app with CRM, ERP, Sales & Delivery Management, Finance Management, Invoice Management and Employee Management. You run sales, stock, money and people from one login.' },
  { q: 'How do I convert a lead into a customer?', a: "Open the lead and use the convert action. This creates a linked customer record from the lead's details. The lead stays in your Leads list with its full history." },
  { q: 'What happens when an order is confirmed?', a: 'Confirming an order reserves the stock needed for it and moves it into the fulfilment and delivery pipeline. If stock is short or a required field like the delivery address is missing, the order will not confirm.' },
  { q: 'How does vehicle stock work?', a: 'A delivery partner loads stock onto their vehicle for a round of deliveries. That stock is tracked separately from warehouse stock until it is delivered or returned at the end of the day.' },
  { q: 'What is POD?', a: 'POD (Proof of Delivery) is the photo and/or signature captured from the customer confirming the order was delivered.' },
  { q: 'How do online invoice payments work?', a: 'If you connect Razorpay (Settings → Online Payments), you can send a customer a payment link from an invoice, and it is marked paid automatically once they pay.' },
  { q: 'Can staff see all organization data?', a: 'Not necessarily. Data visibility can be scoped by role, so a Sales Officer or Delivery Partner may only see their own leads or deliveries.' },
  { q: 'Can I use my own colours and theme?', a: 'Yes. From Appearance & Branding, Admins can turn on a custom theme with colours, dark mode and an optional background image. It applies to everyone in your organization.' },
]

export const footerCols = [
  { title: 'Product', links: [['CRM', '#modules'], ['ERP & Inventory', '#modules'], ['Sales & Delivery', '#modules'], ['Finance Management', '#modules'], ['Employee Management', '#modules']] },
  { title: 'Solutions', links: [['Distributors', '#industries'], ['Retail', '#industries'], ['Manufacturing', '#industries'], ['Logistics', '#industries']] },
  { title: 'Company', links: [['Help & FAQ', '#faq'], ['Login', APP_URL], ['Contact', `mailto:${CONTACT_EMAIL}`]] },
  { title: 'Legal', links: [['Terms & Conditions', '#'], ['Privacy Policy', '#'], ['View All Policies', '#']] },
]
