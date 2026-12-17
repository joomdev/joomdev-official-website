export const capabilities = [
  ['layout', 'iOS App Consulting and MVP Planning', 'Which features would make someone try your product? We turn that question into a prototype, a plan for testing it with customers and a shortlist for the first release.'],
  ['design', 'iPhone and iPad App Design', 'A passenger needs to find a pickup point on a small screen. A dispatcher needs to see several routes at once. We design and test each view around the decisions people make.'],
  ['phone', 'Custom iPhone App Development', 'Bring repeat purchases, bookings and account changes into a native iPhone app. A returning customer can pick up a previous order, check availability and pay with Apple Pay where supported.'],
  ['layers', 'iPad App Development', 'Replace paper job sheets with a workspace for site plans, photos and signatures. For locations with poor reception, we design offline access and show staff which changes still need to sync.'],
  ['people', 'Enterprise iOS Applications', 'Give managers the context to approve requests away from their desks. We use your existing sign-in and permissions to control who can view records, authorize changes and review decisions.'],
  ['plug', 'API and Business System Integration', 'Connect your app to your store, CRM or ERP. When an order changes, staff can see the update in the system they already use and spot records that failed to transfer.'],
  ['refresh', 'iOS App Modernization', 'If one slow screen is driving complaints, replacing the entire app may be unnecessary. We assess the code and identify what to keep, what to update and how to protect saved customer data.'],
  ['shield', 'App Testing and App Store Submission', 'A payment can succeed even when the confirmation screen fails. We test interruptions like this on real devices, then prepare the release and help respond to Apple’s review team.'],
  ['maintenance', 'iOS App Maintenance and Support', 'Keep sign-in, checkout and other essential tasks working through iOS updates. We investigate crashes, update dependencies and check that fixes hold up in the next release.'],
] as const;

export const support = [
  ['search', 'Find the Cause of a Crash', 'We compare crash reports with the steps users took, the app version and the device involved. That helps isolate whether the fault is in the app, an API or a third-party library.'],
  ['speed', 'Fix Slow or Broken Features', 'For a checkout that stalls, we trace the request from the phone to the payment system. We then test both the fix and what happens if the shopper tries again.'],
  ['code', 'Take Over an Existing App', 'If your original developer has moved on, we check which source files, accounts and build instructions are available. We identify any missing access before planning a release.'],
  ['refresh', 'Plan Ongoing Maintenance', 'Agree on the devices to support, who reviews incoming issues and how to prioritize urgent fixes alongside compatibility checks and planned improvements.'],
] as const;

export const technology = [
  ['Native iOS and iPadOS', 'Swift and SwiftUI for new screens, with UIKit and Objective-C support for existing apps.'],
  ['Shared Mobile Code', 'React Native or Flutter when iOS and Android customers need similar features and a shared release plan.'],
  ['Backend and APIs', 'Connect existing services or build missing endpoints in Node.js, PHP, Python or .NET.'],
  ['Testing and Release', 'Xcode for builds and debugging, TestFlight for pilot users and App Store Connect for submission.'],
] as const;

export const assistants = [
  {
    label: 'Field Reports',
    steps: [
      ['phone', 'Technician’s Note', '“Changed the filter on unit four. Still rattling. Come back next week.”'],
      ['automation', 'AI Draft', 'Unit 4 · Filter replaced. Rattling persists. Follow-up requested for next week. Date pending.'],
      ['shield', 'Technician Review', 'The technician confirms a date and checks the report before saving it to the CRM.'],
    ],
  },
  {
    label: 'Customer Support',
    steps: [
      ['phone', 'Customer Question', '“Can I change the delivery address for my order?”'],
      ['search', 'Order Lookup', 'The assistant checks the signed-in customer’s order status and your delivery policy.'],
      ['people', 'Suggested Next Step', 'If the parcel has shipped, the app offers to share the order details with a support agent so the customer can skip repeating them.'],
    ],
  },
] as const;

export const budget = [
  ['layout', 'Prototype or First Release?', 'A clickable prototype can test whether shoppers understand a subscription offer. A working release also needs accounts, billing, cancellation and a way to restore access.'],
  ['plug', 'Existing Systems or New Development?', 'If your store already exposes stock levels through an API, the app can use them. If it doesn’t, the estimate also needs to cover the backend work.'],
  ['maintenance', 'One-Time Fix or Ongoing Support?', 'For an existing app, we scope the investigation first. Once we know the cause, we can price the repair separately from future updates and monitoring.'],
] as const;

