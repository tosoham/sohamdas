import { Reveal } from "./Reveal";

export function PageHeader({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <Reveal as="header" className="pt-14 pb-12 sm:pt-20 sm:pb-14">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h1>
      {intro && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          {intro}
        </p>
      )}
    </Reveal>
  );
}
