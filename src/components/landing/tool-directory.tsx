"use client";

import { useMemo, useState, type RefObject } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import {
  LANDING_CATEGORIES,
  LANDING_TOOLS,
  searchLandingTools,
  type LandingToolCategoryId,
} from "@/config/landing-tools";
import { LandingToolCard } from "./landing-tool-card";
import { Reveal, RevealGroup, RevealItem, StaggerGrid } from "./reveal";
import { cn } from "@/lib/utils";

const FILTER_OPTIONS: { id: LandingToolCategoryId | "all"; label: string }[] = [
  { id: "all", label: "All" },
  ...LANDING_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
];

interface ToolDirectoryProps {
  query: string;
  onQueryChange: (value: string) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
}

function CategorySection({
  cat,
  tools,
}: {
  cat: (typeof LANDING_CATEGORIES)[0];
  tools: typeof LANDING_TOOLS;
}) {
  return (
    <div id={cat.id} className="scroll-mt-28">
      <RevealGroup>
        <RevealItem index={0}>
          <p className="kp-label text-[var(--kp-accent)] mb-2">{cat.label}</p>
        </RevealItem>
        <RevealItem index={1}>
          <h3 className="text-xl font-semibold tracking-tight text-[var(--kp-text)] mb-1.5">
            {cat.heading}
          </h3>
        </RevealItem>
        <RevealItem index={2}>
          <p className="text-sm text-[var(--kp-text-muted)] mb-6 max-w-2xl">{cat.description}</p>
        </RevealItem>
      </RevealGroup>
      <StaggerGrid staggerMs={35} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {tools.map((tool) => (
          <LandingToolCard key={tool.id} tool={tool} />
        ))}
      </StaggerGrid>
    </div>
  );
}

export function ToolDirectory({ query, onQueryChange, searchInputRef }: ToolDirectoryProps) {
  const [categoryFilter, setCategoryFilter] = useState<LandingToolCategoryId | "all">("all");

  const filteredTools = useMemo(
    () => searchLandingTools(query, categoryFilter),
    [query, categoryFilter]
  );

  const groupedResults = useMemo(() => {
    if (categoryFilter !== "all" || query) return null;
    return LANDING_CATEGORIES.map((cat) => ({
      ...cat,
      tools: LANDING_TOOLS.filter((t) => t.category === cat.id),
    })).filter((cat) => cat.tools.length > 0);
  }, [categoryFilter, query]);

  const resultCount = filteredTools.length;
  const isFiltering = Boolean(query) || categoryFilter !== "all";


  return (
    <section id="tools" className="py-20 sm:py-24 bg-[var(--kp-surface)] relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--kp-border)] to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal blur>
          <div className="mb-10 max-w-3xl text-left">
            <h2 className="kp-heading text-[var(--kp-text)] mb-3">
              Everything you need to work with PDFs
            </h2>
            <p className="kp-body-lg">
              One simple toolbox for documents, pages, images, security, and more.
            </p>
          </div>
        </Reveal>

        <div className="mb-6 w-full max-w-3xl">
          <div className="flex items-center gap-3 rounded-xl border border-[var(--kp-border)] bg-[var(--kp-bg)] px-4 py-3 shadow-[var(--kp-shadow-sm)] transition-colors focus-within:border-[var(--kp-accent)] focus-within:ring-2 focus-within:ring-[var(--kp-accent)]/15">
            <Search
              className="h-5 w-5 shrink-0 text-[var(--kp-text-muted)]"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.currentTarget.value)}
              placeholder="What do you want to do with your PDF?"
              aria-label="Search featured PDF tools"
              className="min-w-0 flex-1 bg-transparent text-sm text-[var(--kp-text)] outline-none placeholder:text-[var(--kp-text-muted)] sm:text-base"
            />
            {query && (
              <button
                type="button"
                onClick={() => onQueryChange("")}
                aria-label="Clear search"
                className="rounded-md p-1 text-[var(--kp-text-muted)] hover:bg-[var(--kp-surface)] hover:text-[var(--kp-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--kp-accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="sticky top-16 z-40 -mx-4 mb-10 bg-[var(--kp-surface)]/95 px-4 py-4 backdrop-blur-md sm:mx-0 sm:px-0">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="shrink-0 text-sm text-[var(--kp-text-muted)] tabular-nums">
              {isFiltering ? (
                <>
                  <span className="font-medium text-[var(--kp-text)]">{resultCount}</span>{" "}
                  {resultCount === 1 ? "tool found" : "tools found"}
                </>
              ) : (
                <>
                  <span className="font-medium text-[var(--kp-text)]">{LANDING_TOOLS.length}</span>{" "}
                  featured tools
                </>
              )}
            </p>
            <Link
              href="/tools"
              className="text-sm font-semibold text-[var(--kp-accent)] hover:underline"
            >
              View all tools →
            </Link>
          </div>

          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCategoryFilter(opt.id)}
                aria-pressed={categoryFilter === opt.id}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--kp-accent)]",
                  categoryFilter === opt.id
                    ? "border-[var(--kp-accent)] bg-[var(--kp-accent-soft)] text-[var(--kp-accent)] shadow-[var(--kp-shadow-xs)]"
                    : "border-[var(--kp-border)] text-[var(--kp-text-muted)] hover:border-[var(--kp-border-hover)] hover:text-[var(--kp-text)]"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {groupedResults ? (
          <div className="space-y-16 sm:space-y-20">
            {groupedResults.map((cat) => (
              <CategorySection key={cat.id} cat={cat} tools={cat.tools} />
            ))}
          </div>
        ) : filteredTools.length > 0 ? (
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {filteredTools.map((tool) => (
              <LandingToolCard key={tool.id} tool={tool} />
            ))}
          </StaggerGrid>
        ) : (
          <Reveal>
            <div className="text-center py-20 px-4">
              <p className="text-[var(--kp-text-muted)] mb-1">No tools match your search.</p>
              <p className="text-sm text-[var(--kp-text-muted)] mb-4">
                Try a different keyword or category.
              </p>
              <button
                type="button"
                onClick={() => {
                  onQueryChange("");
                  setCategoryFilter("all");
                }}
                className="text-sm font-medium text-[var(--kp-accent)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--kp-accent)] rounded px-2 py-1"
              >
                Clear filters
              </button>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
