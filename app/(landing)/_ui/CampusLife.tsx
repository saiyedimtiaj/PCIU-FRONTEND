import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { iconMap } from "@/lib/icons";
import campusLifeData from "@/content/home/campus-life.json";
import type { CampusLifeContent } from "@/types/home";
import { getCampusGallery } from "@/lib/api/home";

const campusLife = campusLifeData as CampusLifeContent;

export default async function CampusLife() {
  const campusGallery = await getCampusGallery();
  const galleryItems =
    campusGallery.length >= 2
      ? campusGallery.slice(0, 2)
      : [
          {
            src: campusLife.libraryImage,
            title: "Academic Excellence",
            category: "Academics",
            story: "World-class learning environments",
          },
          {
            src: campusLife.sportsImage,
            title: "Athletic Excellence",
            category: "Sports",
            story: "State-of-the-art sports facilities",
          },
        ];

  return (
    <section
      className="relative scroll-mt-24 overflow-hidden bg-white py-16 sm:py-20 md:py-24"
      id="campus-life"
    >
      {/* Subtle brand-colored arcs behind the heading */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 z-0 h-24 w-[min(820px,90vw)] -translate-x-1/2"
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 820 110"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="campus-life-arc-fade">
              <stop offset="0%" stopColor="white" stopOpacity="0" />
              <stop offset="12%" stopColor="white" />
              <stop offset="88%" stopColor="white" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="campus-life-highlight-accent"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="820"
              y2="0"
            >
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
              <stop offset="50%" stopColor="var(--accent)" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="campus-life-highlight-secondary"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="820"
              y2="0"
            >
              <stop offset="0%" stopColor="var(--secondary)" stopOpacity="0" />
              <stop offset="50%" stopColor="var(--secondary)" />
              <stop
                offset="100%"
                stopColor="var(--secondary)"
                stopOpacity="0"
              />
            </linearGradient>
            <mask id="campus-life-arc-mask">
              <rect
                width="820"
                height="110"
                fill="url(#campus-life-arc-fade)"
              />
            </mask>
          </defs>
          <g mask="url(#campus-life-arc-mask)">
            <path
              d="M20 6 Q410 82 800 6"
              stroke="hsl(42 85% 58%)"
              strokeWidth="0.9"
              strokeLinecap="round"
              opacity="0.42"
            />
            <path
              d="M10 18 Q410 94 810 18"
              stroke="hsl(230 70% 50%)"
              strokeWidth="0.9"
              strokeLinecap="round"
              opacity="0.24"
            />
            <path
              d="M28 30 Q410 102 792 30"
              stroke="hsl(42 85% 72%)"
              strokeWidth="0.9"
              strokeLinecap="round"
              opacity="0.38"
            />
            <path
              d="M45 42 Q410 108 775 42"
              stroke="hsl(231 77% 22%)"
              strokeWidth="0.9"
              strokeLinecap="round"
              opacity="0.16"
            />
            <path
              d="M36 12 Q410 76 784 12"
              stroke="hsl(230 70% 50%)"
              strokeWidth="0.7"
              strokeLinecap="round"
              opacity="0.18"
            />
            <path
              d="M18 26 Q410 100 802 26"
              stroke="hsl(42 85% 58%)"
              strokeWidth="0.7"
              strokeLinecap="round"
              opacity="0.25"
            />
            <path
              d="M54 38 Q410 106 766 38"
              stroke="hsl(42 85% 72%)"
              strokeWidth="0.7"
              strokeLinecap="round"
              opacity="0.22"
            />
            <path
              d="M68 50 Q410 110 752 50"
              stroke="hsl(231 77% 22%)"
              strokeWidth="0.7"
              strokeLinecap="round"
              opacity="0.12"
            />
          </g>
          <g mask="url(#campus-life-arc-mask)" opacity="1">
            <path
              className="animate-arc-highlight"
              style={{ animationDelay: "0s" }}
              d="M20 6 Q410 82 800 6"
              stroke="url(#campus-life-highlight-accent)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="42 858"
            />
            <path
              className="animate-arc-highlight-reverse"
              style={{ animationDelay: "-1.6s" }}
              d="M28 30 Q410 102 792 30"
              stroke="url(#campus-life-highlight-secondary)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="42 858"
            />
            <path
              className="animate-arc-highlight"
              style={{ animationDelay: "-1.75s" }}
              d="M54 38 Q410 106 766 38"
              stroke="url(#campus-life-highlight-accent)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="42 858"
            />
            <path
              className="animate-arc-highlight-reverse"
              style={{ animationDelay: "-0.9s" }}
              d="M68 50 Q410 110 752 50"
              stroke="url(#campus-life-highlight-secondary)"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeDasharray="42 858"
            />
          </g>
        </svg>
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 md:px-12">
        <div className="mb-10 text-center sm:mb-14">
          <h2 className="font-heading mb-3 text-3xl font-bold text-primary sm:mb-4 sm:text-4xl md:text-5xl">
            Campus Life
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground sm:text-base md:text-lg">
            Grow, explore, and lead beyond the classroom
          </p>
        </div>

        {/* Image Gallery */}
        <div className="mb-6 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
          {galleryItems.map((item) => (
            <div
              key={`${item.title}-${item.src}`}
              className="group relative h-64 overflow-hidden rounded-2xl shadow-md transition-shadow duration-500 hover:shadow-2xl sm:h-72 md:h-80"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                loading="lazy"
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-6">
                <h3 className="font-heading text-lg font-bold sm:text-xl">
                  {item.title}
                </h3>
                <p className="text-sm text-white/85 sm:text-base">
                  {item.story}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Campus life shortcuts */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {campusLife.activities.map((activity, index) => {
            const Icon = iconMap[activity.icon];
            return (
              <Link
                key={activity.title}
                href={activity.href}
                aria-label={`Explore ${activity.title}`}
                className="group relative flex min-h-32 items-center gap-4 overflow-hidden rounded-2xl border border-primary/12 bg-white px-4 py-5 shadow-[0_8px_24px_rgba(15,35,95,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_14px_32px_rgba(15,35,95,0.13)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/20"
              >
                <div
                  aria-hidden
                  className={`absolute inset-y-0 left-0 w-1 ${
                    index % 2 === 0 ? "bg-accent" : "bg-primary"
                  }`}
                />
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-primary/6 text-primary transition-all duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-white">
                  {Icon && <Icon className="h-5 w-5" />}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="mb-1.5 text-sm font-bold text-primary sm:text-base">
                    {activity.title}
                  </h3>
                  <p className="pr-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {activity.description}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden
                  className="absolute right-3 top-3 h-4 w-4 text-primary/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
