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
    slug: 'you-do-not-need-a-perfect-cv-to-get-hired',
    title: 'You do not need a perfect CV to get hired',
    description:
      'Most people do not need a more polished template. They need help seeing what counts, shaping it honestly, and getting it in front of someone real.',
    date: 'July 10, 2026',
    dateISO: '2026-07-10',
    readTime: '4 min read',
    category: 'Mindset',
    author: { name: 'Barakat Kuchai', role: 'Founder, Entryspaces', initials: 'BK', bg: '#E8D5FF' },
    seo: {
      title: 'You Do Not Need A Perfect CV To Get Hired | Entryspaces',
      description:
        'A strong job search starts with honest framing, not a perfect background. Here is why most people underestimate what belongs on their CV.',
      keywords: [
        'cv help no experience uk',
        'how to get hired without a cv',
        'entry level cv advice uk',
        'truthful cv builder',
      ],
    },
    content: [
      { type: 'p', text: 'A lot of job-seekers assume the problem is that their CV is weak because their background is weak. Usually that is not quite true. The deeper problem is that they have never been shown how to recognise the value in what they have already done.' },
      { type: 'h2', text: 'Most people are filtering themselves out too early' },
      { type: 'p', text: 'They look at their history and see short jobs, family responsibilities, bits of informal work, helping out, or periods that feel messy. Then they compare that to polished examples online and decide they have nothing worth writing down.' },
      { type: 'ul', items: [
        'Helping in a family business shows reliability and customer exposure',
        'Caring responsibilities can show organisation, consistency, and calm under pressure',
        'Club, community, or volunteer roles often show initiative more clearly than people realise',
      ]},
      { type: 'callout', text: 'The issue is rarely that someone has done nothing. It is that nobody has helped them translate it into employer language without crossing the line into fiction.' },
      { type: 'h2', text: 'A stronger CV starts with better extraction' },
      { type: 'p', text: 'That is why Entryspaces focuses on pulling out real evidence first. Before the wording, before the layout, before the polish, the job is to identify what actually happened and what that says about the person.' },
      { type: 'p', text: 'Once that base is there, writing becomes much easier. The CV stops feeling like a performance and starts feeling like a clearer version of the truth.' },
    ],
  },
  {
    slug: 'stop-applying-into-the-void',
    title: 'Stop applying into the void',
    description:
      'A better CV helps, but many candidates still never reach a real person. Direct outreach is not extra. For many roles, it is the real path.',
    date: 'July 8, 2026',
    dateISO: '2026-07-08',
    readTime: '5 min read',
    category: 'Outreach',
    author: { name: 'Barakat Kuchai', role: 'Founder, Entryspaces', initials: 'BK', bg: '#E8D5FF' },
    seo: {
      title: 'Stop Applying Into The Void | Entryspaces',
      description:
        'Why job-seekers need more than a CV, and how direct outreach changes the odds of getting seen.',
      keywords: [
        'job search outreach uk',
        'how to contact hiring manager uk',
        'how to get seen by employers',
        'entry level job search advice',
      ],
    },
    content: [
      { type: 'p', text: 'One of the biggest problems in hiring is invisible competition. You can do everything the standard advice tells you to do and still disappear into a pile of identical applications.' },
      { type: 'h2', text: 'That is why the CV cannot be the whole product' },
      { type: 'p', text: 'For many roles, especially practical, local, or early-career ones, the real advantage comes from reaching a real person directly. That might mean walking in, calling, asking for the manager, finding the recruiter, or getting introduced through someone you know.' },
      { type: 'ul', items: [
        'Local and frontline roles often reward speed and directness',
        'Office roles often benefit from better targeting and named contacts',
        'Referrals matter because they move you from anonymous to known',
      ]},
      { type: 'h2', text: 'Better outreach only works if it is grounded' },
      { type: 'p', text: 'Direct outreach is not about sending clever messages to random people. It works when the profile is solid, the message is believable, and the target makes sense for the kind of role the person is actually trying to land.' },
      { type: 'callout', text: 'A better job search is not only “write a stronger CV.” It is “write a stronger CV, then make sure a real person actually sees it.”' },
    ],
  },
  {
    slug: 'honest-cv-help-beats-made-up-confidence',
    title: 'Honest CV help beats made-up confidence',
    description:
      'The temptation to exaggerate comes from panic. Better framing solves more than fabrication does, and it does not leave the candidate carrying a lie.',
    date: 'July 5, 2026',
    dateISO: '2026-07-05',
    readTime: '4 min read',
    category: 'Trust',
    author: { name: 'Barakat Kuchai', role: 'Founder, Entryspaces', initials: 'BK', bg: '#E8D5FF' },
    seo: {
      title: 'Honest CV Help Beats Made-Up Confidence | Entryspaces',
      description:
        'Why truthfulness should be a product rule, not a vague aspiration, in any serious CV tool.',
      keywords: [
        'truthful cv builder',
        'should i lie on my cv uk',
        'honest cv advice',
        'ai cv writing guardrails',
      ],
    },
    content: [
      { type: 'p', text: 'When people feel locked out of work, exaggeration starts to look practical. That is understandable. It is also a sign that the tool in front of them is not doing the real job.' },
      { type: 'h2', text: 'Fabrication is usually a product failure' },
      { type: 'p', text: 'If a system cannot help someone recognise and frame what is already true, it quietly pushes them toward invention. That might produce a shinier document, but it also creates stress, inconsistency, and a risk that shows up later in interviews.' },
      { type: 'ul', items: [
        'Invented numbers are hard to defend',
        'Fake job titles create follow-up questions the candidate cannot answer cleanly',
        'Overwritten CV language often sounds borrowed instead of lived',
      ]},
      { type: 'h2', text: 'Truthfulness needs structure' },
      { type: 'p', text: 'The better approach is suggest, then confirm. Show stronger wording. Offer realistic metric ranges. Ask the user what is actually true. Keep the framing strong, but keep the facts owned by the candidate.' },
      { type: 'callout', text: 'People do not need more permission to pretend. They need better help turning real life into credible evidence.' },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, count = 3): BlogPost[] {
  return posts.filter((p) => p.slug !== slug).slice(0, count);
}
