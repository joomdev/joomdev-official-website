export const services = [
  [
    'Consulting',
    'Quickbase Consulting Services',
    'You have a spreadsheet with twelve tabs, three people updating it and no easy way to tell which orders are late. Before building anything, we’ll check whether a simpler change to your existing tools would solve the problem.',
    'A recommendation on what to keep, what to change and which improvement to tackle first.',
    'Discuss My Workflow',
  ],
  [
    'App Development',
    'Custom Quickbase App Development',
    'We design the tables and relationships behind your app, then build forms and dashboards for each role. For example, a technician can close a job from a phone while the office sees which jobs are ready to invoice.',
    'An app your staff have tried with everyday tasks, including corrections, missing details and last-minute changes.',
    'Plan My App',
  ],
  [
    'Process Improvement',
    'Business Process Improvement',
    'When dispatch checks three lists before assigning a job, a faster form only solves part of the problem. We follow the job from request to completion and find the checks that can be combined or removed.',
    'You can see who needs to act on each request and how long it’s been waiting.',
    'Review My Process',
  ],
  [
    'Integrations',
    'Quickbase Integration Services',
    'If a signed contract in your CRM starts a new project, we can connect the two systems. We check which fields should transfer, how to recognize an existing project and who should see failed updates.',
    'If the same order arrives twice or an update fails, your team knows which record to check and how to resolve it.',
    'Connect My Tools',
  ],
  [
    'AI Integration',
    'AI Integration for Quickbase',
    'Turn a long service email into a draft work order. An AI assistant can extract the location and issue, flag missing details and suggest a priority. A dispatcher checks the draft before it becomes a live job.',
    'A small pilot using anonymized requests. Compare the drafts with staff responses and estimate review time and AI usage costs.',
    'Discuss an AI Pilot',
  ],
  [
    'App Repairs',
    'Quickbase Support and Troubleshooting',
    'A report is missing jobs, a formula gives the wrong total or the person who built your app has moved on. Show us one record that looks wrong and one that looks right. We’ll trace the difference before changing the app.',
    'An explanation of the cause, a proposed repair and a way to check that related reports and automations still work.',
    'Get Help With My App',
  ],
  [
    'Data Migration',
    'Spreadsheet and Database Migration',
    'A customer might appear on three sheets under slightly different names. We flag uncertain matches for review and test how orders, files and notes connect before importing the rest.',
    'A trial import, a list of exceptions and a plan to verify records before switching over.',
    'Discuss My Migration',
  ],
  [
    'Pipelines',
    'Quickbase Pipelines and Automation',
    'A purchase request may need a manager’s approval only above a certain amount. We can route the request, record the decision and remind the right person when it’s overdue.',
    'A working Pipeline and instructions for checking what happened when a request stalls.',
    'Plan an Automation',
  ],
  [
    'Training and Support',
    'Quickbase Training and Maintenance',
    'When a team grows, new roles often inherit too much access or the wrong reports. We review permissions, simplify screens and teach your administrator how to handle routine changes.',
    'Role-specific training, administrator notes and an agreed plan for future support.',
    'Discuss Ongoing Support',
  ],
] as const;

export const steps = [
  [
    'Walk Through a Real Task',
    'Bring a typical request and one that went wrong. Together we’ll choose a result to measure, like the time between a signed quote and a scheduled job.',
  ],
  [
    'Agree on Scope and Cost',
    'Identify who needs access, which records belong together and what must connect. Review the proposed work, dependencies and estimate.',
  ],
  [
    'Test Changes Before Release',
    'Use a test app or a Quickbase sandbox where supported. Check permissions with each role, compare report totals and make sure test runs won’t send live emails or update customer accounts.',
  ],
  [
    'Plan the Release and Recovery',
    'Agree on what to back up, who approves the change and how to recover if a check fails. After launch, verify the first records and confirm that connected systems received the right updates.',
  ],
  [
    'Hand Over the App',
    'Walk your administrator through the setup and document the rules. Compare the result with your starting point and decide which improvements are worth doing next.',
  ],
] as const;

