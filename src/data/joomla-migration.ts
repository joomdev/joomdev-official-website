export const releases = {
  latest: 'https://downloads.joomla.org/latest',
  roadmap: 'https://developer.joomla.org/roadmap',
  requirements: 'https://manual.joomla.org/docs/get-started/technical-requirements/',
  support6: 'October 16, 2029',
};

export const benefits = [
  [
    'refresh',
    'Move to a Supported Joomla Release',
    'We check your hosting and database, then upgrade to the latest stable Joomla 6 release so you can keep receiving core security fixes.',
  ],
  [
    'layout',
    'Keep Your Design or Refresh It',
    'We adapt your current template or build a new one around your brand, with layouts that work on phones and desktops.',
  ],
  [
    'plug',
    'Get Forms, Plugins and Checkout Working',
    'We update compatible extensions, replace abandoned add-ons and adapt custom components that your team relies on.',
  ],
  [
    'shield',
    'Protect Content and Customer Accounts',
    'We transfer articles, media and database records, then verify logins, permissions, orders and memberships.',
  ],
  [
    'speed',
    'Find What’s Slowing Pages Down',
    'We compare key pages before and after the upgrade and check for slow queries, oversized images and caching issues.',
  ],
] as const;

export const compatibility = [
  [
    'Contact Form',
    'Keep',
    'When the vendor supports Joomla 6 and your PHP version, we test a submission and check that it reaches the correct inbox.',
  ],
  [
    'Booking Plugin',
    'Update',
    'We test the supported release against existing bookings and confirm that reminders still run at the right times.',
  ],
  [
    'Member Directory',
    'Replace',
    'If support has ended, we map profile fields to an alternative and compare records. We retire unused features only with your approval.',
  ],
  [
    'Custom Component',
    'Redevelop',
    'We trace database queries, API calls and modified core files. We move essential business rules into maintainable code and test them against example transactions.',
  ],
  [
    'Legacy Template',
    'Modernize',
    'We review overrides and module positions, then adapt or rebuild layouts around your branding. We check mobile navigation and forms on real page types.',
  ],
] as const;

export const steps = [
  [
    'Review Your Site and Estimate the Work',
    'We check hosting, extensions and custom code. You get a proposed scope, cost and launch window to review.',
  ],
  [
    'Upgrade and Test a Private Copy',
    'We verify a backup and migrate a private copy to Joomla 6. Your team can try the new site while customers keep using the live one.',
  ],
  [
    'Approve, Launch and Verify',
    'After your approval, we sync recent changes, switch over and test critical tasks again. We keep a restore point in case we need to roll back.',
  ],
] as const;

export const costs = [
  [
    'Migration Work',
    'Moving content, updating Joomla and testing your site. A site with a supported template and a contact form usually needs less work than a store with years of orders.',
  ],
  [
    'Third-Party Fees',
    'A replacement booking plugin might require an annual license. Your host may also charge for a plan that supports Joomla 6. Check renewal prices alongside the initial fee.',
  ],
  [
    'Custom Work and Extras',
    'Rebuilding a member portal, redesigning pages or adding ongoing maintenance changes the scope. Tell us which changes you need now and which can wait.',
  ],
] as const;

