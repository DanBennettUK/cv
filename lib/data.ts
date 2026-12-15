import type { PublicRepo, SiteConfig } from './types';
export const headline =
  'Creator Partnerships and Community Manager, PUBG Partner Program owner at KRAFTON';
export const tagline =
  'I own the PUBG Partner Program for PUBG West: about 350 creator Partners across the Americas and EMEA, on PC and console. Most recent headline result: CIS PUBG Rumble Weeks, where 16 paid creators averaged 59,253 viewers against a target of 41,600.';
export const summary =
  'Creator and community manager with 6 years at KRAFTON on PUBG: BATTLEGROUNDS, a global free-to-play battle royale, and 8 years running PUBG communities. Earlier career in technical support and hosting from 2008.';
export const metaDescription = tagline;
export const aiMethod = 'Everything AI-assisted has a written source and a human check before it ships.';

export const location = 'Amsterdam, Netherlands';

export const workRights = 'Right to work in the UK and the Netherlands. Open to remote.';

export const publicRepos: PublicRepo[] = [
  {
    name: 'hermes-todo',
    url: 'https://github.com/DanBennettUK/hermes-todo',
    description: '',
  },
  {
    name: 'icloud-calendar-mcp',
    url: 'https://github.com/DanBennettUK/icloud-calendar-mcp',
    description: 'An MCP server for iCloud Calendar, Reminders and Contacts.',
  },
  {
    name: 'icloud-email-mcp',
    url: 'https://github.com/DanBennettUK/icloud-email-mcp',
    description: 'An MCP server for iCloud email, calendar and contacts.',
  },
];

const defaultConfig: SiteConfig = {
  name: 'Dan Bennett',
  title: headline,
  tagline,
  location,
  workRights,

  email: 'dan@danbennett.me',
  website: 'https://danbennett.me',
  githubUrl: 'https://github.com/DanBennettUK',
  linkedinUrl: 'https://www.linkedin.com/in/danbennettuk',
  aboutParagraphs: [summary, aiMethod],
};
export function getConfig() {
  return defaultConfig;
}
export const furze =
  'Furze: my personal to-do app, shared by me and my AI agents, which add and update tasks through a connector.';
export const kraftonBulletText = {
  scope:
    'I own the **PUBG Partner Program** for PUBG West: about 350 Partners, 287 active in December 2026, across the Americas and EMEA (lanes for RU/CIS, Türkiye, Brazil and LATAM), on PC and console, streaming on Twitch, Kick, YouTube and TikTok. I deliver campaigns in English, Russian, Turkish, Portuguese and Spanish, run creator selection, set the rules and audit activity every quarter.',
  partners:
    'Day to day, I am the main contact for PUBG West Partners. I talk with them directly in the Partner Discord and one to one, keep in regular contact with the most active Partners, track their sentiment every week, gather feedback through Partner surveys, and feed recurring issues and requests to HQ through the weekly and monthly reports.',
  rumble:
    'I ran **CIS PUBG Rumble Weeks** (PC, 24 August to 30 September 2026): 16 paid creators in 4 squads, with an external agency that I selected through a bid and managed. All contracted streams were delivered. Average viewers were 59,253 against a target of 41,600 (+42%), watch hours 153,496 against 82,000 (+87%), and total stream views 1,976,282.',
  la: 'I travelled to Los Angeles in April 2024 for the Erangel Classic (OG Erangel) update promo trailer shoot, with Shroud on set. Over several days of filming I handled on-site creator management and logistics.',
  update:
    'I ran the Update 42.3 PC Streaming Campaign (August 2026): 95.7% of sign-ups completed it against a planned 83.3%. Partners streamed the new modes for 2+ hours, shared a UGC contest link, and posted proof and feedback.',
  demolition:
    "I planned and ran **Demolition Nights** (December 2026), a paid Partner activation for PUBG's Demolition mode. I planned eight hosted nights (six PC, two console), booked creators across Türkiye, LATAM and North America, and briefed each host. The first three nights streamed 12h22m and recorded 3,885 watch hours. The strongest PC night averaged 1,132 viewers and drew 3,847 watch hours.",
  survey:
    'I ran the 1H 2025 Partner Survey and turned the results into an action plan: 205 responses, a 45.5% response rate and 81.3% satisfaction.',
  subzero:
    'I ran Erangel Subzero (December 2025): 91% of sign-ups completed it, with 50,711 watch hours.',
  wins2025:
    'I also ran PUBG x Balenciaga (December 2025, 85.5% completion) and Update 38.2 (November 2025, 83.1% completion and 41,746 watch hours), and the Ranked Roulette campaign in mid-2025 beat its stream-time KPI.',
  commercial:
    'I ran 69 campaigns from July 2024 to August 2026, about 35 a year, and write the paid campaign plans for HQ approval. I handle Partner contracts and scope and negotiate agency work.',
  platform:
    "I build creator missions on KRAFTON Creator Network (creators.krafton.com), the programme's new creator platform. The pilot had 3 mission types, including Content Creation and View Count.",
  reporting:
    'I write a weekly creator sentiment report, now AI-written with my review, which cut the work from **about 3 hours to about 5 minutes**. I code every Partner Discord message (319 from 56 authors in November 2026) and add direct feedback. In April 2026 I moved the score from a 7-day rolling measure to a calendar-month one, for more reliable reporting. I also write a monthly programme report for HQ leadership.',
  dashboard:
    'I rebuilt the Partner dashboard myself. It replaced spreadsheet tracking and is the single source of truth for programme reporting, and a monthly KPI tracker runs off it.',
  agents:
    'I run AI agents that triage player reports and draft campaign reports. Nothing goes out without a human approval step.',
  intern: 'I supervised an intern who built a consolidated team dashboard and reporting tool.',
};
export const emea = [
  'I organised, designed and ran the March 2023 edition of the **Partner Throwdown**, the EMEA Partner custom-match tournament series: I made the game modes, planned the event and ran it. It was Twitch Rivals-branded, with 12 teams, 52 Partners plus 26 other creators, and 22,761 average and 37,607 peak viewers. I also prepared the game modes for the two 2022 editions.',
  'I produced the live broadcast of the **PUBG Awards** 2022 and 2023, community creator awards: cameras, audio, scenes and live stream operation. The EU 2022 ceremony went out live on Twitch on 13 December 2022, and the 2023 edition used Discord voting for 7 trophies.',
  'I ran the Halloween Battle Royale Partner Challenge (October 2023): 56 sign-ups against a target of 40 (+40%), and 186 hours played against 150.',
  "In October 2023 I merged the Community Team's Halloween stream with a 'Live from Amsterdam' Partner stream and set up the streaming room.",
  'I was the day-to-day contact for PUBG streamer Partners across EMEA. I talked with them directly, passed their feedback to the PUBG team and brought back answers, and in 2023 I started weekly EMEA Partner sentiment tracking.',
];
export const kraftonContext =
  'PUBG: BATTLEGROUNDS, a global free-to-play battle royale shooter on PC and console. PUBG West covers the Americas and EMEA, including Türkiye, CIS, Brazil and LATAM.';
