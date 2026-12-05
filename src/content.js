export const LINKS = {
  calendly: "https://calendly.com/laurenjude9/intro-call",
  cv: "/Lauren_Jude_CV.pdf",
  email: "laurenjude9@gmail.com",
  whatsapp: "https://wa.me/2349035586766",
  linkedin: "https://www.linkedin.com/in/lauren-jude-ifeloju-ogonno-97b90b1a2",
  github: "https://github.com/laurenjude",
  apa: "https://automationprimeafrica.com",
};

export const NAV = [
  { id: "work", label: "Work" },
  { id: "approach", label: "Approach" },
  { id: "about", label: "About" },
  { id: "hiring", label: "Hiring" },
  { id: "contact", label: "Contact" },
];

export const PROOF = [
  { value: 16, suffix: "", label: "systems in production" },
  { value: 5, suffix: "", label: "industries, from clinics to schools" },
  { value: 47, suffix: "", label: "languages handled by one booking flow" },
  { value: 90, suffix: "%", label: "fewer workflow runs after I optimised a client's automations" },
];

export const CASES = [
  {
    id: "horizon",
    sector: "Language services",
    place: "Cardiff, UK",
    status: "Paying client",
    title: "Horizon Interpreters",
    tagline: "A full back office for a new interpreting company",
    problem:
      "A new UK interpreting company needed to take bookings in 47 languages, remind clients, invoice them and route phone calls, with no admin staff to do any of it.",
    built:
      "A bookings website connected to three n8n workflows. Every booking lands in Airtable, sends a branded confirmation, alerts the interpreter team on Telegram, triggers a reminder the day before and produces an invoice when the job is done. Calls to the company number are routed by language through a Twilio phone menu.",
    result:
      "The owner runs the whole booking to invoice cycle without touching a spreadsheet. I also cut the workflow runs by 90 percent, which keeps hosting at a few euros a month.",
    flow: ["Booking form", "Airtable", "Confirmation", "Telegram alert", "Reminder", "Invoice"],
    stack: ["React", "n8n (self-hosted)", "Airtable", "Twilio", "Brevo", "Cloudflare"],
    links: [{ label: "Visit the live site", href: "https://horizoninterpreters.uk" }],
  },
  {
    id: "ledgered",
    sector: "Education",
    place: "Yaoundé, Cameroon",
    status: "Pilot",
    title: "LedgerEd",
    tagline: "School finances nobody can quietly change",
    problem:
      "In many private schools one person handles every fee payment and receipt. Owners have no audit trail and no way to check the numbers from their phone.",
    built:
      "A SaaS platform with four roles. The bursary logs a payment, the proprietor verifies it, and the database writes every change to an audit log that can't be edited. Payroll follows the same two person approval, and five reports export to print or CSV. The principal sees students, never money.",
    result:
      "Being piloted with a school of around 2,000 students. A public demo runs on a fictional school so any proprietor can try it before talking to me.",
    flow: ["Bursary logs", "Proprietor verifies", "Receipt sent", "Audit log", "Reports"],
    stack: ["React", "Supabase", "Row Level Security", "Edge Functions", "Tailwind"],
    links: [{ label: "Try the demo", href: "https://ledgered.vercel.app" }],
  },
  {
    id: "orthoclinic",
    sector: "Healthcare",
    place: "Clinics",
    status: "Product",
    title: "OrthoClinic Pro",
    tagline: "A clinic that reminds patients for you",
    problem:
      "Orthodontic clinics lose money to missed appointments and to treatment plans that quietly stop being paid.",
    built:
      "A staff dashboard and a public booking page backed by five n8n workflows: patient registration, reminders two days, one day and the morning of each visit, payment receipts with plan tracking, payment deadline nudges and an end of treatment message.",
    result:
      "Front desk work that used to need phone calls and a notebook now runs on schedule. At a builder community show and tell, the host called it a system worth selling.",
    flow: ["Booking page", "Patient record", "Reminders", "Receipt", "Deadline nudge"],
    stack: ["React", "Supabase Auth", "Airtable", "n8n"],
    links: [
      { label: "Open the booking page", href: "https://the-clinic-black.vercel.app/book" },
      { label: "Staff dashboard", href: "https://the-clinic-black.vercel.app" },
    ],
  },
  {
    id: "legalflow",
    sector: "Legal",
    place: "Law firms",
    status: "Product",
    title: "LegalFlow AI",
    tagline: "A law firm's admin, running on its own",
    problem:
      "Small firms juggle client intake, documents, court deadlines and billing across email, spreadsheets and memory.",
    built:
      "Six connected workflows: intake that assigns the least busy lawyer, document sorting, a deadline tracker, client status updates, billing and a morning briefing for every lawyer. When AI classification failed under rate limits in production, I replaced it with deterministic code so the system never stalls.",
    result:
      "A firm gets one dashboard and one daily briefing instead of six manual routines.",
    flow: ["Intake", "Assign lawyer", "Documents", "Deadlines", "Billing", "Briefing"],
    stack: ["React", "Supabase Auth", "Airtable", "n8n"],
    links: [
      { label: "Open the app", href: "https://legal-flow-ai.vercel.app" },
      { label: "Watch the walkthrough", href: "https://www.loom.com/share/65dd39cd8f9c478e99b0269958adfc25" },
    ],
  },
  {
    id: "voice",
    sector: "Hospitality",
    place: "Restaurants",
    status: "Voice AI",
    title: "AI Voice Concierge",
    tagline: "An AI that answers the restaurant phone",
    problem:
      "Restaurants miss orders every time the phone rings during a rush, and every missed call is a customer who orders somewhere else.",
    built:
      "A voice agent that takes orders, books tables and escalates complaints, with three independent backend paths so one failure never stops the others. Delivery orders get a WhatsApp confirmation with the total and payment details, and the kitchen gets a Telegram alert.",
    result:
      "Every call answered, day or night. You can talk to it yourself in the browser on the Ember & Bun demo restaurant.",
    flow: ["Call", "Voice agent", "Order or booking", "WhatsApp", "Kitchen alert"],
    stack: ["Vapi", "GPT 4.1", "ElevenLabs", "Deepgram", "n8n", "Airtable"],
    links: [
      { label: "Talk to it", href: "https://ember-and-bun-gules.vercel.app" },
      { label: "Watch the demo", href: "https://www.loom.com/share/b0c70f028aae41cfa79809ff54e68127" },
    ],
  },
];

