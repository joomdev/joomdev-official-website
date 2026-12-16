import { sitePath } from '../utils/site-path';
const site = 'https://www.joomdev.com';
export const publishedPage = site + '/services/wordpress-development-services/';
export const caseStudy = site + '/case-studies/transformed-the-new-utilitys-website/';

export const services = [
  {
    group: 'Design and Build',
    items: [
      ['design', 'WordPress Website Design Services', 'We design pages that help visitors find what you offer and know what to do next, from comparing services to requesting a quote. Your team gets reusable layouts for service pages, campaigns, and other content you publish regularly.'],
      ['code', 'Custom WordPress Development', 'Give your content a structure that fits your business. We build custom post types, templates and editorial workflows for content such as case studies, locations, team profiles and resource libraries.'],
      ['refresh', 'WordPress Website Redesign', 'We review your content, navigation and existing search visibility before replacing templates. Keep useful pages and URLs, simplify the journeys that cause friction and plan redirects wherever URLs need to change.'],
      ['layers', 'WordPress Theme Development', 'We build or extend responsive themes around your brand. Shared styles and reusable editor blocks let your team publish consistent pages while keeping layout decisions separate from the content.'],
    ],
  },
  {
    group: 'Commerce and Integrations',
    items: [
      ['store', 'WooCommerce Development', 'Launching a store or improving an existing one? We build product pages and checkout around how you sell, then configure payments, shipping, and taxes. Before launch, we test what happens when a customer places an order, from payment to confirmation and fulfillment.', sitePath('/services/woocommerce-development-services/')],
      ['plug', 'WordPress Plugin Development', 'We build custom plugins and extend existing ones for functionality such as integrations, internal workflows and connections to external data. Keeping business logic in a plugin can make future theme changes easier.', site + '/services/wordpress-plugin-development-services/'],
      ['migration', 'WordPress Migration', 'We map pages, media and structured content to the new site. A staging import makes it possible to check content and links, test redirects and agree on how to handle changes made during the cutover.', site + '/how-to-migrate-your-joomla-site-to-wordpress/'],
    ],
  },
  {
    group: 'Optimization and Support',
    items: [
      ['speed', 'WordPress Speed Optimization', 'We profile representative templates for slow server responses, oversized media, expensive queries and third-party scripts. We prioritize changes using Core Web Vitals and test caching rules against dynamic pages such as checkout.'],
      ['search', 'WordPress SEO Services', 'We improve site architecture, metadata, internal linking, structured data and crawlability. For redesigns we also review redirects, canonical URLs and XML sitemaps so search engines can find the pages you want indexed.', site + '/services/seo-services/'],
      ['maintenance', 'WordPress Website Maintenance', 'Keep WordPress, themes and plugins up to date with backups, monitoring and compatibility checks. We can stage changes, test key journeys after updates and troubleshoot issues as the site grows.', site + '/services/wordpress-website-maintenance-services/'],
      ['shield', 'WordPress Security & Hacked Website Recovery', 'We investigate affected sites, clean up malware, restore service and address the weaknesses that contributed to the incident. Recovery can include reviewing admin access, updates and backups with your hosting team.'],
    ],
  },
] as const;

export const integrations = [
  ['store', 'WooCommerce', 'Store order', 'Fulfillment', 'Connect product data, orders and fulfillment around the storefront. Confirm which system owns stock levels and what should happen when a sync fails.'],
  ['people', 'CRM Integration', 'Website inquiry', 'CRM follow-up', 'Route inquiries into your CRM with page and campaign context. Agree on field mappings, duplicate handling and who should receive the next task.'],
  ['payment', 'Payments', 'Checkout', 'Payment confirmation', 'Connect a compatible payment gateway and test successful, declined and refunded transactions before go-live.'],
  ['automation', 'Automations & REST APIs', 'Form or order event', 'Connected tools', 'Send events from forms or orders to tools your team already uses. Choose a managed automation or direct API connection based on volume, reliability and maintenance needs.'],
] as const;

