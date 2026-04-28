import { Typography } from "@/components/common/Typography";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import faqsLeft from "@/assets/images/home/faqs-left.png";

const faqs = [
  {
    id: "faq-1",
    question: "What is daily rent",
    answer:
      "Angles, quam un skeptic Cambridge amico dit me que Occidental es. Li Europan lingues es membres del sam familie. Lor separat existentie es un myth. Por scientie, musica, sport etc, litot Europa usa li sam vocabular.",
  },
  {
    id: "faq-2",
    question: "How it Work",
    answer:
      "Angles, quam un skeptic Cambridge amico dit me que Occidental es. Li Europan lingues es membres del sam familie. Lor separat existentie es un myth. Por scientie, musica, sport etc, litot Europa usa li sam vocabular.",
  },
  {
    id: "faq-3",
    question: "How to Purchase Your Refills",
    answer:
      "Angles, quam un skeptic Cambridge amico dit me que Occidental es. Li Europan lingues es membres del sam familie. Lor separat existentie es un myth. Por scientie, musica, sport etc, litot Europa usa li sam vocabular.",
  },
  {
    id: "faq-4",
    question: "How to Return Your Empty Product",
    answer:
      "Angles, quam un skeptic Cambridge amico dit me que Occidental es. Li Europan lingues es membres del sam familie. Lor separat existentie es un myth. Por scientie, musica, sport etc, litot Europa usa li sam vocabular.",
  },
];

export function FaqsSection() {
  return (
    <section className="relative overflow-hidden bg-[#EFF4EF] py-10">
      {/* Left decorative image — absolute, behind text */}
      <img
        src={faqsLeft}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[90%] w-auto object-contain object-bottom select-none"
        style={{ zIndex: 0 }}
      />

      <div
        className="relative max-w-[1400px] mx-auto px-6 lg:px-10"
        style={{ zIndex: 1 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: heading (sits above the image via z-index) */}
          <div className="lg:min-h-[320px] flex flex-col justify-center">
            <Typography variant="section-title">
              Got Question?
              <br />
              We&apos;ve Got Answers!
            </Typography>
          </div>

          {/* Right: accordion */}
          <div>
            <Accordion
              type="single"
              collapsible
              defaultValue="faq-4"
              className="w-full"
            >
              {faqs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="border-b border-border/70 py-1"
                >
                  <AccordionTrigger className="text-left font-heading text-[1.05rem] leading-snug hover:no-underline hover:text-primary transition-colors py-4 [&[data-state=open]]:text-foreground">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5">
                    <Typography
                      variant="body-sm"
                      color="muted"
                      className="leading-relaxed"
                    >
                      {faq.answer}
                    </Typography>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
