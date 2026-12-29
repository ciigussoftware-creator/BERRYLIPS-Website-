import { Reveal } from "@/components/ui/reveal";
export function PageHeading({
  eyebrow,
  children,
  description,
}: {
  eyebrow: string;
  children: React.ReactNode;
  description: string;
}) {
  return (
    <section className="page-heading container">
      <Reveal>
        <p className="eyebrow">
          <span className="little-line" />
          {eyebrow}
        </p>
        <h1>{children}</h1>
        <p className="page-description">{description}</p>
      </Reveal>
    </section>
  );
}