export const standards = [
  ['Performance', 'Test mobile templates for loading speed, layout stability and interaction latency. Size images, keep scripts in check and verify that caching respects dynamic content.'],
  ['Search Visibility', 'Give each indexable page a clear purpose, useful internal links and descriptive metadata. Review sitemaps, redirects, canonical URLs and relevant structured data.'],
  ['Accessible by Design', 'Review keyboard navigation, focus visibility, contrast, form labels and behavior on narrow screens. Use semantic HTML to keep key tasks usable with assistive technology.'],
  ['Maintainable Engineering', 'Separate presentation from business logic, limit dependencies and document integrations. Use editor roles, reusable patterns and handover notes so routine publishing stays manageable.'],
];

export const process = [
  ['Discovery', 'Identify your audiences, conversion goals, existing systems and launch constraints. Agree on what visitors should be able to do and which team will own the site.'],
  ['Strategy and Architecture', 'Map the site structure, editorial roles, URL changes and integrations. Decide what can be reused and where custom development is worth the effort.'],
  ['Wireframes and Design', 'Review key journeys early, then approve responsive designs and the reusable layouts your team needs to publish.'],
  ['Development and Integrations', 'Build the theme and functionality on staging. Connect third-party tools and migrate representative content so your team can review the real workflow.'],
  ['Quality Assurance', 'Test forms, navigation and relevant checkout or integration paths. Review accessibility, mobile performance, redirects and indexing settings before launch.'],
  ['Launch and Handover', 'Coordinate the cutover, verify priority pages and provide access and documentation. Agree on who will monitor updates, backups and issues after launch.'],
];

export const engagements = [
  ['New Website Build', 'Plan, design and develop a complete WordPress site, from the first sitemap to live launch and editor handover.'],
  ['Redesign or Targeted Improvement', 'Refresh the site in phases, or focus on a specific problem such as a slow catalog, confusing navigation or an outdated checkout.'],
  ['Dedicated WordPress Development', 'Discuss developer availability for a defined backlog, codebase and review cadence. We agree on the scope and handover before work starts.'],
  ['Plugins and Integrations', 'Bring us a specific workflow or feature. We can evaluate the existing plugin stack and define how the new functionality will be tested and supported.'],
  ['Ongoing Maintenance', 'Agree on a support scope that covers the updates, backup checks, monitoring and fixes your site needs after launch.'],
];