export const industries = {
  'Energy & Solar': {
    title: 'Preserve Quote Routing',
    copy: 'Check that a solar estimate reaches the correct sales region after the form moves.',
  },
  'Financial Services': {
    title: 'Protect Publishing Permissions',
    copy: 'Test product disclosures and verify who can approve changes to rates.',
  },
  'Home & Field Services': {
    title: 'Keep Local Bookings Working',
    copy: 'Retest service areas, booking calendars and technician notifications.',
  },
  Education: {
    title: 'Carry Over Course Access',
    copy: 'Match enrollments to student accounts and verify progress in the learning platform.',
  },
  'Retail & Ecommerce': {
    title: 'Reconcile Orders at Launch',
    copy: 'Compare order history, confirm stock changes and test payment callbacks.',
  },
  'Healthcare & Wellness': {
    title: 'Check Appointment Handoffs',
    copy: 'Test clinic search and booking links with sample records before launch.',
  },
  'Real Estate': {
    title: 'Reconnect Listing Feeds',
    copy: 'Compare listing images and filters after the first scheduled import.',
  },
  'Professional Services': {
    title: 'Retain Client Access',
    copy: 'Test portal permissions and confirm that existing client links open the right files.',
  },
  'SaaS & Technology': {
    title: 'Keep Help Links Intact',
    copy: 'Check links from your app to documentation and test single sign-on.',
  },
  'Logistics & Distribution': {
    title: 'Verify Customer Pricing',
    copy: 'Compare account-specific rates and test quote requests through to dispatch.',
  },
};

const trustpilot = 'https://www.trustpilot.com/review/joomdev.com';
export const quotes = [
  {
    before: 'The JoomDev team seamlessly',
    highlight: 'upgraded our eCommerce site, LMS, and business website',
    after: ' to the latest Joomla version.',
    name: 'Jordan Baron',
    attribution: 'Upwork review',
  },
  {
    before: 'I have hired JoomDev for few of my',
    highlight: 'Joomla Migration projects.',
    after: '',
    name: 'Daniel',
    attribution: 'Trustpilot review',
    source: trustpilot,
  },
  {
    before: '',
    highlight: 'they provide templates and extensions for joomla that work fine',
    after: '',
    name: 'Serge Billon',
    attribution: 'Trustpilot review',
    source: trustpilot,
  },
];

export const reading = [
  [
    'Joomla 6 Upgrade Guide',
    'https://guide.joomla.org/user-guide/migration/joomla-5-to-6-planning-and-upgrade-step-by-step',
  ],
  ['Joomla Hosting Requirements', releases.requirements],
  ['Current Joomla Downloads', releases.latest],
  ['Joomla Support Calendar', releases.roadmap],
  ['JoomDev’s Joomla Security Guide', 'https://www.joomdev.com/joomla-security/'],
  ['JoomDev’s Site Speed Guide', 'https://www.joomdev.com/how-to-speed-up-joomla-site/'],
] as const;

