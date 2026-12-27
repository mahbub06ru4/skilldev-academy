import { faqs } from '../../data/faq';
import { Accordion } from '../ui/Accordion';
import { SectionHeading } from '../ui/SectionHeading';

export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" tabIndex={-1} className="border-t border-line bg-white py-20 sm:py-28">
      <div className="shell">
        <SectionHeading id="faq-title" eyebrow="Parent FAQ" title="Questions Parents Ask Us" />
        <div className="mx-auto mt-12 max-w-3xl">
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  );
}
