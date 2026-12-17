import { serviceUrl } from './services';
const site = 'https://www.joomdev.com';
export const mobilePath = '/services/mobile-app-development-services/';
export const mobileUrl = site + mobilePath;
export const juiceCase = site + '/case-studies/juice-finance/';

export const platforms = [
  { name: 'iOS App Development', icon: 'ios', copy: 'Build a native iPhone or iPad app around how your customers use Apple devices. We can design a new app, update an existing Swift or Objective-C codebase, and prepare your release for App Store review.', href: serviceUrl('ios-app-development-services') },
  { name: 'Android App Development', icon: 'android', copy: 'Build for the range of Android phones and tablets your users already carry. We work in Kotlin and Java, test on representative devices, and help prepare your app for Google Play.', href: serviceUrl('android-app-development-services') },
  { name: 'Hybrid and Cross-Platform App Development', icon: 'hybrid', copy: 'Share code across iOS and Android when the product needs a consistent experience. Flutter and React Native can share code across platforms, with native work where device features require it. A WebView-based hybrid app can reuse existing web screens. Both approaches need testing on iOS and Android.', href: serviceUrl('hybrid-app-development-services') },
  { name: 'Web App Development', href: serviceUrl('web-app-development-services'), icon: 'browser', copy: 'Give customers or staff a tool they can open in a browser. A web app works well for portals, dashboards, and workflows people use across devices. We can assess whether installability or offline access through a progressive web app fits your users.' },
] as const;

export const capabilities = [
  ['layout', 'MVP Development', 'Test your idea with a first release people can use. We help you choose the core workflow and decide what can wait until you have feedback.'],
  ['design', 'Mobile App UX and UI Design', 'Try key tasks in a clickable prototype before development. We work through the screens people use most, including what happens when something goes wrong.'],
  ['maintenance', 'App Maintenance and Support', 'Keep an existing app working as devices, operating systems, and dependencies change. We can help investigate issues, prepare updates, and plan new releases.'],
  ['search', 'Product Strategy and Discovery', 'Decide who the app serves, which task it should improve, and what you want to learn from the first release.'],
  ['code', 'Backend and API Development', 'Build the systems that handle accounts, records, and business rules. Connect them to the app and document what your team will maintain.'],
  ['refresh', 'Application Modernization', 'Review the parts of your app that need attention and plan how to roll out improvements while existing users keep working.'],
  ['plug', 'Cloud and Enterprise Integration', 'Connect payments, business records, and existing software. Agree on which system owns each record and how staff will spot a failed transfer.'],
  ['shield', 'Testing and App Store Release', 'Check critical tasks on realistic devices and networks, then prepare the release and support store submissions.'],
] as const;

export const integrations = [
  ['people', 'Customer Records', 'Send a field update to the right customer record so office staff can follow up without retyping it.'],
  ['payment', 'Payments and Orders', 'Keep payment status and order details in sync. Test declined payments, cancellations, and refunds before launch.'],
  ['automation', 'Scheduling and Notifications', 'Update a schedule from the systems your team already uses and notify the right person when a job changes.'],
  ['plug', 'Business and Cloud Systems', 'Connect the app to inventories, databases, or internal dashboards. Agree on what happens when a system is unavailable.'],
] as const;

export const technology = [
  ['Native iOS', 'Swift, Objective-C for legacy apps'],
  ['Native Android', 'Kotlin, Java'],
  ['Cross-Platform', 'Flutter, React Native'],
  ['Web Interfaces', 'React, JavaScript and TypeScript'],
  ['Backend', 'Node.js, PHP, Python, .NET'],
  ['Cloud and AI', 'AWS, Azure, AI model APIs'],
] as const;

export const process = [
  ['Discovery and Product Strategy', 'Agree on the users, their most important tasks, and what the first release needs to prove.'],
  ['UX Research and Interface Design', 'Sketch the critical flows and review a prototype with the people who will use the app.'],
  ['Architecture and Technology Planning', 'Choose platforms and plan where data lives, how users sign in, and how the app connects to other systems.'],
  ['Application Development', 'Build the app and backend in stages so you can review working features while there’s still time to refine them.'],
  ['Testing and Quality Assurance', 'Test everyday tasks and failure cases across representative devices, connections, and access levels.'],
  ['Deployment and Launch', 'Prepare production and help with app store submission where needed. The platform makes the final approval decision.'],
  ['Maintenance and Product Growth', 'Agree on who monitors issues, handles updates, and reviews feedback before planning the next release.'],
] as const;

