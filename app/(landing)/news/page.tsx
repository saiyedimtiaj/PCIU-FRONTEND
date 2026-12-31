import type { Metadata } from "next";
import { CalendarDays, Newspaper, Tags } from "lucide-react";
import DirectoryHero, {
  type DirectoryHeroStat,
} from "@/components/shared/DirectoryHero";
import { getNewsArticles } from "@/lib/api/news";
import { getPublishedAt } from "@/lib/news-date";
import NewsGrid from "./_ui/NewsGrid";

export const metadata: Metadata = {
  title: "All News | Port City International University",
  description:
    "The latest news and updates from Port City International University.",
};

export default async function NewsPage() {
  const result = await getNewsArticles();
  const categories = new Set(
    result.articles
      .map((article) => article.category?.trim().toLowerCase())
      .filter(Boolean),
  ).size;
  const years = new Set(
    result.articles
      .map((article) => getPublishedAt(article).slice(0, 4))
      .filter(Boolean),
  ).size;
  const stats: DirectoryHeroStat[] = [
    {
      icon: Newspaper,
      label: "News articles",
      value: result.error ? null : result.articles.length,
      featured: true,
    },
    {
      icon: Tags,
      label: "Categories",
      value: result.error ? null : categories,
    },
    {
      icon: CalendarDays,
      label: "Years covered",
      value: result.error ? null : years,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <DirectoryHero
        breadcrumb="News"
        eyebrow="Campus stories · Latest updates"
        eyebrowIcon={Newspaper}
        title="University"
        highlight="News"
        description="Read the latest stories, announcements and achievements from Port City International University."
        stats={stats}
      />
      <main className="relative z-10 container mx-auto -mt-12 px-4 pb-8 md:-mt-14 md:px-8 md:pb-12">
        <NewsGrid {...result} />
      </main>
    </div>
  );
}