export const faqGroups = [
  {
    title: 'Planning Your Joomla 6 Upgrade',
    items: [
      [
        'Why move to Joomla 6 if my website still works?',
        'A working site can still depend on software your host plans to retire. Moving while the site is stable gives you time to test alternatives. Joomla schedules security fixes for the 6.x series through ' +
          releases.support6 +
          '.',
      ],
      [
        'Can you migrate a very old Joomla site to Joomla 6?',
        'Often, yes. Older installations may need intermediate upgrades or a fresh Joomla 6 installation with a structured import. We check the database, templates and custom features before recommending a route.',
      ],
      [
        'My site broke after a PHP update. Can you help?',
        'Send the public URL, the host’s notice and a description of what stopped working. We can assess whether a broken extension or template needs attention before the full migration. Leave passwords and private error logs out of the form.',
      ],
      [
        'Can I keep my current hosting provider?',
        'Joomla 6 requires PHP 8.3 or later and the necessary PHP modules. We also check the database version, available resources and extension requirements. If your current plan supports them, a host change may be unnecessary.',
      ],
      [
        'Will I need a new template or a complete redesign?',
        'A supported template can often stay. If it depends on obsolete code, we can recreate familiar layouts in a compatible template. You can keep the same branding without commissioning a full redesign.',
      ],
      [
        'Can you move a store, membership site or learning portal?',
        'We check how each extension stores its records. For a course purchase, for example, we test whether the payment, order history and student access still match after migration.',
      ],
    ],
  },
  {
    title: 'Pricing, Licenses and Approvals',
    items: [
      [
        'Is the Joomla migration estimate free?',
        'Yes. Share your website address, key features and any hosting deadline. A list of paid extensions helps if you have one. You can request an initial estimate without committing to the project.',
      ],
      [
        'How much does a Joomla 6 migration cost?',
        'We estimate the work after checking your site. An extension that needs custom development can take more time than moving thousands of standard articles. The estimate depends on what can be reused and what needs rebuilding and testing.',
      ],
      [
        'Are paid extensions and template renewals included?',
        'Check the items listed in your quote. Existing licenses may cover Joomla 6 updates. A new license, renewal or replacement can carry a separate vendor fee. Confirm who will purchase it and which account will receive updates.',
      ],
      [
        'How can I avoid hidden costs or unexpected add-ons?',
        'Ask for a breakdown of one-time work, recurring fees and exclusions. If we uncover an unsupported feature, we’ll discuss the options and the cost with you before proceeding with extra work.',
      ],
      [
        'Can I migrate now and redesign later?',
        'Yes, if the current layout can run on Joomla 6. We can separate essential compatibility fixes from optional design work so you can budget for each phase.',
      ],
      [
        'When do I pay, and is ongoing support required?',
        'Check the proposal for deposit, milestone and final payment terms. Confirm how long migration support lasts and whether a separate maintenance plan makes sense for your team.',
      ],
    ],
  },
  {
    title: 'Privacy, Ownership and Access',
    items: [
      [
        'Who owns my website and data after migration?',
        'Migration does not require transferring your domain or business records to JoomDev. Keep your domain and hosting accounts under your control. Confirm ownership of new custom code in your agreement. Third-party software has its own license terms.',
      ],
      [
        'Who can see customer data during the migration?',
        'Before work starts, agree on who needs access, which records are necessary and whether sensitive data can be masked for testing. Let us know about restrictions on customer, student or member data before sharing a copy.',
      ],
      [
        'Where are backups stored and when are they deleted?',
        'Storage location and retention depend on the hosting setup and project agreement. Specify where copies may be held, who can restore them and when staging files and backups should be removed.',
      ],
      [
        'Do you need my administrator password for a quote?',
        'No. Start with your public URL. If a technical review requires access later, arrange a separate, temporary account with the permissions needed. Revoke it when the work is complete.',
      ],
      [
        'Will I have administrator access after launch?',
        'We can verify your administrator account during handover. Ask for a list of accounts, backup locations and renewal details so your team knows how to manage the site independently.',
      ],
    ],
  },
  {
    title: 'Downtime, Launch and Support',
    items: [
      [
        'How long does it take to migrate to Joomla 6?',
        'We estimate the schedule after reviewing your extensions, data and testing needs. A complex store may require several test imports. Most work happens on a private copy, so the project timeline is different from the time visitors may be affected.',
      ],
      [
        'Will customers experience downtime or lose orders?',
        'Visitors can usually use your site during preparation. We reconcile new orders and check pending payments before launch. A busy store may need a short checkout pause to prevent missed or duplicate transactions. We plan that window with you.',
      ],
      [
        'Do you guarantee uptime during and after migration?',
        'Staging reduces disruption, but uptime also depends on your host and outside services. If you need a specific target, confirm monitoring, maintenance windows, exclusions and remedies in a written service agreement before booking.',
      ],
      [
        'What happens if the new site fails at launch?',
        'We test a backup restore and agree on when to roll back. If a critical feature fails, we check for new transactions and protect those records before restoring the previous site.',
      ],
      [
        'Will the upgrade affect Google rankings or existing links?',
        'We check important URLs, retain them where practical and redirect changed pages to relevant destinations. Rankings can fluctuate. With access to Search Console, we can monitor indexing after launch.',
      ],
      [
        'What support can I get after the migration?',
        'We verify key workflows on the live site and address migration issues within the agreed scope. Confirm the support period and contact person before launch. Updates, backups and routine monitoring can be planned separately.',
      ],
    ],
  },
] as const;

export const faq = faqGroups.flatMap((group) => [...group.items]);
