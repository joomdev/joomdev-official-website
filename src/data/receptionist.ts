export const faqGroups = [
  {
    title: 'Choosing the Right Coverage',
    items: [
      [
        'How does an AI answering service compare with a live receptionist?',
        'An AI virtual receptionist can follow your booking rules and answer routine questions at any hour. A live receptionist is better suited to a complaint, a sensitive conversation or an exception to policy. You can split those calls between the two.',
      ],
      [
        'Is an AI receptionist worth it for a small business?',
        'Look at last week’s missed calls. How many people wanted a quote or an appointment? If most calls need your personal judgment, start with message taking. If callers often ask the same questions or want an open time, booking may be worth adding.',
      ],
      [
        'Can I keep my business phone number and front desk staff?',
        'Usually, if your phone provider supports call forwarding. Your team can pick up first. We can route unanswered calls to the AI after a few rings, when the line is busy or when you close for the day.',
      ],
      [
        'Can I use this just as an after-hours answering service?',
        'Yes. You choose the hours, including weekends and holidays. For example, a routine request can wait in the morning callback list, while a heating outage goes to the technician on duty.',
      ],
      [
        'What happens if several people call at once?',
        'How many calls you can take at once depends on your phone provider and voice plan. We check your busiest hours and agree where to send extra calls if you reach that limit.',
      ],
      [
        'Can one AI receptionist cover multiple locations?',
        'Yes, if your phone and scheduling systems support it. We can set different hours, service areas and transfer numbers for each location. The receptionist checks which branch the caller needs before offering times from that calendar.',
      ],
    ],
  },
  {
    title: 'What Callers Experience',
    items: [
      [
        'Can I choose the voice and how it greets callers?',
        'You can try the voices your platform offers and choose the tone and wording. We recommend telling callers they’re speaking with AI. For example, “Hi, I’m the AI receptionist at Eastside Auto. How can I help?”',
      ],
      [
        'What if the receptionist misunderstands me or doesn’t know the answer?',
        'It can ask for clarification, read back a phone number or check the spelling of a name. If the answer is missing from your business guide, it can take a message or try your team. You choose which questions always go to a person.',
      ],
      [
        'Can the receptionist recognize returning customers?',
        'With a connected CRM, a phone number can help find an existing record. Families and coworkers sometimes share a number, so we set up identity checks before sharing details or changing a booking.',
      ],
      [
        'Can it quote prices without guessing?',
        'You decide which prices it can share. A shop might approve a flat inspection fee but require a mechanic to quote repairs. When a price depends on the job, the receptionist can collect the details for an estimate.',
      ],
      [
        'What if someone wants a person or needs urgent help?',
        'You choose who gets the call and who backs them up. If a transfer fails, the receptionist can offer a callback or alert your on-call team. It can’t guarantee an immediate response or replace emergency services.',
      ],
      [
        'Can it answer in more than one language?',
        'That depends on the voice system and the languages you need. Tell us what your customers speak so we can check availability and test a full conversation, including names, dates and transfers.',
      ],
    ],
  },
  {
    title: 'Setup, Reliability and Support',
    items: [
      [
        'How does the AI receptionist learn about my business?',
        'We turn your service list, hours, fees and policies into a knowledge base you review. You can add exceptions, like a holiday closure or a ZIP code you only visit on Tuesdays. Your team can maintain the answers or ask us to update them.',
      ],
      [
        'How do you prevent double bookings?',
        'We check appointment length, staff availability and any travel time. If someone takes the slot first, the receptionist can offer another time. If the calendar stops responding, it takes a request and leaves the booking unconfirmed.',
      ],
      [
        'Can I keep my calendar and CRM and review calls in one place?',
        'Often, yes. We check which appointments your software lets us book or change. In GoHighLevel, for example, we can add a call summary to the customer record and assign a callback. If you don’t use a CRM, ask about email summaries.',
      ],
      [
        'What happens if the phone or CRM connection fails?',
        'We check whether your carrier can route calls to a backup number or voicemail. For a failed CRM update, we can flag the record for review and check for duplicates before trying again.',
      ],
      [
        'Can I review transcripts without storing call recordings?',
        'That depends on the provider. We check whether it can keep transcripts or summaries without retaining audio. Before launch, we agree on access, deletion and any notices or consent your callers need. For sensitive calls, we can limit intake to a callback request.',
      ],
      [
        'Can I test the AI receptionist before it answers customer calls?',
        'Yes. Once we’ve checked your phone system and software, we’ll agree on a test date. Try interrupting the greeting, asking for a fully booked day or requesting a manager. We’ll adjust the call flow with you before launch.',
      ],
    ],
  },
] as const;

export const coverage = [
  [
    'All calls',
    '8:15 AM',
    'A caller wants Saturday hours. The AI answers from your approved holiday schedule and offers to book a visit.',
  ],
  [
    'Overflow',
    '10:40 AM',
    'Both lines are busy. The AI asks a third caller for their ZIP code and sends the estimate request to the nearest branch.',
  ],
  [
    'Missed calls',
    '3:20 PM',
    'Your team has the first few rings. When nobody answers, the receptionist takes a callback number and assigns the inquiry to sales.',
  ],
  [
    'After hours',
    '9:42 PM',
    'The office is closed. A caller picks a morning opening. Once the calendar accepts it, dispatch gets the job details.',
  ],
  [
    'Overnight',
    '11:15 PM',
    'A tenant needs the duty manager. The AI tries the on-call number, then alerts the backup if the transfer fails.',
  ],
];
