export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'callout'; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateISO: string;
  readTime: string;
  category: string;
  author: { name: string; role: string; initials: string; bg: string };
  seo: { title: string; description: string; keywords: string[] };
  content: Block[];
}

export const posts: BlogPost[] = [
  {
    slug: 'how-much-time-should-running-a-tuition-centre-take',
    title: 'How much time should running your tuition centre actually take?',
    description: 'Most centres spend 15+ hours a week on admin for 30 students. Here is what is normal, what is excessive, and where the time actually goes.',
    date: 'May 12, 2025',
    dateISO: '2025-05-12',
    readTime: '6 min read',
    category: 'Operations',
    author: { name: 'Barakat Kuchai', role: 'Co-founder, TuitionSpace', initials: 'BK', bg: '#E8D5FF' },
    seo: {
      title: 'How Much Time Should Running a Tuition Centre Take? | TuitionSpace',
      description: 'Most UK tuition centres spend 15+ hours per week on admin. Here is where the time actually goes — and what a lean, well-run centre should look like.',
      keywords: [
        'tuition centre admin time',
        'how long does it take to run a tuition centre',
        'running a tuition centre UK',
        'tuition centre operations',
        'tuition centre management time',
        'reduce admin tuition centre',
        'tuition centre efficiency',
      ],
    },
    content: [
      { type: 'p', text: 'Running a tuition centre should not consume your whole day. But for most owners we speak to, it does — and it has done for so long that it has started to feel normal. This is worth questioning.' },
      { type: 'h2', text: 'Where the time actually goes' },
      { type: 'p', text: 'Most of the admin time in a tuition centre is not doing the admin. It is chasing people so the admin can happen. Here is what a typical day looks like for a 30-student centre with two teachers:' },
      { type: 'ul', items: [
        'Morning: check if yesterday\'s registers were submitted. One hasn\'t been. Message the teacher. Wait.',
        'Midday: a parent messages asking what their balance is. You cross-reference the payments spreadsheet and reply 20 minutes later.',
        'After class: two students were absent. Neither absence was reported. You message the parents yourself.',
        'Evening: a new enquiry comes in. You manually add them to the spreadsheet and make a note to follow up.',
      ]},
      { type: 'p', text: 'That is a normal day. Not a bad day — a normal one. And it repeats, five or six days a week.' },
      { type: 'h2', text: 'The honest time breakdown' },
      { type: 'p', text: 'For a centre running 30 students across four teachers, the weekly admin load typically looks like this:' },
      { type: 'ul', items: [
        'Attendance follow-up: 20–30 minutes daily (mostly chasing teachers for registers)',
        'Payment tracking and chasing: 1–2 hours per week',
        'Parent communication — balance queries, absence questions, general updates: 45 minutes daily',
        'Checking and reconciling registers after class days: 30 minutes',
        'Scheduling changes, new enrolments, withdrawals: 30 minutes daily on busy weeks',
      ]},
      { type: 'p', text: 'That is 15 to 18 hours per week on administration for a centre that should, by this stage, be running fairly smoothly.' },
      { type: 'callout', text: 'At a conservative estimate of what your time is worth as a business owner — say £30–40 per hour — 15 hours of admin per week represents £450–600 in weekly opportunity cost. That is time not spent on teaching, growing the business, or doing anything that compounds.' },
      { type: 'h2', text: 'What that time is actually costing you' },
      { type: 'p', text: 'Beyond the hours, there is the nature of the work. Reactive, fragmented, low-leverage tasks — the kind that leave you feeling busy at the end of the day without feeling like you have moved anything forward.' },
      { type: 'p', text: 'The problem is not that this work is hard. Chasing a register is not cognitively demanding. The problem is that it interrupts everything else, it cannot be batched efficiently, and it is impossible to delegate because the information required to do it lives in your head.' },
      { type: 'h2', text: 'What a well-run centre looks like' },
      { type: 'p', text: 'A 50-student centre with three or four teachers, running efficiently, should take four to six hours per week of total admin time. That includes reviewing attendance summaries (not chasing registers), checking outstanding balances (not manually tracking payments), and handling occasional parent queries (not answering the same questions repeatedly).' },
      { type: 'p', text: 'The difference is not working harder. It is changing where information lives. When teachers mark registers directly in a system, when parents can see their own balance, when absences generate automatic alerts — you stop being the person who routes information and start being the person who acts on it.' },
      { type: 'h2', text: 'The question worth asking' },
      { type: 'p', text: 'Before you look at any tool or process change, ask yourself: of the hours I spend on admin each week, how many are spent doing the admin versus chasing people so the admin can happen?' },
      { type: 'p', text: 'If the honest answer is "mostly chasing" — that is the problem to solve. The admin itself is straightforward. It is the manual coordination sitting in front of it that makes it expensive.' },
    ],
  },
  {
    slug: 'why-parents-leave-tuition-centres',
    title: 'The real reason parents leave tuition centres (and what to do about it)',
    description: 'Most owners assume parents leave because of results or cost. Usually it is neither. The actual driver of churn is quieter and more fixable.',
    date: 'April 28, 2025',
    dateISO: '2025-04-28',
    readTime: '5 min read',
    category: 'Retention',
    author: { name: 'Barakat Kuchai', role: 'Co-founder, TuitionSpace', initials: 'BK', bg: '#E8D5FF' },
    seo: {
      title: 'Why Parents Leave Tuition Centres — And How to Stop It | TuitionSpace',
      description: 'Most owners assume parents leave over results or cost. They rarely do. The real driver is quieter, more fixable — and it starts with how you communicate.',
      keywords: [
        'why parents leave tuition centres',
        'parent retention tuition centre',
        'how to retain tuition students UK',
        'tuition centre churn',
        'parent communication tuition centre',
        'improve parent retention tuition',
        'tuition centre parent portal',
      ],
    },
    content: [
      { type: 'p', text: 'When a parent withdraws their child, the default assumption is that they were unhappy with progress, found somewhere cheaper, or that circumstances changed. Sometimes that is true. But if you track the timing of withdrawals — particularly the ones that come without warning — a different pattern tends to emerge.' },
      { type: 'h2', text: 'What owners think vs what is actually happening' },
      { type: 'p', text: 'Most of the time, parents leave when they have lost confidence. And confidence does not erode suddenly. It erodes slowly, through small gaps in communication that accumulate over weeks until the relationship no longer feels worth continuing.' },
      { type: 'p', text: 'The parent who sends a withdrawal email "out of nowhere" has often been quietly uncertain for a month. Something was slightly off. They were not sure if their child was actually attending every session. They had a question about their balance and did not want to bother you. They missed the personal touch from when the centre was smaller.' },
      { type: 'callout', text: 'The withdrawal email is rarely the problem. It is a symptom of a relationship that was already weakening — and that weakening is almost always about communication, not results.' },
      { type: 'h2', text: 'The silence problem' },
      { type: 'p', text: 'From your perspective, the communication is fine. Classes are running, registers are being taken, teaching is happening. But from a parent\'s perspective: they dropped their child off, paid their fee, and have not heard anything since.' },
      { type: 'p', text: 'They do not know if their child attended every session. They do not know their current balance without messaging you. They were not told about the one absence two weeks ago. In the absence of information, doubt fills the gap.' },
      { type: 'p', text: 'This is not a reflection on your quality as a tutor or a centre. It is a structural problem. In a manually-run centre, proactive communication is hard to do consistently when you are also managing 40 other students, handling enquiries, chasing registers, and running classes.' },
      { type: 'h2', text: 'What parents actually want' },
      { type: 'p', text: 'It is not elaborate. Parents want three things:' },
      { type: 'ul', items: [
        'To know their child showed up — and to hear quickly if they did not',
        'To understand what they owe without having to ask',
        'To feel like they would be told if something was wrong, rather than having to chase you for it',
      ]},
      { type: 'p', text: 'None of these require significant effort to deliver individually. The problem is consistency. Doing it once is easy. Doing it reliably for 50 students across 5 teachers, every week, without dropping anything — that requires infrastructure, not just intention.' },
      { type: 'h2', text: 'The centres that retain well' },
      { type: 'p', text: 'The best-retaining tuition centres are not always the ones getting the best academic results. They are the ones that are best at making parents feel informed.' },
      { type: 'p', text: 'Parents at these centres know what is happening without having to ask. Absences are flagged the same day. Invoices are predictable and transparent. There is somewhere parents can go to check their child\'s history without messaging anyone.' },
      { type: 'p', text: 'The relationship that results from this is harder to walk away from. Not because the teaching is necessarily better — but because the experience of being a parent at that centre is simply smoother and less uncertain than the alternative.' },
      { type: 'h2', text: 'The practical shift' },
      { type: 'p', text: 'The question to ask is: what does a parent have to do to find out basic information about their child\'s tuition?' },
      { type: 'p', text: 'If the answer is "message you or wait until the next invoice" — that is the fragility. Every time a parent has to ask, they are reminded that information is not visible to them by default. The goal is to make that information findable without asking. Not because it is complex to set up, but because it changes the parent\'s relationship with your centre fundamentally.' },
    ],
  },
  {
    slug: 'paper-registers-vs-digital-attendance-tuition-centre',
    title: 'Paper registers vs digital attendance: the honest comparison',
    description: 'Most centres start with paper and never switch. Here is what paper actually costs you once you are running more than a handful of classes across multiple teachers.',
    date: 'April 5, 2025',
    dateISO: '2025-04-05',
    readTime: '5 min read',
    category: 'Operations',
    author: { name: 'Barakat Kuchai', role: 'Co-founder, TuitionSpace', initials: 'BK', bg: '#E8D5FF' },
    seo: {
      title: 'Paper Registers vs Digital Attendance for Tuition Centres | TuitionSpace',
      description: 'What paper attendance registers actually cost you in time, accuracy, and compliance once you scale beyond a handful of classes. An honest comparison.',
      keywords: [
        'digital attendance tuition centre',
        'paper registers vs digital attendance',
        'tuition centre attendance tracking',
        'tuition register software UK',
        'GDPR tuition centre registers',
        'digital registers tuition',
        'tuition attendance management',
        'replace paper registers tuition',
      ],
    },
    content: [
      { type: 'p', text: 'Most tuition centres start with paper registers. It is familiar, requires no setup, and works perfectly well when you have five students and you are the only teacher. The problem is that most centres never change this system as they grow — they just add more paper, more classes, and more teachers, and hope the coordination holds.' },
      { type: 'h2', text: 'Why paper feels right at the start' },
      { type: 'p', text: 'When you have five students and one teacher — you — the register is confirmation, not discovery. You were there. You know who attended. The form just records what you already know.' },
      { type: 'p', text: 'This changes completely the moment you have a teacher who is not you. Now the register contains information you do not already have. And getting that information from that teacher, in a usable form, in a timely way, becomes a coordination problem.' },
      { type: 'h2', text: 'A realistic day with paper registers across multiple classes' },
      { type: 'p', text: 'Monday. Three classes. Two teachers. Six students each. Here is what actually happens:' },
      { type: 'p', text: 'Teacher A finishes at 5pm and leaves the register on the table. Teacher B finishes at 7pm and takes the register home by accident. Tuesday morning, you check: Teacher A\'s register is there, filled in. Teacher B\'s is not. You message Teacher B. They reply at 11am with a photo of the form on their kitchen table, slightly blurry, at an angle. You can mostly read the names.' },
      { type: 'p', text: 'You manually transfer the data into your spreadsheet. "Sam" might be "Sean" — the handwriting is ambiguous. You make your best guess and move on.' },
      { type: 'callout', text: 'Multiply this across 20 classes per week with five teachers and you have 40-60 minutes of daily administration that is entirely dedicated to obtaining information that already exists — just in someone else\'s hands.' },
      { type: 'h2', text: 'The hidden costs of paper' },
      { type: 'p', text: 'Beyond the time (20–30 minutes daily, minimum), there are less visible costs worth considering:' },
      { type: 'ul', items: [
        'GDPR compliance: paper registers contain personal data — student names, sometimes medical notes or guardian contact details. Where are they stored? Who has access? How long are they kept? For most centres, the honest answer involves a filing cabinet that has not been audited.',
        'Data accuracy: manual transcription introduces errors. Even a 5% error rate across 200 attendance records per week is 10 wrong records — 40 per month. Reports and trends built on this data are unreliable accordingly.',
        'Teacher accountability: it is hard to identify patterns in a teacher\'s attendance marking if the evidence is a stack of handwritten forms that would need to be manually cross-referenced to compare.',
      ]},
      { type: 'h2', text: 'What digital attendance actually changes' },
      { type: 'p', text: 'The shift is not from paper to screen. The meaningful change is from decentralised to central.' },
      { type: 'p', text: 'When a teacher marks attendance on their phone at the start of class, that information is in the system immediately. You can see it before the class has even finished. Parents receive automatic alerts if their child is marked absent. You can generate accurate attendance reports for any student, any class, any date range, in seconds — without opening a spreadsheet.' },
      { type: 'p', text: 'The teacher\'s job does not change materially. They are still marking who is there. The difference is where that information ends up and how quickly it gets there.' },
      { type: 'h2', text: 'When paper is still fine' },
      { type: 'p', text: 'If you are running one or two classes per week and you are the only teacher, paper registers are genuinely fine. The overhead is negligible and the coordination problem does not exist.' },
      { type: 'p', text: 'The moment you have a teacher who is not you, paper creates a dependency: you need them to give you information you do not otherwise have. Managing that dependency — the chasing, the transcription, the occasional gap — is where the time goes. Whether that cost is worth paying is a straightforward calculation once you have done it honestly.' },
    ],
  },
  {
    slug: 'how-to-set-tuition-fees-uk-2025',
    title: 'How to set your tuition fees in 2025 (without underselling yourself)',
    description: 'Most tutors price based on what competitors charge, not what it costs to deliver. Here is how to work out a rate that actually reflects your time and value.',
    date: 'March 20, 2025',
    dateISO: '2025-03-20',
    readTime: '7 min read',
    category: 'Business',
    author: { name: 'Barakat Kuchai', role: 'Co-founder, TuitionSpace', initials: 'BK', bg: '#E8D5FF' },
    seo: {
      title: 'How to Set Tuition Fees in the UK in 2025 | TuitionSpace',
      description: 'Most tutors price based on competitors, not real costs. Here is how to calculate a rate that reflects your work, what the UK market looks like, and when to raise prices.',
      keywords: [
        'tuition fees UK 2025',
        'how much to charge for tutoring UK',
        'tuition centre pricing UK',
        'private tutor rates UK 2025',
        'how to set tutoring prices',
        'tutor hourly rate UK',
        'group tuition pricing UK',
        'raise tuition prices UK',
      ],
    },
    content: [
      { type: 'p', text: 'The most common pricing mistake in private tuition is not charging too much. It is pricing based on an incomplete picture of what it actually costs to deliver the session — and ending up with an effective hourly rate that does not reflect the work involved.' },
      { type: 'h2', text: 'The real hourly rate calculation' },
      { type: 'p', text: 'A tutor who charges £30 per hour and teaches 20 hours per week is not earning £600 per week. Once you account for the surrounding work, the real number is closer to £380–430:' },
      { type: 'ul', items: [
        'Preparation time: 15–20 minutes per session on average — more for new topics or new students',
        'Admin time: scheduling, invoicing, chasing payments, parent communication — easily an hour per day for a full practice',
        'Non-teaching sessions: late cancellations, no-shows (typically 5–10% without a clear cancellation policy)',
        'Non-teaching weeks: bank holidays, exam periods when students take breaks, illness',
      ]},
      { type: 'p', text: 'Running these numbers is not meant to be discouraging. It is useful because it tells you what your actual hourly rate is — and whether the price you are charging reflects that. For many tutors, it does not.' },
      { type: 'h2', text: 'What the market looks like in 2025' },
      { type: 'p', text: 'Rates vary significantly by subject, level, location, and format. As a benchmark for the UK market:' },
      { type: 'h3', text: 'One-to-one tuition' },
      { type: 'ul', items: [
        'London: £35–55 per hour for secondary, £45–70 for A-level',
        'Major cities (Manchester, Birmingham, Leeds): £28–45 per hour',
        'Smaller towns and rural areas: £22–35 per hour',
      ]},
      { type: 'h3', text: 'Group tuition (4–8 students)' },
      { type: 'ul', items: [
        'London: £15–25 per student per hour',
        'Outside London: £10–18 per student per hour',
      ]},
      { type: 'p', text: 'These are market rates for a competent, qualified tutor with a track record. If you are charging significantly below these, the reason is usually one of two things: you lack confidence in what you are delivering, or you have not done the arithmetic on what it costs to deliver it.' },
      { type: 'h2', text: 'The leverage of group classes' },
      { type: 'p', text: 'Group tuition is worth thinking about more carefully than most tutors do. If you teach a group of six students at £18 per student per hour, you are earning £108 from a single session. Preparation time is roughly the same as for a one-to-one. The delivery is different — it requires pacing for mixed abilities, more active classroom management — but it is not proportionally harder.' },
      { type: 'callout', text: 'The ceiling on one-to-one income is the number of hours in your day. Group classes are the mechanism through which tuition centres scale revenue without proportionally scaling time.' },
      { type: 'h2', text: 'When to raise your prices' },
      { type: 'p', text: 'The clearest signal that your prices are too low is consistent demand at your current rate. A waiting list is the market telling you that your pricing is not reflecting the value you are providing.' },
      { type: 'p', text: 'Raising prices is uncomfortable. Most tutors worry they will lose students. In practice: if you are at capacity, losing 10–15% of students after a price increase still leaves you earning more — with fewer students, and fewer coordination demands. The students who stay are also typically the most committed, which tends to reduce no-shows and late cancellations.' },
      { type: 'h2', text: 'What a clear pricing structure looks like' },
      { type: 'p', text: 'The best-run centres have pricing simple enough to explain in one sentence and predictable enough that parents never receive a surprise invoice. That means a fixed monthly rate (not hourly, which creates variability based on class count), clear terms around absences, and a straightforward explanation of what is included.' },
      { type: 'p', text: 'Variable pricing — charging different parents different rates based on negotiation — is common in informal tutoring arrangements. It almost always creates resentment when parents compare notes. A single published rate removes the awkwardness and signals confidence in what you are delivering.' },
    ],
  },
  {
    slug: 'scaling-tuition-centre-hiring-first-teacher',
    title: 'From solo tutor to multi-teacher centre: the operational problems nobody warns you about',
    description: 'Hiring your first teacher feels like a milestone. It is. But the operational problems it creates are rarely the ones you anticipated — and most can be avoided with a little preparation.',
    date: 'March 5, 2025',
    dateISO: '2025-03-05',
    readTime: '6 min read',
    category: 'Growth',
    author: { name: 'Barakat Kuchai', role: 'Co-founder, TuitionSpace', initials: 'BK', bg: '#E8D5FF' },
    seo: {
      title: 'Hiring Your First Tuition Teacher: What Goes Wrong | TuitionSpace',
      description: 'The operational problems nobody warns you about when you hire your first tuition teacher — registers, parent communication, payment clarity — and how to get ahead of them.',
      keywords: [
        'hiring tuition teachers UK',
        'scaling tuition centre UK',
        'multi-teacher tuition centre',
        'how to grow a tuition business UK',
        'tuition centre first hire',
        'tuition centre expansion',
        'managing tuition teachers',
        'tuition centre operations scaling',
      ],
    },
    content: [
      { type: 'p', text: 'Most tutors hire their first teacher because they are full. They have a waiting list, they cannot physically teach more hours, and someone they trust is available. The hire solves the immediate problem — capacity. But it quietly creates three new ones that take most owners by surprise.' },
      { type: 'h2', text: 'What breaks first: attendance visibility' },
      { type: 'p', text: 'When you are the only teacher, you know who was in class because you were there. The moment you hire a teacher, that information now lives with them until they give it to you. If they are reliable and prompt, this works fine. If they forget, or send the register late, or submit it in a format you cannot read quickly — you have a coordination problem.' },
      { type: 'p', text: 'The issue is not the teacher. It is that the system was built around you being the only source of information, and it is not designed to handle information coming from somewhere else. Every class that runs without you is a class you have no visibility into until someone tells you what happened.' },
      { type: 'h2', text: 'What breaks second: parent communication' },
      { type: 'p', text: 'Who does the parent message when they have a question? If the answer is still "you" — even when you did not teach that class — then you are handling all the communication for a class you were not present for. This scales poorly.' },
      { type: 'p', text: 'You now need to know enough about someone else\'s session to answer questions accurately. Was a student absent? Did the teacher cover the topic the parent is asking about? You either know this because the teacher briefed you, or you do not know it at all. Neither situation is sustainable beyond two or three teachers.' },
      { type: 'h2', text: 'What breaks third: payment clarity' },
      { type: 'p', text: 'Your invoicing system — whether it is a spreadsheet, a bank transfer request, or a payment app — was built around your own classes. Adding another teacher means adding another layer of "whose student is this, which class do they attend, and what do they owe this month." ' },
      { type: 'p', text: 'This is manageable with two teachers and a small student list. It becomes genuinely difficult at three teachers and 40+ students when students move between classes, pricing varies, and you are trying to track outstanding balances without a dedicated system.' },
      { type: 'callout', text: 'The tutors who scale most smoothly are the ones who put operational infrastructure in place before they hire, not after. Not because it is difficult to set up, but because doing it under pressure — when everything needs to work immediately — creates bad habits that are hard to undo.' },
      { type: 'h2', text: 'What you need in place before you hire' },
      { type: 'p', text: 'Before your first teacher starts, three things need to be answered clearly:' },
      { type: 'ul', items: [
        'A way to see what they are doing without asking them. Teachers log their own registers into a system you can see in real time — not a form they fill in and hand to you later.',
        'A clear payment structure. What is the per-student monthly fee? What happens if a student misses a class? How does the teacher\'s pay relate to their class list? Decide before the first invoice.',
        'A parent-facing answer to "who do I contact." Either all communication routes through you, or parents have direct contact with their teacher — but it needs to be consistent and communicated upfront.',
      ]},
      { type: 'h2', text: 'What changes at teacher three and beyond' },
      { type: 'p', text: 'With one extra teacher, you can still manage coordination informally. You know their classes, their students, roughly what is happening.' },
      { type: 'p', text: 'With three or more teachers, you cannot hold it all in your head. You need a system that shows you, at a glance, which teachers are marking their registers, which students have outstanding balances, and which classes are running below expected attendance. This is where the distinction between "tutoring practice" and "tuition centre" becomes real — and where the infrastructure required changes fundamentally.' },
      { type: 'h2', text: 'The question to ask before hiring' },
      { type: 'p', text: 'Before you bring someone on, ask: if this teacher ran five classes this week without speaking to me, would I know exactly who attended, who paid, and whether any parents had questions that were not answered?' },
      { type: 'p', text: 'If the honest answer is no — build the system first. It will take a few hours to set up, and it will save you months of coordination overhead once your team starts to grow.' },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, count = 3): BlogPost[] {
  return posts.filter((p) => p.slug !== slug).slice(0, count);
}
