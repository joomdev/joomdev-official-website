// Goal, architecture, journey, integration, discovery question, next step
export const goals = [
  [
    'Replace spreadsheets',
    'We turn your workbook into a searchable database so staff can update one record without emailing copies.',
    'Import rows → Check duplicates → Assign an owner → Approve → Report',
    'CRM and email reminders',
    'Which file wins when two versions disagree?',
    'Plan My Spreadsheet Migration',
  ],
  [
    'Launch a SaaS product',
    'We build separate customer workspaces and connect plan limits to billing so you can offer a trial and convert it to a paid account.',
    'Register → Choose a plan → Invite a teammate → Track usage',
    'Payment provider and analytics',
    'What should a trial user accomplish before paying?',
    'Scope My SaaS Product',
  ],
  [
    'Build a customer portal',
    'We connect a secure sign-in to your customer records so people can track a request without calling your team.',
    'Open a request → Upload a file → Check progress → Pay an invoice',
    'Help desk and accounting',
    'Can several contacts act for the same account?',
    'Plan My Customer Portal',
  ],
  [
    'Automate internal processes',
    'We route each request to the right approver and flag exceptions before they hold up the queue.',
    'Submit → Route by amount → Review → Notify the team',
    'HR or purchasing system',
    'Who takes over when the approver is away?',
    'Map My Workflow',
  ],
  [
    'Develop a dashboard',
    'We combine sales and inventory data so managers can trace a missed target back to the orders behind it.',
    'Select a region → Compare targets → Inspect late orders',
    'ERP and sales pipeline',
    'How recent must each figure be to act on it?',
    'Define My Reports',
  ],
  [
    'Build a marketplace',
    'We build buyer and seller accounts around a shared order history so your team can resolve disputes.',
    'List a service → Match a buyer → Confirm delivery → Release payment',
    'Seller verification and payouts',
    'Who handles a disputed order?',
    'Discuss My Marketplace',
  ],
  [
    'Create a booking platform',
    'We hold a slot during checkout and release it if payment expires, helping prevent double bookings.',
    'Find a slot → Reserve → Pay → Receive a reminder',
    'Calendars and text messages',
    'When does an unpaid hold expire?',
    'Plan My Booking System',
  ],
  [
    'Modernize existing software',
    'We replace one slow or outdated screen first and keep the rest of the application running during the transition.',
    'Map dependencies → Pilot one screen → Reconcile data → Switch over',
    'Existing database and identity provider',
    'Which operations must stay live during migration?',
    'Review My Existing App',
  ],
  [
    'Connect business systems',
    'We match records across systems and give staff a queue for failed updates so they can fix missing information.',
    'Receive an event → Match IDs → Update records → Flag exceptions',
    'CRM, inventory and invoicing APIs',
    'Which system owns each field?',
    'Review My Integrations',
  ],
  [
    'Introduce AI',
    'We connect an assistant to approved documents so support staff can verify the source before sending a reply.',
    'Ask a question → Check sources → Edit a draft → Approve',
    'Knowledge base and support tickets',
    'Which information must stay out of the model?',
    'Explore AI for My App',
  ],
  [
    'Build an MVP',
    'We build one complete customer journey and track where users stop so you can decide what to fund next.',
    'Prototype → Invite testers → Record completion → Interview users',
    'Sign-in and product analytics',
    'What evidence would justify a second release?',
    'Define My MVP',
  ],
  [
    'Maintain an application',
    'We reproduce failures in a test environment and add automated checks to catch repeat problems before a release.',
    'Reproduce an issue → Patch → Run tests → Release → Monitor',
    'Error logs and deployment pipeline',
    'What would an hour of downtime interrupt?',
    'Discuss App Support',
  ],
] as const;

