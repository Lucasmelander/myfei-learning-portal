import { useState } from "react";
import { Search, LayoutGrid, List, BookOpen } from "lucide-react";
import { courses, courseOptions } from "../data";
import { CourseCard, Empty } from "../components/ui";
import type { PortalProps } from "../types";
export default function Courses(p: PortalProps) {
  const [search, setSearch] = useState(""),
    [category, setCategory] = useState("All subjects"),
    [status, setStatus] = useState("Active"),
    [view, setView] = useState("grid");
  const filtered = courseOptions(p.teacher).filter(
    (c) =>
      c.status === status &&
      (category === "All subjects" || c.category === category) &&
      (c.title + " " + c.teacher + " " + c.code)
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="breadcrumb">A space for every ambition</div>
          <h1>My courses</h1>
          <p>
            {p.teacher
              ? "Inspire progress. Manage your teaching in one place."
              : "Find your focus. Pick up where you left off."}
          </p>
        </div>
        <span className="heading-icon">
          <BookOpen size={27} />
        </span>
      </div>
      <div className="tabs">
        <button
          className={status === "Active" ? "active" : ""}
          onClick={() => setStatus("Active")}
        >
          Active courses{" "}
          <span>
            {
              courseOptions(p.teacher).filter((c) => c.status === "Active")
                .length
            }
          </span>
        </button>
        <button
          className={status === "Completed" ? "active" : ""}
          onClick={() => setStatus("Completed")}
        >
          Completed{" "}
          <span>
            {
              courseOptions(p.teacher).filter((c) => c.status === "Completed")
                .length
            }
          </span>
        </button>
      </div>
      <div className="filter-bar">
        <label className="search-field">
          <Search size={18} />
          <input
            placeholder="Search courses, teachers, or course codes…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <select
          aria-label="Filter courses by subject"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {[
            "All subjects",
            ...new Set(courseOptions(p.teacher).map((c) => c.category)),
          ].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <div className="view-toggle">
          <button
            className={view === "grid" ? "active" : ""}
            onClick={() => setView("grid")}
            aria-label="Grid view"
          >
            <LayoutGrid size={18} />
          </button>
          <button
            className={view === "list" ? "active" : ""}
            onClick={() => setView("list")}
            aria-label="List view"
          >
            <List size={18} />
          </button>
        </div>
      </div>
      <div className="results-meta">
        {filtered.length} {status.toLowerCase()} course
        {filtered.length !== 1 ? "s" : ""}
        <span>Autumn semester · 2026</span>
      </div>
      <div className={`course-catalog ${view === "list" ? "list-view" : ""}`}>
        {filtered.map((c) => (
          <CourseCard
            course={c}
            key={c.id}
            onOpen={() => p.openCourse(c.id)}
            teacher={p.teacher}
          />
        ))}
      </div>
      {!filtered.length && (
        <Empty
          title="No courses found"
          description="Try another search or choose a different subject."
        />
      )}
    </>
  );
}