export const QUOTES = [
  {
    text: "The website is amazing, really cool, and the whole system works great.",
    who: "Owner, Horizon Interpreters LTD",
    where: "Cardiff, United Kingdom",
  },
  {
    text: "This is an amazing system.",
    who: "LedgerEd pilot school, after the demo",
    where: "Yaoundé, Cameroon",
  },
];

export const STEPS = [
  {
    n: "01",
    title: "Map the leaks",
    text: "A 30 minute call where we trace how work moves through your business today and where it gets lost: missed calls, chased payments, data copied from one app to another.",
  },
  {
    n: "02",
    title: "Build where you can see it",
    text: "Weekly demos of the real system, not slides. Horizon Interpreters approved theirs week by week, from the website to a live phone line.",
  },
  {
    n: "03",
    title: "Hand over and stay",
    text: "You own the accounts and the data. You get documentation, a walkthrough video and support while the system settles into your day.",
  },
];

export const TOOLKIT = [
  { group: "Automation", items: ["n8n", "Make.com", "Zapier", "Webhooks & APIs"] },
  { group: "Voice AI", items: ["Vapi", "Twilio", "ElevenLabs", "Deepgram"] },
  { group: "Data", items: ["Supabase", "PostgreSQL", "Airtable", "MongoDB"] },
  { group: "Interfaces", items: ["React", "Next.js", "Vite", "Tailwind CSS"] },
  { group: "Infrastructure", items: ["Vercel", "Hetzner VPS", "Cloudflare", "Claude Code"] },
];

export const HIRING_POINTS = [
  {
    title: "Ships end to end",
    text: "Database, workflows, voice agent and the interface people log into, built and deployed by one person.",
  },
  {
    title: "Production habits",
    text: "Error handling, deterministic fallbacks when AI misbehaves, and running costs measured in euros, not hundreds.",
  },
  {
    title: "Explains the work",
    text: "Documentation, demo videos and weekly walkthroughs that non technical owners actually understand.",
  },
];

export const NODE_LINES = [
  "Hi, I'm Node. I run the workflows while Lauren sleeps.",
  "Every arrow on this page is a job nobody does by hand anymore.",
  "Psst. The intro call is 30 minutes and free.",
  "Okay, you can stop poking me now.",
];

export const FAQ = [
  {
    q: "Who is Lauren Jude?",
    a: "Lauren Jude is an AI automation engineer based in Lagos, Nigeria, and the founder and technical lead of Automation Prime Africa. He builds complete automation systems for businesses: React dashboards, Supabase databases, n8n workflows and AI voice agents that answer real phone calls. He has sixteen systems in production across healthcare, legal, hospitality, language services and education.",
  },
  {
    q: "What can Lauren build for my business?",
    a: "Booking and reminder systems, automatic invoicing and receipts, client portals and staff dashboards, AI phone agents that take orders and reservations, finance tracking with approval workflows, and integrations that move data between the apps a business already uses, such as Airtable, Google Workspace, WhatsApp, Telegram and Twilio.",
  },
  {
    q: "Does he work with clients outside Nigeria?",
    a: "Yes. He works remotely with clients anywhere. His live client work includes a UK interpreting company in Cardiff and a school finance pilot in Yaoundé, Cameroon.",
  },
  {
    q: "How does a project with Lauren start?",
    a: "With a free 30 minute intro call to map where work is getting lost and whether a system would pay for itself. Projects then run with weekly demos of the real system, and the client owns the accounts and data at handover.",
  },
  {
    q: "Is Lauren open to full-time roles?",
    a: "Yes. He is open to full-time AI automation engineering roles, remote anywhere in the world, or on-site and hybrid in Nigeria. His CV is available as a PDF on this site.",
  },
];
