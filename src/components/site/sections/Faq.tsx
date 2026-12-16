import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/content/site";
import { fadeUp } from "@/lib/motion";
import { Reveal, SectionHeading } from "../primitives";

export function Faq() {
  return (
    <section id="faq" className="relative px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Questions, <span className="text-gradient">answered</span>
            </>
          }
        />
        <Reveal className="mt-12">
          <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={faq.q} variants={fadeUp}>
                <AccordionItem
                  value={`faq-${i}`}
                  className="glass neon-border relative rounded-2xl border-b-0 px-5 transition-shadow duration-500 data-[state=open]:shadow-glow-blue sm:px-6"
                >
                  <AccordionTrigger className="py-5 font-display text-base font-medium hover:text-neon-cyan hover:no-underline sm:text-lg [&>svg]:size-5 [&>svg]:text-neon-cyan">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