export const services = [
  [
    'Custom Web Application Development',
    'A quoting tool for a distributor might need contract pricing, stock checks and manager sign-off before sales can send an offer. We design the screens, database and business rules together so everyone sees the same terms, from the first draft to the accepted quote.',
  ],
  [
    'SaaS Application Development',
    'Start with what a paying customer needs to accomplish on day one. We design sign-up, workspaces, permissions, subscription plans and billing around that task. Product analytics show your team where trial users stall and which features they come back to.',
  ],
  [
    'MVP and Startup Product Development',
    'Can a buyer find a seller, book a service and complete payment? For a marketplace MVP, we prototype that journey and build it for a small group of customers. Your team can test demand before investing in recommendations, loyalty programs or a mobile app.',
  ],
  [
    'Customer and Partner Portals',
    'Our web portal development services give customers, suppliers and partners a signed-in place to manage their accounts. We connect the portal to your existing tools so a buyer can check an order, download a receipt or raise a support ticket without waiting for an email.',
  ],
  [
    'Enterprise Web Application Development',
    'A regional office needs its own numbers. Head office needs the whole picture. We build department-specific views over shared data, connect ERP and CRM systems, and add single sign-on, access controls and a history of sensitive changes.',
  ],
  [
    'Business Dashboard Development',
    'A weekly report can hide a stock shortage until Friday. We bring warehouse quantities, open orders and supplier lead times into a dashboard that shows when the data last changed. Buyers can trace a shortfall to individual orders and decide what to replenish.',
  ],
  [
    'Progressive Web App Development Services',
    'For field crews who lose reception, we can store selected forms on the device and retry uploads when coverage returns. We test installation, push notifications and background sync on the browsers your crews use, then flag any tasks that need a native app.',
  ],
  [
    'Low-Code Application Development',
    'A team managing equipment requests may get everything it needs from Quickbase or Smartsheet. We compare licenses, integrations, customization and data export options against a custom build. If low-code fits, we configure the forms, access rules and reports.',
  ],
  [
    'AI Web Application Development',
    'Give support staff a way to search approved manuals in everyday language. We can connect an assistant to those documents, display the source beside each draft and route uncertain answers to a specialist. Your team decides which actions require a person to sign off.',
  ],
  [
    'API Development and Integration',
    'A payment can clear while the order still shows as unpaid. We build and test REST or GraphQL APIs, webhooks and retry logic across checkout, fulfillment and accounting. Staff can identify missed updates and resolve them without entering a second payment.',
  ],
  [
    'Web Application Modernization',
    'An aging framework can make even small changes expensive. We trace the dependencies behind the affected feature, test an upgrade and compare that effort with replacing a module. For a staged migration, we plan how the old and new versions will share data.',
  ],
  [
    'Web Application Maintenance and Support',
    'We investigate errors, add regression tests and monitor releases. A maintenance plan can also cover security patches, database performance, third-party API changes and new features. Agree on incident priorities, coverage hours and escalation contacts before launch.',
  ],
] as const;

export const steps = [
  [
    'Discovery and Scope',
    'Bring a redacted form, sketch or existing app. We map the most important task, the exceptions and what counts as a successful release.',
  ],
  [
    'Application Architecture',
    'Decide where data lives, how users sign in and which systems need access. Identify risky dependencies before committing to a schedule.',
  ],
  [
    'UI and UX Design',
    'Try a clickable prototype with customers and staff. Adjust navigation, forms and error messages while changes are inexpensive.',
  ],
  [
    'Front-End and Back-End Development',
    'Build working features in stages. Review the browser interface alongside the server rules that enforce permissions and validate inputs.',
  ],
  [
    'Data Migration and API Integration',
    'Run a trial import, reconcile totals and test failures such as duplicate events and unavailable services.',
  ],
  [
    'Testing and Quality Assurance',
    'Check access across roles, keyboard navigation, supported browsers and performance under expected traffic.',
  ],
  [
    'Deployment and Handover',
    'Rehearse the rollout and rollback, verify backups and walk administrators through their tasks.',
  ],
  [
    'Maintenance and Improvement',
    'Review incidents, usage and customer feedback. Prioritize fixes and feature requests for the next release.',
  ],
] as const;

export const industries = {
  'Energy & Solar': {
    title: 'Solar Installation Tracking',
    copy: 'Give homeowners a timeline for site surveys, permits and installation while crews update milestones in the field.',
  },
  'Financial Services': {
    title: 'Application Processing',
    copy: 'Let applicants submit documents and check outstanding items while reviewers manage their own queues.',
  },
  'Home & Field Services': {
    title: 'Dispatch and Scheduling',
    copy: 'Match available technicians to visits and share appointment changes with customers.',
  },
  Education: {
    title: 'Student Enrollment Portals',
    copy: 'Let students select courses and check prerequisites before staff confirm enrollment.',
  },
  'Retail & Ecommerce': {
    title: 'Wholesale Ordering',
    copy: 'Show each buyer contract pricing, stock availability and repeat orders in a business account.',
  },
  'Healthcare & Wellness': {
    title: 'Appointment Management',
    copy: 'Let clients reschedule visits and help reception teams fill cancellations from a waiting list.',
  },
  'Real Estate': {
    title: 'Property Management',
    copy: 'Give tenants a repair request history and let property managers coordinate vendors across buildings.',
  },
  'Professional Services': {
    title: 'Client Workspaces',
    copy: 'Keep file versions, client comments and milestone decisions together for each engagement.',
  },
  'SaaS & Technology': {
    title: 'Subscription Management',
    copy: 'Let account owners invite teammates, track usage and adjust a plan without opening a support ticket.',
  },
  'Logistics & Distribution': {
    title: 'Shipment Tracking',
    copy: 'Surface delayed deliveries and missing proof of delivery so dispatchers can follow up with the right carrier.',
  },
};

