import {
  CapabilityGroup,
  Experience,
  ImpactHighlight,
  PublicRepo,
  SiteConfig,
} from './types';

export const headline = 'Creator partnerships and programme operations at KRAFTON';

export const tagline = 'I lead the PUBG Partner Program across EMEA, Türkiye, CIS and the Americas. I work directly with creators, run campaigns for PC and console updates and build tools to track participation and feedback.';

export const metaDescription = 'Dan Bennett leads creator campaigns and programme operations for PUBG West at KRAFTON, combining creator partnerships, audience research and automation.';

export const aiLine = 'I automated the first draft of our weekly creator feedback report, freeing up time to investigate recurring concerns.';

export const aiMethod = 'I check AI-generated reports against the original feedback before sharing them.';

export const location = 'Amsterdam, Netherlands';

export const workRights = 'Right to work in the UK and the Netherlands. Open to remote.';

export const earlierWork = 'My background spans technical support, running a Moodle consultancy and leading a PUBG community of over 100,000 members.';

export const usEarlierLine = 'Earlier experience includes service desk work at APT Solutions, a director role at PriorsVLE, Moodle support, Linux hosting and scripting at HowToMoodle, and junior technical support at Capita ITS.';

export const usCommunityLine = 'Community work includes leading a 100k+ member PUBG subreddit, plus EGX, SpecialEffect and NovaFM.';

const kraftonBulletText = {
  scope: 'Agree programme priorities with headquarters and review creator activity each quarter.',
  partnerships: 'Select and onboard creators, manage benefits and support Partners across Twitch, Kick, YouTube and TikTok.',
  commercial: 'Negotiate the scope of agency work and manage creator agreements.',
  people: 'Set priorities and reviewed releases for an analytics app built by an intern I mentored.',
  campaign: 'Helped PUBG creators build custom game modes and showcase them on livestreams and in short videos.',
  feedback: 'Used creator feedback on Rondo Triple Threat to recommend changes to future gameplay challenges.',
  regions: 'Coordinated multilingual launches with regional teams, agencies and creators.',
  campaignPlans: 'Plan paid campaigns from the initial brief through to performance review.',
  missions: 'Create campaign missions for streamers to showcase new game features.',
  agents: 'Automated campaign reporting and documentation with AI agents and human review.',
  dashboard: 'Replaced spreadsheets with a shared creator dashboard. Led its development and now maintain it.',
  sentiment: 'Combine multilingual surveys and participation data to recommend changes to creator support.',
} as const;

export type KraftonBulletId = keyof typeof kraftonBulletText;

export const kraftonBullets: Record<KraftonBulletId, string> = kraftonBulletText;

const kraftonClusters: { title: string; ids: KraftonBulletId[] }[] = [
  { title: 'Programme leadership', ids: ['scope', 'partnerships', 'commercial'] },
  { title: 'Creator campaigns', ids: ['campaignPlans', 'regions', 'campaign'] },
  { title: 'Research and technical leadership', ids: ['dashboard', 'sentiment', 'people'] },
];