export const industries = {
  'Energy & Solar': {
    title: 'Spot Installations Waiting on Permits',
    copy: 'Track each site from signed agreement to inspection. Give schedulers a list of jobs with permits and equipment in place.',
  },
  'Financial Services': {
    title: 'Find Incomplete Applications',
    copy: 'Bring applications from different channels into one queue and show reviewers which documents are still missing.',
  },
  'Home & Field Services': {
    title: 'Schedule the Right Crew',
    copy: 'Match a service request with available technicians and parts. Let the office see completion notes before issuing an invoice.',
  },
  Education: {
    title: 'Coordinate Enrollment',
    copy: 'Give admissions staff one place to check outstanding forms, interview dates and follow-up calls.',
  },
  'Retail & Ecommerce': {
    title: 'Track Returns Across Locations',
    copy: 'Connect a return to its order, warehouse inspection and refund status so support can answer the customer on the first call.',
  },
  'Healthcare & Wellness': {
    title: 'Manage Equipment Requests',
    copy: 'Track supply requests, purchasing approvals and delivery dates across locations without collecting patient information.',
  },
  'Real Estate': {
    title: 'Prepare Units for New Tenants',
    copy: 'Coordinate inspections, repairs and cleaning by unit so leasing staff can see when a property is ready.',
  },
  'Professional Services': {
    title: 'Keep Client Approvals Moving',
    copy: 'Link each deliverable to its reviewer, due date and latest revision so teams can find the decision that’s holding up a project.',
  },
  'SaaS & Technology': {
    title: 'Coordinate Customer Onboarding',
    copy: 'Turn a signed agreement into setup tasks for account managers, engineers and trainers. Flag missed launch dates.',
  },
  'Logistics & Distribution': {
    title: 'Resolve Delivery Exceptions',
    copy: 'Compare expected and actual arrivals. Assign delayed shipments to a dispatcher and keep a record of customer updates.',
  },
};

export const integrations = [
  [
    'CRM',
    'From Signed Deal to Open Project',
    'Salesforce or GoHighLevel',
    'A salesperson marks a deal won. Quickbase creates a project with the customer, scope and start date. The original deal ID helps prevent a second project if the update arrives twice.',
    'crm-consulting-services',
    'Explore CRM Consulting',
  ],
  [
    'Accounting',
    'From Invoice to Payment Status',
    'QuickBooks',
    'When an invoice is paid, the project team needs the payment status without access to the full ledger. We check how to match invoices, handle partial payments and flag unmatched records.',
    '',
    'Discuss Accounting Integration',
  ],
  [
    'Service Desk',
    'From Service Request to Ticket',
    'Jira or an internal help desk',
    'A field technician reports a fault. The integration can create a ticket and write its reference back to Quickbase so dispatch can follow the repair without calling support.',
    'business-process-automation',
    'Explore Workflow Automation',
  ],
  [
    'Documents',
    'From Project Record to Shared Files',
    'SharePoint',
    'Keep files in your document library and link them to the right project. We check which staff can open the links and what should happen when a file moves.',
    '',
    'Discuss Document Integration',
  ],
  [
    'AI Assistant',
    'From Customer Email to Draft Job',
    'Optional AI integration',
    'An assistant can suggest a job description, identify missing details and flag urgent requests. A dispatcher checks the draft before saving it. Start with anonymized messages and compare review time with manual entry.',
    'ai-agent-development-services',
    'Explore AI Agent Development',
  ],
] as const;

