export const issues = [
  [
    'Checkout or cart won’t work',
    'Which button or step stops working? Tell us if it happens on a phone, a computer or both.',
  ],
  [
    'Payment taken but order unpaid',
    'Which payment provider do you use? Include the order status and approximate time, leaving out transaction and customer details.',
  ],
  [
    'Shipping or tax looks wrong',
    'Which product and region are affected? Tell us the rate you expected and what the cart showed.',
  ],
  [
    'A plugin update broke the store',
    'What changed just before the problem started? Tell us which pages still work and whether orders are coming in.',
  ],
  [
    'Order emails are missing',
    'Are confirmations missing for shoppers, staff or both? Tell us which other store emails still arrive.',
  ],
  [
    'Stock or product options are wrong',
    'Which size, color or price is wrong? Share a public product link and what you expected to see.',
  ],
  [
    'Pages load slowly',
    'Where is the delay most noticeable? Tell us if it happens during a sale or even on quiet days.',
  ],
  [
    'Something else',
    'Share a public page and the last step that worked. You don’t need to know what caused the problem.',
  ],
];
export const goals = [
  [
    'Build a Store',
    'What do you sell and where will you ship?',
    'Catalog setup',
    'Custom theme',
    'Taxes and shipping',
  ],
  [
    'Fix My Store',
    'What’s happening? Choose all that apply, even if you aren’t sure of the cause.',
    ...issues.map(([name]) => name),
  ],
  [
    'Customize Products',
    'What does the buyer need to choose?',
    'Measurements',
    'Personalization',
    'Bundles and pricing',
  ],
  [
    'Build a Plugin',
    'Which business rule do you currently handle by hand?',
    'Extend an existing plugin',
    'New admin tools',
    'Compatibility tests',
  ],
  [
    'Change Checkout',
    'Which fields or steps should change for each buyer?',
    'Conditional fields',
    'Shipping rules',
    'Order approval',
  ],
  [
    'Connect Payments',
    'Which countries, currencies and providers are involved?',
    'New payment provider',
    'Recurring payments',
    'Refunds and payment updates',
  ],
  [
    'Migrate a Store',
    'Where is your catalog today?',
    'Shopify to WooCommerce',
    'Other platform',
    'Orders and customers',
    'SEO redirects',
  ],
  ['Improve Sales', 'Where do shoppers leave?', 'Conversion audit', 'Average order value', 'Mobile speed'],
  ['Sell Wholesale', 'How does a trade buyer qualify?', 'Account pricing', 'Case quantities', 'Purchase orders'],
  [
    'Connect My Tools',
    'Where should each order go?',
    'Customer and accounting software',
    'Warehouse inventory',
    'Learning platform',
  ],
  [
    'Add AI',
    'Which repeat questions can your catalog answer?',
    'Product finder',
    'Route support requests',
    'Product tagging',
  ],
  [
    'Get Ongoing Help',
    'Which parts of the store need regular attention?',
    'Store maintenance',
    'Plugin releases',
    'Dedicated developer',
  ],
];
export const services = [
  [
    'WooCommerce Store Setup',
    'You’ll see how customers find an item, what they pay for shipping and where the order lands before you open for business.',
  ],
  [
    'Custom Themes and Redesigns',
    'Make popular products easier to find on a phone. Give staff control over banners and collections so they can launch a sale themselves.',
  ],
  [
    'Product Pages and Pricing',
    'Let customers price a print job by size, paper and quantity without waiting for an emailed quote.',
  ],
  [
    'WooCommerce Customization',
    'Keep the parts of your store that work. We can change a product layout, delivery rule or cart without starting over.',
  ],
  [
    'Custom Plugin Development',
    'Turn a rule your staff apply by hand, like checking a trade discount, into a feature they can manage in WordPress.',
  ],
  [
    'Checkout Customization',
    'A bakery can offer pickup times for cakes and skip the shipping address when a customer collects in person.',
  ],
  [
    'Payment Gateway Integration',
    'Give customers eligible ways to pay and make sure staff can tell which orders are ready to ship.',
  ],
  [
    'Inventory and Accounting',
    'Pass paid orders to your warehouse and return stock changes to the store so staff spend less time copying figures between systems.',
  ],
  [
    'Store Migration',
    'Try your most common orders in a private copy of the new store before moving customers over.',
  ],
  [
    'Conversion Rate Optimization',
    'See where shoppers leave and whether a change to delivery costs, product information or checkout leads to more paid orders.',
  ],
  [
    'AI Shopping Assistance',
    'Help buyers compare available products and send questions the catalog can’t answer to your team.',
  ],
  [
    'WooCommerce Maintenance',
    'Catch update problems on a test copy and check that orders still reach your team after release.',
  ],
] as const;
export const funnel = [
  [
    'Find',
    'Can They Find the Right Size?',
    'If shoppers search for a narrow desk, add a width filter and check how often they reach an available product.',
    'Search to product',
  ],
  [
    'Configure',
    'Does the Price Make Sense?',
    'Show the cost of each upgrade before a buyer commits. Compare cart additions across devices.',
    'Product to cart',
  ],
  [
    'Cart',
    'Is Delivery Clear?',
    'Show the cost of assembly and shipping separately. A cart exit after a postcode change may point to missing rates.',
    'Cart to checkout',
  ],
  [
    'Pay',
    'Did Payment Actually Fail?',
    'Match payments to store orders. If the money arrived but the sale is missing from reports, the tracking may need repair.',
    'Checkout to paid order',
  ],
];
export const migration = [
  [
    'Shopify to WooCommerce',
    'Preserve Product Choices',
    'Match sizes, colors, images, customer accounts and past orders on a private copy.',
    'Recreate the discounts, shipping rates and layouts you rely on.',
    'Compare order totals and test redirects from high-traffic product URLs.',
  ],
  [
    'Magento to WooCommerce',
    'Keep Catalog Rules Intact',
    'Review attributes, configurable products and customer groups.',
    'Recreate tier prices, tax classes and warehouse rules.',
    'Compare a wholesale basket and refund against the original order.',
  ],
  [
    'Another Platform to WooCommerce',
    'Start With a Small Export',
    'Check product details, marketing preferences and past order numbers.',
    'Identify functions tied to the old platform and price replacements.',
    'Test image links, search metadata, payments and email delivery.',
  ],
];
export const pluginRules = [
  [
    'Volume Pricing',
    'Apply the Right Discount',
    'Check quantity and account rules during cart calculations.',
    'Show the revised price and save the discount with the order.',
    'Send the net line totals to accounting.',
  ],
  [
    'Trade Approval',
    'Flag Orders Above the Buyer’s Limit',
    'Validate the purchase order and check the buyer’s permissions.',
    'Give staff an approval queue and explain the hold to the buyer.',
    'Release approved orders to the warehouse once.',
  ],
  [
    'Course Access',
    'Give Learners Access After Payment',
    'Match the paid order item to the course ID.',
    'Show access status in the order and customer account.',
    'Update the course roster and apply your refund policy to access.',
  ],
];
export const models = [
  ['B2B and Wholesale', 'Validate case quantities and account pricing before accepting a purchase order.'],
  ['Subscriptions', 'Show renewal dates, handle failed payments and let customers manage eligible plan changes.'],
  ['Digital Downloads', 'Grant access after payment and set download limits for each license.'],
  ['Memberships and Courses', 'Connect enrollment, renewal and cancellation to access in your learning platform.'],
  ['Made-to-Order Products', 'Turn fabric, measurements and finish choices into a priced production sheet.'],
  [
    'Multi-Vendor Marketplaces',
    'Define who owns stock, sets commission and handles returns before choosing a payout provider.',
  ],
] as const;
export const steps = [
  ['Start With One Order', 'Show us what the customer buys and what your staff do next.'],
  ['Compare Options', 'We check what your current tools can do before recommending another paid plugin.'],
  [
    'Agree on Cost and Timing',
    'Review the estimate, recurring fees, launch date and who will supply product details.',
  ],
  ['Try the Store Privately', 'Walk through a purchase on mobile and desktop before customers see the changes.'],
  ['Test the Exceptions', 'What happens if a card is declined, an item sells out or a buyer needs a refund?'],
  ['Go Live Together', 'We verify the first orders and show your staff how to run the store.'],
  ['Choose What to Improve', 'Use sales and support questions to decide which changes are worth paying for next.'],
] as const;
export const industries = Object.fromEntries(
  [
    [
      'Energy & Solar',
      'Installation Kits',
      'Prevent incompatible mounting hardware from being bundled with panels.',
    ],
    ['Financial Services', 'Exam Materials', 'Match digital study guides to the edition purchased.'],
    ['Home & Field Services', 'Installation Booking', 'Offer assembly times by delivery area.'],
    ['Education', 'Course Access', 'Enroll students only after the correct course is paid for.'],
    ['Retail & Ecommerce', 'Custom Furniture', 'Send measurements and finishes to production.'],
    ['Healthcare & Wellness', 'Studio Passes', 'Track class credits as members redeem them.'],
    ['Real Estate', 'Sign Printing', 'Collect artwork and agent details per sign.'],
    ['Professional Services', 'Service Deposits', 'Apply a deposit to the correct appointment.'],
    ['SaaS & Technology', 'Software Licenses', 'Provision a license after payment and track renewal.'],
    ['Logistics & Distribution', 'Trade Orders', 'Reserve stock by warehouse before dispatch.'],
  ].map(([key, title, copy]) => [key, { title, copy }]),
);
export const faq = [
  [
    'Can I hire you for one WooCommerce fix?',
    'Yes. We can estimate a single repair separately from monthly maintenance. Send the affected page and the last step that worked.',
  ],
  [
    'Can customers keep shopping during repairs?',
    'We test on a separate copy where possible. If a change could interrupt orders, we agree on timing and a recovery plan first.',
  ],
  [
    'What if my checkout is down right now?',
    'Tell us whether anyone can place an order and when the problem started. We’ll confirm availability and the next step after reviewing your request.',
  ],
  [
    'Can you take over from another developer?',
    'Yes. We review unfinished work, licenses and previous changes, then explain what we can keep and what needs attention.',
  ],
  [
    'What happens if a fix stops working?',
    'Tell us what changed and when the issue returned. We’ll compare it with the original problem and check what your support agreement covers.',
  ],
  [
    'How much does WooCommerce development cost?',
    'A single checkout change is priced differently from a store with custom pricing and warehouse software. Ask for a breakdown of development, licenses and ongoing costs.',
  ],
  [
    'Is WooCommerce free?',
    'The core plugin is free. Running a store also involves hosting, a domain, payment processing and potentially paid extensions and support.',
  ],
  [
    'What do I need to get a launch date?',
    'Share a sample product, catalog size, shipping regions and any fixed deadline. We’ll identify what can launch first and what can wait.',
  ],
  [
    'Can you help me choose hosting?',
    'We’ll consider catalog size, busy sales periods, backups and support needs before recommending a setup.',
  ],
  [
    'Will my team be able to run the store?',
    'We show staff how to edit products, manage orders and issue refunds. We also explain which changes need a developer.',
  ],
  [
    'Who owns the store and custom code?',
    'Your business should control the domain, hosting and administrator accounts. Code rights belong in the proposal. Third-party licenses still apply.',
  ],
  [
    'Can you customize an existing plugin?',
    'We check its settings and supported ways to extend it first. Editing the original files can mean losing changes in the next update.',
  ],
  [
    'Can we offer one-page checkout or local payments?',
    'We’ll check your checkout layout, provider, country and currency, then test the options available to your customers.',
  ],
  [
    'Will customers keep their logins after migration?',
    'Some buyers may need to reset a password or approve recurring payments again. We identify those steps before the move.',
  ],
  [
    'How do you handle WooCommerce SEO?',
    'We review titles, product links and indexing. When URLs change, we redirect old links and watch for missing pages. Rankings can fluctuate.',
  ],
  [
    'Why am I getting traffic but few orders?',
    'We compare mobile and desktop purchases, shipping costs and payment errors to find where buyers leave. A tracking problem can also hide completed orders.',
  ],
  [
    'Can you prepare my store for a seasonal sale?',
    'We can test coupons, stock updates and checkout under expected demand and agree on who handles issues during the sale.',
  ],
  [
    'Can I hire a dedicated WooCommerce developer?',
    'Yes. Tell us how much work you have and how often you need changes. We’ll discuss availability, priorities and how you’ll review progress.',
  ],
] as const;
