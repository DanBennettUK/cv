import { ArrowDownToLine, MapPin } from 'lucide-react';
import type { SiteConfig } from '@/lib/types';
import ThemeToggle from './ThemeToggle';
const sections = [
  ['profile', 'Profile'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['ai-systems', 'AI and tools'],
  ['contact', 'Contact'],
];
export default function Header({ config }: { config: SiteConfig }) {
  return (
    <header>
      <a className="sr-only focus:not-sr-only" href="#profile">
        Skip to content
      </a>
      <div className="mast">
        <span className="mark" aria-hidden="true">
          DB
        </span>
        <nav aria-label="CV sections">
          {sections.map(([id, label]) => (
            <a key={id} href={'#' + id}>
              {label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
      <div className="hero">
        <div>
          <h1>{config.name}</h1>
          <p className="headline">{config.title}</p>
        </div>
        <aside>
          <p>
            <MapPin size={17} aria-hidden />
            {config.location}
          </p>
          <p>{config.workRights}</p>
          <a href={'mailto:' + config.email}>{config.email}</a>
          <a className="download" href="/Dan-Bennett-CV.pdf" download>
            <ArrowDownToLine size={18} aria-hidden />
            Download CV (PDF)
          </a>
        </aside>
      </div>
      <p className="lead">{config.tagline}</p>
    </header>
  );
}
