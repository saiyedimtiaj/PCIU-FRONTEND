import type { Metadata } from "next";
import { getEventDepartments, getEvents } from "@/lib/api/events";
import EventsDirectory from "./_ui/EventsDirectory";
import EventsHero from "./_ui/EventsHero";

export const metadata: Metadata = {
  title: "All Events | Port City International University",
  description:
    "Explore upcoming and past events at Port City International University.",
};

export default async function EventsPage() {
  const [result, departmentResult] = await Promise.all([
    getEvents(),
    getEventDepartments(),
  ]);

  return (
    <div className="min-h-screen bg-background">
      <EventsHero events={result.events} error={result.error} />
      <main className="relative z-10 container mx-auto -mt-12 px-4 pb-8 md:-mt-14 md:px-8 md:pb-12">
        <EventsDirectory
          {...result}
          departments={departmentResult.departments}
          departmentError={departmentResult.error}
        />
      </main>
    </div>
  );
}
