import {
  CalendarDays,
  ListFilter,
  MapPin,
  Megaphone,
} from "lucide-react";
import DirectoryHero, {
  type DirectoryHeroStat,
} from "@/components/shared/DirectoryHero";
import type { HomeEvent } from "@/types/home";

export default function EventsHero({
  events,
  error,
}: {
  events: HomeEvent[];
  error: boolean;
}) {
  const categories = new Set(
    events.map((event) => event.category?.trim()).filter(Boolean),
  ).size;
  const venues = new Set(
    events.map((event) => event.location?.trim()).filter(Boolean),
  ).size;
  const stats: DirectoryHeroStat[] = [
    {
      icon: CalendarDays,
      label: "Total events",
      value: error ? null : events.length,
      featured: true,
    },
    {
      icon: ListFilter,
      label: "Categories",
      value: error ? null : categories,
    },
    { icon: MapPin, label: "Venues", value: error ? null : venues },
  ];

  return (
    <DirectoryHero
      breadcrumb="Events"
      eyebrow="Campus life · Event calendar"
      eyebrowIcon={Megaphone}
      title="University"
      highlight="Events"
      description="Discover upcoming events, seminars, workshops and campus moments at Port City International University."
      stats={stats}
    />
  );
}
