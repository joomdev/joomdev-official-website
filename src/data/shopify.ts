export const goals = [
  [
    'Launch a Store',
    'What do you sell, where do you ship and when do you want to take your first order?',
    'Catalog setup',
    'Payments and shipping',
    'Theme setup',
  ],

  [
    'Fix a Shopify Issue',
    'What stopped working? Tell us when you noticed it and whether shoppers can still order.',
    'Broken theme or app',
    'Cart or checkout',
    'Shipping or payment',
    'Inventory or tracking',
  ],
  [
    'Customize My Theme',
    'What should a shopper be able to do on the page? Share a link and the change you have in mind.',
    'Product options',
    'Size guide',
    'New page section',
  ],
  [
    'Redesign My Store',
    'Where do shoppers get stuck on your current site?',
    'Mobile navigation',
    'Custom sections',
    'Theme upgrade',
  ],
  [
    'Improve Conversion',
    'Find the biggest drop by device and traffic source before testing a change.',
    'Funnel audit',
    'Speed review',
    'Checkout review',
  ],
  [
    'Raise Order Value',
    'Which products do customers often buy together?',
    'Bundles',
    'Cart recommendations',
    'Shipping threshold',
  ],
  [
    'Build a Feature',
    'Share a rule your team handles manually and an example of when it should run.',
    'Custom app',
    'ERP sync',
    'Customer portal',
  ],
  [
    'Move Platforms',
    'Which platform are you leaving, and what do you need to bring across?',
    'Move to Shopify',
    'Leave Shopify',
    'Redirect mapping',
  ],
  [
    'Add AI',
    'Which questions does your team answer over and over?',
    'Shopping assistant',
    'Product tagging',
    'Support triage',
  ],
  [
    'Get Ongoing Help',
    'Tell us about your next campaign and the changes that routinely slow your team down.',
    'Campaign pages',
    'App monitoring',
    'Monthly experiments',
  ],
];
export const services = [
  [
    'Shopify Store Setup',
    'We organize your products, set up shipping and payments, then walk through an order with you from purchase to dispatch.',
  ],
  [
    'Shopify Store Redesign',
    'We use your top landing pages and search terms to decide which paths to keep and where a simpler mobile menu could help.',
  ],
  [
    'Custom Shopify Theme Development',
    'Launch a promotion without waiting for a developer. Your team can rearrange sections and change banners in the theme editor.',
  ],
  [
    'Shopify Theme Customization',
    'Need a size guide on clothing but nowhere else? We can add it to your existing theme and show you how to update it.',
  ],
  [
    'Shopify App Development',
    'If an off-the-shelf app can’t handle your ordering rules, we can build the missing feature and explain the cost of maintaining it.',
  ],
  [
    'Shopify Integration Services',
    'Stop copying orders into spreadsheets. We connect Shopify to your accounting, customer and warehouse systems and flag failed updates.',
  ],
  [
    'Shopify Migration Services',
    'We match products, customer records and old URLs to their new destinations so buyers can still find the items they bookmarked.',
  ],
  [
    'AI Shopping Assistance',
    'Help shoppers narrow their choices using your catalog and send unusual questions to a person.',
  ],
  [
    'Shopify Speed Optimization',
    'We find what delays the product image or slows down a tap, then test the fix on mobile.',
  ],
  [
    'Analytics and Conversion Tracking',
    'If reports show more sales than your store does, we trace duplicate purchase events and compare them with actual orders.',
  ],
  [
    'Shopify Conversion Rate Optimization',
    'We test changes where shoppers drop out and track completed orders, refunds and margin alongside conversion rate.',
  ],
  [
    'Shopify Support and Maintenance',
    'Get help with app conflicts, theme updates and campaign launches. We check that customers can still place an order after changes.',
  ],
] as const;
export const funnel = [
  [
    'Discover',
    'Searches With No Results',
    'A shopper searches for “ground coffee” and sees nothing because the catalog uses “filter grind.” Add a synonym and check how often those searches lead to a product view.',
    'Search to product view',
  ],
  [
    'Evaluate',
    'A Choice That Stops the Sale',
    'A shopper likes the roast but can’t tell which grind fits a French press. Put a brewing guide beside the selector and compare how often visitors add a bag.',
    'Product view to cart',
  ],
  [
    'Add to Cart',
    'A Surprise Delivery Charge',
    'Show the shipping threshold and remaining amount beside the subtotal. Check whether more shoppers continue without removing items.',
    'Cart to checkout',
  ],
  [
    'Check Out',
    'A Payment That Won’t Go Through',
    'Test the failing postcode and payment method on the same device. Separate declined payments from voluntary exits before redesigning the checkout.',
    'Checkout to paid order',
  ],
];
export const sync = [
  [
    'Order',
    'Payment Confirmed',
    'Shopify sends a paid-order webhook. The app checks the event ID before creating a warehouse request.',
    '2 × House Blend · HB-250',
  ],
  [
    'Stock',
    'Two Bags Reserved',
    'The warehouse matched the SKU and reserved two units. Only confirmed reservations move on to packing.',
    'HB-250 · 2 units allocated',
  ],
  [
    'Shipping',
    'Tracking Sent to Shopify',
    'The fulfillment system returns a tracking number. One dispatch notification goes to the shopper.',
    '1 parcel · 1 notification',
  ],
  [
    'CRM',
    'Purchase History Updated',
    'The customer record now includes this order. Marketing preferences stay unchanged.',
    '1 order · 0 duplicate shipments',
  ],
];
export const migration = [
  [
    'WooCommerce to Shopify',
    'Product Variations',
    'Map attributes to Shopify variants. Check images and prices against the original product.',
    'Replace plugin shortcodes and rebuild shipping rules.',
    'Buy a variable product and compare tax and shipping totals.',
  ],
  [
    'Another Platform to Shopify',
    'Catalog and Customer Data',
    'Check the export for options, marketing consent and old order references.',
    'Identify fields that need metafields or an app.',
    'Verify a large collection and follow its old URL to the right page.',
  ],
  [
    'Shopify to WooCommerce',
    'Apps and Order History',
    'Export orders, products and data stored separately by apps.',
    'Recreate discounts, payment methods and fulfillment rules.',
    'Test a discounted order and refund on staging.',
  ],
  [
    'Shopify to Another Platform',
    'Destination Import Limits',
    'Match customer and product IDs to the new system.',
    'Replace unsupported apps before canceling any subscriptions.',
    'Reconcile sales totals and verify tracking on a new order.',
  ],
];
export const steps = [
  ['Tell Us What Needs to Change', 'Show us a product, a broken page or a task that eats up your team’s time.'],
  ['Review the Estimate', 'We outline the work, third-party costs, timing and what you’ll need to provide.'],
  [
    'Agree on the Customer Journey',
    'For a new design, try a purchase on mobile and desktop before approving the layout.',
  ],
  [
    'Build and Connect',
    'We develop the changes in a preview where possible and connect the tools that handle your orders.',
  ],
  [
    'Test Real Buying Scenarios',
    'You review the changes while we test sizes, discounts, shipping, refunds and tracking.',
  ],
  [
    'Launch and Handover',
    'We agree on a recovery plan, monitor the first orders and show your team how to manage the store.',
  ],
  [
    'Decide What Comes Next',
    'Review sales and support questions with us to decide whether another change is worth the investment.',
  ],
] as const;
export const industries = Object.fromEntries(
  [
    ['Energy & Solar', 'Panel Accessories', 'Match mounting kits to compatible panel models.'],
    ['Financial Services', 'Training Materials', 'Sell printed study guides by exam and edition.'],
    ['Home & Field Services', 'Replacement Parts', 'Filter parts by appliance model and service area.'],
    ['Education', 'Course Kits', 'Bundle the right supplies for each class.'],
    ['Retail & Ecommerce', 'Coffee Subscriptions', 'Offer a grind choice and a recurring delivery schedule.'],
    ['Healthcare & Wellness', 'Studio Merchandise', 'Group fitness accessories by class type.'],
    ['Real Estate', 'Agent Supplies', 'Collect personalization details for open house signs.'],
    ['Professional Services', 'Print Orders', 'Collect artwork and route proofs for approval.'],
    ['SaaS & Technology', 'Hardware Kits', 'Match accessories to supported device versions.'],
    ['Logistics & Distribution', 'Case Ordering', 'Validate case quantities before sending a pick list.'],
  ].map(([key, title, copy]) => [key, { title, copy }]),
);
export const faq = [
  [
    'Can you fix one issue without a monthly contract?',
    'Yes. Send the affected page and the steps that trigger the problem. We can scope a one-time fix separately from ongoing support.',
  ],
  [
    'What if customers can’t complete checkout?',
    'Tell us which step fails, the exact error and whether all orders are affected. We’ll check store settings, apps and payment or shipping rules, and flag anything the provider needs to resolve.',
  ],
  [
    'Can you work while my store stays open?',
    'We preview theme edits on an unpublished copy. For settings that affect live orders, we agree on timing and recovery steps first.',
  ],
  [
    'Can you finish work another developer started?',
    'We can review the theme, apps and unfinished changes, then outline what’s reusable and what still needs work.',
  ],
  [
    'How much does Shopify development cost?',
    'A single template fix and a full catalog migration need different estimates. We separate development fees from theme licenses, app subscriptions and ongoing support.',
  ],
  [
    'How long will it take to launch?',
    'We estimate your launch date after reviewing the catalog, design and integrations. If a campaign date is fixed, we’ll identify what can wait until after launch.',
  ],
  [
    'What should I prepare for a new store?',
    'Start with one product, its photos and options, where you ship and your target date. You can request an estimate before your entire catalog is ready.',
  ],
  [
    'Do I need a paid Shopify plan before work starts?',
    'Eligible new builds can use a client transfer store until handover. We confirm eligibility first. Development fees still apply.',
  ],
  [
    'Which Shopify plan do I need?',
    'We’ll compare your staff access, reporting, shipping and checkout needs with the available plans before you commit.',
  ],
  [
    'Should I buy a theme or commission a custom one?',
    'If an existing theme handles your catalog and buying process, start there. Custom work makes sense when essential features would require extensive changes.',
  ],
  [
    'Can my staff manage the store after launch?',
    'Yes. We show your team how to edit products, update sections and handle orders. We also explain which changes need a developer.',
  ],
  [
    'Will my Shopify store be ready for search engines?',
    'We review page titles, collection links and indexing settings. For migrations, we map old URLs and check redirects. Rankings can change.',
  ],
  [
    'Can you move customer logins and subscriptions?',
    'That depends on both platforms and your payment provider. Customers may need to activate accounts or approve recurring payments again.',
  ],
  [
    'Can you customize checkout?',
    'Some changes belong in the cart. Shopify Plus is required for UI extensions on the information, shipping and payment steps.',
  ],
  [
    'Should I hire a Shopify developer or install an app?',
    'Compare subscription fees and permissions with the cost of custom development and upkeep. We’ll check whether the app handles your exceptions first.',
  ],
  [
    'Who owns the store and code?',
    'Your business should control the store, domain and billing. We agree on code rights in the proposal. Third-party licenses still apply.',
  ],
  [
    'Who do I contact if something breaks after launch?',
    'We agree on a contact person, support hours and response times before handover. Ask which fixes are included and which need a separate estimate.',
  ],
  [
    'How will we know if a change worked?',
    'We compare the same buying step before and after release, accounting for promotions and traffic sources. For sales changes, we also look at returns and margin.',
  ],
] as const;
