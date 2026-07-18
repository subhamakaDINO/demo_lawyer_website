import { faqs } from '../../data/content'
import { Accordion } from '../ui/Accordion'
import { Reveal, SectionHeading } from '../ui/SectionHeading'

export function FAQ() {
  return (
    <section id="faq" className="section-padding bg-white dark:bg-navy-light/30">
      <div className="container-premium max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Clear answers to common questions about engaging our counsel."
        />
        <Reveal>
          <Accordion items={faqs} />
        </Reveal>
      </div>
    </section>
  )
}