export const process = [
  ['Define the First Release', 'We look at how customers complete a task today and choose a useful benchmark, such as the share of bookings they finish without a phone call.'],
  ['Test the Design', 'Try a prototype with customers and staff. On iPhone we focus on the next action. On iPad we can put the schedule beside the customer record.'],
  ['Build the App and Backend', 'Review working Swift builds as we connect accounts, payments and business systems. We agree on which system owns each record and how to recover failed updates.'],
  ['Run a Pilot', 'Invite testers through TestFlight. Check VoiceOver, larger text, slow connections and interrupted sessions on the devices your audience uses.'],
  ['Submit to the App Store', 'We prepare screenshots, privacy details and review notes with your team, submit the build and help answer questions from Apple. Apple decides approval.'],
  ['Improve After Launch', 'Review crash reports, support tickets and completion rates together. Prioritize fixes, test new iOS versions and plan the next release around what users actually need.'],
] as const;

export const faq = [
  ['How much does custom iOS app development cost?', 'An estimate depends on the customer journeys, the systems behind them and how much already exists. Share a sketch or a short walkthrough. We can separate the cost of a first release from optional features and ongoing support.'],
  ['How long will it take to launch?', 'We plan dates for the prototype, the first working build, pilot testing and submission. Access to your APIs and feedback from pilot users can affect the schedule. Apple’s review is a separate step, so a submission date is not a guaranteed launch date.'],
  ['Can you help me test an idea before I pay for development?', 'Yes. We can start with a clickable prototype and watch potential customers use it. If people struggle to understand the offer, we can revise it before building the backend.'],
  ['Should I choose native iOS or cross-platform development?', 'Native Swift is a good fit for an iPad fleet or features closely tied to Apple hardware. If you need similar features on Android at launch, we can compare the cost of maintaining two native apps with a shared React Native or Flutter codebase.'],
  ['Can my website or SaaS product share accounts with the app?', 'Often, yes. We check how your service handles sign-in, permissions and subscriptions. We can then identify what customers can already access through your APIs and which mobile features need additional backend work.'],
  ['Can you connect the app to our CRM or ERP?', 'Yes, provided the system allows the required access. We map the fields, decide which system owns each record and plan how to handle conflicting edits or failed transfers.'],
  ['Can you fix an app built by another developer?', 'Yes. Start with the App Store link, the problem you’re seeing and what changed recently. We’ll check whether the available code can reproduce the released version and outline any access gaps.'],
  ['My app crashes after an iOS update. What should I send?', 'Include the device model, iOS version, app version and the last action before the crash. Tell us whether it affects everyone or a particular group. Leave passwords and private customer records out of the inquiry.'],
  ['Do you offer ongoing maintenance after a bug fix?', 'Yes. We can plan compatibility testing, dependency updates, crash reviews and new releases. Support hours, response expectations and release responsibilities should be agreed before ongoing work begins.'],
  ['Does an Objective-C app need a complete rewrite?', 'Not always. Swift and Objective-C can coexist. We review the dependencies and test coverage to see whether replacing one component at a time would be less disruptive.'],
  ['Can you help if Apple rejects my app?', 'Share the review message and the affected build number. We can reproduce the reported issue, identify whether the app or submission details need changes and help prepare a response. Apple makes the approval decision.'],
  ['Can I hire an iOS developer to work with my team?', 'Tell us what is in your backlog, how your team reviews code and when you need help. We’ll discuss availability and whether a developer joining your team or a scoped project best fits the work.'],
  ['Who owns the source code and App Store account?', 'Code ownership and handover terms depend on the project agreement. Before work begins, clarify repository access, third-party licenses and who controls the Apple Developer account so your business can continue publishing updates.'],
  ['Can you add AI to our existing app?', 'Yes. We first check which records the feature needs, what can stay on the device and what would be sent to a model provider. For actions such as updating a customer record, we can require staff approval.'],
  ['What do you need to prepare an estimate?', 'For a new product, send your target audience, the main task and any designs or deadline. For an existing app, include a public link, the change you want and any known constraints. A formal specification is optional.'],
] as const;