export const faq = [
  ['How much does a custom WordPress website cost?', 'A site with a few reusable page layouts and ready-to-publish content takes less work than a store or a redesign with a large content migration. Share your current URL, the pages you need, and any must-have features so we can explain what will drive the estimate.'],
  ['How long does WordPress website development take?', 'Timing depends on what’s ready and what still needs to be designed, written, migrated, or approved. If you’re working toward a launch date, tell us early so we can discuss what fits in the first release and what can follow.'],
  ['What is included in your WordPress development services?', 'Depending on the scope, we can cover strategy, design, theme and plugin development, migration, integrations, technical SEO, quality assurance and launch support. The proposal sets out which deliverables and reviews are included.'],
  ['Can you redesign my existing WordPress website?', 'Yes. We review your current theme, plugins, pages and traffic priorities to decide what to carry forward. We use staging to review the replacement and prepare redirects for any URLs that change.'],
  ['Do you develop custom WordPress themes and plugins?', 'Yes. Themes control the design and page templates. Plugins are a good place for functionality that should keep working when the design changes, such as a CRM connection or a custom content workflow.'],
  ['Can you migrate my existing website to WordPress?', 'Yes. We inventory pages, media and redirects, plan how content maps to WordPress and test an import before switching over. Stores or membership sites need additional checks for accounts, permissions and transaction data.'],
  ['Will my WordPress website be SEO-friendly?', 'We can build in descriptive metadata, semantic headings, internal links, canonical URLs and appropriate schema. For redesigns we also review redirects and sitemap coverage. Search visibility also depends on the content and competition.'],
  ['Can you improve my existing website’s loading speed?', 'Yes. We diagnose representative pages before recommending changes. Improvements may involve media sizes, plugin overhead, hosting, fonts, caching or how third-party scripts are loaded.'],
  ['Do you provide WooCommerce development services?', 'Yes. We build and customize stores including product catalogs, checkout and payment integrations. Share your catalog size and fulfillment requirements so we can scope the right setup.'],
  ['Can you integrate WordPress with our CRM and other business tools?', 'Yes, subject to what the tools expose through their APIs or supported connectors. We check authentication, field mapping, duplicate handling and how the team will spot failed transfers.'],
  ['Will I be able to manage website content myself?', 'We can provide administrator access and set up reusable page blocks. At handover we walk your team through routine tasks such as updating service pages, adding articles or managing products.'],
  ['Will I own my website and its source code?', 'Handover includes access and the agreed project deliverables. We document third-party themes, plugins, fonts and other licensed assets so you know which subscriptions or license terms apply.'],
  ['Do you provide ongoing WordPress maintenance?', 'Yes. We can agree on a plan for backups, WordPress and plugin updates, monitoring and troubleshooting. For stores we can include checks for important flows such as checkout.'],
  ['Can I hire a dedicated WordPress developer?', 'Tell us about your codebase, backlog and preferred cadence. We’ll confirm availability and agree on responsibilities, review cycles and how code and documentation will be handed over.'],
];

export const industries = {
  'Energy & Solar': { title: 'Help homeowners request a solar estimate', copy: 'Explain service areas and installation options, organize project stories and route quote requests to the right team.', link: 'transformed-the-new-utilitys-website' },
  'Financial Services': { title: 'Publish clear product and eligibility information', copy: 'Give editors reusable layouts for product comparisons, disclosures and inquiry pages, with review permissions suited to the team.' },
  'Home & Field Services': { title: 'Connect local service pages to intake', copy: 'Use structured service and location templates to help customers find coverage, then send their inquiry to the appropriate office.' },
  Education: { title: 'Organize programs and admissions content', copy: 'Help prospective students compare programs, find application dates and request information from the admissions team.' },
  'Retail & Ecommerce': { title: 'Make products easier to find and buy', copy: 'Use WooCommerce to organize variants, improve product discovery and connect order information with fulfillment.' },
  'Healthcare & Wellness': { title: 'Put services and booking information within reach', copy: 'Publish provider profiles, office hours and appointment links. Route sensitive information through the approved booking system.' },
  'Real Estate': { title: 'Manage listings and property inquiries', copy: 'Give each listing a consistent format, with space for media, key details and a direct inquiry path.' },
  'Professional Services': { title: 'Show expertise and simplify consultation requests', copy: 'Use structured service, team and case study pages so prospective clients can find relevant experience before reaching out.' },
  'SaaS & Technology': { title: 'Make product information easier to publish', copy: 'Give marketing teams reusable layouts for product pages, integrations and resource libraries, with a clear route to request a demo.' },
  'Logistics & Distribution': { title: 'Guide customers to the right service', copy: 'Explain coverage, delivery options and quote requirements in reusable page templates with role-based editing.' },
};

export const resources = [
  ['How to Migrate from Joomla to WordPress', 'Plan content export, redirects and post-launch checks.', site + '/how-to-migrate-your-joomla-site-to-wordpress/'],
  ['WordPress Schema Plugins', 'Compare tools for adding structured data to WordPress pages.', site + '/best-schema-wordpress-plugins/'],
  ['Website Speed and Its Effect on Customers', 'Consider the business cost of sluggish pages before planning an optimization project.', site + '/impacts-of-a-slow-website/'],
];
