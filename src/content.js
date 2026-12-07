// All site copy lives here, so text changes don't touch the layout code.
// Rule: no [bracketed] placeholder text ever reaches the site. An empty string
// hides the thing it belongs to (no email → no email line, no image → no figure).

export const profile = {
  name: 'Stephanie Ogbudu',
  role: 'Business analyst & product designer',
  location: 'Abuja, Nigeria · Remote worldwide',
  availability: 'Available for remote contract & freelance work',
  intro:
    "I'm a business analyst and product designer who turns tangled processes into clear requirements and calm, usable interfaces. Eight years in tech, from enterprise systems to public-sector digitisation.",
  funFact: 'Former cloud architect, current process whisperer',
  funFact2: 'I write faith puzzle books on the side',
  openTo:
    "I'm open to remote contract and freelance work: requirements and process analysis, and wireframes and UX for products.",
  email: '', // e.g. 'hello@example.com' — shown as plain, copyable text
  linkedin: '', // full URL
  dribbble: 'https://dribbble.com/stephanieogbudu',
  cvUrl: '', // link to a PDF once ready
};

// Home page cards, in display order. `study` is the case-study page id.
export const projects = [
  {
    study: 'quiet-mornings',
    title: 'Quiet Mornings',
    meta: 'Self-published · Editorial & systems design · 2026',
    summary:
      'A 164-page faith puzzle book built as a repeating system, and redesigned around the moment the ink choice nearly tripled the cost.',
    tags: [
      { label: 'Editorial design', tone: 'orange' },
      { label: 'Systems', tone: 'orange' },
      { label: 'In production', tone: 'sand' },
    ],
    tile: { tone: 'orange', big: '164', small: 'pages · 8 chapters · 72 activities' },
  },
  {
    study: 'public-sector',
    title: 'Public-sector process documentation',
    meta: 'Federal government · Trade & revenue · 2021 — present',
    summary:
      'Five years mapping statutory procedure against what really happens at the counter, and resolving the gap before anyone builds.',
    tags: [
      { label: 'Process analysis', tone: 'dark' },
      { label: 'BRDs · SOPs · UAT', tone: 'dark' },
      { label: 'Ongoing', tone: 'teal' },
    ],
    tile: { tone: 'dark', big: '2021 →', small: 'trade & revenue modernisation' },
  },
  {
    study: 'workflow',
    title: 'Enterprise workflow automation',
    meta: 'Snapnet Nigeria · Enterprise IT · 2019 — 2021',
    summary:
      'A purchase approval that ran on paper and email, rebuilt as a tracked workflow people could actually see into: eleven steps down to seven.',
    tags: [
      { label: 'Workflow automation', tone: 'teal' },
      { label: 'UI design', tone: 'teal' },
      { label: 'Shipped', tone: 'teal' },
    ],
    tile: { tone: 'teal', big: '11 → 7', small: 'approval steps, with status on screen' },
  },
];

export const currentlyBuilding =
  'EstateCore, a property management platform, and a redesigned civic enrolment journey.';

export const services = [
  { title: 'Requirements & documentation', body: 'BRDs, SOPs and process maps that developers and auditors can both follow.' },
  { title: 'Process redesign & testing', body: 'Map the current process, design a better one, and prove it works through user acceptance testing.' },
  { title: 'Wireframes from requirements', body: 'Turn requirements into clickable flows and wireframes before anyone writes code.' },
];

export const highlightTools = ['Figma', 'Canva', 'SharePoint', 'Nintex', 'SQL', 'BRDs & SOPs', 'UAT'];

export const bio = [
  'I started out in computer science at Babcock University, then spent nearly three years at Snapnet Nigeria, first in technical support and then as a cloud solutions architect and UI/UX designer. There I built workflow automations on SharePoint, PowerApps and Nintex, and designed the screens people used every day.',
  'Since 2021 I have been a business analyst at a federal government agency, on a national trade and revenue modernisation programme: mapping how work really happens, writing the requirements and SOPs, and testing the result through to go-live. Alongside that I design products, and books, of my own.',
  'I like work that sits between people and systems: asking the questions no one has asked yet, then drawing the answer clearly enough that engineers can build it and users never have to think about it.',
];

