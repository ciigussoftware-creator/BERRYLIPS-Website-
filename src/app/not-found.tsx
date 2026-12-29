import { Berry } from "@/components/shared/berry";
import { Button } from "@/components/ui/button";
export default function NotFound() {
  return (
    <section className="not-found section container">
      <Berry />
      <p className="eyebrow">404 · A little wrong turn</p>
      <h1>
        This berry
        <br />
        <em>rolled away.</em>
      </h1>
      <p>Let’s find you something sweet instead.</p>
      <Button href="/">Back to happiness</Button>
    </section>
  );
}
