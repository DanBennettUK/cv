import {
  CapabilityGroup,
  Experience,
  ImpactHighlight,
  PublicRepo,
  SiteConfig,
} from './types';

export const headline = 'Associate Creator Partnerships Manager, PUBG West at KRAFTON';

export const tagline = 'I run the PUBG Partner Program for PUBG West across the Americas and EMEA. I lead dashboard development and build AI workflows for creator and campaign reporting.';

export const metaDescription = 'Dan Bennett runs the PUBG Partner Program for PUBG West and designs dashboards, internal tools and AI workflows for international creator campaigns.';

export const aiLine = 'I automated the first draft of our weekly creator feedback report, freeing up time to investigate recurring concerns.';

export const aiMethod = 'I check AI-generated reports against the original feedback before sharing them.';

export const location = 'Amsterdam, Netherlands';

export const workRights = 'Right to work in the UK and the Netherlands. Open to remote.';

export const earlierWork = 'My background spans technical support, running a Moodle consultancy and leading a PUBG community of over 100,000 members.';

const promotion = 'I was promoted to Associate Creator Partnerships Manager on 1 February 2024.';

const kraftonBulletText = {
  scope: 'Agree programme priorities with headquarters and review creator activity each quarter.',
  partnerships: 'Select and onboard creators, manage benefits and support Partners across Twitch, Kick, YouTube and TikTok.',
  commercial: 'Negotiate the scope of agency work and manage creator agreements.',
  campaign: 'Help PUBG creators build custom game modes and showcase them on live streams and in short videos.',
  feedback: 'Use creator feedback to adjust the design and difficulty of future challenges.',
  campaignPlans: 'Plan paid campaigns from the initial brief through to performance review.',
  shoot: 'I travelled to Los Angeles in April 2024 for the Erangel Classic (OG Erangel) update promo trailer shoot, with Shroud on set. Over several days of filming I handled on-site creator management and logistics.',
  awards: 'I produced the live broadcasts of the 2022 and 2023 PUBG Awards, our community creator awards: cameras, audio, scenes and live stream operation.',
  throwdown: 'I designed, organised and ran the March 2023 Partner Throwdown, the EMEA Partner custom-match tournament series, and prepared the game modes for the two 2022 editions.',
  tracking: 'In 2021 I tracked creator challenges using the game API. In 2023 I wrote Python scripts to automate YouTube reporting.',
  dashboard: 'In 2024 I used Tableau to analyse creator activity. In 2026 I led the development of in-house dashboards and built AI workflows for campaign reporting and weekly creator feedback.',
  agents: 'I check AI drafts against the original feedback. Every report needs human approval before it goes out.',
  sentiment: 'Combine multilingual surveys and participation data to recommend changes to creator support.',
} as const;

export type KraftonBulletId = keyof typeof kraftonBulletText;

export const kraftonBullets: Record<KraftonBulletId, string> = kraftonBulletText;

const kraftonClusters: { title: string; ids: KraftonBulletId[] }[] = [
  { title: 'Programme leadership', ids: ['scope', 'partnerships', 'commercial'] },
  { title: 'Creator campaigns', ids: ['campaignPlans', 'campaign', 'feedback'] },
  { title: 'Production and events', ids: ['shoot', 'awards', 'throwdown'] },
  { title: 'Reporting and automation', ids: ['tracking', 'dashboard'] },
  { title: 'Research and review', ids: ['sentiment', 'agents'] },
];