export const impactHighlights: ImpactHighlight[] = [
  {
    title: 'Partner Program',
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
      'Helped creators learn PUBG’s custom game tools during the UGC Alpha, build custom game modes and show their audiences how to play them.',
      'Check campaign submissions against the brief and review livestream and short-form video results with the team.',
    ],
  },
  {
    title: 'Data and insights',
    bullets: [
      'Compare viewership and participation data with weekly creator feedback to understand how Partners respond to game updates.',
      'Used feedback from Rondo Triple Threat to recommend changes to the difficulty of future gameplay challenges.',
    ],
  },
  {
    title: 'Technology and leadership',
    bullets: [
      'Defined requirements, directed development and tested releases for the dashboard that replaced spreadsheet tracking. I now maintain it for the team.',
      'Built an AI-assisted workflow that groups creator feedback and drafts a weekly report. I check the findings against the original comments before sharing them.',
      'Mentored an intern who built an analytics app and reporting assistant. I set project priorities and reviewed the work before launch.',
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
    name: 'hermes-todo',
    url: 'https://github.com/DanBennettUK/hermes-todo',
    description: 'A shared task board for Hermes Desktop and Hermes agents.',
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
          summary: 'My remit grew from supporting EMEA streamers to running the PUBG West Partner Program and leading international campaigns.',
        },
        {
          title: 'Streamer Partnership Coordinator, EMEA',
          dates: 'December 2020 to February 2024',
          summary: 'I worked directly with EMEA streamers on events and campaigns. For PUBG’s anniversary, I helped turn creator suggestions into playable game modes. I also tracked monthly viewership and helped new colleagues learn how we ran Partner events.',
        },
      ],
      description: 'I joined as the EMEA coordinator and went on to lead the Partner Program across PUBG West.',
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
      summaryLines: [
        'Led community operations for a 100k+ member PUBG subreddit, from community member to moderator to community lead.',
        'Ran moderation, player feedback, community events, custom games, tournaments and live streams, and built Discord bots in Python.',
      ],
      description: `I joined as a community member, then became a moderator, then led community operations for a 100k+ member subreddit. The community covered PLAYERUNKNOWN'S BATTLEGROUNDS on PC, Xbox One and PlayStation 4.

- Moderated the community, resolving conflicts and applying community standards fairly
- Turned player feedback into structured discussions with the game team
- Worked with PUBG Corp staff on community events, giveaways, bug reports and player feedback
- Gathered evidence for the Community Reporting team and submitted cases to the development team. Later joined that team, providing evidence of rule-breaking, including cheating
- Ran Community Custom Games, including tournaments, leaderboards, live streams and casting on Twitch. Some modes were created with the team and players
- Built Discord bots in Python to support community operations`,
    },
    {
      category: 'employment',
      company: 'APT Solutions',
      job_title: 'Service Desk Agent',
      dates: 'November 2019 to December 2020',
      summaryLines: [
        'Supported membership software for customers in the UK, Australia and New Zealand.',
      ],
      description: `I supported membership software as one of three Service Desk Agents. Customers included small taxi firms and large unions. The software is for not-for-profit membership organisations, including trade unions, professional institutions, sporting bodies and charities.

- Covered UK, Australian and New Zealand customers across three shift patterns, including nights
- Investigated incidents, identified causes and considered how to prevent recurrence
- Wrote clear customer-facing incident reports and supported customers across multiple time zones`,
    },
    {
      category: 'employment',
      company: 'PriorsVLE',
      link: 'https://priorsvle.com',
      job_title: 'Director & VLE Technical Consultant',
      dates: '2017 to 2019',
      concurrentWith: 'HowToMoodle (2012 to 2018)',
      summaryLines: [
        'Co-founded a Moodle technical support, hosting and development business, alongside HowToMoodle.',
      ],
      description: `I co-founded a Moodle technical support, hosting and development business. We built plugins, migrated sites and ran upgrades. PriorsVLE is a virtual learning environment (VLE) business. We worked with schools, colleges and businesses, including sites owned by the customer or by third parties.

- Managed client relationships and took requirements through to the work we had agreed
- Built internal systems for the day-to-day work and used LEAN on those workflows
- Provided first-line support for client users and coordinated technical follow-up
- Managed invoicing and payment follow-up
- Ran social media marketing, sharing Moodle tips, news and service information`,
    },
    {
      category: 'employment',
      company: 'HowToMoodle',
      link: 'https://howtomoodle.com',
      job_title: 'Support Technician',
      dates: '2012 to 2018',
      concurrentWith: 'PriorsVLE (2017 to 2019)',
      summaryLines: [
        'Supported Moodle and Totara customers and managed Linux hosting, including scripting, upgrades and on-call cover.',
      ],
      detailLines: [
        'Automated manual setup and support tasks with scripts, and supported Moodle and Totara customers through setup, upgrades, migrations and troubleshooting, including hosting on-call cover.',
        'Managed Linux hosting with Apache, PHP, MySQL and MariaDB, and debugged application issues in PHP and MySQL.',
      ],
      description: `I supported Moodle and Totara customers with setup, upgrades, migrations and troubleshooting. I maintained client relationships and kept customers informed during incidents, including 24/7 hosting on-call cover. We agreed the timescales, and the work was done to them.

- Automated manual setup and support tasks with scripts and provided first-line support through Helpspot. Designed and implemented that automation for most of the manual setup work
- Provided Moodle and Totara administrator and technical server support for customer sites hosted in-house or by third parties
- Managed internal CentOS hosting (versions 5, 6 and 7) with Apache, PHP, MySQL and MariaDB and DirectAdmin, plus client servers running CentOS, Ubuntu, Gentoo and Windows Server with HTTPD, Apache2 and Nginx
- Monitored sites and servers with Icinga and Nagios and kept customers informed when issues affected service
- Debugged Moodle and Totara application issues in PHP and MySQL, raised issues against the Moodle and Totara Tracker and tested plugins with JIRA
- Managed Git repositories for Moodle and Totara code, custom plugins and themes, and documented technical changes to the hosting platform
- Rolled out a Windows Server 2012 domain controller and managed company desktops and laptops, including troubleshooting, patching, hardware and software upgrades and asset tracking`,
    },
    {
      category: 'employment',
      company: 'Capita ITS (ex-i2Q Education)',
      job_title: 'Junior Technical Support',
      dates: '2008 to 2012',
      summaryLines: [
        'Supported schools and colleges using Moodle, and wrote test plans and automated test scripts.',
      ],
      description: `I joined i2Q Education, later Capita ITS. I supported schools and colleges using Moodle, and I handled the annual data rollovers in their customised environment before the new academic year. i2Q Education was part of Synetrix.

- Resolved platform questions and issues during term time
- Worked with developers on QA for OpenHive, writing test plans and automated test scripts`,
    },
    {
      category: 'community',
      company: 'EGX & epic.LAN',
      link: 'https://www.egx.net/egx/2019/watch-and-learn',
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
