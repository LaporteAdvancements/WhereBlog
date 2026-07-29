export const SITE_TITLE = 'The Accelerant';          // swap this string only
export const SITE_TAGLINE = 'Dispatches from the near side of the future.';

export const NAV_ITEMS = [
  { label: 'INDEX',     path: '/' },
  { label: 'ARCHIVE',   path: '/writings' },
  { label: 'BROADCAST', path: '/broadcast' },
  { label: 'DISCOURSE', path: '/discourse' },
  { label: 'ELSEWHERE', path: '/nexus' },
  { label: 'ABOUT',     path: '/dossier' },
] as const;

export const TAGS = ['TECHNOLOGY', 'POLITICS', 'CULTURE', 'CAPITAL', 'NOTES'] as const;
export type Tag = typeof TAGS[number];

/** Per-route ambient light. [hueA, hueB] are the two Aura mass colors. */
export const AURA_BY_PATH: Record<string, [string, string]> = {
  '/':           ['rgba(142,59,39,0.30)',  'rgba(34,34,43,0.85)'],
  '/writings':   ['rgba(34,34,43,0.90)',   'rgba(142,59,39,0.14)'],
  '/broadcast':  ['rgba(142,59,39,0.22)',  'rgba(34,34,43,0.80)'],
  '/discourse':  ['rgba(185,162,104,0.12)','rgba(34,34,43,0.85)'],
  '/nexus':      ['rgba(34,34,43,0.95)',   'rgba(142,59,39,0.16)'],
  '/dossier':    ['rgba(185,162,104,0.10)','rgba(34,34,43,0.80)'],
};
export const AURA_FALLBACK: [string, string] = ['rgba(34,34,43,0.85)', 'rgba(142,59,39,0.16)'];

export type Post = {
  slug: string; title: string; subtitle: string;
  date: string; readMinutes: number; tag: Tag; featured: boolean; body: string;
};

export const POSTS: Post[] = [
  {
    slug: 'the-machine-does-not-negotiate',
    title: 'The Machine Does Not Negotiate',
    subtitle: 'On why every institution built to slow the curve ends up riding it.',
    date: '2026-07-12', readMinutes: 11, tag: 'TECHNOLOGY', featured: true,
    body: `Every body assembled to restrain a technology has, within a decade, become that technology's most reliable distribution channel.\n\n## The pattern\n\nThe committee is convened. The hearings are held. The report is filed. By the time the ink dries, the thing it was meant to govern has reorganized the ground the committee is standing on.\n\n> The brake is a component of the engine. It always was.\n\n## What follows\n\nReplace with the real essay.`,
  },
  {
    slug: 'notes-on-the-provincial-mind',
    title: 'Notes on the Provincial Mind',
    subtitle: 'The center of the empire is wherever the compute is.',
    date: '2026-06-28', readMinutes: 7, tag: 'CULTURE', featured: false,
    body: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.\n\n## Duis aute irure\n\nExcepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.\n\n> Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.\n\n### Nemo enim ipsam\n\n- Neque porro quisquam est qui dolorem ipsum quia dolor sit amet\n- Ut enim ad minima veniam, quis nostrum exercitationem ullam\n- Quis autem vel eum iure reprehenderit qui in ea voluptate velit\n\nAt vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.`,
  },
  {
    slug: 'liquidity-as-ideology',
    title: 'Liquidity as Ideology',
    subtitle: 'Markets do not predict the future. They ration it.',
    date: '2026-06-09', readMinutes: 9, tag: 'CAPITAL', featured: false,
    body: `Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.\n\n## Nemo enim ipsam\n\nVoluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.\n\n---\n\n## Temporibus autem\n\nQuibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.`,
  },
  {
    slug: 'the-last-generation-of-amateurs',
    title: 'The Last Generation of Amateurs',
    subtitle: 'Everyone building alone right now is building the next standard.',
    date: '2026-05-21', readMinutes: 6, tag: 'NOTES', featured: false,
    body: `At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.\n\n## Similique sunt in culpa\n\nQui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus.\n\n> Omnis voluptas assumenda est, omnis dolor repellendus.`,
  },
  {
    slug: 'sovereignty-is-a-latency-problem',
    title: 'Sovereignty Is a Latency Problem',
    subtitle: 'Borders are drawn by whoever answers first.',
    date: '2026-04-30', readMinutes: 13, tag: 'POLITICS', featured: false,
    body: `Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus.\n\n## Temporibus autem quibusdam\n\nUt enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.\n\n### Vel illum qui dolorem\n\n- Eum fugiat quo voluptas nulla pariatur\n- Duis aute irure dolor in reprehenderit in voluptate\n- Excepteur sint occaecat cupidatat non proident\n\nItaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.`,
  },
];