export const selectedWork = [
  {
    title: 'PUBG Partner Program',
    paragraphs: [
      'I run the programme for PUBG West across EMEA, Türkiye, CIS, North America and Latin America. I work with PC and console creators on Twitch, Kick, YouTube and TikTok.',
      'A quarterly audit tells me how active Partners are. To understand why, I ask creators about their experience through multilingual surveys. I use that research to recommend changes to programme rules and benefits and agree priorities with headquarters.',
    ],
  },
  {
    title: 'Live Production & Flagship Events',
    paragraphs: [
      'For Partner Throwdown, the challenge was turning creator ideas into custom game modes we could play in a tournament. I worked on the 2021 and 2022 editions and designed and ran the March 2023 series.',
      'I produced the 2022 and 2023 PUBG Awards broadcasts from start to finish, setting up cameras, audio and scenes and operating the live stream.',
      'In April 2024 I managed creators and logistics on location in Los Angeles for the Erangel Classic (OG Erangel) promo trailer shoot, with Shroud on set.',
    ],
  },
  {
    title: 'Multi-Region Campaigns',
    paragraphs: [
      'When a game update launches, creators need a way to show their audiences what they can do with it. I coordinate agencies, creators and regional teams across English, Russian, Turkish, Portuguese and Spanish.',
      'We turn the update into something players can try for themselves, from custom game modes to creator challenges that invite players to make and share their own content.',
    ],
  },
  {
    title: 'Analytics, Internal Dashboards & AI Workflows',
    paragraphs: [
      'In 2021 I designed a way to track creator challenges using the game API. In 2023 I wrote Python scripts to automate YouTube viewership and subscriber reporting.',
      'In 2024 I used Tableau to study how creators played PUBG. The patterns in their gameplay helped me decide what to ask them in our research.',
      'In 2026 I led development of the in-house programme dashboard that replaced spreadsheet tracking. I also built AI workflows for campaign reports and weekly creator feedback. I check drafts against the source material before approving them and mentor colleagues on the technical work.',
    ],
  },
];

export const impactHighlights: ImpactHighlight[] = [
  {
    title: 'Partner programme',
    description: 'I run the PUBG Partner Program for PUBG West, from bringing creators on board to agreeing programme priorities with headquarters.',
  },
  {
    title: 'Campaigns',
    description: 'I bring creators, agencies and regional teams together to launch PUBG updates on PC and console, then review what worked.',
  },
  {
    title: 'Automation',
    description: 'I replaced spreadsheet tracking with a shared dashboard and automated the first draft of our weekly creator feedback report.',
  },
];

const kraftonDetails: Experience['clusters'] = [
  {
    title: 'Programme ownership',
    bullets: [
      'Set priorities with headquarters for EMEA, Türkiye, CIS, North America and Latin America. Bring regional feedback into decisions about programme rules and benefits.',
      'Review creator activity each quarter and report progress against programme goals to leadership each month.',
    ],
  },
  {
    title: 'Creator partnerships',
    bullets: [
      'Select and onboard creators across Twitch, Kick, YouTube and TikTok. Manage agreements, explain benefits and help Partners resolve day-to-day issues.',
      'Use multilingual surveys to understand why creators stay involved or lose interest, then recommend changes to communication, recognition and support.',
    ],
  },
  {
    title: 'Campaign management',
    bullets: [
      'Write paid campaign proposals for headquarters, negotiate the scope of agency work and coordinate delivery across languages and regions.',
      'Help creators use new PUBG tools to build custom game modes and show their audiences how to play them.',
      'Check campaign submissions against the brief and review live stream and short-form video results with the team.',
    ],
  },
  {
    title: 'Data and insights',
    bullets: [
      'Compare viewership and participation data with weekly creator feedback to understand how Partners respond to game updates.',
      kraftonBullets.feedback,
    ],
  },
  {
    title: 'On location',
    bullets: [kraftonBullets.shoot],
  },
  {
    title: 'Analytics and automation',
    bullets: [kraftonBullets.dashboard],
  },
  {
    title: 'Reporting today',
    bullets: [
      'I maintain the dashboards our team uses to track creator activity.',
      kraftonBullets.agents,
    ],
  },
];

export const toolsLine = 'Python, PHP and MySQL, Git, Linux, Tableau and StreamHatchet';

export const capabilityGroups: CapabilityGroup[] = [
  {
    title: 'Creator and Partner operations',
    items: [
      'Programme design and multilingual creator research',
      'Contracts and agency negotiation',
      'Twitch, Kick, YouTube and TikTok',
    ],
  },
  {
    title: 'AI and tools',
    items: [
      'Dashboard development and AI-assisted reporting',
      toolsLine,
    ],
  },
];