export const experience = [
  {
    role: 'Business Analyst',
    org: 'Federal government agency, Nigeria',
    dates: 'Jul 2021 — Now',
    points: [
      'Business process analysis for a national trade and revenue modernisation programme: requirements, BRDs and SOPs, user acceptance testing through to go-live, and change management. Heads a documentation unit.',
    ],
  },
  {
    role: 'Cloud Solutions Architect & UI/UX Designer',
    org: 'Snapnet Nigeria',
    dates: 'Mar 2019 — Aug 2021',
    points: ['Built workflow automations on SharePoint, PowerApps and Nintex, and designed their interfaces.'],
  },
  { role: 'Technical Support Specialist', org: 'Snapnet Nigeria', dates: 'Oct 2018 — Feb 2019', points: [] },
  {
    role: 'Independent design & writing',
    org: 'Alongside employment',
    dates: '2020, 2026',
    points: ['Freelance UI/UX (auto-service web app redesign), design writing for DearDesigner, and self-initiated products.'],
  },
];

export const toolkit = [
  { group: 'Design', items: ['Figma', 'Adobe XD', 'InVision', 'Canva'] },
  { group: 'Platforms', items: ['SharePoint', 'PowerApps', 'Power Automate', 'Nintex Forms & Flows', 'Dynamics 365'] },
  { group: 'Technical', items: ['SQL', 'HTML / CSS / JS'] },
  {
    group: 'Skills',
    items: ['Business process analysis', 'BRD & SOP writing', 'UAT', 'Change management', 'Wireframing', 'User flows', 'Design thinking'],
  },
];

export const education = { degree: 'B.Sc Computer Science', detail: 'Babcock University · 2017 · Second Class Upper' };

export const certifications = [
  'Nintex Certified Solutions Professional',
  'SAP Business ByDesign',
  'Scrum Fundamentals',
  'Interaction Design Foundation: Design Thinking',
  'Interaction Design Foundation: UI Design Patterns',
  'Udacity Front-End Nanodegree',
  'WCO AEO Validation',
];

