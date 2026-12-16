export const slug = 'wordpress-plugin-development-services';
export const url = 'https://www.joomdev.com/services/' + slug + '/';
export const modules = [
  ['store', 'Store', 'Custom Checkout', 'Ask wholesale customers for a purchase order number.'],
  ['automation', 'AI', 'Editorial Assistant', 'Draft a summary for an editor to approve.'],
  ['book', 'Courses', 'Course Enrollment', 'Give a learner access when payment clears.'],
  ['people', 'CRM', 'Lead Routing', 'Send a quote request to the right sales team.'],
  ['layout', 'Elementor', 'Custom Widgets', 'Let editors build a comparison table from product data.'],
  ['layers', 'Approvals', 'Review Queue', 'Route a price change to a manager before publication.'],
] as const;
export const requirements = [
  ['WordPress website', 'Approval workflow', 'Staff dashboard', 'Custom search', 'CRM integration'],
  ['WooCommerce store', 'Wholesale pricing', 'Checkout fields', 'Stock sync', 'Order notifications'],
  ['Learning platform', 'Course enrollment', 'Progress reports', 'Certificates', 'CRM sync'],
  ['Membership site', 'Access rules', 'Renewal reminders', 'Member portal', 'Account sync'],
  ['Elementor website', 'Custom widget', 'Dynamic content', 'Display rules', 'Form routing'],
  [
    'Existing plugin',
    'Add a feature',
    'Fix a bug',
    'Modernize code',
    'Add AI',
    'Connect an API',
    'Ongoing maintenance',
  ],
  ['Commercial product', 'First release', 'Upgrade path', 'Premium features', 'Release testing'],
  ['SaaS connector', 'Account linking', 'API integration', 'Usage reporting', 'Background sync'],
] as const;
export const layers = [
  [
    'Date Picker',
    'The calendar greys out dates that fall inside the notice period and tells customers when they can book.',
  ],
  [
    'Booking Rules',
    'The plugin counts working days using the business time zone, weekend schedule and holiday list.',
  ],
  [
    'WordPress Hooks and APIs',
    'If the booking plugin provides a filter for available dates, our add-on can adjust that list whenever the calendar loads.',
  ],
  [
    'Permissions and Validation',
    'Only authorized staff can change the notice period. When a customer submits a date, the server checks the rule again.',
  ],
  [
    'Saved Reservations',
    'We check that the confirmed date matches the calendar entry and confirmation email. We also test what happens when a customer reschedules.',
  ],
] as const;
export const flows = [
  [
    'WooCommerce',
    'Wholesale Checkout',
    'A trade buyer needs a purchase order number. A retail buyer should never see that field. We map the rule to your checkout and check that it survives order edits and refunds.',
    [
      ['Cart', 'Apply trade pricing to an approved account.'],
      ['Checkout', 'Validate the purchase order field before payment.'],
      ['Payment', 'Wait for payment confirmation before fulfillment.'],
      ['Inventory', 'Send the order once and reconcile available stock.'],
      ['Confirmation', 'Notify the buyer and record the accounting reference.'],
    ],
  ],
  [
    'CRM & ERP',
    'From Quote Form to Sales Team',
    'When a quote request comes in, the right salesperson needs it once. We match the customer in your CRM and let staff retry a failed transfer without creating a duplicate lead.',
    [
      ['Form', 'Capture the requested service and region.'],
      ['WordPress', 'Check required fields and the contact preference.'],
      ['CRM', 'Match the customer before creating a new record.'],
      ['Assignment', 'Route the request to the regional team.'],
      ['Follow-up', 'Show the delivery result to staff.'],
    ],
  ],
  [
    'AI assistant',
    'Product Drafts With Editorial Review',
    'An editor can turn approved product details into a first draft inside WordPress. We agree on what the AI service can receive and retain, limit request costs and keep API keys on the server.',
    [
      ['Product editor', 'Choose approved product facts.'],
      ['Server', 'Check access, remove private fields and apply a usage limit.'],
      ['AI model', 'Request a short draft. Keep the original if the service fails.'],
      ['Review', 'Flag missing facts and let an editor correct inaccurate wording.'],
      ['Publication', 'Save only the approved copy in WordPress.'],
    ],
  ],
] as const;
export const checks = [
  [
    'WordPress and PHP',
    'Activate on the agreed baseline and target releases. Check scheduled jobs and errors after an upgrade.',
  ],
  [
    'WooCommerce',
    'Try the store’s checkout flow, including refunds. Check order reads and writes with High-Performance Order Storage (HPOS).',
  ],
  [
    'Elementor and Themes',
    'Compare the editor preview with the published layout. Change themes and check saved widget settings.',
  ],
  [
    'Multisite',
    'Compare network activation with activation on one site. Check settings and access separately on each site.',
  ],
  [
    'Browsers and Hosting',
    'Repeat the critical task on mobile and desktop with the intended cache, queue and hosting configuration.',
  ],
  [
    'Upgrade and Recovery',
    'Start with existing data, apply the update and compare saved records. Rehearse the recovery plan before release.',
  ],
] as const;
export const steps = [
  [
    'Define the Outcome',
    'Tell us what a customer or staff member needs to do. Together we decide how to tell when the feature works.',
  ],
  [
    'Review the Existing Site',
    'We check for existing settings or extensions that could save you development time.',
  ],
  ['Plan the First Release', 'Agree on screens, data ownership, extension points, milestones and what can wait.'],
  ['Build the Plugin', 'Implement the workflow using WordPress APIs and review working screens with your team.'],
  [
    'Test the Plugin',
    'Try the feature with different user roles, test failed requests and check page speed before and after installation.',
  ],
  [
    'Release and Hand Over',
    'Deploy to the approved environment or prepare a distribution package, release notes and setup instructions.',
  ],
  [
    'Maintain the Product',
    'Use bug reports and customer feedback to prioritize fixes and decide when to support new WordPress and PHP versions.',
  ],
] as const;
export const faqGroups = [
  {
    heading: 'Cost, Timing and Hiring',
    items: [
      [
        'How much does custom WordPress plugin development cost?',
        'We quote each project after reviewing the feature, integrations and testing requirements. If you have a budget in mind, we can identify what fits in the first release and what can wait.',
      ],
      [
        'How long will the first release take?',
        'We estimate the schedule once we know what needs to work on day one and which systems we can test against. If you have a launch date, tell us which features would block it.',
      ],
      [
        'Can I hire a dedicated WordPress plugin developer?',
        'Yes. Tell us how often you release updates and where your team needs help. We’ll discuss availability, code reviews and who handles each release.',
      ],
    ],
  },
  {
    heading: 'Adding Features to an Existing Plugin',
    items: [
      [
        'Can you add just one feature to my existing plugin?',
        'Yes. Send the plugin name and version, what happens today and what should happen instead. We can estimate that change on its own.',
      ],
      [
        'Do I need a custom plugin or can I use an existing one?',
        'Start with the closest existing option. If configuration handles the job, use it. When a key step is missing, we look for a supported extension point before proposing a new build.',
      ],
      [
        'Can you customize a premium plugin without losing changes during updates?',
        'We review its license and hooks first. A companion plugin keeps changes separate from vendor files. Updates still need testing because the vendor can change its APIs.',
      ],
      [
        'What if I don’t have the original developer or source code?',
        'Start with the plugin name, a public link and a description of the problem. We can review public documentation first. Changes to private code require authorized access and permission to modify it.',
      ],
      [
        'Can you take over an older plugin?',
        'Yes. We review the source, reproduce reported issues and identify data that must survive the upgrade before recommending a repair, refactor or migration.',
      ],
    ],
  },
  {
    heading: 'WooCommerce, Elementor and Integrations',
    items: [
      [
        'Can you build a WooCommerce extension for my checkout?',
        'Yes. Share how your store handles pricing, payment and fulfillment. We check whether it uses checkout blocks or a classic checkout before choosing an integration.',
      ],
      [
        'Can you add a custom Elementor widget?',
        'Yes. We can define editable fields, responsive controls and dynamic content, then check the saved page in the editor and on the front end.',
      ],
      [
        'Can a plugin automate membership or course access?',
        'Yes. We map enrollment, renewals, failed payments and cancellations to the access rules your learning or membership platform supports.',
      ],
      [
        'Can you connect my plugin to a CRM or ERP?',
        'Yes, where the systems provide suitable access. We review API documentation, field mapping, rate limits and how to reconcile failed updates.',
      ],
      [
        'Can you add AI to an existing plugin?',
        'We start with a narrow task like drafting a summary. We define permitted inputs, review steps, cost limits and a fallback for unavailable or inaccurate results.',
      ],
    ],
  },
  {
    heading: 'Testing and Data Protection',
    items: [
      [
        'Will my theme and other plugins work with the new version?',
        'We agree on specific combinations and test them on a representative site. Share custom themes, multisite requirements and any plugins that affect the same screens.',
      ],
      [
        'Will my existing orders, settings and customer data be preserved?',
        'We identify which records the change touches, test migrations on a copy and compare the results before release. If a change could affect live records, we plan a backup and recovery procedure first.',
      ],
      [
        'Can I test the feature before it goes live?',
        'Yes. We agree on a test environment and review the feature with you. For a booking rule, you might try a valid date, an unavailable date and a change to an existing booking.',
      ],
    ],
  },
  {
    heading: 'Ownership, Launch and Support',
    items: [
      [
        'Can you help me sell a plugin or submit it to WordPress.org?',
        'We can plan packaging, onboarding, version upgrades and documentation. Distribution and licensing depend on your model. WordPress.org reviews submissions independently.',
      ],
      [
        'Who owns the source code?',
        'Your project agreement determines who owns the custom code and who can reuse or distribute it. If you plan to sell the plugin, settle those rights and repository access before development begins. Third-party licenses still apply.',
      ],
      [
        'What do I receive at handover?',
        'We agree on deliverables before work starts. A new plugin may need an installable ZIP and setup guide. For an existing product, your team may prefer a code review and release notes in your repository.',
      ],
      [
        'Who fixes bugs after launch?',
        'We offer ongoing maintenance. The agreement specifies who investigates bugs, what fixes are covered and when additional charges apply. Tell us if you need support during a particular launch window.',
      ],
    ],
  },
] as const;
export const faq = faqGroups.flatMap((group) =>
  group.items.map(([question, answer]) => [question, answer] as const),
);
export const industries = Object.fromEntries(
  [
    [
      'Energy & Solar',
      'Solar Quote Calculator',
      'Turn roof and usage inputs into a quote request for the local sales team.',
    ],
    [
      'Financial Services',
      'Application Review',
      'Route submitted documents to the assigned reviewer and track status changes.',
    ],
    [
      'Home & Field Services',
      'Service Scheduling',
      'Offer appointment windows by service area and technician availability.',
    ],
    ['Education', 'Course Enrollment', 'Unlock course modules after payment and report progress to instructors.'],
    [
      'Retail & Ecommerce',
      'Trade Accounts',
      'Apply account pricing, case quantities and purchase order rules at checkout.',
    ],
    [
      'Healthcare & Wellness',
      'Appointment Requests',
      'Route a booking request to the right location and staff role.',
    ],
    [
      'Real Estate',
      'Property Feeds',
      'Import listing changes and let buyers filter by neighborhood and availability.',
    ],
    ['Professional Services', 'Client Portals', 'Give clients a place to review drafts and approve a milestone.'],
    [
      'SaaS & Technology',
      'Account Connection',
      'Connect a site to a SaaS account and show sync status inside WordPress.',
    ],
    [
      'Logistics & Distribution',
      'Distributor Ordering',
      'Show available inventory by warehouse and send orders to fulfillment.',
    ],
  ].map(([key, title, copy]) => [key, { title, copy }]),
);