export const publicRepos: PublicRepo[] = [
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

export const experienceOrder = [
  'KRAFTON',
  'APT Solutions',
  'PUBG Reddit (r/PUBATTLEGROUNDS)',
  'PriorsVLE',
  'EGX & epic.LAN',
  'Chicken4Charity for SpecialEffect',
  'HowToMoodle',
  'NovaFM',
  'Capita ITS (ex-i2Q Education)',
];

export const earlierEmploymentOrder = [
  'APT Solutions',
  'PriorsVLE',
  'HowToMoodle',
  'Capita ITS (ex-i2Q Education)',
];

export const communityOrder = [
  'PUBG Reddit (r/PUBATTLEGROUNDS)',
  'EGX & epic.LAN',
  'Chicken4Charity for SpecialEffect',
  'NovaFM',
];

const defaultConfig: SiteConfig = {
  name: 'Dan Bennett',
  title: headline,
  tagline,
  location,
  workRights,
  earlierWork,
  email: 'dan@danbennett.me',
  website: 'https://danbennett.me',
  githubUrl: 'https://github.com/DanBennettUK',
  linkedinUrl: 'https://www.linkedin.com/in/danbennettuk',
  about_profile_image: 'assets/dan.jpg',
  aboutParagraphs: [
    'Before joining KRAFTON, I hosted PUBG tournaments, built Discord bots in Python and brought player feedback to the game team.',
    'At KRAFTON I combine that community experience with my technical background. When our team needed a better way to follow creator activity, I led the development of the dashboard we use today.',
  ],
};

export function getConfig(): SiteConfig {
  return defaultConfig;
}

const redditLines = [
  'I joined r/PUBATTLEGROUNDS as a member, became a moderator and then led community operations.',
  'I ran Community Custom Games monthly, then weekly. I organised tournaments, managed leaderboards, produced live streams and cast matches on Twitch.',
  'I built Discord bots in Python to support the moderators.',
];

const aptLines = [
  'As one of three Service Desk Agents, I supported UK, Australian and New Zealand customers across three shift patterns, including nights.',
  'I investigated incidents and wrote customer-facing incident reports.',
];

const priorsLines = [
  'I co-founded a Moodle support, hosting and development business.',
  'I managed client relationships and invoicing and built in-house systems on LEAN principles.',
];

const moodleLines = [
  'I was one of three main contacts for Moodle site setup and part of a team of four handling migrations and upgrades for clients in the UK and overseas.',
  'I scripted most of the manual setup work, managed CentOS hosting and rolled out Windows 10 to all colleagues.',
];

const capitaLines = [
  'I supported schools using Moodle and handled annual data rollovers.',
  'I wrote Selenium QA scripts and load tests for the OpenHive learning platform.',
];

export function getExperience(): Experience[] {
  return [
    {
      company: 'KRAFTON',
      link: 'https://www.krafton.com',
      job_title: 'Associate Creator Partnerships Manager, PUBG West',
      category: 'current',
      dates: 'December 2020 to present',
      titles: [
        {
          title: 'Associate Creator Partnerships Manager, PUBG West',
          dates: 'February 2024 to present',
          clusters: kraftonDetails,
          summary: promotion,
        },
        {
          title: 'Streamer Partnership Coordinator, EMEA',
          dates: 'December 2020 to February 2024',
          clusters: [
            { title: 'Broadcasts and tournaments', bullets: [kraftonBullets.awards, kraftonBullets.throwdown] },
            { title: 'Challenge tracking and reporting', bullets: [kraftonBullets.tracking] },
          ],
        },
      ],
      description: promotion,
      clusters: kraftonClusters.map((cluster) => ({
        title: cluster.title,
        bullets: cluster.ids.map((id) => kraftonBullets[id]),
      })),
    },
    {
      category: 'community',
      company: 'PUBG Reddit (r/PUBATTLEGROUNDS)',
      link: 'https://www.reddit.com/r/pubattlegrounds',
      job_title: 'Volunteer Community Manager & Community Games Host',
      dates: '2018 to December 2020',
      summaryLines: redditLines,
      description: `I joined r/PUBATTLEGROUNDS as a player, became a moderator and went on to lead community operations for over 100,000 members across PC and console.

- I passed player feedback to the game team and built Python Discord bots to help moderators.
- I took Community Custom Games from monthly to weekly, organised tournaments, managed leaderboards, produced live streams and cast matches on Twitch.`,
    },
    {
      category: 'employment',
      company: 'APT Solutions',
      job_title: 'Service Desk Agent',
      dates: 'November 2019 to December 2020',
      summaryLines: aptLines,
      description: `I worked on a global service desk supporting membership software for organisations ranging from taxi firms to trade unions and charities. I covered three shifts, including nights, for customers in the UK, Australia and New Zealand.

I investigated incidents, explained the cause in customer reports and looked at how we could prevent the same problem happening again.`,
    },
    {
      category: 'employment',
      company: 'PriorsVLE',
      job_title: 'Director & VLE Technical Consultant',
      dates: '2017 to 2019',
      concurrentWith: 'HowToMoodle (2012 to 2018)',
      summaryLines: priorsLines,
      description: `I co-founded PriorsVLE to provide Moodle hosting, development and support to schools, colleges and businesses. We built plugins, migrated sites and managed upgrades on our own and third-party hosting.

I handled client relationships, invoicing and first-line support. I used LEAN principles to design internal systems for day-to-day work and coordinated follow-up with the technical team.`,
    },
    {
      category: 'employment',
      company: 'HowToMoodle',
      job_title: 'Support Technician',
      dates: '2012 to 2018',
      concurrentWith: 'PriorsVLE (2017 to 2019)',
      summaryLines: moodleLines,
      description: `Over six years I supported Moodle and Totara customers in the UK and overseas. I scripted much of the site setup, planned migrations and upgrades with clients and provided 24/7 on-call hosting cover.

- I managed CentOS servers running Apache, PHP, MySQL and MariaDB, monitored sites with Nagios and Icinga and kept clients updated during incidents.
- I maintained Git repositories for the platform code, plugins and themes and documented changes to the hosting environment.`,
    },
    {
      category: 'employment',
      company: 'Capita ITS (ex-i2Q Education)',
      job_title: 'Junior Technical Support',
      dates: '2008 to 2012',
      summaryLines: capitaLines,
      description: `I joined i2Q Education, later Capita ITS, supporting schools and colleges using Moodle. Before each academic year I handled data rollovers in their customised environment.

I worked with developers on quality assurance for OpenHive, writing test plans, automating browser tests with Selenium and running load tests.`,
    },
    {
      category: 'community',
      company: 'EGX & epic.LAN',
      job_title: 'Watch & Learn PUBG Professional',
      dates: '17 October to 20 October 2019',
      summaryLines: [
        'Taught new players the basics of PUBG.',
      ],
      description: `epic.LAN brought me in to teach new players in their Watch & Learn area during EGX 2019. I spent four days running 30-minute sessions, teaching people the basics of PUBG, showing them how to improve, and giving console players a chance to try the PC version. PUBG is PLAYERUNKNOWN'S BATTLEGROUNDS.

- Helped set up and pack down multiple EGX stages managed by epic.LAN
- Ran my own dedicated Watch & Learn station for all four days
- Taught complete beginners the basics`,
    },
    {
      category: 'community',
      company: 'Chicken4Charity for SpecialEffect',
      link: 'https://www.specialeffect.org.uk',
      job_title: 'PUBG Observer',
      dates: '26 July 2019',
      summaryLines: [
        'Helped run matches and in-game cameras for the tournament.',
      ],
      description: `I volunteered at SpecialEffect's Chicken4Charity 2019 PUBG tournament. It had 20 teams from the UK games industry.

- Helped set up matches and managed in-game observer cameras to capture live action
- Supported broadcasts on Steam, Twitch and Facebook`,
    },
    {
      category: 'community',
      company: 'NovaFM',
      job_title: 'Volunteer Presenter and Producer',
      dates: '2012 to 2014',
      summaryLines: [
        'Hosted and produced weekly shows at Newport community radio.',
      ],
      description: `I hosted and produced two weekly shows at Newport's community radio station. One covered new, upcoming and rarely heard artists. The other focused on dance, trance and UK hardcore.

- Wrote and produced hourly Friday and Saturday news bulletins
- Supported outside broadcasts at local festivals, including Newfest and The Pheztival, in 2012 and 2013`,
    },
  ];
}

export function experienceByCompany(company: string): Experience {
  const experience = getExperience().find((item) => item.company === company);
  if (!experience) {
    throw new Error(`Missing experience entry: ${company}`);
  }
  return experience;
}
