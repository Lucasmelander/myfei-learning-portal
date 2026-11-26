import { useState } from "react";
import { Search, Plus, ArrowUpRight, FileCheck2, Clock3 } from "lucide-react";
import { courses, courseOptions, getCourse, formatDate } from "../data";
import { Badge, Empty, Progress } from "../components/ui";
import type { PortalProps } from "../types";
export default function Assignments(p: PortalProps) {
  const [status, setStatus] = useState("All"),
    [course, setCourse] = useState("all"),
    [search, setSearch] = useState("");
  const filtered = p.assignments.filter(
    (a) =>
      (course === "all" || a.course === course) &&
      (status === "All" || a.status === status) &&
      a.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="breadcrumb">One place. Every deadline.</div>
          <h1>Assignments</h1>
          <p>
            {p.teacher
              ? "Create assignments, follow submissions, and share useful feedback."
              : "Know what’s next, what’s submitted, and how you’re doing."}
          </p>
        </div>
        {p.teacher && (
          <button className="primary-button" onClick={p.openNewAssignment}>
            <Plus size={18} />
            Create assignment
          </button>
        )}
      </div>
      <div className="summary-strip">
        <div>
          <span className="stat-icon orange">
            <Clock3 size={21} />
          </span>
          <div>
            <strong>
              {p.assignments.filter((a) => a.status === "To do").length}
            </strong>
            <span>Upcoming assignments</span>
          </div>
        </div>
        <div>
          <span className="stat-icon blue">
            <FileCheck2 size={21} />
          </span>
          <div>
            <strong>
              {p.assignments.filter((a) => a.status === "Submitted").length}
            </strong>
            <span>Awaiting feedback</span>
          </div>
        </div>
        <div>
          <span className="stat-icon green">
            <FileCheck2 size={21} />
          </span>
          <div>
            <strong>
              {p.assignments.filter((a) => a.status === "Graded").length}
            </strong>
            <span>Graded assignments</span>
          </div>
        </div>
      </div>
      <div className="tabs">
        {["All", "To do", "Submitted", "Graded"].map((s) => (
          <button
            key={s}
            className={s === status ? "active" : ""}
            onClick={() => setStatus(s)}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="filter-bar">
        <label className="search-field">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assignments…"
          />
        </label>
        <select
          aria-label="Filter assignments by course"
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
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Assignment</th>
              <th>Due date</th>
              <th>{p.teacher ? "Submissions" : "Expected feedback"}</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {filtered.map((a) => (
              <tr
                key={a.id}
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && p.openAssignment(a)}
                onClick={() => p.openAssignment(a)}
              >
                <td>
                  <div className="assignment-cell">
                    <span className={`small-file ${getCourse(a.course).color}`}>
                      <FileCheck2 size={20} />
                    </span>
                    <div>
                      <strong>{a.title}</strong>
                      <small>{getCourse(a.course).title}</small>
                    </div>
                  </div>
                </td>
                <td>{formatDate(a.due)}</td>
                <td>
                  {p.teacher ? (
                    <>
                      <span>
                        {a.submitted} of {getCourse(a.course).students} students
                      </span>
                      <Progress
                        value={
                          (a.submitted / getCourse(a.course).students) * 100
                        }
                      />
                    </>
                  ) : (
                    formatDate(a.feedbackDate)
                  )}
                </td>
                <td>
                  <Badge
                    tone={
                      a.status === "Graded"
                        ? "green"
                        : a.status === "Submitted"
                          ? "blue"
                          : "orange"
                    }
                  >
                    {a.status === "Graded" ? `Graded · ${a.grade}` : a.status}
                  </Badge>
                </td>
                <td>
                  <ArrowUpRight size={18} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length && (
          <Empty
            title="You’re all clear"
            description="No assignments match these filters."
          />
        )}
      </div>
    </>
  );
}