export type Broadcast = {
  id: string; title: string; blurb: string; date: string; durationLabel: string; href: string;
};

export const BROADCASTS: Broadcast[] = [
  { id: 'b-001', title: 'The Curve and the Committee', blurb: 'Twenty minutes on institutional lag and why it compounds.', date: '2026-07-04', durationLabel: '18:42', href: 'https://youtube.com/@REPLACE_ME' },
  { id: 'b-002', title: 'Reading the Tape',            blurb: 'How prediction markets price geopolitical risk.',        date: '2026-06-18', durationLabel: '24:10', href: 'https://youtube.com/@REPLACE_ME' },
  { id: 'b-003', title: 'Notes from the Garage',       blurb: 'Building software alone, and what it predicts.',          date: '2026-05-30', durationLabel: '31:07', href: 'https://youtube.com/@REPLACE_ME' },
  { id: 'b-004', title: 'Against the Provincial Mind', blurb: 'Why proximity to power stopped meaning proximity to a capital.', date: '2026-05-02', durationLabel: '15:55', href: 'https://youtube.com/@REPLACE_ME' },
];

export type Thread = {
  id: string; title: string; prompt: string; opened: string;
  replies: { id: string; handle: string; time: string; text: string }[];
};

export const THREADS: Thread[] = [
  {
    id: 't-001',
    title: 'Is acceleration a description or a program?',
    prompt: 'One side says it is only a read of what is already happening. The other says it is a demand. Pick one and defend it.',
    opened: '2026-07-15',
    replies: [
      { id: 'r-1', handle: 'ANON', time: '2026-07-15T18:20:00Z', text: 'Description. Nobody is steering. That is the whole point.' },
      { id: 'r-2', handle: 'VESPER', time: '2026-07-16T09:02:00Z', text: 'If it were only description you would not need to write about it so loudly.' },
    ],
  },
  {
    id: 't-002',
    title: 'What is the last institution that will still work in 2040?',
    prompt: 'Name one. Give a reason that is not sentimental.',
    opened: '2026-06-22',
    replies: [
      { id: 'r-3', handle: 'M_HOLLAND', time: '2026-06-22T14:41:00Z', text: 'Military procurement. It survives because it never promised to be fair.' },
    ],
  },
];

export type NexusLink = { label: string; handle: string; href: string; note: string };

export const NEXUS_LINKS: NexusLink[] = [
  { label: 'Newsletter', handle: 'beehiiv',   href: 'https://REPLACE_ME.beehiiv.com',   note: 'Essays land here first. No cadence promised.' },
  { label: 'Video',      handle: '@REPLACE_ME', href: 'https://youtube.com/@REPLACE_ME', note: 'Long-form transmissions, roughly monthly.' },
  { label: 'Short-form', handle: '@REPLACE_ME', href: 'https://x.com/REPLACE_ME',        note: 'Half-formed thoughts, posted anyway.' },
  { label: 'Code',       handle: '@REPLACE_ME', href: 'https://github.com/REPLACE_ME',   note: 'Games, tools, and abandoned experiments.' },
  { label: 'Feed',       handle: 'rss.xml',     href: '/rss.xml',                        note: 'For people who still run a reader.' },
  { label: 'Direct',     handle: 'mail',        href: 'mailto:REPLACE_ME@example.com',   note: 'Open to correspondence. Slow to answer.' },
];