export const industries = {
  'Energy & Solar': { title: 'Support Field Sales and Installations', copy: 'Give teams a place to see customer details, track project stages, and share installation updates.' },
  'Financial Services': { title: 'Put Account Information Within Reach', copy: 'Build clear onboarding, account views, and transaction history around the needs of customers and staff.', link: 'juice-finance' },
  'Home & Field Services': { title: 'Turn Assignments Into Completed Jobs', copy: 'Share schedules, job notes, and completion details between field and office teams.' },
  Education: { title: 'Keep Students and Staff Informed', copy: 'Make course schedules, announcements, and private resources easy to find from a phone.' },
  'Retail & Ecommerce': { title: 'Make Shopping and Reordering Easier', copy: 'Help shoppers find products, place an order, and check its status.' },
  'Healthcare & Wellness': { title: 'Simplify Booking and Reminders', copy: 'Help customers see availability and manage appointments with access appropriate to their role.' },
  'Real Estate': { title: 'Keep Property Inquiries Moving', copy: 'Give agents a way to record viewing notes, share property details, and follow up from the field.' },
  'Professional Services': { title: 'Give Clients a Place to Track Requests', copy: 'Let clients check status and exchange documents through an account with appropriate permissions.' },
  'SaaS & Technology': { title: 'Validate a Product With a Focused MVP', copy: 'Build and test a first release around the task early users are most likely to return for.' },
  'Logistics & Distribution': { title: 'Share Delivery Status From the Field', copy: 'Help staff record exceptions, confirm delivery, and send updates to the office.' },
};

export const faq = [
  ['What mobile app development services do you offer?', 'We design and build custom iOS, Android, cross-platform, and browser-based apps. We can also help with discovery, backend development, integrations, testing, launch, and ongoing support.'],
  ['How much does a custom mobile app cost?', 'The estimate depends on the platforms, what users need to do, and which systems the app connects to. A focused first release with one main task takes less work than an app with complex roles, offline updates, and several integrations.'],
  ['How long does it take to build a mobile app?', 'Timing depends on the scope, availability of existing APIs and content, and how many devices and workflows need testing. Tell us about a deadline early so we can plan what belongs in the first release.'],
  ['What should I share to get an app development estimate?', 'Tell us who will use the app, the main tasks it needs to support, and which platforms and systems it needs to work with. Share any designs or code you already have, along with your budget and target launch date if known.'],
  ['Can you build for both iOS and Android?', 'Yes. We can build separate native apps or use a shared Flutter or React Native codebase. We’ll discuss which fits your users, device needs, and maintenance plans.'],
  ['What is the difference between native and cross-platform development?', 'A native app is built for one platform with that platform’s tools. A cross-platform app shares part of its code across platforms and can still use native features where needed. Both approaches need testing on each supported platform.'],
  ['When is a web app a better choice?', 'A web app may be a better fit when people need access through a link, use both phones and computers, or rarely need device-specific features. Check browser support before promising offline use or hardware access.'],
  ['Can you build an MVP for my app idea?', 'Yes. We’ll help you decide what real users need to do in the first version and what can wait until you have feedback.'],
  ['Can you redesign or modernize an existing app?', 'Yes. We can review the code, dependencies, user flows, and release process before recommending a redesign, an incremental update, or a rebuild.'],
  ['Can you connect the app to our CRM or ERP?', 'Yes, where the systems provide the right access. We decide which system owns each record and test how updates and failures are reported.'],
  ['Can you add AI features to an existing application?', 'Yes, where they support a clear use case. We review the information the feature needs, how users can check or correct the result, and the cost of running it.'],
  ['Can you build the backend and APIs?', 'Yes. We can build services for accounts, data, and business rules, or connect the app to systems you already have.'],
  ['Can you help publish on the App Store or Google Play?', 'We can help prepare submissions, testing builds, and release materials. Apple and Google make final review decisions.'],
  ['Can we publish the app under our own developer accounts?', 'We can help prepare and submit the app using your organization’s Apple or Google developer account. We’ll agree on who needs access and who will manage releases after launch.'],
  ['Who owns the app’s source code?', 'We agree on ownership, repository access, and handover in the project agreement. We also document third-party dependencies and any licenses that apply.'],
  ['Do you provide maintenance or dedicated developers?', 'We can discuss ongoing updates, issue resolution, or developer availability. Share your backlog and the support you need so we can agree on responsibilities.'],
  ['How do you approach security and privacy?', 'We agree on what data the app needs and who should be able to access it. We test permissions and account flows and plan how issues and updates will be handled after launch.'],
] as const;

export const resources = [
  ['A Guide to the Mobile App Development Process', 'See what happens between first requirements and a working release.', site + '/mobile-app-development-process/'],
  ['Mobile Apps vs. Web Apps', 'Understand the practical differences between installing an app and using one in a browser.', site + '/mobile-apps-vs-web-apps/'],
  ['Juice Financial App Case Study', 'See how app design, backend work, and integrations came together in a fintech project.', juiceCase],
] as const;

export const quotes = [
  { before: '', highlight: 'connect field reps with real-time data', after: '', name: 'Achilles', attribution: 'Infinity Energy', source: mobileUrl },
  { before: '', highlight: 'Post-launch, their support has been outstanding', after: '', name: 'Moshe', attribution: 'JuiceFin', source: mobileUrl },
  { before: '', highlight: 'From tracking approvals and permits to scheduling and customer updates', after: '', name: 'Jaime', attribution: 'Momentum Solar', source: mobileUrl },
];

export const fundKiteQuote = { before: '', highlight: 'The team brought our ideas to life', after: ' and created the customized application that we only imagined in our minds.', name: 'Alex Shvarts', attribution: 'FundKite', source: mobileUrl };
