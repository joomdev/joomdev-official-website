export const services = [
  ['layers', 'Custom Hybrid App Development', 'Give customers mobile access to an existing service. We reuse suitable web screens and add device features where they make the task easier.'],
  ['code', 'React Native App Development', 'Build a new app or hire React Native developers to join your team. We can extend a TypeScript codebase, integrate native modules or get a stalled release moving again.'],
  ['design', 'Flutter App Development', 'For products with custom charts, animations or branded controls, Flutter lets us share the visual design while adapting navigation and accessibility for each platform.'],
  ['plug', 'Ionic and Capacitor Development', 'Keep the forms and account pages that already work on mobile. We test the plugins your app needs, from document capture to push notifications.'],
  ['layout', 'Cross-Platform MVP Development', 'Put one complete customer journey in front of iPhone and Android users. Before adding features, measure who completes the task and who returns.'],
  ['phone', 'Web-to-Mobile Development', 'Turn a SaaS dashboard or customer portal into a mobile workspace. Existing accounts and APIs can often support a new interface designed for smaller screens.'],
  ['people', 'Enterprise App Integration', 'Connect staff permissions and approvals to your CRM or ERP. Give employees a clear way to spot missing records and retry failed updates.'],
  ['migration', 'App Migration and Modernization', 'If releases keep slipping, we assess which dependencies are holding you back and whether you can replace them without rewriting the product.'],
  ['maintenance', 'Hybrid App Maintenance and Support', 'Get help with a specific bug or plan regular maintenance. We reproduce the issue, test the fix on affected devices and help publish the update.'],
] as const;

export const repairs = [
  ['Project Takeover and Code Audit', 'If your previous developer is unavailable, we check whether the source builds, identify missing access and list release risks in priority order.'],
  ['Bug Fixes and Performance', 'For crashes, slow startup or broken sign-in, we compare logs and reproduce the problem on affected devices before changing shared code.'],
  ['React Native and Expo Upgrades', 'We check the React Native version, Expo SDK where used, native modules and build tools. We test the upgrade separately so you can review it before release.'],
  ['Flutter, Ionic and Cordova Updates', 'We trace plugin conflicts and test replacements against the current app. A staged migration may be worthwhile if essential plugins no longer work.'],
  ['Store Rejections and Release Support', 'Share the review message with private details removed. We check the build, signing setup and listing, then help prepare a response or resubmission.'],
] as const;

export const process = [
  ['Define the Business Goal','Choose one outcome to measure, such as the share of customers who can change a booking without calling support.'],
  ['Test the Hardest Requirement','Review your existing code and build a small trial around the riskiest integration. Check performance on devices your customers use before committing to a framework.'],
  ['Design for Each Platform','Prototype the main journey with platform-specific navigation, accessible text sizes and permission prompts. Try it with people who use each operating system.'],
  ['Build the Shared Features','Connect sign-in and business records. Enforce access rules on the server, limit local data and keep sensitive credentials out of the app.'],
  ['Run Two Test Tracks','Use TestFlight and Google Play testing tracks. Check purchases, interruptions, offline recovery, VoiceOver and TalkBack on representative devices.'],
  ['Submit Each Release','Prepare signing, privacy disclosures, screenshots and review instructions for each store. Check current account, testing and target API requirements before submission.'],
  ['Improve the Product','Compare crash reports and completed tasks by platform. Prioritize the next fix or experiment using customer feedback and actual usage.'],
] as const;

