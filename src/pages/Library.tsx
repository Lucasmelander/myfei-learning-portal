import { useState } from "react";
import {
  Search,
  Bookmark,
  Download,
  Play,
  Library as LibraryIcon,
} from "lucide-react";
import { resources, courses, courseOptions, getCourse } from "../data";
import { ResourceIcon, Badge, Empty } from "../components/ui";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { PortalProps } from "../types";
export default function Library(p: PortalProps) {
  const [search, setSearch] = useState(""),
    [course, setCourse] = useState("all"),
    [type, setType] = useState("All resources"),
    [saved, setSaved] = useLocalStorage<string[]>("myfei.bookmarks.v1", []);
  const filtered = p.materials.filter(
    (r) =>
      courseOptions(p.teacher).some((c) => c.id === r.course) &&
      (r.title + " " + r.description)
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (course === "all" || r.course === course) &&
      (type === "All resources" ||
        (type === "Saved" && saved.includes(r.id)) ||
        r.type === type),
  );
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="breadcrumb">Stay curious</div>
          <h1>Your learning library</h1>
          <p>
            Read, watch, discover. Everything you need to go a little further.
          </p>
        </div>
        <span className="heading-icon">
          <LibraryIcon size={27} />
        </span>
      </div>
      <div className="library-banner">
        <div>
          <span className="eyebrow">KNOWLEDGE, WITHOUT THE SEARCH</span>
          <h2>Good ideas are always within reach.</h2>
          <p>
            Course materials, recorded lessons, and resources—all in one place.
          </p>
        </div>
        <LibraryIcon size={74} />
      </div>
      <div className="tabs">
        {[
          "All resources",
          "PDF",
          "Recording",
          "Dataset",
          "Reading",
          "Saved",
        ].map((t) => (
          <button
            key={t}
            className={type === t ? "active" : ""}
            onClick={() => setType(t)}
          >
            {t === "Recording" ? "Recordings" : t}
          </button>
        ))}
      </div>
      <div className="filter-bar">
        <label className="search-field">
          <Search size={18} />
          <input
            placeholder="Find a resource, topic, or recording…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <select
          aria-label="Library course filter"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >
          <option value="all">All courses</option>
          {courseOptions(p.teacher).map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
      </div>
      <div className="resource-grid">
        {filtered.map((r) => (
          <article className="resource-card panel" key={r.id}>
            <div className="resource-top">
              <ResourceIcon type={r.type} />
              <button
                className={`icon-button ${saved.includes(r.id) ? "bookmarked" : ""}`}
                aria-label={`${saved.includes(r.id) ? "Remove bookmark" : "Bookmark"} ${r.title}`}
                onClick={() =>
                  setSaved((prev) =>
                    prev.includes(r.id)
                      ? prev.filter((id) => id !== r.id)
                      : [...prev, r.id],
                  )
                }
              >
                <Bookmark
                  size={18}
                  fill={saved.includes(r.id) ? "currentColor" : "none"}
                />
              </button>
            </div>
            <span className="eyebrow">{getCourse(r.course).title}</span>
            <h3>{r.title}</h3>
            <p>{r.description}</p>
            <div className="resource-bottom">
              <span>
                {r.type} · {r.size}
              </span>
              <button
                className="text-button"
                onClick={() => p.openResource(r.id)}
              >
                {r.type === "Recording" ? (
                  <>
                    <Play size={14} />
                    Watch lesson
                  </>
                ) : (
                  <>
                    Open resource
                    <Download size={14} />
                  </>
                )}
              </button>
            </div>
            {r.type === "Recording" && (
              <Badge tone="blue">AI transcript available · Demo</Badge>
            )}
          </article>
        ))}
      </div>
      {!filtered.length && (
        <Empty
          title="Nothing here just yet"
          description="Try another filter or save a resource to come back to it."
        />
      )}
    </>
  );
}
