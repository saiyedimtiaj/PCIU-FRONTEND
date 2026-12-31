export default function HeroSkeleton() {
  return (
    <section className="relative w-full min-h-[500px] animate-pulse bg-gray-200">
      <div className="mx-auto flex min-h-[500px] max-w-7xl items-center px-6">
        <div className="w-full space-y-4">
          <div className="h-5 w-32 rounded bg-gray-300" />
          <div className="h-10 w-2/3 rounded bg-gray-300" />
          <div className="h-5 w-1/2 rounded bg-gray-300" />
          <div className="h-11 w-36 rounded bg-gray-300" />
        </div>
      </div>
    </section>
  );
}