export const faqGroups = [
  { title: 'Choosing an Approach', items: [
    ['What is hybrid app development?', 'A traditional hybrid app runs web screens inside a native container called a WebView. Plugins let those screens use supported device features such as the camera.'],
    ['Is React Native a hybrid or cross-platform framework?', 'React Native is a cross-platform framework. It uses native platform components for its core interface, unlike a traditional hybrid app that displays web pages in a WebView.'],
    ['Should I choose Flutter, React Native or Ionic?', 'Flutter suits custom interfaces, React Native can build on React experience, and Ionic can reuse suitable web screens. Test your hardest integration on both platforms before choosing.'],
    ['Can you turn our website or SaaS platform into an app?', 'Yes. We check whether existing accounts and APIs can support mobile users. Offline access, reminders and faster repeat tasks can give customers a reason to install the app.'],
  ] },
  { title: 'Existing Apps and Repairs', items: [
    ['Can you fix a React Native app that only crashes on one platform?', 'Yes. Include the device model, operating system, app version and steps before the crash. We check platform-specific code and dependencies alongside the shared logic.'],
    ['Can you take over an unfinished app from another developer?', 'Yes. We review the available code, build instructions and release history. If access is missing, we identify what your business needs to recover before we can ship an update.'],
    ['Can you upgrade React Native or Expo without rebuilding the app?', 'Often, yes. We check each dependency against the target version and test the upgrade in a separate build. Unsupported native modules may need replacing.'],
    ['How do you investigate a slow app?', 'We measure startup, screen rendering and API response times on affected devices. Repeating those checks after a fix shows whether it improved the experience.'],
    ['Do you provide ongoing hybrid app maintenance?', 'Yes. We can plan dependency updates, crash reviews and compatibility testing. Coverage, response expectations and publishing responsibilities are agreed before work begins.'],
  ] },
  { title: 'Budget, Hiring and Ownership', items: [
    ['How much does hybrid app development cost?', 'Scope depends on the features both platforms share, existing APIs and the native integrations each requires. Send a walkthrough so we can separate design, engineering, testing and launch costs.'],
    ['How much does it cost to hire a React Native developer?', 'The estimate depends on the experience required, weekly availability and duration. A targeted bug investigation can be scoped separately from a developer joining your team for several releases.'],
    ['How long will a cross-platform project take?', 'We estimate the prototype, pilot and launch separately after checking API access and third-party SDKs. Independent store reviews can affect the release date.'],
    ['Can we hire dedicated React Native or Flutter developers?', 'Share your stack, backlog, working hours and code review process. We’ll discuss availability and whether a dedicated developer or a defined project fits your needs.'],
    ['Who owns the source code?', 'The signed agreement and third-party licenses determine ownership. Clarify repository access, build documentation and signing responsibilities before development starts.'],
  ] },
  { title: 'Security and Launch', items: [
    ['Are hybrid applications secure?', 'Security depends on implementation. We review authentication, server-side permissions, local storage and the data exposed to plugins, logs and external services.'],
    ['Can you publish our app on the Apple App Store and Google Play?', 'Yes, we can prepare and submit both builds. Each store needs its own developer account. Your business should retain control of those accounts. Apple and Google decide approval independently.'],
    ['Can hybrid apps work offline and access device hardware?', 'Yes, for supported tasks. A field team can save forms locally and sync later. For scanners, Bluetooth or background location, we check the device model, permissions and plugin support.'],
    ['Can you integrate AI into an existing mobile app?', 'Yes. Start with a task you can evaluate against real examples. We review which records the assistant may access, how it handles uncertainty and what each request costs.'],
  ] },
] as const;

export const faq = faqGroups.flatMap(group => [...group.items]);

export const reasons = [
  ['search', 'Test the Risk Before Funding the Build', 'We can trial the hardest requirement, such as a Bluetooth accessory or offline sync, on both platforms before you commit to a framework.'],
  ['layers', 'Know What You Can Reuse', 'Your estimate separates shared features from work unique to Apple and Google. That makes it easier to decide what to launch now and what can wait.'],
  ['plug', 'Get Help Across the App and Backend', 'When a payment appears in one app but goes missing in the other, our developers can trace it from the screen to your payment and account systems.'],
  ['maintenance', 'Keep Control After Launch', 'We plan repository access, release documentation and support responsibilities with your team. You can also bring us an app built by another agency.'],
] as const;
