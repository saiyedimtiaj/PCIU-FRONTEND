"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ListFilter,
  Newspaper,
  Search,
} from "lucide-react";
import { useMemo, useState } from "react";
import type { NewsArticle } from "@/types/home";
import { formatPublishedDate, getPublishedAt } from "@/lib/news-date";

const PAGE_SIZE = 9;

export default function NewsGrid({
  articles,
  error,
}: {
  articles: NewsArticle[];
  error: boolean;
}) {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("all");
  const [date, setDate] = useState("");
  const [sort, setSort] = useState<"latest" | "oldest">("latest");
  const [page, setPage] = useState(1);

  const years = useMemo(
    () =>
      Array.from(
        new Set(articles.map((article) => getPublishedAt(article).slice(0, 4))),
      )
        .sort()
        .reverse(),
    [articles],
  );

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return articles
      .filter((article) => {
        const publishedAt = getPublishedAt(article);
        const searchableText =
          `${article.title} ${article.excerpt ?? ""}`.toLowerCase();
        return (
          (!normalizedQuery || searchableText.includes(normalizedQuery)) &&
          (year === "all" || publishedAt.startsWith(year)) &&
          (!date || publishedAt.startsWith(date))
        );
      })
      .sort((a, b) => {
        const difference =
          new Date(getPublishedAt(a)).getTime() -
          new Date(getPublishedAt(b)).getTime();
        return sort === "latest" ? -difference : difference;
      });
  }, [articles, date, query, sort, year]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredArticles.length / PAGE_SIZE),
  );
  const currentPage = Math.min(page, totalPages);
  const visibleArticles = filteredArticles.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  if (error)
    return (
      <Message>
        News is temporarily unavailable. Please try again later.
      </Message>
    );
  if (articles.length === 0)
    return <Message>No news is available right now.</Message>;

  return (
    <div className="space-y-8">
      <div
        role="search"
        className="rounded-2xl border border-border bg-card p-3 shadow-lg sm:p-4"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(220px,1.6fr)_repeat(3,minmax(0,1fr))]">
          <label className="relative sm:col-span-2 lg:col-span-1">
            <span className="sr-only">Search news</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search news..."
              className="h-11 w-full rounded-lg border border-input bg-background pr-3 pl-10 text-sm text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          <label className="sr-only" htmlFor="news-year">
            Filter by year
          </label>
          <select
            id="news-year"
            value={year}
            onChange={(event) => {
              setYear(event.target.value);
              setPage(1);
            }}
            className="h-11 w-full rounded-lg border border-input bg-background px-4 text-sm text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="all">All years</option>
            {years.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <label className="sr-only" htmlFor="news-date">
            Filter by date
          </label>
          <input
            id="news-date"
            type="date"
            value={date}
            onChange={(event) => {
              setDate(event.target.value);
              setPage(1);
            }}
            aria-label="Filter by date"
            className="h-11 w-full rounded-lg border border-input bg-background px-4 text-sm text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
          />
          <label className="sr-only" htmlFor="news-sort">
            Sort by date
          </label>
          <select
            id="news-sort"
            value={sort}
            onChange={(event) => {
              setSort(event.target.value as "latest" | "oldest");
              setPage(1);
            }}
            className="h-11 w-full rounded-lg border border-input bg-background px-4 text-sm text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="latest">Latest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>

        <div className="mt-3 flex items-center gap-2 border-t border-border/70 pt-3 text-sm text-muted-foreground">
          <ListFilter aria-hidden="true" className="size-4" />
          <span>
            <strong className="font-semibold text-foreground">
              {filteredArticles.length}
            </strong>{" "}
            {filteredArticles.length === 1 ? "article" : "articles"} found
          </span>
        </div>
      </div>

      {visibleArticles.length === 0 ? (
        <Message>No news matches the selected filters.</Message>
      ) : (
        <section aria-label="Latest news">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-b border-border pb-3">
            <h2 className="flex items-center gap-2.5 font-heading text-lg font-bold text-foreground md:text-xl">
              <span aria-hidden="true" className="h-5 w-1 rounded-full bg-accent" />
              Latest news
            </h2>
            <p className="text-sm text-muted-foreground">
              Showing {(currentPage - 1) * PAGE_SIZE + 1}–
              {(currentPage - 1) * PAGE_SIZE + visibleArticles.length} of{" "}
              {filteredArticles.length}
            </p>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((article) => (
              <Link
                key={article.id}
                href={`/news/${article.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-muted">
                  {article.coverImageUrl ? (
                    <Image
                      src={article.coverImageUrl}
                      alt={article.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-primary/35">
                      <Newspaper aria-hidden="true" className="size-10" />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="mb-2 inline-flex w-fit rounded-full bg-accent/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent">
                    {article.category ?? "News"}
                  </p>
                  <h2 className="line-clamp-2 font-heading text-lg font-semibold text-primary group-hover:text-accent">
                    {article.title}
                  </h2>
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CalendarDays aria-hidden="true" className="size-3.5" />
                    <p>
                      Published: {formatPublishedDate(getPublishedAt(article))}
                    </p>
                  </div>
                  {article.excerpt && (
                    <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-muted-foreground">
                      {article.excerpt}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {filteredArticles.length > PAGE_SIZE && (
        <nav
          aria-label="News pagination"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            onClick={() => setPage((value) => Math.max(1, value - 1))}
            disabled={currentPage === 1}
            aria-label="Previous page"
            className="flex size-9 items-center justify-center rounded-lg border border-primary/20 text-primary transition-colors hover:bg-primary/10 disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft className="size-4" />
          </button>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setPage(pageNumber)}
                aria-current={currentPage === pageNumber ? "page" : undefined}
                className={`flex size-9 items-center justify-center rounded-lg border text-sm transition-colors ${currentPage === pageNumber ? "border-primary bg-primary text-primary-foreground" : "border-primary/20 text-primary hover:bg-primary/10"}`}
              >
                {pageNumber}
              </button>
            ),
          )}
          <button
            type="button"
            onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
            disabled={currentPage === totalPages}
            aria-label="Next page"
            className="flex size-9 items-center justify-center rounded-lg border border-primary/20 text-primary transition-colors hover:bg-primary/10 disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronRight className="size-4" />
          </button>
        </nav>
      )}
    </div>
  );
}

function Message({ children }: { children: string }) {
  return (
    <p className="rounded-2xl border border-dashed border-border bg-card p-10 text-center text-muted-foreground">
      {children}
    </p>
  );
}
