"use client";

import { useSearchParams } from "next/navigation";
import { ArrowDownUp, LayoutGrid, List, Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { historySections, projects } from "@/lib/projects";
import { ProjectCard } from "./project-card";
import { MotionToggle } from "./history-particle-field";

function unique(values: string[]) {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

const filters = [
  { key: "stack", name: "Technology", options: unique(projects.flatMap((item) => item.techStack)) },
  { key: "use", name: "Use case", options: unique(projects.flatMap((item) => item.useCases)) },
  { key: "era", name: "Era", options: unique(projects.map((item) => item.timeline)) },
  { key: "demo", name: "Demo", options: ["Has demo", "No demo"] },
];

export function ProjectExplorer() {
  const params = useSearchParams();
  const count = filters.filter((filter) => params.get(filter.key)).length;
  const [expanded, setExpanded] = useState(count > 0);
  const search = params.get("q") ?? "";
  const terms = search.trim().toLowerCase().split(/\s+/);
  const oldest = params.get("order") === "oldest";
  const compact = params.get("view") === "list";
  const stack = params.get("stack");
  const useCase = params.get("use");
  const era = params.get("era");
  const demo = params.get("demo");

  // Update the URL without adding a history entry for every keystroke.
  function update(key?: string, value?: string) {
    const query = new URLSearchParams(key ? window.location.search : "");
    if (!key && compact) query.set("view", "list");
    if (key && value) query.set(key, value);
    else if (key) query.delete(key);
    window.history.replaceState(null, "", query.size ? `?${query}` : window.location.pathname);
  }

  const results = projects.filter((item) => {
    const text = [item.name, item.description, item.timeline, ...item.techStack, ...item.useCases]
      .join(" ")
      .toLowerCase();
    return (
      terms.every((term) => text.includes(term)) &&
      (!stack || item.techStack.includes(stack)) &&
      (!useCase || item.useCases.includes(useCase)) &&
      (!era || item.timeline === era) &&
      (!demo || item.hasDemo === (demo === "Has demo"))
    );
  });
  const groups = oldest ? [...historySections].reverse() : historySections;

  return (
    <div className="explorer">
      <div className="tools">
        <label className="search-box">
          <Search aria-hidden="true" size={20} />
          <input
            type="search"
            placeholder="Search projects, tools, and topics"
            aria-label="Search projects"
            value={search}
            onChange={(event) => update("q", event.target.value)}
          />
        </label>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="filters"
          onClick={() => setExpanded(!expanded)}
        >
          <SlidersHorizontal size={17} /> Filters {count > 0 && `(${count})`}
        </button>
        <button type="button" onClick={() => update("order", oldest ? "" : "oldest")}>
          <ArrowDownUp size={17} /> {oldest ? "Oldest first" : "Newest first"}
        </button>
      </div>
      <div id="filters" hidden={!expanded}>
        {filters.map(({ key, name, options }) => (
          <label key={key}>
            {name}
            <select
              value={params.get(key) ?? ""}
              onChange={(event) => update(key, event.target.value)}
            >
              <option value="">All</option>
              {options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div className="result-summary">
        <div className="result-count">
          <p role="status">
            {results.length} of {projects.length} projects
          </p>
          {(search || count > 0 || oldest) && (
            <button type="button" onClick={() => update()}>
              Reset all
            </button>
          )}
        </div>
        <div className="gallery-options">
          <MotionToggle />
          <div className="view-controls" role="group" aria-label="Project layout">
            <button
              type="button"
              aria-label="Grid view"
              title="Grid view"
              aria-pressed={!compact}
              onClick={() => update("view", "")}
            >
              <LayoutGrid size={18} />
            </button>
            <button
              type="button"
              aria-label="List view"
              title="List view"
              aria-pressed={compact}
              onClick={() => update("view", "list")}
            >
              <List size={20} />
            </button>
          </div>
        </div>
      </div>
      {!results.length && (
        <h3 className="no-results">No matches. Try a different search or reset the filters.</h3>
      )}
      {groups.map((section) => {
        const items = results.filter((item) => item.sectionPeriod === section.period);
        if (!items.length) return null;
        return (
          <section className="archive-group" key={section.period}>
            <h2>{section.period}</h2>
            <div className={compact ? "work-list" : "work-grid"}>
              {(oldest ? items.reverse() : items).map((item) => (
                <ProjectCard key={item.slug} item={item} showDemo compact={compact} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
