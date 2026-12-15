import { sitePath } from '../utils/site-path';

const site = 'https://www.joomdev.com';
export const joomlaPath = '/services/joomla-development-services/';
export const joomlaUrl = site + joomlaPath;
export const migrationPath = '/services/joomla-migration/';
export const migrationUrl = site + migrationPath;
export const productHistory = 'https://magazine.joomla.org/issues/2021/august-2021/getting-extensions-ready-for-joomla-4-chetan-madaan-joomdev';

export const services = [
  ['layout', 'Joomla Website Design', 'Help customers find what they need and take the next step, whether that’s requesting a quote, booking an appointment, or making a purchase. We design for phones as well as desktops and make everyday updates easy for your team.', '#joomla-project', 'Discuss a Website Design'],
  ['code', 'Custom Joomla Development', 'When Joomla needs to do something specific to your business, we build it around the way your staff already works. A searchable staff directory, for example, can give each department control over its own profiles.', '#joomla-project', 'Discuss Custom Development'],
  ['migration', 'Joomla Migration Services', 'If your Joomla site is overdue for an upgrade, we’ll check what can move with it, from pages and accounts to the features you rely on. We test the move on a private copy before scheduling any changes to your live site.', sitePath(migrationPath), 'Explore Joomla Migration Services'],
  ['maintenance', 'Joomla Maintenance and Support', 'Get help with updates, backups, and problems your team can’t solve in-house. We check that important features such as forms and checkout still work after updates.', '#joomla-project', 'Discuss Ongoing Support'],
  ['shield', 'Hacked Joomla Website Recovery', 'If you suspect someone has compromised your site, we’ll help you work out what’s affected and whether cleanup or restoring a backup is the better option. We can coordinate with your host and help address the issue that allowed the compromise.', '#joomla-project', 'Get Help With Recovery'],
  ['plug', 'Joomla Extension Development', 'Add the feature your site is missing, such as a searchable directory or a tool that sends form entries to your sales system. We can build a Joomla extension for your site or adapt one you already use.'],
  ['layers', 'Joomla Template Customization', 'We build and update templates as part of client projects. If your site is difficult to use on a phone or each new page takes too much manual work, we can improve the layouts your team builds on.'],
  ['speed', 'Joomla Performance Optimization', 'We start with the pages that feel slow to your customers and check what’s holding them up. After changes, we measure again and test important tasks such as signing in or checking out.'],
  ['automation', 'Joomla API and Third-Party Integrations', 'Send website inquiries to your customer management system, connect payments, or pass information to the tools your staff already uses. We agree on what to send and how your team will know if something goes wrong.'],
  ['store', 'Joomla Ecommerce Development', 'Make it easier for customers to browse, compare, and buy. If you already run a Joomla store, we check that shoppers can still place orders and receive confirmations after an upgrade.'],
] as const;

export const useCases = [
  ['Multilingual Business Sites', 'Let customers switch between language versions of the same page. Give local teams responsibility for their own menus and content.', ['Language associations', 'Regional menus', 'Editor permissions']],
  ['Directories and Resource Libraries', 'Help visitors narrow a large collection by location, topic, or another useful detail. Give editors a consistent way to add listings.', ['Structured records', 'Category views', 'Search and filters']],
  ['Member and Education Portals', 'Keep general information open to everyone and make member or student resources available after sign-in. Decide who can add users and update private content.', ['User groups', 'Restricted content', 'Publishing workflow']],
  ['Commerce and Custom Applications', 'Manage public pages alongside a catalog, order system, or a tool built for your team. Staff can update information without touching order or payment records.', ['Catalog', 'Custom components', 'Order handoff']],
] as const;

export const integrations = [
  ['people', 'CRM', 'Website inquiry', 'CRM follow-up', 'Send an inquiry to the right sales team with the page and details that prompted it. Decide how repeat inquiries should appear in your CRM.'],
  ['payment', 'Payments', 'Checkout', 'Payment confirmation', 'Keep your order records in sync with payments. Before launch, we check what the customer and your team see when a payment goes through, is declined, or is refunded.'],
  ['automation', 'Marketing Automation', 'Opt-in form', 'Subscriber list', 'Send new subscribers to the right list and carry their consent choices through with them. Test the connection whenever a form or list changes.'],
  ['plug', 'Business APIs', 'CMS event', 'Business system', 'Move information between Joomla and the software your team uses every day. We agree on what happens when a record fails to transfer and who gets notified.'],
] as const;

export const process = [
  ['Discovery', 'Tell us what you want to improve and what needs to keep working. We’ll agree on priorities before proposing the work.'],
  ['Site Assessment', 'If you already have a Joomla site, we check its version, hosting, and add-ons. This helps us spot early if a feature needs to be updated or replaced.'],
  ['Technical Plan', 'We share a plan for the pages, features, and integrations you need. You’ll know what we can carry over and which decisions we need from you.'],
  ['Design and Prototype', 'Review the key pages and navigation before we build. We’ll show how they work on a phone and account for translated pages where you need them.'],
  ['Build and Integrate', 'We build on a private copy so your live site can keep running. Your team can review work in progress and try new features with realistic content.'],
  ['Test and Review', 'We check tasks your customers and staff rely on, such as sending forms, signing in, and publishing pages. We also check that important page addresses and redirects are ready for launch.'],
  ['Launch and Handover', 'We agree on when to go live and what to do if anything goes wrong. After launch, we show your team how to manage the site and clarify who handles future updates.'],
] as const;

