import Link from 'next/link';
import { getConfig } from '@/lib/data';
import { pdfVariants } from '@/lib/pdf-variants';
import Footer from '@/components/Footer';

export default function NotFound() {
  const config = getConfig();
  return (
    <main id="main-content" className="site mx-auto max-w-[50rem] px-4 pb-16 pt-16 md:px-6 md:pt-24">
      <h1 className="text-[2.5rem] leading-[1.08] tracking-[-0.03em] md:text-[3.25rem]">Page not found</h1>
      <p className="mt-3 max-w-[68ch] text-[1.0625rem] leading-relaxed text-muted-foreground">
        That page does not exist. The CV lives here:
      </p>
      <ul className="mt-6 space-y-2">
        <li>
          <Link href="/" className="font-semibold text-accent hover:underline">Full CV</Link>
        </li>
        <li>
          <Link href="/resume/" className="font-semibold text-accent hover:underline">Web resume</Link>
        </li>
        {pdfVariants.map((variant) => (
          <li key={variant.id}>
            <a href={`/${variant.fileName}`} download className="font-semibold text-accent hover:underline">
              {variant.label}
            </a>
          </li>
        ))}
      </ul>
      <Footer config={config} />
    </main>
  );
}