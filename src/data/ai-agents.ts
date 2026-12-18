export const approaches = [
  [
    'Automation',
    'A rule routes any message tagged “delivery” to the shipping queue. A good fit when the input and destination are predictable.',
  ],
  [
    'AI Assistant',
    'A support rep asks for a summary and gets a draft reply. The rep still looks up the order and chooses what to do.',
  ],
  [
    'AI agent',
    'The agent looks up the order, checks the delivery policy and prepares a change for the rep to authorize.',
  ],
  [
    'Multiple Agents',
    'Separate roles check stock, payment status and delivery options. A coordinator passes each result to the next role.',
  ],
] as const;
export const steps = [
  [
    'Find the Right Task',
    'In a consulting session, map one recurring job and count the minutes, corrections and delays it costs today. You get a shortlist and a recommendation on whether AI is worth testing.',
  ],
  [
    'Define the Rules',
    'Agree on what the agent may read, draft and change. You get a list of permissions, people to contact and examples of acceptable results.',
  ],
  [
    'Build a Working Pilot',
    'We connect a test system and run representative cases. You can compare the output with your team’s work before committing to a rollout.',
  ],
  [
    'Test the Exceptions',
    'Try missing records, contradictory instructions and a disconnected tool. Review the activity log and agree which failures block launch.',
  ],
  [
    'Launch With Your Team',
    'Start with a small group. Walk staff through approvals, corrections and the manual fallback. Give administrators the instructions for updating sources and permissions.',
  ],
  [
    'Review Real Usage',
    'Compare time, errors, staff interventions and costs with the original process. Expand to another task only when the results justify it.',
  ],
] as const;
export const faq = [
  [
    'What is custom AI agent development?',
    'It’s the work of giving software a specific job, connecting the tools it needs and testing what it can do without supervision. A lead intake agent, for example, might check a service area and draft a reply before a salesperson reviews it.',
  ],
  [
    'How is an AI agent different from a chatbot?',
    'Chat is a way to interact. An agent can work behind that chat or start from an event such as a new invoice. Its permissions determine whether it can look up a record, propose a change or save it.',
  ],
  [
    'Can a small business start with one agent?',
    'Yes. Pick a task that happens often enough to measure and is easy for someone to check. A daily list of unanswered quote requests is a useful first test.',
  ],
  [
    'Do you offer pre-built agents?',
    'The examples here show possible builds. We first check for a suitable connector, rule or template in your current tools. Custom development covers the gaps in your process, permissions or interface.',
  ],
  [
    'How much does an AI agent cost to run each month?',
    'Multiply your monthly task count by the average AI usage cost per task measured during the pilot. Add hosting, subscriptions and support. To see the full cost to your business, include the time your staff spend reviewing results.',
  ],
  [
    'How long does it take to build an AI agent?',
    'We estimate the pilot and full rollout separately. A pilot can start with a few anonymized requests and a test account. A live launch also needs access approvals, checks for unusual cases and time for staff to try it. Share your deadline and tools so we can identify what fits.',
  ],
  [
    'Can an agent work with our CRM or ERP?',
    'Often, yes. We check what your software plan allows. For example, an agent may be able to read an order right away but need additional permission to change the delivery address.',
  ],
  [
    'Do we need to train a model on our documents?',
    'Often, no. An agent can look up an approved policy when a question comes in and show the relevant passage. This makes it easier to update the policy when your terms change.',
  ],
  [
    'Will an AI provider use our business data for training?',
    'That depends on the provider, contract and account settings. We can review those terms with you before connecting live records. Use anonymized examples for initial testing.',
  ],
  [
    'Who can see our data and how long is it kept?',
    'Access and retention depend on the systems involved. Before launch, we map which records the agent needs, what appears in its activity history, who can see that history and when to delete it.',
  ],
  [
    'How do you choose an AI model?',
    'We compare how well different models handle the same requests, how quickly they respond and how much each completed task costs. We also check whether the provider meets your data requirements.',
  ],
  [
    'Can we switch AI providers later?',
    'Yes, though the work depends on which features you use. Provider-specific tools may need replacing. We’d test the new model against the same cases before switching so you can compare quality and cost.',
  ],
  [
    'Can we keep the agent on private infrastructure?',
    'We need to check where the application, model, documents and logs will run. Hosting an application internally can still involve external model calls. Ask us to map that data flow before selecting a deployment.',
  ],
  [
    'What stops an agent from making unauthorized changes?',
    'We limit what the connected account can do. For example, an AI customer service agent can prepare a refund request while the payment system requires a manager to approve it.',
  ],
  [
    'Can agents work without approval?',
    'You choose the boundary for each task. An agent can answer from a guide, draft an update, wait for approval or run a low-risk action automatically. For example, tagging an inquiry may be automatic while sending a refund stays with a manager.',
  ],
  [
    'How do you test reliability?',
    'We compare results with answers your team has checked. If a customer sends the same request twice, for instance, we test whether the agent spots the duplicate before creating a second order.',
  ],
  [
    'What happens if a connected system stops responding?',
    'The agent should check whether the change went through before trying again. If it can’t confirm the result, a staff member can review the original request and finish the task.',
  ],
  [
    'Can I hire AI agent developers to improve an existing system?',
    'Yes. Show us examples of missed actions or incorrect answers. We can work with your developers to trace the problem to the instructions, source documents, software connection or approval rules.',
  ],
  [
    'Who owns the code, and can another developer maintain it?',
    'Your agreement defines the rights to the code and configuration. Third-party tools have their own licenses. If another team will take over, include source access, setup instructions and a walkthrough in the handover scope.',
  ],
  [
    'What support is available after launch?',
    'We can scope staff training, monitoring and ongoing maintenance separately. Agree on who handles incidents, expected response times and which changes are covered before going live.',
  ],
  [
    'What happens after I contact JoomDev?',
    'We’ll ask how your team handles the task today, which systems are involved and what a good result looks like. From there we can recommend a simpler automation or outline a pilot and estimate the work.',
  ],
] as const;
export const industries = {
  'Energy & Solar': {
    title: 'Prepare a Consultation',
    copy: 'Check a lead against the installation area and flag missing utility information before the sales call.',
  },
  'Financial Services': {
    title: 'Check a Document Packet',
    copy: 'List missing pages and mismatched dates for a reviewer. Staff retain all eligibility and lending decisions.',
  },
  'Home & Field Services': {
    title: 'Prepare the Next Service Visit',
    copy: 'Match the repair request to parts on hand and ask dispatch to resolve shortages before routing a technician.',
  },
  Education: {
    title: 'Answer Enrollment Questions',
    copy: 'Look up published course dates, cite the program guide and route exceptions to the registrar.',
  },
  'Retail & Ecommerce': {
    title: 'Catch a Fulfillment Exception',
    copy: 'Compare a new order with warehouse stock and draft alternatives for a rep to check before contacting the buyer.',
  },
  'Healthcare & Wellness': {
    title: 'Organize Appointment Requests',
    copy: 'Collect scheduling preferences and route requests to reception. Clinical questions go to qualified staff.',
  },
  'Real Estate': {
    title: 'Arrange a Showing',
    copy: 'Match the address to a listing and send preferred times to the agent for seller confirmation.',
  },
  'Professional Services': {
    title: 'Prepare for a Client Call',
    copy: 'Summarize the inquiry, identify missing project details and draft questions for the account lead.',
  },
  'SaaS & Technology': {
    title: 'Triage a Support Ticket',
    copy: 'Find the relevant release note and suggest a reply. Route account changes to an authorized administrator.',
  },
  'Logistics & Distribution': {
    title: 'Spot a Late Delivery',
    copy: 'Compare carrier updates with promised delivery dates and prepare a list of shipments for dispatch to check.',
  },
};
