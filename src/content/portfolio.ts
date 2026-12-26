import type { Portfolio } from './types'

/*
 * All personal content, in one place. Edit values here; no component needs to change.
 * Images are file names inside src/content/assets, or https URLs.
 * The CV is a path to a file in public/ (e.g. '/cv/...'), or an https URL.
 * Field notes (and what is optional) are in types.ts.
 */
export const portfolio: Portfolio = {
  /* ---------------------------------------------------------------- site */
  site: {
    name: 'AmrOS',
    url: 'https://www.amrabdeltawab.com',
    pageTitle: 'AmrOS | Amr Abdeltawab, Software Developer',
    description:
      'AmrOS is the portfolio of Amr Abdeltawab, a software developer in Cairo, Egypt, presented as a small interactive operating system.',
    ogDescription: 'A portfolio you open instead of scroll.',
    ogImageAlt: 'The AmrOS desktop: the masthead over the Nile and the pyramids, with the About window open',
    welcome: { title: 'Welcome to AmrOS!', text: 'Explore my work, experience, and more.' },
  },

  /* ------------------------------------------------------------- profile */
  profile: {
    name: 'Amr Abdeltawab',
    title: 'Software Developer',
    tagline: ['Backend', 'Product-Minded Engineering', 'Building Useful Software'],
    location: 'Cairo, Egypt',
    /** e.g. 'portrait.jpg', after putting the file in ./assets */
    portrait: null,
    intro:
      'A software developer who enjoys turning ideas into useful, well-crafted software. I focus on backend development, care about the product as a whole, and love building real solutions that solve actual problems.',
    bio: 'I currently build backend features at Homzmart and Medicaspace, mostly with Laravel, Django and Golang. I hold a Bachelor’s in Information Systems from Cairo University.',
    expertise: [
      { title: 'Backend', text: 'Laravel, Django, FastAPI and Golang services behind RESTful APIs.' },
      { title: 'Data', text: 'PostgreSQL with PostGIS and TimescaleDB, plus MySQL.' },
      { title: 'Delivery', text: 'Docker workflows, AWS services and Python automation.' },
    ],
    mobile: {
      greeting: 'Hello, I’m Amr.',
      intro: 'I turn ideas into useful, well-crafted software, with a focus on the backend.',
    },
    terminalUser: 'amr',
  },

  /* ------------------------------------------------------------- contact */
  contact: {
    email: 'amr.abdeltawabb@gmail.com',
    blurb: 'Hiring, collaborating, or just curious: email is the best way to reach me.',
    linkedin: { label: 'linkedin.com/in/amr-abdeltawabb', url: 'https://www.linkedin.com/in/amr-abdeltawabb/' },
    github: {
      user: 'amr-abdeltawab-ahmed',
      url: 'https://github.com/amr-abdeltawab-ahmed',
      note: 'These are my current open-source projects. The full list is on my profile.',
    },
  },

  /* -------------------------------------------------------------- resume */
  resume: {
    /** A file in public/, or a link: 'https://drive.google.com/...' */
    file: '/cv/Amr_Abdeltawab.pdf',
    pages: ['resume-page-1.webp'],
    downloadName: 'Amr_Abdeltawab.pdf',
    alt: 'Resume of Amr Abdeltawab Ahmed: professional experience, projects, education and skills. Experience.app, Projects.app and Skills.app hold the same information as text.',
  },

  /* ------------------------------------------------------------ projects */
  projects: [
    {
      id: 'orkestr',
      name: 'Orkestr',
      category: 'Automation',
      status: 'Open source',
      featured: true,
      cover: 'office.svg',
      coverAlt: 'Illustrated isometric office with four employees at their desks',
      summary:
        'A company of AI employees on your own machine: you approve the plan, they do the work in a live isometric office.',
      problem: 'Handing real work to AI agents means trusting plans nobody checked and code nobody ran.',
      idea:
        'Treat agents like a company. A CEO and project managers propose a plan, you approve it, employees build, and QA accepts the result or sends it back.',
      features: [
        'Plans with owners and dependencies that wait for your approval',
        'Code run in throwaway containers without network',
        'A live office that shows what everyone is really doing',
        'Limits on the steps, time and tokens of every run',
        'Anthropic, OpenAI and Google Gemini, chosen per employee',
      ],
      responsibilities: [
        'Wrote the Go API, which owns all data, permissions and rules.',
        'Used PostgreSQL as the job queue and event bus, so nothing else has to run.',
        'Built the Python agent runtime and the sandbox that isolates every command.',
        'Encrypted provider keys with AES-256-GCM and checked every tool call against permissions.',
      ],
      tech: ['Golang', 'Python', 'Next.js', 'TypeScript', 'PostgreSQL', 'Docker', 'Phaser', 'Tailwind CSS'],
      architecture: [
        { name: 'Next.js and Phaser', role: 'Pages and the live office' },
        { name: 'Go API', role: 'Data, permissions and rules' },
        { name: 'PostgreSQL', role: 'Data, job queue and events' },
        { name: 'Python runtime', role: 'Agent loop and sandbox' },
      ],
      screenshots: [
        { src: 'orkestr-office.webp', alt: 'The office: one employee at a desk, two meeting to answer a question, two on a break' },
        { src: 'orkestr-project.webp', alt: 'A project with its tasks, progress and files' },
      ],
      github: 'https://github.com/amr-abdeltawab-ahmed/orkestr',
    },
    {
      id: 'seatvana',
      name: 'Seatvana',
      category: 'Booking',
      status: 'Open source',
      featured: true,
      cover: 'theatre.svg',
      coverAlt: 'Illustrated theatre stage seen from the stalls, with one seat picked',
      summary: 'Venue exploration and seat booking: see the real view from your seat in 360°, then book it.',
      problem: 'A seat map shows where a seat is, but not what you will see from it.',
      idea:
        'Attach real photographs and 360° panoramas to seats, say honestly whether the view is from that seat or a nearby one, and let people book from there.',
      features: [
        'A real photograph or panorama from the seat',
        'Up to three seats compared side by side',
        'Seats held for 10 minutes while the visitor confirms',
        'Venue, event and price management for administrators',
        'English and Arabic, with right-to-left layout',
      ],
      responsibilities: [
        'Built the Go API with one package per feature.',
        'Prevented double booking with a partial unique index in PostgreSQL.',
        'Tested 50 parallel holds for one seat: exactly one succeeds.',
        'Built the Next.js seat map and the panorama view.',
      ],
      tech: ['Golang', 'Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'Tailwind CSS'],
      architecture: [
        { name: 'Next.js', role: 'Seat map and panorama' },
        { name: 'Go API', role: 'Holds, bookings and venues' },
        { name: 'PostgreSQL', role: 'One active booking per seat' },
        { name: 'S3 storage', role: 'Photos and panoramas' },
      ],
      screenshots: [
        { src: 'seatvana-venue.webp', alt: 'A venue page with the view from row A, seat 8, beside the seat map' },
        { src: 'seatvana-event.webp', alt: 'An event page in dark mode with three chosen seats and their total' },
      ],
      github: 'https://github.com/amr-abdeltawab-ahmed/seatvana',
    },
    {
      id: 'remedessa',
      name: 'Remedessa',
      category: 'Commerce',
      status: 'Open source',
      featured: true,
      cover: 'medical.svg',
      coverAlt: 'Illustrated pharmacy shelf beside an online shop window',
      summary:
        'An online pharmacy with cash on delivery, prescription review and stock that knows its expiry dates.',
      problem:
        'A pharmacy cannot sell like any other shop. Some orders need a pharmacist first, and every box has an expiry date.',
      idea:
        'Build the rules into the order itself: a prescription is reviewed before anything ships, and the batch that expires first is sold first.',
      features: [
        'Prescription upload and review by a pharmacist',
        'Stock in batches, with expired stock never sold',
        'Guest checkout for products that need no prescription',
        'Returns, refunds and printable invoices',
        'English and Arabic, with right-to-left layout',
      ],
      responsibilities: [
        'Built the Laravel API and the React shop and staff area.',
        'Locked products and batches in a fixed order, so two people cannot buy the last box.',
        'Limited prescriptions to the customer and pharmacists, and recorded every view.',
        'Wrote the backup and restore commands.',
      ],
      tech: ['PHP', 'Laravel', 'MySQL', 'React', 'TypeScript', 'Tailwind CSS', 'Docker'],
      architecture: [
        { name: 'React', role: 'Shop and staff area' },
        { name: 'Laravel', role: 'Orders, stock and roles' },
        { name: 'MySQL', role: 'Data and email queue' },
        { name: 'Worker', role: 'Emails, expiry and retention' },
      ],
      screenshots: [
        { src: 'remedessa-shop.webp', alt: 'The shop: medicines and other products with their prices' },
        { src: 'remedessa-review.webp', alt: 'A pharmacist reviewing an order and its prescription' },
      ],
      github: 'https://github.com/amr-abdeltawab-ahmed/remedessa',
    },
    {
      id: 'knotera',
      name: 'Knotera',
      category: 'Automation',
      status: 'Open source',
      featured: false,
      cover: 'workflow.svg',
      coverAlt: 'Illustrated workflow: one step, a decision, and two branches',
      summary: 'Workflow automation on a visual canvas: a small, self-hosted alternative to Zapier, Make and n8n.',
      problem: 'Automation tools hold your credentials and your data on someone else’s server.',
      idea:
        'Run the whole engine as one Go program that you host, and keep every execution in a history you can inspect.',
      features: [
        'Visual editor where every save is a new version',
        'Webhook, schedule and manual triggers',
        'Branches, loops, delays and merges',
        'Slack, GitHub, Gmail, Google Sheets and other steps',
        'Input and output of every step in the history',
      ],
      responsibilities: [
        'Built the workflow engine and its workers in Go.',
        'Kept state in PostgreSQL, so executions continue after a crash without repeating finished steps.',
        'Encrypted credentials and blocked workflows from private networks by default.',
        'Built the editor with React Flow.',
      ],
      tech: ['Golang', 'PostgreSQL', 'Redis', 'React', 'TypeScript', 'Tailwind CSS', 'React Flow', 'Docker'],
      architecture: [
        { name: 'React Flow', role: 'Visual editor' },
        { name: 'Go API', role: 'Workflows and webhooks' },
        { name: 'Redis', role: 'Wakes the workers' },
        { name: 'Go engine', role: 'Runs steps, state in PostgreSQL' },
      ],
      screenshots: [
        { src: 'knotera-editor.webp', alt: 'The editor: a webhook opens a GitHub issue, then posts to Slack' },
        { src: 'knotera-history.webp', alt: 'The history of an execution, with the input and output of a step' },
      ],
      github: 'https://github.com/amr-abdeltawab-ahmed/knotera',
    },
    {
      id: 'rendezly',
      name: 'Rendezly',
      category: 'Booking',
      status: 'Open source',
      featured: false,
      cover: 'week.svg',
      coverAlt: 'Illustrated week calendar with one confirmed booking, beside a clock',
      summary: 'Appointment scheduling on your own server: an open-source alternative to Calendly.',
      problem:
        'Finding a time by email takes a long thread, and scheduling services keep the data for themselves.',
      idea:
        'Share one link. Guests see real availability in their own timezone, and the database makes a double booking impossible.',
      features: [
        'Event types with their own length, buffers, questions and limits',
        'Instant booking or approval by the host',
        'Rescheduling and cancelling without an account',
        'Email reminders with calendar invitations',
        'Google Calendar and Meet',
      ],
      responsibilities: [
        'Built the API and the background worker in Go.',
        'Refused overlapping bookings with a PostgreSQL constraint.',
        'Stored each email and calendar event with the booking change it belongs to, so none is lost.',
        'Built the booking pages and the host dashboard in React.',
      ],
      tech: ['Golang', 'PostgreSQL', 'Redis', 'React', 'TypeScript', 'Tailwind CSS', 'Docker'],
      architecture: [
        { name: 'React', role: 'Booking pages and dashboard' },
        { name: 'Go API', role: 'Availability and bookings' },
        { name: 'PostgreSQL', role: 'Bookings and pending work' },
        { name: 'Go worker', role: 'Email and Google Calendar' },
      ],
      screenshots: [
        { src: 'rendezly-calendar.webp', alt: 'The host’s calendar, with the bookings of a week' },
        { src: 'rendezly-booking.webp', alt: 'A booking page: the guest picks a day and a time in their own timezone' },
      ],
      github: 'https://github.com/amr-abdeltawab-ahmed/rendezly',
    },
    {
      id: 'climundo',
      name: 'Climundo',
      category: 'Climate and GIS',
      status: 'Open source',
      featured: false,
      cover: 'atlas.svg',
      coverAlt: 'Illustrated map of Egypt with climate bands and the Nile',
      summary:
        'A climate data explorer for Egypt: past observations and future scenarios, governorate by governorate.',
      problem: 'Climate records and projections come as large grids that are hard to read for one specific place.',
      idea:
        'Turn the grids into values for each governorate and put them on a map that anyone can filter, compare and download. It grew out of my graduation project and is a new implementation.',
      features: [
        'Map by year, season or month',
        'Observations and two CMIP6 emission scenarios',
        'Up to four governorates compared',
        'Values for a point or a drawn area',
        'CSV, GeoJSON and PNG downloads',
      ],
      responsibilities: [
        'Built the importer that turns climate grids into area-weighted governorate values.',
        'Built the FastAPI service on PostgreSQL and PostGIS.',
        'Kept climate models apart until the last step, to show their mean and range.',
        'Built the map, charts and Arabic layout in React.',
      ],
      tech: ['Python', 'FastAPI', 'PostgreSQL', 'PostGIS', 'React', 'TypeScript', 'Tailwind CSS', 'Docker'],
      architecture: [
        { name: 'Python importer', role: 'CRU TS and CMIP6 files' },
        { name: 'PostgreSQL', role: 'PostGIS, monthly values' },
        { name: 'FastAPI', role: 'Climate data API' },
        { name: 'React', role: 'Map and charts' },
      ],
      screenshots: [
        { src: 'climundo-explore.webp', alt: 'The map of mean temperature by governorate, with filters, a comparison panel and a chart' },
        { src: 'climundo-change.webp', alt: 'Change in mean temperature compared with 1995 to 2014' },
      ],
      github: 'https://github.com/amr-abdeltawab-ahmed/climundo',
    },
    {
      id: 'crewvana',
      name: 'Crewvana',
      category: 'Business',
      status: 'Open source',
      featured: false,
      cover: 'people.svg',
      coverAlt: 'Illustrated leave calendar, staff badge and payslip',
      summary: 'HR for small companies: people, leave, payroll and payslips, in English and Arabic.',
      problem:
        'Small companies keep salaries, leave and national ids in spreadsheets that are easy to break and easy to leak.',
      idea:
        'Put records, time off and monthly pay in one place on the company’s own server, and make a finalized month impossible to change.',
      features: [
        'Employee records, contracts and an org chart',
        'Leave balances, approvals and a team calendar',
        'Payroll with allowances, deductions and bracket rules',
        'Payslips as PDF in English or Arabic',
        'Activity log that shows who opened private data',
      ],
      responsibilities: [
        'Built the server in Rust with axum and sqlx.',
        'Kept money in whole minor units, never as floating point.',
        'Encrypted national ids and bank accounts in the database.',
        'Tested money, permissions and races against a real PostgreSQL.',
      ],
      tech: ['Rust', 'axum', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS', 'Docker'],
      architecture: [
        { name: 'React', role: 'People, leave and payslips' },
        { name: 'Rust and axum', role: 'Access and payroll rules' },
        { name: 'PostgreSQL', role: 'Records and documents' },
      ],
      screenshots: [
        { src: 'crewvana-home.webp', alt: 'The home page: the week, and the leave that waits for a decision' },
        { src: 'crewvana-calendar.webp', alt: 'The team calendar in Arabic, laid out right to left' },
      ],
      github: 'https://github.com/amr-abdeltawab-ahmed/crewvana',
    },
    {
      id: 'enrolera',
      name: 'Enrolera',
      category: 'Education',
      status: 'Open source',
      featured: false,
      cover: 'students.svg',
      coverAlt: 'Illustrated card catalogue drawer holding student records',
      summary: 'Student affairs for one college: records, enrolment, grades, transcripts and requests.',
      problem:
        'When enrolment opens, many students want the same seat, and the office has to keep every rule and record straight.',
      idea:
        'Let students enrol and send requests themselves, while the system checks seats, prerequisites and clashes every time.',
      features: [
        'Student records with search, filters and CSV export',
        'Enrolment with seat, prerequisite and timetable checks',
        'Grades, GPA and printable transcripts',
        'Certificate and leave requests',
        'Four roles and an audit log',
      ],
      responsibilities: [
        'Built the Django API in views, services and repositories.',
        'Locked student and section rows, so the last seat goes to one student.',
        'Tested eight students racing for one seat on a real PostgreSQL.',
        'Built the React app in English and Arabic.',
      ],
      tech: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS', 'Docker'],
      architecture: [
        { name: 'React', role: 'Student and office pages' },
        { name: 'Django', role: 'Rules and permissions' },
        { name: 'PostgreSQL', role: 'Records and audit log' },
      ],
      screenshots: [
        { src: 'enrolera-dashboard.webp', alt: 'The dashboard: counts, waiting requests, and students by department and GPA' },
        { src: 'enrolera-timetable.webp', alt: 'A student’s week: classes by day with their rooms' },
      ],
      github: 'https://github.com/amr-abdeltawab-ahmed/enrolera',
    },
    {
      id: 'lendestra',
      name: 'Lendestra',
      category: 'Finance',
      status: 'Open source',
      featured: false,
      cover: 'ledger.svg',
      coverAlt: 'Illustrated open ledger between two equal stacks of coins',
      summary: 'Peer-to-peer lending with a double-entry ledger and auto-invest. Payments are simulated.',
      problem:
        'When many lenders share one loan, every cent has to add up, even when requests repeat or arrive together.',
      idea:
        'Record every movement as one ledger entry that sums to zero, and let the database refuse anything that does not balance.',
      features: [
        'Loans graded from A to E, with the points shown',
        'Funding in shares, from $25',
        'Repayments, late fees and early payoff',
        'Auto-invest rules for lenders',
        'Portfolio, statements and CSV download',
      ],
      responsibilities: [
        'Designed the double-entry ledger in Django and PostgreSQL.',
        'Made repeated money requests safe with idempotency keys.',
        'Split repayments between lenders so the parts always add up.',
        'Built the scheduler for late fees, defaults and auto-invest.',
      ],
      tech: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS', 'Docker'],
      architecture: [
        { name: 'React', role: 'Market, portfolio and admin' },
        { name: 'Django', role: 'Loans and ledger rules' },
        { name: 'PostgreSQL', role: 'Balanced entries only' },
        { name: 'Scheduler', role: 'Fees, defaults and auto-invest' },
      ],
      screenshots: [
        { src: 'lendestra-loan.webp', alt: 'A loan seen by its borrower: what was repaid, the terms and the schedule' },
        { src: 'lendestra-portfolio.webp', alt: 'A lender’s portfolio: totals, figures by grade, and each share' },
      ],
      github: 'https://github.com/amr-abdeltawab-ahmed/lendestra',
    },
    {
      id: 'ordivana',
      name: 'Ordivana',
      category: 'Commerce',
      status: 'Open source',
      featured: false,
      cover: 'parcel.svg',
      coverAlt: 'Illustrated parcel, coupon and paid receipt on a counter',
      summary:
        'Shop orders and payments: stock, coupons, refunds, and payments that are not taken twice. Payments are simulated.',
      problem:
        'Double clicks, retries and lost connections are how shops charge people twice and sell stock they do not have.',
      idea:
        'Save a payment before sending it, give every request a key, and treat an unknown result as waiting instead of failed.',
      features: [
        'Cart, coupons, tax and shipping worked out by the server',
        'Stock reserved on confirmation and returned when an order expires',
        'Full and partial refunds',
        'Order history for customers and admins',
        'Sales report by day',
      ],
      responsibilities: [
        'Built the Laravel API with controllers, services and repositories.',
        'Allowed one live payment per order with a database constraint.',
        'Handled late gateway answers with signed webhooks and a worker.',
        'Tested parallel requests, and documented the API with OpenAPI.',
      ],
      tech: ['PHP', 'Laravel', 'MySQL', 'RESTful APIs', 'OpenAPI', 'React', 'TypeScript', 'Tailwind CSS', 'Docker'],
      architecture: [
        { name: 'React', role: 'Shop and admin area' },
        { name: 'Laravel', role: 'Orders and payments' },
        { name: 'MySQL', role: 'Data and queue' },
        { name: 'Worker', role: 'Expiry, retries and email' },
      ],
      screenshots: [
        { src: 'ordivana-shop.webp', alt: 'The shop: products with their prices' },
        { src: 'ordivana-pay.webp', alt: 'The payment page, where the result of the simulated gateway is chosen' },
      ],
      github: 'https://github.com/amr-abdeltawab-ahmed/ordivana',
    },
  ],

  /* ------------------------------------------------------------- career */
  career: [
    {
      id: 'homzmart',
      kind: 'Employment',
      organisation: 'Homzmart',
      role: 'Backend Developer',
      type: 'Full time',
      start: '2025-08',
      duties: [
        'Develop and maintain backend features using Laravel, Magento, Django and Golang.',
        'Work with AWS cloud services and use Docker in development workflows.',
      ],
      tech: ['PHP', 'Laravel', 'Magento', 'Python', 'Django', 'Golang', 'MySQL', 'Git', 'Docker', 'AWS'],
    },
    {
      id: 'medicaspace',
      kind: 'Employment',
      organisation: 'Medicaspace',
      role: 'Backend Developer',
      type: 'Part time',
      start: '2025-10',
      duties: [
        'Develop and maintain backend applications using Laravel with a Modular Architecture.',
        'Build RESTful APIs and Blade interfaces backed by MySQL.',
      ],
      tech: ['PHP', 'Laravel', 'Blade', 'Modular Architecture', 'MySQL', 'RESTful APIs', 'Git'],
    },
    {
      id: 'freelance',
      kind: 'Employment',
      organisation: 'Self-employed',
      role: 'Freelancer',
      type: 'Freelance',
      start: '2023-07',
      end: '2025-07',
      duties: ['Built Python automation scripts for repetitive manual work.'],
      achievement: 'Reduced manual tasks by 70%+ through automation.',
      tech: ['Python', 'Selenium', 'OpenAI API', 'Laravel', 'PostgreSQL'],
    },
    {
      id: 'cairo-university',
      kind: 'Education',
      organisation: 'Cairo University',
      role: 'Bachelor’s in Information Systems',
      type: 'Faculty of Computer Science and Artificial Intelligence',
      start: '2021-10',
      end: '2025-07',
      duties: ['Graduation project: Weather Atlas (ECIP), a GIS-powered climate platform.'],
      tech: [],
    },
    {
      id: 'ecpc',
      kind: 'Award',
      organisation: 'ICPC ECPC Qualifications',
      role: 'Honorable Mention',
      type: 'Collegiate programming contest',
      start: '2023-08',
      end: '2023-08',
      duties: [],
      achievement: 'Recognized among 100+ participating teams.',
      tech: [],
    },
  ],

  /* ------------------------------------------------------------- skills */
  skillGroups: [
    { name: 'Languages', skills: ['Python', 'PHP', 'Golang', 'TypeScript', 'JavaScript', 'SQL', 'Java', 'C/C++', 'Rust'] },
    { name: 'Backend', skills: ['Laravel', 'Django', 'Django REST Framework', 'FastAPI', 'Magento', 'axum'] },
    { name: 'Frontend', skills: ['React', 'Next.js', 'TanStack Query', 'Blade', 'Tailwind CSS', 'Bootstrap', 'jQuery', 'AJAX', 'HTML', 'CSS'] },
    { name: 'Databases', skills: ['PostgreSQL', 'PostGIS', 'TimescaleDB', 'MySQL', 'Redis', 'SQL Server', 'MongoDB'] },
    { name: 'Tools and testing', skills: ['AWS', 'Docker', 'GitHub Actions', 'Git', 'Selenium', 'Playwright', 'PHPUnit'] },
    { name: 'Architecture', skills: ['RESTful APIs', 'OpenAPI', 'MVC', 'Modular Architecture', 'Service-Repository Pattern'] },
  ],
  featuredSkill: 'Laravel',

  /* --------------------------------------------------------- recycle bin */
  recycleBin: [
    { name: 'skill-bars-97-percent.css', reason: 'Nobody is 97% good at Git.' },
    { name: 'lorem-ipsum.txt', reason: 'Replaced with actual words.' },
    { name: 'works-on-my-machine.log', reason: 'Docker made it obsolete.' },
    { name: 'final_v2_FINAL_real.zip', reason: 'Git made it obsolete.' },
  ],
}
