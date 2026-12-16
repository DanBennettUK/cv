import {
  getConfig,
  kraftonContext,
  kraftonBulletText,
  roles,
  emea,
  earlier,
  reddit,
  education,
} from '@/lib/data';
import { profiles, brief, opsExtra, extra, contact } from '@/lib/pdf-content';
import type { PdfVariantId } from '@/lib/pdf-variants';
import ContactList from './ContactList';
import Bullets from './Bullets';
export default function PdfDocument({ id }: { id: PdfVariantId }) {
  const cv = profiles[id];
  const config = getConfig();
  return (
    <main className={'pdf ' + id}>
      <h1>{config.name}</h1>
      <h4>{cv.title}</h4>
      <p>{contact}</p>
      <ContactList config={config} print />
      <h2>Summary</h2>
      <p>{cv.summary}</p>
      <h2>Skills</h2>
      {cv.skills.map(([name, value]) => (
        <p key={name}>
          <strong>{name}: </strong>
          {value}
        </p>
      ))}
      <h2>Experience</h2>
      <h3>KRAFTON, Amsterdam | December 2020 to present</h3>
      <p>
        <em>{kraftonContext}</em>
      </p>
      <h4>{roles[0].join(' | ')}</h4>
      <Bullets items={cv.order.map((key) => kraftonBulletText[key])} />
      <h4>{roles[1].join(' | ')}</h4>
      <Bullets items={cv.emea.map((i) => emea[i])} />
      <h3>
        {reddit.company}, Remote, volunteer | {reddit.dates}
      </h3>
      <p>
        <em>{reddit.context}</em>
      </p>
      <h4>{reddit.role}</h4>
      <Bullets items={cv.reddit} />
      {id === 'creator' || id === 'community' ? (
        <>
          <h3>Earlier technical career, 2008 to 2020</h3>
          <p>{brief}</p>
          {id === 'community' &&
            extra.map((job) => (
              <article key={job.company}>
                <h3>
                  {job.company} | {job.dates}
                </h3>
                <h4>{job.role}</h4>
                <Bullets items={job.bullets} />
              </article>
            ))}
        </>
      ) : (
        earlier.map((job) => (
          <article key={job.company}>
            <h3>
              {job.company} | {job.dates}
            </h3>
            <p>
              <em>{job.context}</em>
            </p>
            <h4>{job.role}</h4>
            <Bullets
              items={
                id === 'ops' && job.company === 'HowToMoodle'
                  ? [...job.bullets, ...opsExtra.HowToMoodle]
                  : job.bullets
              }
            />
          </article>
        ))
      )}
      <h2>Education</h2>
      <p>{education}</p>
    </main>
  );
}
