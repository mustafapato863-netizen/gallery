"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import type { GalleryCategory, GallerySort, GalleryStatus } from "@/lib/project-utils";

type ProjectToolbarProps = {
  query: string;
  category: GalleryCategory;
  status: GalleryStatus;
  sort: GallerySort;
  resultCount: number;
  totalCount: number;
  onQuery: (query: string) => void;
  onCategory: (category: GalleryCategory) => void;
  onStatus: (status: GalleryStatus) => void;
  onSort: (sort: GallerySort) => void;
  onReset: () => void;
};

const categories: { label: string; value: GalleryCategory }[] = [
  { label: "All", value: "all" },
  { label: "Work", value: "work" },
  { label: "Personal", value: "personal" },
  { label: "Experiments", value: "experiment" },
];

export function ProjectToolbar({
  query,
  category,
  status,
  sort,
  resultCount,
  totalCount,
  onQuery,
  onCategory,
  onStatus,
  onSort,
  onReset,
}: ProjectToolbarProps) {
  const [openMenu, setOpenMenu] = useState<"status" | "sort" | null>(null);
  const toolbarRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const hasFilters = Boolean(query.trim()) || category !== "all" || status !== "all";

  useEffect(() => {
    function closeOnOutsideClick(event: MouseEvent) {
      if (toolbarRef.current && !toolbarRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }

    function handleGlobalKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", closeOnOutsideClick);
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      window.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, []);

  const statusOptions: { label: string; value: GalleryStatus }[] = [
    { label: "All statuses", value: "all" },
    { label: "Live", value: "live" },
    { label: "In Progress", value: "in-progress" },
    { label: "Paused", value: "paused" },
    { label: "Completed", value: "archived" },
  ];

  const sortOptions: { label: string; value: GallerySort }[] = [
    { label: "Latest", value: "latest" },
    { label: "Title", value: "title" },
    { label: "Status", value: "status" },
  ];

  const statusLabel = statusOptions.find((option) => option.value === status)?.label ?? "All statuses";
  const sortLabel = sortOptions.find((option) => option.value === sort)?.label ?? "Latest";

  return (
    <section className="project-toolbar" aria-label="Project discovery controls" ref={toolbarRef}>
      <div className="search-field">
        <Search size={19} aria-hidden="true" />
        <label htmlFor="project-search" className="sr-only">
          Search projects
        </label>
        <input
          ref={searchInputRef}
          id="project-search"
          type="search"
          value={query}
          placeholder="Search projects... (⌘K)"
          onChange={(event) => onQuery(event.target.value)}
        />
        {query ? (
          <button type="button" className="search-clear icon-button" aria-label="Clear project search" onClick={() => onQuery("")}>
            <X size={15} aria-hidden="true" />
          </button>
        ) : (
          <span className="kbd-badge" aria-hidden="true">⌘K</span>
        )}
      </div>

      <div className="category-tabs" role="group" aria-label="Project category">
        {categories.map((item) => (
          <button
            type="button"
            key={item.value}
            className={`category-tab ${category === item.value ? "is-active" : ""}`}
            aria-pressed={category === item.value}
            onClick={() => onCategory(item.value)}
          >
            {category === item.value ? <Check size={14} aria-hidden="true" /> : null}
            {item.label}
          </button>
        ))}
      </div>

      <div className="toolbar-selects">
        <div className="custom-select">
          <button
            type="button"
            className="select-control custom-select-trigger"
            aria-haspopup="listbox"
            aria-expanded={openMenu === "status"}
            onClick={() => setOpenMenu((current) => current === "status" ? null : "status")}
          >
            <SlidersHorizontal size={15} aria-hidden="true" />
            <span>{statusLabel}</span>
            <ChevronDown size={15} aria-hidden="true" />
          </button>
          {openMenu === "status" ? (
            <div className="custom-select-menu" role="listbox" aria-label="Filter by status">
              {statusOptions.map((option) => (
                <button
                  type="button"
                  role="option"
                  aria-selected={status === option.value}
                  className={`custom-select-option ${status === option.value ? "is-selected" : ""}`}
                  key={option.value}
                  onClick={() => { onStatus(option.value); setOpenMenu(null); }}
                >
                  <span>{option.label}</span>
                  {status === option.value ? <Check size={15} aria-hidden="true" /> : null}
                </button>
              ))}
            </div>
          ) : null}
        </div>
        <div className="custom-select sort-custom-select">
          <button
            type="button"
            className="select-control sort-control custom-select-trigger"
            aria-haspopup="listbox"
            aria-expanded={openMenu === "sort"}
            onClick={() => setOpenMenu((current) => current === "sort" ? null : "sort")}
          >
            <span>Sort by:</span>
            <strong>{sortLabel}</strong>
            <ChevronDown size={15} aria-hidden="true" />
          </button>
          {openMenu === "sort" ? (
            <div className="custom-select-menu sort-menu" role="listbox" aria-label="Sort projects">
              {sortOptions.map((option) => (
                <button
                  type="button"
                  role="option"
                  aria-selected={sort === option.value}
                  className={`custom-select-option ${sort === option.value ? "is-selected" : ""}`}
                  key={option.value}
                  onClick={() => { onSort(option.value); setOpenMenu(null); }}
                >
                  <span>{option.label}</span>
                  {sort === option.value ? <Check size={15} aria-hidden="true" /> : null}
                </button>
              ))}
            </div>
          ) : null}
        </div>
        {hasFilters ? (
          <button type="button" className="reset-button" onClick={onReset}>
            <RotateCcw size={14} aria-hidden="true" />
            Reset
          </button>
        ) : null}
      </div>

      <p className="toolbar-result-count" aria-live="polite">
        Showing <strong>{resultCount}</strong> of {totalCount} projects
      </p>

      {hasFilters ? (
        <div className="active-filter-pills" style={{ width: "100%" }}>
          <span className="active-filter-pills-label">Active Filters:</span>
          {category !== "all" ? (
            <button type="button" className="filter-pill" onClick={() => onCategory("all")}>
              <span>Category: {category}</span>
              <span className="filter-pill-remove"><X size={10} /></span>
            </button>
          ) : null}
          {status !== "all" ? (
            <button type="button" className="filter-pill" onClick={() => onStatus("all")}>
              <span>Status: {status}</span>
              <span className="filter-pill-remove"><X size={10} /></span>
            </button>
          ) : null}
          {query.trim() ? (
            <button type="button" className="filter-pill" onClick={() => onQuery("")}>
              <span>Query: &ldquo;{query}&rdquo;</span>
              <span className="filter-pill-remove"><X size={10} /></span>
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