export const roles = [
  ['Associate Creator Partnerships Manager, PUBG West', '2024 to present (promoted)'],
  ['Streamer Partnership Coordinator, EMEA', 'Dec 2020 to 2024'],
];
export const reddit = {
  company: 'PUBG Reddit (r/PUBATTLEGROUNDS)',
  dates: '2018 to December 2020',
  role: 'Volunteer Community Manager & Community Games Host',
  context:
    "A 100k+ member subreddit for PLAYERUNKNOWN'S BATTLEGROUNDS on PC, Xbox One and PlayStation 4.",
  bullets: [
    'I joined as a community member, then became a moderator, then led community operations. I moderated the community, resolved conflicts and applied the community standards.',
    'I gathered evidence for the Community Reporting team and submitted cases to the development team. I later joined that team, providing evidence of rule-breaking, including cheating.',
    'Over two years I ran Community Custom Games, monthly at first and then weekly, including tournaments, leaderboards, live streams and Twitch casting. Some modes were created with the team and players.',
    'I built Discord bots in Python to support community operations.',
  ],
};
export const earlier = [
  {
    company: 'APT Solutions',
    dates: 'November 2019 to December 2020',
    role: 'Service Desk Agent',
    context: 'Membership software for trade unions, professional bodies, sporting bodies and charities.',
    bullets: [
      'I was one of three Service Desk Agents covering UK, Australian and New Zealand customers across three shift patterns, including nights, and wrote customer-facing incident reports.',
    ],
  },
  {
    company: 'PriorsVLE',
    dates: '2017 to 2019',
    role: 'Director & VLE Technical Consultant',
    context:
      'A Moodle technical support, hosting and development business that I co-founded, with schools, colleges and businesses.',
    bullets: [
      'I managed client relationships and invoicing, and built internal systems on LEAN principles.',
    ],
  },
  {
    company: 'HowToMoodle',
    dates: '2012 to 2018',
    role: 'Support Technician',
    context: 'Moodle and Totara hosting and support, with 24/7 on-call cover.',
    bullets: [
      'I was one of three main contacts for setting up customer Moodle sites, and worked in a team of 4 running migrations and upgrades for clients across the UK and abroad.',
      'I scripted most of the manual setup work, managed CentOS hosting, and rolled out Windows 10 to all colleagues.',
    ],
  },
  {
    company: 'Capita ITS (ex-i2Q Education)',
    dates: '2008 to 2012',
    role: 'Junior Technical Support',
    context: 'Moodle support for schools and colleges.',
    bullets: [
      'I supported school customers on Moodle, handled annual data rollovers, and wrote Selenium QA scripts and load tests for the OpenHive learning platform.',
    ],
  },
];
export const education =
  'Self-taught: web hosting, Python (Discord bots). Totara training, January 2016.';

export type KraftonBulletId = keyof typeof kraftonBulletText;
const kraftonClusters: { title: string; ids: KraftonBulletId[] }[] = [
  { title: 'Programme', ids: ['scope', 'partners', 'commercial', 'platform'] },
  { title: 'Campaigns and events', ids: ['rumble', 'demolition', 'update'] },
  { title: 'Reporting and tooling', ids: ['reporting', 'dashboard', 'agents'] },
];
export const titles = [
  {
    title: roles[0][0],
    dates: roles[0][1],
    clusters: kraftonClusters.map(({ title, ids }) => ({
      title,
      bullets: ids.map((id) => kraftonBulletText[id]),
    })),
  },
  { title: roles[1][0], dates: roles[1][1], clusters: [{ title: '', bullets: emea.slice(2) }] },
];
export const experienceOrder = ['KRAFTON', reddit, ...earlier] as const;
export const capabilityGroups = [
  [
    'Creator programmes',
    'Partner selection, quarterly audits, paid campaign planning, agency bids, contracts',
  ],
  ['Platforms', 'Twitch, Kick, YouTube, TikTok; PC and console; battle royale'],
  [
    'Tools',
    'Tableau (console data), StreamHatchet (competitor analysis), Python, Git, Linux, PHP, MySQL, AI agents',
  ],
];
