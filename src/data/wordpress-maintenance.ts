export const url = 'https://www.joomdev.com/services/wordpress-website-maintenance-services/';
export const inquiry = '#care-contact';
export const inclusions = [
  'WordPress core updates',
  'Plugin updates',
  'Theme updates',
  'Daily cloud backups',
  'Security monitoring',
  'Malware monitoring',
  'Uptime monitoring',
  'Speed optimization within scope',
  'Priority support',
  'Maintenance reports',
  'Dedicated project manager',
];
export const money = (value: number) => '$' + value.toLocaleString('en-US');
export const plans = [
  {
    name: 'Essential',
    monthly: 49,
    equivalent: 49,
    hours: 1,
    copy: 'For occasional edits to a small business site.',
  },
  {
    name: 'Enhanced',
    monthly: 99,
    equivalent: 89,
    hours: 2,
    copy: 'For regular page edits and form changes.',
    recommended: true,
  },
  {
    name: 'Ultimate',
    monthly: 179,
    equivalent: 161,
    hours: 4,
    copy: 'For recurring layout fixes and plugin support.',
  },
  {
    name: 'Growth',
    monthly: 299,
    equivalent: 269,
    hours: 8,
    copy: 'For teams with a weekly list of site changes.',
  },
].map((p) => ({
  ...p,
  id: p.name.toLowerCase(),
  annual: p.equivalent * 12,
  savings: (p.monthly - p.equivalent) * 12,
}));
export const start = money(Math.min(...plans.map((p) => p.equivalent)));
export const steps = [
  [
    'Tell Us What Needs Attention',
    'Send your public URL and a short list of problems or planned changes. We’ll help you estimate the developer time you need.',
  ],
  [
    'Review Your WordPress Setup',
    'We arrange access securely, then review your hosting, software versions, custom code, backups and security settings.',
  ],
  [
    'Agree on the Work',
    'We flag existing problems and discuss any extra work before setting up daily backups and monitoring.',
  ],
  [
    'Update and Test',
    'We check compatibility, apply updates and test the parts of your site you rely on, such as bookings or checkout.',
  ],
  [
    'Prioritize Your Requests',
    'Your project manager helps you decide which fixes and improvements to tackle with your monthly hours.',
  ],
  [
    'Review the Results',
    'Your maintenance report shows what changed and what still needs attention. Together we set priorities for the next month.',
  ],
] as const;

export const faqGroups = [
  {
    heading: 'Plans and Billing',
    items: [
      [
        'How much does WordPress website maintenance cost?',
        `Essential starts at ${start} USD per month for updates, daily backups, monitoring, priority support and one developer hour.`,
      ],
      [
        'Is annual billing worth it?',
        `Essential costs the same either way. Enhanced costs ${money(plans[1].annual)} upfront or ${money(plans[1].monthly)} monthly. Paying annually saves ${money(plans[1].savings)} a year for the same ${plans[1].hours} hours each month.`,
      ],
      [
        'Can one plan cover several websites?',
        'Multiple sites need a quote. Send each URL and mention shared plugins, themes or a WordPress multisite setup.',
      ],
      [
        'Can I upgrade, downgrade or cancel?',
        'Request changes through your project manager. Check the effective date and refund terms before prepaying for a year.',
      ],
      [
        'Does the price cover hosting and premium plugin renewals?',
        'Budget for hosting and licenses separately unless your quote includes them. Check who owns licenses bought by a previous developer.',
      ],
    ],
  },
  {
    heading: 'Developer Hours and Support',
    items: [
      [
        'How do I know how many hours to choose?',
        'Send two or three requests from last month. We’ll estimate the work, including testing, so you can compare plans.',
      ],
      [
        'What can I use my developer hours for?',
        'Use them for tasks like form edits, mobile layout fixes and plugin troubleshooting. Redesigns and custom integrations need separate quotes.',
      ],
      [
        'Do hours roll over, and what if I need more?',
        'Hours are allocated monthly. Check your agreement before counting on unused hours next month. We’ll discuss costs before taking on extra work.',
      ],
      [
        'How do I report a problem?',
        'Send your project manager the page URL, symptoms and start time. Flag blocked orders or bookings. Omit passwords and customer data.',
      ],
      [
        'What happens if my site goes down overnight?',
        'Automated checks run continuously. Our 24-hour commitment covers the first reply. Repair times vary. Confirm overnight staffing separately.',
      ],
    ],
  },
  {
    heading: 'Backups, Security and Updates',
    items: [
      [
        'What happens if an update breaks my site?',
        'We trace the conflict, roll back or fix the change and repeat the failed task, such as placing a test order.',
      ],
      [
        'How far back can you restore my website?',
        'Backups run daily. Tell us how far back you need to go so we can confirm retention and restore fees before setup.',
      ],
      [
        'Will restoring a backup erase recent orders?',
        'A full database restore can overwrite new orders. We check for recent sales and whether restoring just the affected files will work.',
      ],
      [
        'Does malware monitoring include cleaning a hacked site?',
        'All plans include monitoring. Cleanup requires a separate assessment. Mention any warnings or unexpected redirects when you contact us.',
      ],
      [
        'What speed improvements are included?',
        'We review images, scripts and caching. Database tuning or a hosting move may need a separate quote.',
      ],
    ],
  },
  {
    heading: 'Getting Started',
    items: [
      [
        'Can you take over from my previous developer?',
        'Yes. Share your URL, host and any license records. If the previous developer is unavailable, we’ll help identify what access you need.',
      ],
      [
        'Can you fix problems that existed before I signed up?',
        'Yes. Describe the issue so we can assess repair costs and agree on a start date before you subscribe.',
      ],
      [
        'Can I keep my current hosting provider?',
        'Often, yes. We check access, backups and compatibility before recommending a move.',
      ],
      [
        'Do you maintain WooCommerce stores and membership sites?',
        'Yes. Tell us about payment extensions, renewals and login requirements so we can plan the right tests.',
      ],
      [
        'What will my maintenance report tell me?',
        'Reports can cover updates, backups, alerts and open requests. We agree on the details and frequency during setup.',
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
      'Quote Requests',
      'Check estimate forms and the handoff to your sales team after plugin changes.',
    ],
    [
      'Financial Services',
      'Application Forms',
      'Verify field validation and the path to a secure application portal.',
    ],
    [
      'Home & Field Services',
      'Booking Requests',
      'Check appointment calendars and confirmation emails on mobile.',
    ],
    ['Education', 'Course Access', 'Test enrollment and student access after learning platform updates.'],
    [
      'Retail & Ecommerce',
      'WooCommerce Checkout',
      'Check product options, coupons, shipping and order notifications together.',
    ],
    [
      'Healthcare & Wellness',
      'Appointment Access',
      'Review service pages and the links patients use to reach scheduling tools.',
    ],
    ['Real Estate', 'Listing Updates', 'Check property imports, search filters and agent inquiries.'],
    [
      'Professional Services',
      'Lead Capture',
      'Follow a test inquiry from a service page to the correct recipient.',
    ],
    ['SaaS & Technology', 'Trial Signups', 'Test signup forms and CRM handoffs after integration changes.'],
    [
      'Logistics & Distribution',
      'Tracking Tools',
      'Verify tracking embeds and freight quote forms across devices.',
    ],
  ].map(([name, title, copy]) => [name, { title, copy }]),
);
