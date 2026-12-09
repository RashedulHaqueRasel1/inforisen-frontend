import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

/**
 * Best SMM Panel Provider By Countries — placeholder shell.
 * TODO: build out from the Figma design (vertical timeline: USA, India,
 * Bangladesh, UK + footer note with flags).
 */
const COUNTRIES = [
  {
    heading: "Best SMM Panel in the USA",
    text: "YouTube dominates, with fast delivery and full platform coverage.",
  },
  {
    heading: "Best SMM Panel in India",
    text: "Deposit instantly using Visa, Mastercard and local methods.",
  },
  {
    heading: "Best SMM Panel in Bangladesh",
    text: "Pay with bKash, Nagad, Rocket and Upay.",
  },
  {
    heading: "Best SMM Panel in the UK",
    text: "Facebook remains dominant, with tailored local services.",
  },
];

export default function Countries() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          pill="SMM Panel Provider"
          title="Best SMM Panel Provider By Countries"
        />

        <ol className="relative mt-12 space-y-8 border-l border-border pl-8">
          {COUNTRIES.map((item) => (
            <li key={item.heading} className="relative">
              <span className="absolute top-1 -left-[37px] h-3 w-3 rounded-full bg-accent" />
              <h3 className="text-lg font-semibold text-foreground">
                {item.heading}
              </h3>
              <p className="mt-1 text-sm text-muted">{item.text}</p>
            </li>
          ))}
        </ol>

        <p className="mt-10 text-center text-sm text-muted">
          These providers excel in their respective countries by offering
          tailored solutions — in the UK, USA, India and Bangladesh.
        </p>
      </Container>
    </section>
  );
}
