import { HeroBackdrop } from "@/components/shared/HeroBackdrop";
import { Skeleton } from "@/components/ui/skeleton";

export default function NewsLoading() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <HeroBackdrop />
        <div className="container mx-auto px-4 pt-6 pb-24 md:px-8 md:pt-8 md:pb-28">
          <Skeleton className="h-7 w-36 rounded-full bg-primary-foreground/10" />
          <div className="mt-8 grid items-center gap-8 md:mt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
            <div className="max-w-2xl space-y-4">
              <Skeleton className="h-5 w-56 bg-primary-foreground/10" />
              <Skeleton className="h-12 w-80 max-w-full bg-primary-foreground/10" />
              <Skeleton className="h-12 w-full max-w-xl bg-primary-foreground/10" />
            </div>
            <div className="grid grid-cols-3 gap-2 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-2 lg:w-md">
              {Array.from({ length: 3 }, (_, index) => (
                <Skeleton
                  key={index}
                  className="h-30 rounded-xl bg-primary-foreground/10"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      <main className="relative z-10 container mx-auto -mt-12 px-4 pb-8 md:-mt-14 md:px-8 md:pb-12">
        <div className="space-y-3 rounded-2xl border border-border bg-card p-3 shadow-lg sm:p-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-11" />
            ))}
          </div>
          <Skeleton className="h-9 border-t border-border/70" />
        </div>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-80 rounded-2xl" />
          ))}
        </div>
      </main>
    </div>
  );
}
