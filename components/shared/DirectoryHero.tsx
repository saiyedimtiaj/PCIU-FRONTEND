import type { LucideIcon } from "lucide-react";
import { HeroBackdrop, HeroBreadcrumb } from "@/components/shared/HeroBackdrop";

export interface DirectoryHeroStat {
  icon: LucideIcon;
  label: string;
  value: number | null;
  featured?: boolean;
}

export default function DirectoryHero({
  breadcrumb,
  eyebrow,
  eyebrowIcon: EyebrowIcon,
  title,
  highlight,
  description,
  stats,
}: {
  breadcrumb: string;
  eyebrow: string;
  eyebrowIcon: LucideIcon;
  title: string;
  highlight: string;
  description: string;
  stats: DirectoryHeroStat[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      <HeroBackdrop />

      <div className="container mx-auto px-4 pt-6 pb-24 md:px-8 md:pt-8 md:pb-28">
        <HeroBreadcrumb items={[{ label: breadcrumb }]} />

        <div className="mt-8 grid items-center gap-8 md:mt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[0.7rem] font-semibold tracking-[0.2em] text-accent uppercase">
              <span className="flex size-6 items-center justify-center rounded-md bg-accent/15">
                <EyebrowIcon aria-hidden="true" className="size-3.5" />
              </span>
              {eyebrow}
            </span>
            <h1 className="mt-3 font-heading text-3xl leading-tight font-bold md:text-4xl lg:text-5xl">
              {title} <span className="text-accent">{highlight}</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/75 md:text-lg">
              {description}
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-2 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-2 backdrop-blur-sm lg:w-md">
            {stats.map(({ icon: Icon, label, value, featured }) => (
              <div
                key={label}
                className={`flex flex-col gap-3 rounded-xl px-3 py-3.5 sm:px-4 ${
                  featured
                    ? "bg-accent text-accent-foreground"
                    : "bg-primary-foreground/5"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex size-9 items-center justify-center rounded-lg ${
                    featured
                      ? "bg-accent-foreground/10"
                      : "bg-accent/15 text-accent"
                  }`}
                >
                  <Icon className="size-4.5" />
                </span>
                <div className="flex flex-col-reverse leading-tight">
                  <dt
                    className={`text-xs ${
                      featured
                        ? "opacity-75"
                        : "text-primary-foreground/70"
                    }`}
                  >
                    {label}
                  </dt>
                  <dd className="font-heading text-2xl font-bold tabular-nums md:text-3xl">
                    {value ?? "—"}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
