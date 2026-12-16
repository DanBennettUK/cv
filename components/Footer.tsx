import type { SiteConfig } from '@/lib/types';
import ContactList from './ContactList';
import Section from './ui/section';
export default function Footer({ config }: { config: SiteConfig }) {
  return (
    <Section id="contact" headingId="contact-heading" title="Contact">
      <ContactList config={config} showPdf />
    </Section>
  );
}
