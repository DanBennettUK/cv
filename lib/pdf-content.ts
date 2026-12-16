import { reddit, capabilityGroups, type KraftonBulletId } from './data';
export const brief =
  'APT Solutions, Service Desk Agent (2019 to 2020). PriorsVLE, Director & VLE Technical Consultant (2017 to 2019). HowToMoodle, Support Technician (2012 to 2018). Capita ITS, Junior Technical Support (2008 to 2012). Moodle hosting, deployment, migration, upgrades and support since 2008, plus Linux hosting, scripting and QA.';
export const extra = [
  {
    company: 'EGX & epic.LAN',
    dates: '17 to 20 October 2019',
    role: 'Watch & Learn PUBG Professional',
    bullets: [
      'I ran my own Watch & Learn station for four days at EGX, teaching complete beginners PUBG in 30-minute sessions and giving console players a chance to try the PC version.',
    ],
  },
  {
    company: 'Chicken4Charity for SpecialEffect',
    dates: '26 July 2019',
    role: 'PUBG Observer',
    bullets: [
      'I managed in-game observer cameras for a 20-team UK games industry PUBG tournament, broadcast on Steam, Twitch and Facebook.',
    ],
  },
  {
    company: 'NovaFM',
    dates: '2012 to 2014',
    role: 'Volunteer Presenter and Producer',
    bullets: [
      'I hosted and produced two weekly shows on a Newport community radio station and wrote hourly news bulletins.',
    ],
  },
];
export const opsExtra = {
  HowToMoodle: [
    'I monitored sites and servers with Icinga and Nagios, managed code in Git, and rolled out a Windows Server 2012 domain controller.',
  ],
};
export const contact =
  'Amsterdam, Netherlands | Right to work in the UK and the Netherlands | Open to remote';
export const profiles = {
  master: {
    title: 'Creator Partnerships and Community Manager',
    summary:
      'Creator and community manager with 6 years at KRAFTON on PUBG: BATTLEGROUNDS, a global free-to-play battle royale, and 8 years running PUBG communities. I own the PUBG Partner Program for PUBG West: about 350 creator Partners across the Americas and EMEA, on PC and console. Most recent headline result: CIS PUBG Rumble Weeks, where 16 paid creators averaged 59,253 viewers against a target of 41,600.',
    skills: capabilityGroups.concat([['Moodle', 'Hosting, migration, upgrades and support since 2008']]),
    order: [
      'scope',
      'rumble',
      'la',
      'demolition',
      'update',
      'survey',
      'commercial',
      'platform',
      'reporting',
      'dashboard',
      'agents',
    ] satisfies KraftonBulletId[],
    emea: [0, 1, 2],
    reddit: reddit.bullets,
  },
  creator: {
    title: 'Creator Partnerships Manager (creator marketing)',
    summary:
      'Creator partnerships manager with 6 years at KRAFTON on PUBG: BATTLEGROUNDS, a global free-to-play battle royale. I plan and run paid creator campaigns, run agency bids, manage agencies and negotiate Partner contracts for about 350 creator Partners across the Americas and EMEA. Headline result: CIS PUBG Rumble Weeks, with 100% of contracted streams delivered and 153,496 watch hours against a target of 82,000.',
    skills: [
      [
        'Creator marketing',
        'Paid campaign planning, agency bids and management, Partner contracts, creator missions',
      ],
      ['Platforms', 'Twitch, Kick, YouTube, TikTok; PC and console'],
      ['Tools', 'Tableau (console data), StreamHatchet (competitor analysis), Python'],
    ],
    order: [
      'rumble',
      'la',
      'update',
      'subzero',
      'wins2025',
      'demolition',
      'commercial',
      'platform',
      'scope',
      'partners',
      'survey',
      'reporting',
      'dashboard',
    ] satisfies KraftonBulletId[],
    emea: [0, 1, 2],
    reddit: [reddit.bullets[0], reddit.bullets[2], reddit.bullets[3]],
  },
  community: {
    title: 'Community and Creator Manager (live service games)',
    summary:
      'Community and creator manager with 8 years running PUBG communities, from a 100k+ member subreddit to a 350-Partner creator programme at KRAFTON. I turn player and creator feedback into weekly and monthly reporting for HQ leadership, and I run live events and broadcasts on PC and console. Headline result: Demolition Nights, a paid Partner activation, with 7,547 watch hours across the streams and a peak of 1,865 concurrent viewers.',
    skills: [
      [
        'Community',
        'Moderation, player feedback, live events and broadcasts, custom games, tournaments, community reporting',
      ],
      ['Platforms', 'Reddit, Discord, Twitch, Kick, YouTube, TikTok; PC and console'],
      ['Tools', 'Python (Discord bots), StreamHatchet, Tableau'],
    ],
    order: [
      'scope',
      'partners',
      'demolition',
      'la',
      'survey',
      'reporting',
      'agents',
      'update',
      'rumble',
      'platform',
    ] satisfies KraftonBulletId[],
    emea: [1, 0, 4],
    reddit: [
      reddit.bullets[0],
      'I worked with PUBG Corp staff on community events, giveaways, bug reports and player feedback, and turned player feedback into structured discussions with the game team.',
      reddit.bullets[1],
      reddit.bullets[2],
      reddit.bullets[3],
    ],
  },
  ops: {
    title: 'Creator Programme Operations Manager (automation and AI tooling)',
    summary:
      'Creator programme operations manager who builds the tooling the programme runs on. 6 years at KRAFTON on PUBG: BATTLEGROUNDS, plus technical support and Moodle hosting since 2008 (Linux, Python, PHP, MySQL). I cut a weekly sentiment report from about 3 hours to about 5 minutes, rebuilt the Partner dashboard and run AI agents with a human approval step.',
    skills: [
      [
        'Automation and AI',
        'AI agent workflows with human approval, AI-written reporting, dashboards, KPI tracking',
      ],
      ['Languages and tools', 'Python, PHP, MySQL, Git, Linux, Tableau, StreamHatchet'],
      ['Platforms', 'Twitch, Kick, YouTube, TikTok'],
    ],
    order: [
      'reporting',
      'dashboard',
      'agents',
      'intern',
      'scope',
      'commercial',
      'rumble',
      'demolition',
    ] satisfies KraftonBulletId[],
    emea: [4],
    reddit: [reddit.bullets[0], reddit.bullets[3]],
  },
};