export const faq = [
  [
    'What is Quickbase, and when is it useful?',
    'Quickbase is a low-code platform for building business applications. It’s useful when several people need to update related records, follow approval rules or see different views of the same work. A simple list managed by one person may be easier to keep in a spreadsheet.',
  ],
  [
    'Do I need a Quickbase consultant or a developer?',
    'A consultant helps decide what to change and whether Quickbase fits. A developer builds or repairs the forms, reports and connections. You can hire JoomDev for either part or ask us to handle both.',
  ],
  [
    'Do I need a Quickbase subscription before talking to JoomDev?',
    'No. We can discuss your process and the people who need access before you buy. We’ll identify which features to check with Quickbase and what you could test first.',
  ],
  [
    'Can you build a custom CRM in Quickbase?',
    'Yes. We can connect customers, contacts, opportunities and follow-up tasks in one app. If you already have a CRM, we’ll compare extending it with building a separate Quickbase app for operations.',
  ],
  [
    'Can you take over an app built by someone else?',
    'Yes. We start by reviewing the tables, permissions, formulas and connected services. We’ll flag dependencies on former employees’ accounts and agree on what needs fixing first.',
  ],
  [
    'Can I hire a Quickbase developer for a single fix?',
    'Yes. Tell us what you expected, what happened instead and how often it happens. A screenshot with sensitive details removed can help us narrow down the issue.',
  ],
  [
    'Can you move data from Excel or an old database?',
    'Yes, if the source allows us to export the records you need. We check identifiers, duplicates and relationships first. Spreadsheet formulas, macros and attachments need a separate review because they may not transfer directly.',
  ],
  [
    'Can Quickbase work alongside our CRM or accounting software?',
    'Often, yes. We check the available connectors, API access and subscription requirements for each system. For example, sales can keep using the CRM while the delivery team manages project milestones in Quickbase.',
  ],
  [
    'What are Quickbase Pipelines?',
    'Pipelines automate steps within Quickbase and across connected tools. For example, a change in order status can trigger a task for dispatch. We test what happens if required information is missing or the same update arrives twice.',
  ],
  [
    'Can different teams see different information?',
    'Yes. We agree on what each role should see and change, then test representative accounts. A technician might need a job address and instructions while only a manager needs to see the contract value.',
  ],
  [
    'Can you make changes while we keep using the app?',
    'We plan changes around your busiest hours and test them away from live records where possible. For a major import or structural change, we may recommend a short pause and a check for updates made during the move.',
  ],
  [
    'Can you investigate a slow Quickbase app?',
    'Yes. Show us a specific report, screen or action that takes too long. We’ll check filters, formulas, relationships and record volume, then compare the same task before and after a change.',
  ],
  [
    'Can you build a custom Quickbase API integration?',
    'Yes, when both systems allow the required access. We check authentication, field mappings, update frequency and how to recover missed requests. A small test can confirm feasibility before a larger build.',
  ],
  [
    'Can AI work with our existing Quickbase records?',
    'Potentially. First decide which fields the assistant can read, where the data will be processed and who reviews the output. A simple routing rule may cost less if every request follows the same pattern.',
  ],
  [
    'How much does Quickbase development cost?',
    'A report repair is a smaller job than replacing several spreadsheets and connecting billing software. We estimate development, migration, testing and training based on your scope. Budget separately for platform subscriptions and any ongoing support.',
  ],
  [
    'How long will it take?',
    'We can estimate a targeted fix once we can reproduce it. For a new app, the main variables are data quality, access to connected tools and staff availability for testing. We can estimate a first release separately from later features.',
  ],
  [
    'Can a developer work alongside our internal team?',
    'Yes. Share your backlog, expected workload and preferred meeting hours. We can discuss a one-time assignment or ongoing help and confirm availability, billing terms and response expectations before you commit.',
  ],
  [
    'Who owns the Quickbase app and custom code?',
    'Ownership and access depend on your platform account and project agreement. Confirm who controls app administration, external code repositories, hosting and integration accounts. Include the documentation and access another developer would need in the handover.',
  ],
  [
    'Will our staff be able to maintain the app?',
    'We can include administrator training and documentation in the project. Agree on account ownership, permissions and who will maintain integrations before launch. We can also provide ongoing help if you prefer.',
  ],
  [
    'What happens after I send a request?',
    'We’ll review the task, clarify anything that affects feasibility and suggest a starting point. For a repair, that may mean reproducing the issue first. For a new app, we’ll identify what belongs in the first release and what we need to estimate it.',
  ],
] as const;
