export const services = [
  ['layout', 'Product Consulting and MVP Development', 'Find out whether people will use your idea before funding the full product. We prototype the main task and agree on what a pilot needs to prove.'],
  ['phone', 'Custom Android App Development', 'Turn a service you already sell into a mobile product. Customers can use their existing accounts to manage subscriptions, book appointments or access paid content.'],
  ['code', 'Native Android App Development', 'For products that rely on the camera, location or Bluetooth, we use Kotlin and the Android SDK to handle permissions and recover from interruptions.'],
  ['design', 'Android UI and UX Design', 'We test navigation, forms and account recovery with a working prototype. Watching where users hesitate helps us remove unnecessary steps before development.'],
  ['people', 'Enterprise Android Applications', 'Give employees access to assigned work without exposing every customer record. We connect staff roles and approval rules to the systems your business already uses.'],
  ['layers', 'Tablet and Dedicated Device Apps', 'A shared kiosk needs a clean session for every visitor. A warehouse tablet may need a scanner. We test the workflow on your hardware before a wider rollout.'],
  ['plug', 'Backend and API Integration', 'Keep changes made on mobile visible to office staff. We build missing API endpoints and plan how to handle duplicate requests, conflicting edits and failed updates.'],
  ['refresh', 'Android App Modernization', 'Older Java applications can contain years of business rules. We identify which parts to retain and where a new interface or a gradual move to Kotlin would help.'],
  ['maintenance', 'Android App Maintenance and Support', 'Keep your app working as Android versions and third-party services change. We investigate failures, update dependencies and retest the features customers rely on.'],
] as const;

export const support = [
  ['search', 'App Takeover and Code Review', 'We check whether the available source code builds, identify missing dependencies and confirm who controls signing and release access.'],
  ['speed', 'Crash Fixes and Performance', 'We compare crash reports and unresponsive screens by device and app version, reproduce the fault and test the repair against the original steps.'],
  ['refresh', 'Android Compatibility Updates', 'If a feature stops working after an OS update, we check permission changes, background tasks and third-party libraries on the affected devices.'],
  ['shield', 'Google Play Review and Release Support', 'We review the rejection notice, address the relevant code or listing issue and help prepare a resubmission. Google makes the final decision.'],
] as const;

export const costs = [
  ['Prototype or MVP', 'The number of user journeys to test and whether the pilot needs live accounts, payments or sample data.'],
  ['Customer App', 'Sign-in, subscriptions, checkout, notifications and the APIs already available on your website.'],
  ['Enterprise Rollout', 'Staff roles, security reviews, offline access, equipment integration and the range of devices to test.'],
  ['App Modernization', 'The condition of the code, missing tests and how much data must move without interrupting existing users.'],
  ['Ongoing Support', 'The release schedule, monitoring responsibilities, support hours and response expectations agreed with your team.'],
] as const;

export const process = [
  ['Understand the Business','We start with the task that matters most and a baseline, such as how often a customer finishes registration without help.'],
  ['Scope the First Release','Choose the first audience, devices and integrations. Separate launch requirements from features that can wait for pilot feedback.'],
  ['Prototype the Experience','Test the main journey on a phone and a wider screen. With Jetpack Compose, we can adapt the layout without losing the user’s place.'],
  ['Build and Connect','Review working builds as we connect your backend. For offline work, Room can store local records and WorkManager can retry uploads when connectivity returns.'],
  ['Test on Representative Devices','Use your audience data or fleet inventory to select Android versions, manufacturers and memory limits. Check startup, battery use, TalkBack, larger text and weak connections.'],
  ['Prepare for Distribution','Review signing access, permissions, privacy disclosures, target API and testing requirements. Prepare a Google Play listing or coordinate a private rollout with IT.'],
  ['Monitor and Improve','Compare crashes, unresponsive screens and task completion across releases. Use support tickets and pilot feedback to decide which fixes come first.'],
] as const;

export const faq = [
  ['How much does Android app development cost?', 'A prototype can use sample data. A production app may need live inventory, payments, offline storage and support for several staff roles. We can estimate each part separately once we know the first workflow and available APIs.'],
  ['How long will development take?', 'We plan dates for a prototype, a working build and a pilot after checking backend access and device availability. Hardware integration, account verification and store review can affect the launch date.'],
  ['Can you build an Android version of our iOS app?', 'Yes. We review the existing design, analytics and backend, then adapt navigation, permissions and notifications for Android. Existing accounts can often serve both apps.'],
  ['Should we choose native Android or cross-platform development?', 'Kotlin is a strong option for an Android fleet or a product that relies on hardware integrations. If both platforms share most screens, compare the cost of a shared codebase with maintaining two native apps.'],
  ['Can you help us decide what belongs in an Android MVP?', 'Yes. We identify the smallest version a real customer could use and decide what would justify the next investment. For a subscription product, a repeat visit may tell you more than a download.'],
  ['Can an Android app work without internet access?', 'Yes, for agreed tasks. A technician can save an inspection offline. A final stock allocation may need a server check to avoid promising the same item twice.'],
  ['Can the app connect to our CRM, ERP or online store?', 'Yes, where those platforms allow the required access. We review API documentation, identify which system owns each record and test what happens when an update fails.'],
  ['Can you add AI to an existing Android app?', 'Yes. We can pilot one task, such as extracting fields from documents. We check device capacity, consent, data retention and usage costs before choosing on-device or cloud processing.'],
  ['Can you migrate a Java app to Kotlin?', 'Often in stages. We start with a reproducible build and tests around critical screens. Java and Kotlin can coexist while individual features are updated.'],
  ['Can you take over an Android app built by another agency?', 'Yes. We start by checking the codebase, build instructions and release history. If your previous developer is unavailable, we’ll identify which accounts or files you need to recover first.'],
  ['Can you fix a crash without a maintenance contract?', 'We can discuss a single repair separately from ongoing support. Include the phone model, Android version and steps that lead to the error so we can scope the investigation.'],
  ['What if Google Play rejects our app?', 'Share the review message with account details removed. We can check the affected build, store listing and declarations, then help you respond. Approval and review times are up to Google.'],
  ['How do you protect customer data?', 'We map what the app collects, limit local storage and enforce access rules on the server. For sensitive information, we review encryption, key storage and what appears in logs or crash reports.'],
  ['Do you maintain apps after launch?', 'Yes. We can plan Android compatibility checks, bug fixes and updates around your release calendar. Support coverage, response times and responsibility for publishing are agreed before work starts.'],
  ['Who owns the source code?', 'Ownership depends on the signed agreement and third-party licenses. Set out repository access, signing responsibilities and handover documentation before development starts.'],
  ['Can we hire Android developers to join our team?', 'Share your backlog, release process and preferred working hours. We’ll discuss availability, responsibilities and whether a defined project or ongoing development support suits the work.'],
] as const;