export const faqGroups = [
  {
    title: 'Planning Your Product',
    items: [
      [
        'What is the difference between a website and a web application?',
        'A website can explain a service. A web application lets visitors use it. A hotel site might publish room descriptions and also let guests change reservations against live availability. Both functions can share one domain.',
      ],
      [
        'What do JoomDev’s web app development services include?',
        'We can take on discovery, UX design, full-stack development, API integration, migration, testing, deployment and support. You can also bring us in for one part of a project, such as replacing an unreliable integration.',
      ],
      [
        'Should I buy software, use low-code or build a custom app?',
        'Choose an existing product if it handles your core tasks. Compare low-code tools for forms and reports that change frequently. Custom development is worth exploring when the customer experience, pricing rules or integrations give your business an advantage.',
      ],
      [
        'Should I build a web app or a mobile app first?',
        'Start with a responsive web app if users need access through a link across phones and computers. A progressive web app can support selected offline tasks. Test a native app first if the product depends on extensive background processing or device hardware.',
      ],
      [
        'Can you convert Excel or Google Sheets into a web app?',
        'Yes. We map formulas, clean up duplicates and run a trial import. Your team can compare totals and check access before retiring the original file. You can keep exports for analysis.',
      ],
    ],
  },
  {
    title: 'Budget and Hiring',
    items: [
      [
        'How much does it cost to build a web app?',
        'A useful estimate separates the core build from integrations, migration and running costs. A searchable catalog is a smaller project than one with negotiated pricing, live inventory and checkout. Send the essential customer journey and the systems involved so we can scope the work.',
      ],
      [
        'How long will development take?',
        'We need the feature list, integration requirements and review schedule to estimate a launch date. A working prototype can be a separate milestone while your team arranges access to external systems.',
      ],
      [
        'Can I hire web app developers to work alongside my team?',
        'Tell us which skills you need, the codebase you use and who manages releases. We’ll confirm availability, responsibilities and how code reviews fit into your team’s schedule before proposing an engagement.',
      ],
      [
        'Can you quote a fixed price?',
        'A fixed quote depends on agreed deliverables, acceptance tests and a process for changes. If an inherited codebase or undocumented API makes the work uncertain, it helps to scope a technical review first.',
      ],
      [
        'How will we review progress?',
        'Agree on a project contact, review cadence and decision process at kickoff. For a phased build, review working features against the agreed tasks and record changes to scope before the next phase.',
      ],
    ],
  },
  {
    title: 'Security, Ownership and Launch',
    items: [
      [
        'How do you keep customer accounts separate?',
        'We define which organization owns each record and check permissions on the server. Tests cover direct links, file downloads, search results and reports across accounts. Some products need separate databases or environments.',
      ],
      [
        'Who owns the source code and data?',
        'The project agreement determines ownership and handover rights. Before you sign, confirm repository access, third-party licenses, hosting accounts, data exports and what documentation you’ll receive.',
      ],
      [
        'Can you use my existing cloud infrastructure?',
        'We can assess your hosting environment, deployment process and access restrictions. For a migration, we plan backup and restore tests and a way to roll back before moving live traffic.',
      ],
      [
        'Can I add AI without sharing all my business data?',
        'Start with a limited set of approved documents. Decide which fields may reach the model, how long the provider keeps them and who can view the result. Restrict retrieval to the signed-in user’s permissions.',
      ],
    ],
  },
  {
    title: 'Existing Apps and Support',
    items: [
      [
        'Can you take over an unfinished web application?',
        'Yes. We review the repository, setup instructions, dependencies and open issues under agreed access controls. The first goal is to reproduce the build and identify what blocks a safe release.',
      ],
      [
        'Can you speed up a slow app without rebuilding it?',
        'Often, yes. We measure the affected screen, API requests and database queries to locate the delay. A targeted fix may be enough. We can then test the same task under comparable load.',
      ],
      [
        'What happens after launch?',
        'Maintenance can cover monitoring, bug fixes, dependency updates, backups and new functionality. We agree on coverage, incident priorities and response windows separately so you know who handles each issue.',
      ],
    ],
  },
] as const;
export const faq = faqGroups.flatMap((group) => [...group.items]);
