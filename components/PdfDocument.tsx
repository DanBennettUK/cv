import type { ReactNode } from 'react';
import ContactList from '@/components/ContactList';
import {
  aiLine,
  communityOrder,
  earlierEmploymentOrder,
  experienceByCompany,
  getConfig,
  kraftonBullets,
  publicRepos,
  toolsLine,
  type KraftonBulletId,
} from '@/lib/data';
import type { PdfVariantId } from '@/lib/pdf-variants';

function PdfShell({ children, className = '' }: { children: ReactNode; className?: string }) {
  const config = getConfig();
  return (
    <main className={`cv pdf-cv${className ? ` ${className}` : ''}`}>
      <header>
        <h1>{config.name}</h1>
        <p className="cv-title">{config.title}</p>
        <p className="cv-place">{config.location}</p>
        <p>{config.workRights}</p>
        <ContactList config={config} print />
      </header>
      {children}
    </main>
  );
}

function ProfileBlock({ paragraphs }: { paragraphs: string[] }) {
  return (
    <section aria-labelledby="pdf-profile-heading">
      <h2 id="pdf-profile-heading">Profile</h2>
      <div className="profile-copy">
        {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </section>
  );
}

function KraftonBlock({ ids }: { ids: KraftonBulletId[] }) {
  const role = experienceByCompany('KRAFTON');
  return (
    <article className="role">
      <div className="role-top">
        <h3>{role.company}</h3>
        <p className="role-dates">{role.dates}</p>
      </div>
      {role.titles && (
        <ul className="role-titles">
          {role.titles.map((item) => (
            <li key={item.title}>
              <span className="role-title">{item.title}</span>
              <span className="role-title-dates">{item.dates}</span>
            </li>
          ))}
        </ul>
      )}
      <p>{role.description}</p>
      <ul>
        {ids.map((id) => <li key={id}>{kraftonBullets[id]}</li>)}
      </ul>
    </article>
  );
}

function SummaryRoles({ companies }: { companies: string[] }) {
  return (
    <>
      {companies.map((company) => {
        const role = experienceByCompany(company);
        const lines = role.summaryLines ?? [];
        return (
          <article key={company} className="role">
            <div className="role-top">
              <h3>{role.company}</h3>
              <p className="role-dates">{role.dates}</p>
            </div>
            <p className="role-title">{role.job_title}</p>
            <ul>
              {lines.map((line) => <li key={line}>{line}</li>)}
            </ul>
          </article>
        );
      })}
    </>
  );
}

function RepoList() {
  return (
    <ul className="repo-list">
      {publicRepos.map((repo) => (
        <li key={repo.url}>
          <a href={repo.url}>{repo.name}</a>
          <span className="repo-url">{repo.url}</span>
          <span className="repo-note">{repo.description}</span>
        </li>
      ))}
    </ul>
  );
}

function EarlierExperience() {
  return (
    <>
      <section aria-labelledby="pdf-earlier-heading">
        <h2 id="pdf-earlier-heading">Earlier experience</h2>
        <SummaryRoles companies={earlierEmploymentOrder} />
      </section>
      <section aria-labelledby="pdf-community-heading">
        <h2 id="pdf-community-heading">Community and volunteering</h2>
        <SummaryRoles companies={communityOrder} />
      </section>
    </>
  );
}

function ProgrammePdf({ id }: { id: Exclude<PdfVariantId, 'ai'> }) {
  const us = id === 'us';
  const config = getConfig();
  return (
    <PdfShell className={us ? 'pdf-us' : ''}>
      <ProfileBlock paragraphs={[config.tagline]} />
      <section aria-labelledby="pdf-experience-heading">
        <h2 id="pdf-experience-heading">Experience</h2>
        <KraftonBlock
          ids={id === 'master'
            ? ['scope', 'partnerships', 'sentiment', 'tracking', 'dashboard', 'agents', 'campaignPlans', 'campaign', 'shoot', 'awards']
            : ['scope', 'partnerships', 'commercial', 'campaignPlans', 'campaign', 'feedback', 'shoot', 'awards', 'throwdown', 'tracking', 'dashboard', 'agents']}
        />
      </section>
      <section aria-labelledby="pdf-ai-heading">
        <h2 id="pdf-ai-heading">AI and tools</h2>
        <p>{aiLine}</p>
        <p>{toolsLine}.</p>
        {id !== 'creator' && <RepoList />}
      </section>
      <EarlierExperience />
    </PdfShell>
  );
}

function AiPdf() {
  const config = getConfig();
  return (
    <PdfShell>
      <ProfileBlock paragraphs={[config.tagline]} />
      <section aria-labelledby="pdf-ai-heading">
        <h2 id="pdf-ai-heading">AI and tools</h2>
        <ul>
          {(['tracking', 'dashboard', 'agents', 'sentiment'] as KraftonBulletId[]).map((id) => (
            <li key={id}>{kraftonBullets[id]}</li>
          ))}
        </ul>
        <p>{toolsLine}.</p>
        <RepoList />
      </section>
      <section aria-labelledby="pdf-experience-heading">
        <h2 id="pdf-experience-heading">Experience</h2>
        <KraftonBlock ids={['scope', 'partnerships', 'campaign', 'shoot', 'awards', 'throwdown']} />
      </section>
      <EarlierExperience />
    </PdfShell>
  );
}

export default function PdfDocument({ id }: { id: PdfVariantId }) {
  if (id === 'ai') return <AiPdf />;
  return <ProgrammePdf id={id} />;
}
