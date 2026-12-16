export const product = {
  name: 'Framedesk',
  line: 'The operating desk for photo & event studios',
  email: 'hello@framedesk.studio',
  loginUrl: 'https://studio.buildnexdev.in/login',
  notifyEmail: 'buildnexdev@gmail.com',
};

export const plans = [
  {
    id: 'starter',
    name: 'Starter',
    amountInr: 799,
    storageGb: 40,
    bandwidthGb: 25,
    prioritySupport: false,
    blurb: 'Total storage and monthly delivery are capped — nothing is unlimited.',
  },
  {
    id: 'professional',
    name: 'Professional',
    amountInr: 1399,
    storageGb: 100,
    bandwidthGb: 60,
    prioritySupport: true,
    blurb: 'More storage and delivery for a busy wedding house, plus priority support.',
  },
  {
    id: 'business',
    name: 'Business',
    amountInr: 2499,
    storageGb: 200,
    bandwidthGb: 120,
    prioritySupport: true,
    blurb: 'Larger galleries and delivery. Add extra storage if you need it.',
  },
];

export const modules = [
  {
    id: 'bookings',
    name: 'Bookings & events',
    summary: 'Enquiry to confirmed shoot. Package, advance, venue, and the event folder in one job card.',
  },
  {
    id: 'qr',
    name: 'Live QR galleries',
    summary: 'Guests scan on the day. Photos land in a private gallery with watermark, albums, and expiry.',
  },
  {
    id: 'pages',
    name: 'Client pages',
    summary: 'One WhatsApp link for a quote look, teaser, or collection — tracked opens, not the full gallery.',
  },
  {
    id: 'upload',
    name: 'Shoot-day upload',
    summary: 'Camera and phone files go straight into the event while the function is still on.',
  },
  {
    id: 'staff',
    name: 'Staff & roles',
    summary: 'Photographers, editors, office, print. Each login sees only the menus they need.',
  },
  {
    id: 'money',
    name: 'Payments & payroll',
    summary: 'Client collections, GST invoices, studio expenses, and staff pay — closed by day and month.',
  },
  {
    id: 'store',
    name: 'Print shop',
    summary: 'Albums, frames, prints. Orders from the gallery through printing and delivery.',
  },
  {
    id: 'kit',
    name: 'Kit & assets',
    summary: 'Cameras, lenses, lights — who took them to the shoot, and when they came back.',
  },
  {
    id: 'site',
    name: 'Studio website',
    summary: 'Public site content from the same desk: services, recent work, and hero slides.',
  },
];

export const flow = [
  { n: '01', title: 'Studio signs up', text: 'Your company, owner login, and the modules you need — QR, events, shop, website.' },
  { n: '02', title: 'Master data', text: 'Staff, services, packages, customers. The rate card the whole team quotes from.' },
  { n: '03', title: 'Run the job', text: 'Book it, shoot it, live gallery, client page, proofs, prints, and the last payment.' },
  { n: '04', title: 'Close the books', text: 'End of day and month. Revenue, expenses, outstanding — without a second spreadsheet.' },
];

export const pains = [
  { title: 'The shoot is not the office', text: 'Folders on phones, advances in chat, and no one knows who has the 70–200.' },
  { title: 'Guests want photos now', text: 'Live QR galleries and client pages so the studio looks as sharp as the frames.' },
  { title: 'Money leaks in the notes', text: 'Bookings, payments, payroll, and closing sit in one desk — not in WhatsApp.' },
];

export const quotes = [
  {
    quote: 'We run weddings the way we always did. Framedesk is the office behind the camera — bookings, QR, and the gallery in one place.',
    name: 'Studio owner',
    event: 'Wedding & events studio',
  },
  {
    quote: 'Photographers upload on the day. Office sees the booking. Clients open one link. That used to be four tools.',
    name: 'Operations',
    event: 'Multi-crew studio',
  },
  {
    quote: 'Print orders and balances were the messy part. Now they sit next to the event, not in a notebook.',
    name: 'Studio manager',
    event: 'Portrait & print studio',
  },
];

export const faqs = [
  {
    q: 'Who is Framedesk for?',
    a: 'Photo studios and event studios — wedding, portrait, candid, and mixed houses — that need bookings, galleries, staff, and money in one project. It is not a photographer portfolio site.',
  },
  {
    q: 'Is this the public website for our clients?',
    a: 'Your clients still get galleries and client pages. Framedesk is the software your studio team logs into. A public studio website module can be turned on if you want one.',
  },
  {
    q: 'Can we pick only some modules?',
    a: 'Yes. Start with bookings and QR galleries. Add staff, assets, print shop, or website when the studio is ready.',
  },
  {
    q: 'Where do photos go on the shoot day?',
    a: 'Live camera upload into the event gallery. Guests use the event QR. Editors work the photo desk after.',
  },
  {
    q: 'Is storage or downloading unlimited?',
    a: 'No. Each plan has a total storage quota and a monthly photo-delivery allowance. Extra storage can be added. Storage is a running total; delivery resets each billing cycle.',
  },
];