export const industries = {
  'Energy & Solar': { title: 'Publish Service Areas and Project Stories', copy: 'Show homeowners the projects you’ve completed and direct inquiries to the team that serves their area.' },
  'Financial Services': { title: 'Keep Product Information Consistent', copy: 'Give staff a consistent way to update product details, rates, and disclosures, with approval steps where needed.' },
  'Home & Field Services': { title: 'Give Each Location a Clear Service Page', copy: 'Help customers check whether you serve their address and send their inquiry to the right branch.' },
  Education: { title: 'Organize Program and Student Resources', copy: 'Make programs easy to browse while keeping student and staff material behind sign-in.' },
  'Retail & Ecommerce': { title: 'Help Shoppers Find the Right Product', copy: 'Group products around how people shop and make useful details such as size or compatibility easy to compare.' },
  'Healthcare & Wellness': { title: 'Make Clinic Information Easier to Maintain', copy: 'Make it simple to find provider details, opening hours, and the right booking link. Give each location a clear way to keep its information current.' },
  'Real Estate': { title: 'Make Listings Easier to Browse', copy: 'Help people narrow listings by details they care about, and make it clear who to contact about a property.' },
  'Professional Services': { title: 'Connect Expertise to Client Inquiries', copy: 'Show what your team specializes in and give prospective clients a clear way to ask for help.' },
  'SaaS & Technology': { title: 'Manage Product and Support Content', copy: 'Let marketing staff update product pages, support teams maintain documentation, and customers sign in for private resources.' },
  'Logistics & Distribution': { title: 'Explain Coverage and Quote Requirements', copy: 'Explain the areas you serve and what information customers need to request an accurate quote.' },
};

export const faq = [
  ['What Joomla development services does JoomDev provide?', 'We design and build Joomla websites, add custom features, upgrade older sites, and provide ongoing support. You can come to us for a complete build or for help with one part of an existing site.'],
  ['Is Joomla still a good CMS for business websites?', 'It can be a good fit if several people publish content, you need different rules for who can see or edit pages, or you run the site in multiple languages. We’ll also consider who will look after the site and whether Joomla supports the features you need.'],
  ['How much does Joomla website development cost?', 'A small site with ready-to-use copy takes less work than a store, member portal, or redesign with hundreds of pages to move. Share your goals and must-have features so we can explain what will affect your estimate.'],
  ['How long does it take to build a Joomla website?', 'It depends on the number of pages, whether content is ready, and how much custom work needs testing. If you have a date in mind, tell us early so we can agree on what needs to be ready for launch.'],
  ['Can you upgrade an outdated Joomla website?', 'Yes. We check your Joomla version, hosting, and the add-ons you depend on. Some sites can be upgraded in place. Others need to move in stages or be rebuilt around the content you want to keep.'],
  ['Can every Joomla site move directly to the latest release?', 'The answer depends on where you’re starting and what your site relies on. We test the upgrade on a copy before choosing the route for your live site.'],
  ['Will a Joomla migration affect search rankings?', 'Search traffic can change if pages move or their content changes. We identify pages that already get found in search, keep their addresses where possible, and set up and test redirects when addresses change.'],
  ['Can you redesign an existing Joomla website?', 'Yes. We can redesign the pages visitors see while keeping the content and editing tools that already work for your team. We’ll also identify anything no longer worth carrying forward.'],
  ['Do you develop custom Joomla components, modules, and plugins?', 'Yes. We can build a Joomla extension when an existing add-on cannot do the job. For example, we can add a directory for your team to manage or connect a form to another system.'],
  ['Can you help recover a hacked Joomla website?', 'Yes. Tell us what you noticed and when it started. We can review the problem, explain whether cleanup or restoration makes more sense, and agree on what to fix before the site returns to normal.'],
  ['Do you offer ongoing Joomla maintenance?', 'Yes. We can take care of Joomla and extension updates, check backups, and troubleshoot problems. We’ll agree on what JoomDev, your team, and your hosting provider each handle.'],
  ['Can you integrate Joomla with our CRM or business tools?', 'Yes, if the tools support the connection you need. For example, we can send an inquiry from Joomla to a CRM with enough information for the sales team to follow up.'],
  ['Can you improve the speed of my Joomla website?', 'Yes. We measure the pages your customers use most and look for causes such as large images, slow hosting, or an add-on that takes too long to load. Then we check the impact of changes on the site.'],
  ['Do you build multilingual Joomla websites?', 'Yes. We can set up separate menus, connect translated pages, and make language switching easy to find. We’ll agree on who supplies translations and who keeps each language up to date.'],
  ['Can I hire a dedicated Joomla developer?', 'Share the work you need help with and how your team operates. We can discuss developer availability, what they would be responsible for, and how they’ll document their work.'],
  ['Will I be able to manage the Joomla website myself?', 'Yes. We can set up access for the people who will run the site and show your team how to edit pages, update menus, and manage translated content.'],
] as const;

export const resources = [
  ['Plan a Joomla 5 to 6 Upgrade', 'Check what to review, what to test, and how to prepare before upgrading your live site.', 'https://guide.joomla.org/user-guide/migration/joomla-5-to-6-planning-and-upgrade-step-by-step'],
  ['Manage Who Can See and Edit Content', 'Joomla’s guide to giving editors, members, and administrators the right level of access.', 'https://guide.joomla.org/user-guide/users/users-access-control'],
  ['Set Up a Multilingual Joomla Site', 'Learn how Joomla organizes menus and pages for different languages.', 'https://guide.joomla.org/user-guide/languages/languages-setup-a-multilingual-site'],
] as const;