// Case studies. heroSrc / figure src stay empty until a real image exists;
// empty means the image block is not shown at all.
export const caseStudies = {
  'quiet-mornings': {
    eyebrow: 'Case study · Editorial & systems design · 2026',
    title: 'Designing a 164-page book that had to survive a print quote',
    summary:
      'A faith puzzle book for adults, built as a repeating system, and the moment the ink choice nearly tripled the cost.',
    meta: [
      { label: 'Role', value: 'Author, designer, typesetter' },
      { label: 'Format', value: '8.5 × 11 in · 164 pages · print and digital' },
      { label: 'Built in', value: 'Canva · original puzzle construction' },
      { label: 'Status', value: 'In production' },
    ],
    heroSrc: '',
    heroCaption: 'A chapter spread: the opener and the first activity page',
    sections: [
      {
        eyebrow: '01 — The brief I set myself',
        title: 'Eight chapters that had to feel designed, not assembled',
        body: 'Most puzzle books are a hundred unrelated word searches. This one has a spine: eight themed chapters, each built on a single verse, and inside each chapter five puzzle answers are marked. At the end of the chapter a Keystone page asks the reader to write those five answers back into the verse, so they arrive at it having done the work. That mechanism costs almost nothing once a chapter is planned, and it is the thing that makes the book feel authored.',
      },
      {
        eyebrow: '02 — The system',
        title: 'One palette, eight chapters, two printing futures',
        body: 'Each chapter has a colour and a drawn motif: a sunburst for Light, still lines for Rest, an arch for Refuge. The palette was built twice over, once in colour and once as a set of five greys, because the ink decision had not been made and the design had to survive either answer. The motif carries the chapter identity in both versions, which is what let the whole system switch to black ink later without redrawing anything.',
        figures: [
          { src: '', label: 'The chapter palette', caption: 'Eight themes, each with a colour, a tint and a mono equivalent.' },
          { src: '', label: 'The mono set', caption: 'Five greys, used identically in every chapter.' },
        ],
      },
      {
        eyebrow: '03 — The decision that mattered',
        title: 'Two gold words were costing two dollars a copy',
        body: 'The interior was almost entirely black. The colour amounted to a gold chapter title, four small stars and two coloured dots on a maze. But print-on-demand prices ink across the whole book, not the pages that use it: at 164 pages, colour printing cost $5.08 a copy against $2.97 in black. Those few marks were the difference between a book that works at $9.99 and one that needs $13. Converting to the grey set kept every chapter distinguishable and put the price point back.',
      },
      {
        eyebrow: '04 — The craft problems underneath',
        title: 'Margins, contrast and a solver who cannot be told twice',
        body: 'A 164-page perfect-bound book needs a gutter the spine curve does not swallow. Solution highlights had to stay legible with black letters on top, which works in gold at 6.9:1 but fails in indigo at 2.0:1, so the highlight became a 15% tint used in every chapter instead of each chapter’s solid colour. And a puzzle has a quality bar most layouts do not: it has to be solvable. Every grid was verified word by word, and every cipher checked to confirm the given letters reveal enough of the message to open it.',
      },
    ],
    quote: {
      text: 'The ink decision was not a design choice. It was a pricing choice wearing a design choice’s clothes.',
      by: 'Note to self, chapter three',
    },
    outcome: {
      eyebrow: '05 — Outcome',
      title: 'A system that builds the next seven books',
      stats: [
        { value: '8', label: 'chapters' },
        { value: '72', label: 'original activities' },
        { value: '164', label: 'pages' },
      ],
    },
    reflection: {
      eyebrow: '06 — What I take from it',
      title: 'Design the repeat, not the page',
      body: 'The first chapter took weeks because I was designing a page. The system (palette, grid, page order, the five greys) is what made the second chapter fast and will make the eighth faster still. The same is true of every product I have worked on: the leverage is never in the screen, it is in the rule that produces the screen.',
    },
    next: 'public-sector',
  },

  'public-sector': {
    eyebrow: 'Case study · Public-sector digitisation · 2021 — present',
    title: 'Writing down how a country actually clears goods',
    summary:
      'Five years mapping statutory procedure against what really happens at the counter, and resolving the gap before anyone builds.',
    meta: [
      { label: 'Role', value: 'Business analyst, documentation unit' },
      { label: 'Sector', value: 'Federal government · trade and revenue' },
      { label: 'What I did', value: 'Process analysis, BRDs, SOPs, UAT, change management' },
      { label: 'Timeline', value: '2021 — present' },
    ],
    heroSrc: '',
    heroCaption: 'Reconstructed process map, made for this site. No source documents reproduced.',
    sections: [
      {
        eyebrow: '01 — The problem',
        title: 'Requirements that arrive already binding',
        body: 'Most requirements begin with a user need. These begin in legislation. They arrive non-negotiable, and the work is not deciding what the rule should be. It is finding where the written rule and the practised rule have quietly diverged, and resolving that before a single line is built. A documented procedure with four steps routinely turns out to have eleven in practice: the delegation when an approver travels, the resubmission after a rejection, the verbal part-approval nobody records. Those undocumented paths are where the delay lives, and they are invisible to anyone reading the policy.',
      },
      {
        eyebrow: '02 — What I do',
        title: 'The document is the contract',
        body: 'I map how the work actually happens, then write the business requirement documents, standard operating procedures and process models that act as the build contract between the operational teams who do the work and the vendors who build the system. I design and run the user acceptance testing (test planning, execution, defect triage, sign-off through to go-live), and I query the data directly in SQL to validate requirements and investigate defects rather than taking a report’s word for it. I head the unit that does this across several concurrent modules.',
      },
      {
        eyebrow: '03 — The constraint worth knowing',
        title: 'You cannot design for undo',
        body: 'Several actions in a system like this are irreversible in the real world. Once a consignment is released it is gone, and the officer who released it is answerable. So the entire interface budget goes to error prevention rather than error recovery: making the correct action the obvious one, surfacing the governing rule at the point of decision instead of in a manual nobody opens, and never letting a screen imply an authority the user does not hold.',
        figures: [
          { src: '', label: 'Current state, with the exception paths', caption: 'Reconstruction. The documented process and the practised one, side by side.' },
          { src: '', label: 'Redesigned flow', caption: 'Reconstruction. Delegation and status made explicit rather than informal.' },
        ],
      },
    ],
    quote: {
      text: 'Adoption is a design problem wearing a training problem’s clothes.',
      by: 'A conclusion from five years of rollouts',
    },
    outcome: {
      eyebrow: '04 — What transfers',
      title: 'Method, not screenshots',
      note: 'Specifics of the programme are not mine to publish. What is shown here is method.',
    },
    reflection: {
      eyebrow: '05 — What I take from it',
      title: 'The exception path is the product',
      body: 'Ninety percent of cases are ordinary. Reputation is set by the other ten: the resubmission, the absent approver, the consignment that does not fit the category. A process map that only shows the happy path is a description of a system nobody is using.',
    },
    next: 'workflow',
  },

  workflow: {
    eyebrow: 'Case study · Enterprise automation · Snapnet Nigeria · 2019 — 2021',
    title: 'Eleven days, four desks, and nobody knew where the paper was',
    summary:
      'A purchase approval that ran on paper and email, rebuilt as a tracked workflow people could actually see into.',
    meta: [
      { label: 'Role', value: 'Cloud solutions architect & UI/UX designer' },
      { label: 'Client', value: 'Financial services, via Snapnet Nigeria' },
      { label: 'What I did', value: 'Interviews, process mapping, requirements, interface design' },
      { label: 'Built on', value: 'SharePoint · Nintex · Power Automate' },
    ],
    heroSrc: '',
    heroCaption: 'The approval interface, redrawn for this site',
    sections: [
      {
        eyebrow: '01 — The problem',
        title: 'Finance had become a status lookup service',
        body: 'Purchase approvals ran on paper and email. A requisition took eleven days to cross four desks and nobody could say which desk it was sitting on, so people rang finance to ask, and finance spent its week answering.',
      },
      {
        eyebrow: '02 — What I found',
        title: 'Four documented steps, eleven real ones',
        body: 'Interviews across requesters, approvers and finance turned up three steps that existed only in people’s heads: delegation when an approver travelled, resubmission after a rejection, and a verbal part-approval nobody recorded. A RACI settled a year-old argument about who actually owned the second approval. Then the requirements, written so the build team could work from them unaided.',
      },
      {
        eyebrow: '03 — The decision that mattered',
        title: 'They asked for notifications. I argued for the route.',
        body: 'The brief asked for an alert every time a request moved. I argued instead for showing the whole approval route up front, with the current position marked. The calls to finance were not caused by missing alerts; people had no mental model of where a request goes. An alert tells you something happened; a route tells you what happens next. The redesign ran to seven steps, with delegation and status built in rather than worked around.',
        figures: [
          { src: '', label: 'As-is, with exceptions', caption: 'Reconstruction. The real process, including the paths nobody had written down.' },
          { src: '', label: 'The approval interface', caption: 'Reconstruction. Designed inside the platform’s fixed components.' },
        ],
      },
    ],
    quote: {
      text: 'An alert tells you something happened. A route tells you what happens next.',
      by: 'The argument that changed the brief',
    },
    outcome: {
      eyebrow: '04 — Outcome',
      title: 'Eleven steps to seven, and the status question answered on screen',
    },
    reflection: {
      eyebrow: '05 — What I take from it',
      title: 'In enterprise automation, the components are fixed',
      body: 'You rarely get to invent a control. The usability lives in grouping, progressive disclosure and the words on the status label, which is a tighter and more interesting constraint than a blank canvas.',
    },
    next: 'quiet-mornings',
  },
};
