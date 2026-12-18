import { sitePath } from '../utils/site-path';

const officialServices = 'https://www.joomdev.com/services';
export const categories = [
  { id: 'web', title: 'Web & Ecommerce', icon: 'browser' },
  { id: 'apps', title: 'App Development', icon: 'hybrid' },
  { id: 'ai', title: 'AI Development', icon: 'ai' },
  { id: 'systems', title: 'CRM & Automation', icon: 'crm' },
  { id: 'cloud', title: 'Cloud & Data', icon: 'cloud' },
] as const;

export const webGroups = [
  {
    title: 'Websites',
    icon: 'browser',
    description: 'Design, rebuild, migrate, or maintain a site your team can manage.',
    links: [
      ['WordPress development', 'wordpress-development-services'],
      ['Joomla development', 'joomla-development-services'],
      ['Joomla migration', 'joomla-migration'],
      ['WordPress maintenance', 'wordpress-website-maintenance-services'],
      ['WordPress plugin development', 'wordpress-plugin-development-services'],
    ],
  },
  {
    title: 'Online stores',
    icon: 'store',
    description: 'Set up your catalog, improve checkout, and make orders easier to manage.',
    links: [
      ['Shopify development', 'shopify-development-services'],
      ['WooCommerce development', 'woocommerce-development-services'],
    ],
  },
] as const;

export const apps = [
  {
    title: 'iOS app development',
    icon: 'ios',
    description: 'Build for iPhone and iPad with an experience that feels at home on Apple devices.',
    slug: 'ios-app-development-services',
  },
  {
    title: 'Android app development',
    icon: 'android',
    description: 'Build for Android and account for the variety of devices your users bring.',
    slug: 'android-app-development-services',
  },
  {
    title: 'Hybrid app development',
    icon: 'hybrid',
    description: 'Use a shared codebase to launch on iOS and Android and simplify ongoing updates.',
    slug: 'hybrid-app-development-services',
  },
  {
    title: 'Web app development',
    icon: 'browser',
    description: 'Build browser-based products, customer portals and internal tools.',
    slug: 'web-app-development-services',
  },
] as const;

export const crmPlatforms = [
  ['Quickbase', 'quickbase-services'],
  ['Zoho'],
  ['HubSpot'],
  ['GoHighLevel', 'ghl-consultant'],
  ['Salesforce', 'salesforce-consulting-services'],
] as const;

export const automationTools = [
  ['n8n'],
  ['Zapier', 'zapier-experts'],
  ['Make'],
  ['Pipedream', 'pipedream-integrations'],
] as const;

export const cloudServices = [
  {
    title: 'AWS cloud consulting',
    icon: 'cloud',
    description: 'Plan infrastructure, migrate workloads, and decide how to manage your AWS environment.',
    slug: 'aws-cloud-consulting-services',
  },
  {
    title: 'Business intelligence & reporting',
    icon: 'data',
    description:
      'Bring data from different tools into one view, schedule data imports, and build reports around the questions your team needs to answer.',
    slug: 'business-intelligence-consulting',
  },
] as const;

const localServices = new Set([
  'wordpress-plugin-development-services',
  'shopify-development-services',
  'woocommerce-development-services',
  'wordpress-website-maintenance-services',
  'wordpress-development-services',
  'joomla-development-services',
  'joomla-migration',
  'mobile-app-development-services',
  'ios-app-development-services',
  'android-app-development-services',
  'hybrid-app-development-services',
  'web-app-development-services',
  'ai-integrations',
  'ai-agent-development-services',
  'ai-receptionist',
  'crm-consulting-services',
  'quickbase-services',
]);

export function serviceUrl(slug: string) {
  return localServices.has(slug) ? sitePath(`/services/${slug}/`) : `${officialServices}/${slug}/`;
}

// Keep the menu labels short enough for small screens.
const items = {
  'wordpress-development-services': [
    'WordPress Development',
    'Custom themes and flexible page editing.',
    'layout',
  ],
  'joomla-development-services': ['Joomla Development', 'Sites, portals and custom extensions.', 'layers'],
  'shopify-development-services': ['Shopify Development', 'Launch or redesign a Shopify store.', 'store'],
  'woocommerce-development-services': [
    'WooCommerce Development',
    'Sell products on your WordPress site.',
    'payment',
  ],
  'wordpress-plugin-development-services': [
    'WordPress Plugins',
    'Add features specific to your business.',
    'plug',
  ],
  'joomla-migration': ['Joomla Migration', 'Move content and preserve your URLs.', 'migration'],
  'wordpress-website-maintenance-services': [
    'WordPress Maintenance',
    'Updates, backups and ongoing support.',
    'maintenance',
  ],
  'mobile-app-development-services': ['Mobile App Development', 'Plan, design and launch your app.', 'layout'],
  'ios-app-development-services': ['iOS Apps', 'Native apps for iPhone and iPad.', 'code'],
  'android-app-development-services': ['Android Apps', 'Reach users across Android devices.', 'layers'],
  'web-app-development-services': ['Web Apps', 'Build SaaS products and business tools.', 'layout'],
  'hybrid-app-development-services': ['Hybrid Apps', 'One codebase for iOS and Android.', 'refresh'],
  'ai-integrations': ['AI Integration', 'Connect AI to the software you use.', 'plug'],
  'ai-agent-development-services': ['Custom AI Agents', 'Give agents a job and clear limits.', 'automation'],
  'ai-receptionist': ['AI Receptionists', 'Explore call handling and scheduling.', 'phone'],
  'crm-consulting-services': ['CRM Consulting', 'Plan your pipeline and sales process.', 'people'],
  'business-process-automation': ['Workflow Automation', 'Automate handoffs between tools.', 'automation'],
  'quickbase-services': ['Quickbase', 'Build low-code tools for operations.', 'layout'],
  'ghl-consultant': ['GoHighLevel', 'Manage leads, bookings and follow-ups.', 'email'],
  'salesforce-consulting-services': ['Salesforce', 'Tailor your CRM to your sales team.', 'layers'],
  'zapier-experts': ['Zapier', 'Connect apps with everyday triggers.', 'plug'],
  'pipedream-integrations': ['Pipedream', 'Run custom workflows across APIs.', 'code'],
  'aws-cloud-consulting-services': [
    'AWS Cloud Consulting',
    'Plan migrations and manage infrastructure.',
    'layers',
  ],
  'business-intelligence-consulting': [
    'Business Intelligence',
    'Bring your data together in dashboards.',
    'speed',
  ],
} as const;

function menuItem(slug: keyof typeof items) {
  const [title, description, icon] = items[slug];
  const [page, anchor] = slug.split('/#');
  return { title, description, icon, href: serviceUrl(page) + (anchor ? '#' + anchor : '') };
}

export const menuGroups = {
  web: webGroups.flatMap((group) => group.links.map(([, slug]) => menuItem(slug))),
  apps: [menuItem('mobile-app-development-services'), ...apps.map((app) => menuItem(app.slug))],
  ai: [menuItem('ai-integrations'), menuItem('ai-agent-development-services'), menuItem('ai-receptionist')],
  systems: [
    menuItem('crm-consulting-services'),
    menuItem('business-process-automation'),
    ...[...crmPlatforms, ...automationTools].flatMap(([, slug]) => (slug ? [menuItem(slug)] : [])),
  ],
  cloud: cloudServices.map((item) => menuItem(item.slug)),
};
