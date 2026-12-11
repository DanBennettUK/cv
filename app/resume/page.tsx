import type { Metadata } from 'next';
import Link from 'next/link';
import {
  aiLine,
  aiMethod,
  capabilityGroups,
  communityOrder,
  earlierEmploymentOrder,
  experienceByCompany,
  getConfig,
  impactHighlights,
  publicRepos,
} from '@/lib/data';
import ContactList from '@/components/ContactList';
import ThemeToggle from '@/components/ThemeToggle';
import { pdfVariants } from '@/lib/pdf-variants';
import Section from '@/components/ui/section';

export const metadata: Metadata = {
  title: `${getConfig().name} | Resume`,
  description: 'Dan Bennett resume: experience, current work, skills, and AI tooling, with PDF downloads.',
  alternates: { canonical: '/resume/' },
  openGraph: { url: '/resume/' },
};

function RoleLines({ company }: { company: string }) {
  const role = experienceByCompany(company);
  const lines = role.summaryLines ?? [];
  if (lines.length === 0) return null;

  return (
    <article className="py-7 first:pt-2 last:pb-0">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="text-lg font-semibold leading-snug">{role.company}</h3>
        <p className="text-sm tabular-nums text-muted-foreground sm:text-right">{role.dates}</p>
      </div>
      <p className="mt-1.5 font-medium text-accent">{role.job_title}</p>
      <ul className="mt-2 max-w-[68ch] list-disc space-y-2 ps-5">
        {lines.map((line) => <li key={line} className="leading-relaxed">{line}</li>)}
      </ul>
    </article>
  );
}

export default function ResumePage() {
  const config = getConfig();
  const krafton = experienceByCompany('KRAFTON');

  return (
    <main id="main-content" className="site mx-auto max-w-[50rem] px-4 pb-16 pt-4 md:px-6 md:pt-8">
      <div className="header-tools">
        <ThemeToggle />
      </div>
      <p className="page-note no-print text-sm font-semibold">
        <Link href="/" className="text-accent hover:underline">View full CV</Link>
        {pdfVariants.map((variant) => (
          <span key={variant.id}>
            {' \u00b7 '}
            <a href={`/${variant.fileName}`} download className="text-accent hover:underline">{variant.label}</a>
          </span>
        ))}
      </p>

      <header className="mt-4">
        <h1 className="text-4xl font-bold leading-[1.1] tracking-tight md:text-[2.5rem]">{config.name}</h1>
        <p className="mt-2 text-lg font-semibold leading-snug text-accent">{config.title}</p>
        <p className="mt-2 text-muted-foreground">{config.location}</p>
        <p className="mt-1 text-muted-foreground">{config.workRights}</p>
        <p className="mt-5 max-w-[68ch] leading-relaxed">{config.tagline}</p>
        <p className="mt-3 max-w-[68ch] leading-relaxed">{config.earlierWork}</p>
        <ContactList config={config} showPdf />
      </header>

      <Section id="resume-profile" headingId="resume-profile-heading" title="Profile">
        <div className="max-w-[68ch] space-y-4">
          {config.aboutParagraphs.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed">{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id="resume-impact" headingId="resume-impact-heading" title="Current work">
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-3">
          {impactHighlights.map((highlight) => (
            <div key={highlight.title}>
              <h3 className="text-base font-semibold leading-snug">{highlight.title}</h3>
              <p className="mt-2 leading-relaxed">{highlight.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="resume-experience" headingId="resume-experience-heading" title="Experience">
        <article>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h3 className="text-lg font-semibold leading-snug">{krafton.company}</h3>
            <p className="text-sm tabular-nums text-muted-foreground sm:text-right">{krafton.dates}</p>
          </div>
          {krafton.titles && (
            <ul className="mt-1.5 space-y-1">
              {krafton.titles.map((item) => (
                <li key={item.title} className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="font-medium text-accent">{item.title}</span>
                  <span className="text-sm tabular-nums text-muted-foreground">{item.dates}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-3 max-w-[68ch] leading-relaxed">{krafton.description}</p>
          {krafton.clusters?.map((cluster) => (
            <div key={cluster.title} className="mt-5 max-w-[68ch]">
              <h4 className="text-base font-semibold">{cluster.title}</h4>
              <ul className="mt-2 list-disc space-y-2 ps-5">
                {cluster.bullets.map((bullet) => (
                  <li key={bullet} className="leading-relaxed">{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </article>
      </Section>

      <Section id="resume-earlier" headingId="resume-earlier-heading" title="Earlier experience">
        <div className="divide-y divide-border">
          {earlierEmploymentOrder.map((company) => <RoleLines key={company} company={company} />)}
        </div>
      </Section>

      <Section id="resume-community" headingId="resume-community-heading" title="Community and volunteering">
        <div className="divide-y divide-border">
          {communityOrder.map((company) => <RoleLines key={company} company={company} />)}
        </div>
      </Section>

      <Section id="resume-ai" headingId="resume-ai-heading" title="AI and tools">
        <p className="max-w-[68ch] leading-relaxed">{aiLine}</p>
        <p className="mt-3 max-w-[68ch] leading-relaxed">{aiMethod}</p>
        <ul className="mt-5 max-w-[68ch] space-y-5">
          {publicRepos.map((repo) => (
            <li key={repo.url}>
              <a href={repo.url} className="font-semibold text-accent hover:underline">{repo.name}</a>
              <span className="mt-0.5 block text-sm text-muted-foreground">{repo.url}</span>
              <span className="mt-1 block leading-relaxed">{repo.description}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-x-8 gap-y-6 md:grid-cols-2">
          {capabilityGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-base font-semibold leading-snug">{group.title}</h3>
              <ul className="mt-2 list-disc space-y-1.5 ps-5">
                {group.items.map((item) => (
                  <li key={item} className="leading-relaxed">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}
