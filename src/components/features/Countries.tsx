import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/common/Reveal";

const COUNTRIES = [
  {
    code: "US",
    heading: "Best SMM Panel in the USA",
    text: "YouTube dominates, with fast delivery and full platform coverage for creators and brands across the States.",
  },
  {
    code: "IN",
    heading: "Best SMM Panel in India",
    text: "Deposit instantly using Visa, Mastercard and local methods — built for India's fast-growing creator economy.",
  },
  {
    code: "BD",
    heading: "Best SMM Panel in Bangladesh",
    text: "Pay with bKash, Nagad, Rocket and Upay. Local pricing, local support, same fast delivery.",
  },
  {
    code: "UK",
    heading: "Best SMM Panel in the UK",
    text: "Facebook remains dominant, with tailored local services for British brands, agencies and creators.",
  },
];

export default function Countries() {
  return (
    <section className="py-[75px]">
      <Container>
        <Reveal>
          <SectionHeading
            pill="SMM Panel Provider"
            title={
              <>
                Best SMM Panel Provider{" "}
                <span className="text-accent">By Countries</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-14 ml-4 mr-auto max-w-3xl sm:mx-auto">
          <ol className="relative space-y-10 border-l-2 border-accent/25 pl-10 sm:pl-14">
            {COUNTRIES.map((item, i) => (
              <Reveal key={item.heading} delay={i * 90}>
                <li className="relative">
                  <span className="absolute top-0 -left-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-accent-light to-accent-deep font-mono text-xs font-bold text-white shadow-lg shadow-accent/30 ring-4 ring-background sm:-left-14">
                    {item.code}
                  </span>
                  <h3 className="font-mono text-xl font-bold text-foreground sm:text-2xl">
                    {item.heading}
                  </h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-muted">
                    {item.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={120}>
          <p className="mx-auto mt-14 max-w-2xl text-center text-sm leading-relaxed text-muted">
            These providers excel in their respective countries by offering
            tailored solutions — in the UK, USA, India and Bangladesh.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
