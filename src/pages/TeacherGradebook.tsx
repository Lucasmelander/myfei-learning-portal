import { useState } from "react";
import {
  Search,
  FileCheck2,
  Users,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";
import { Avatar, Badge, Progress } from "../components/ui";
import { teacherCourses, getCourse, formatDate } from "../data";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { PortalProps } from "../types";
export default function TeacherGradebook(p: PortalProps) {
  const [course, setCourse] = useState("all"),
    [search, setSearch] = useState("");
  const [evaluations] = useLocalStorage<
    Record<string, { grade: string; feedback: string }>
  >("myfei.evaluations.v1", {});
  const filtered = p.assignments.filter(
    (a) =>
      (course === "all" || a.course === course) &&
      a.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="breadcrumb">TEACHING WORKSPACE / ASSESSMENT</div>
          <h1>Gradebook</h1>
          <p>
            A clear picture of submissions, assessment, and student progress.
          </p>
        </div>
        <span className="heading-icon">
          <GraduationCap size={28} />
        </span>
      </div>
      <div className="teacher-stat-grid">
        <div className="teacher-stat panel">
          <div>
            <Users size={20} />
            <span>Enrolled students</span>
          </div>
          <strong>{teacherCourses.reduce((n, c) => n + c.students, 0)}</strong>
          <p>Across your teaching portfolio</p>
        </div>
        <div className="teacher-stat panel">
          <div>
            <FileCheck2 size={20} />
            <span>Submissions received</span>
          </div>
          <strong>{p.assignments.reduce((n, a) => n + a.submitted, 0)}</strong>
          <p>All current assignments</p>
        </div>
        <div className="teacher-stat panel">
          <div>
            <GraduationCap size={20} />
            <span>Reviews saved</span>
          </div>
          <strong>{Object.keys(evaluations).length}</strong>
          <p>Local student assessments</p>
        </div>
        <div className="teacher-stat panel">
          <div>
            <FileCheck2 size={20} />
            <span>Assignments open</span>
          </div>
          <strong>{p.assignments.length}</strong>
          <p>View each course for student detail</p>
        </div>
      </div>
      <div className="filter-bar">
        <label className="search-field">
          <Search size={18} />
          <input
            placeholder="Search assignments…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          aria-label="Gradebook course filter"
        >
          <option value="all">All teaching courses</option>
          {teacherCourses.map((c) => (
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
              <th>Assessment</th>
              <th>Received</th>
              <th>Feedback planned</th>
              <th>Reviews saved</th>
              <th>Review</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((a) => (
              <tr key={a.id}>
                <td>
                  <strong>{a.title}</strong>
                  <small>{getCourse(a.course).title}</small>
                </td>
                <td>
                  {a.submitted} / {getCourse(a.course).students}
                  <Progress
                    value={(a.submitted / getCourse(a.course).students) * 100}
                  />
                </td>
                <td>{formatDate(a.feedbackDate)}</td>
                <td>
                  <Badge tone="blue">
                    {
                      Object.keys(evaluations).filter((k) =>
                        k.startsWith(a.id + ":"),
                      ).length
                    }{" "}
                    assessed
                  </Badge>
                </td>
                <td>
                  <button
                    className="secondary-button"
                    onClick={() => p.openAssignment(a)}
                  >
                    Grade submission
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length && (
          <div className="empty">
            <h3>No matching assessments</h3>
            <p>Try another search or course filter.</p>
          </div>
        )}
      </div>
      <div className="section-heading spaced-section">
        <div>
          <h2>Student progress by course</h2>
          <p>
            Open a course to view its full submission inbox and attendance
            roster.
          </p>
        </div>
      </div>
      <div className="group-grid">
        {teacherCourses
          .filter((c) => course === "all" || c.id === course)
          .map((c) => (
            <button
              className="panel gradebook-course"
              onClick={() => p.openCourse(c.id)}
              key={c.id}
            >
              <span className="stat-icon blue">
                <Users size={22} />
              </span>
              <div>
                <h3>{c.title}</h3>
                <p>
                  {c.students} enrolled ·{" "}
                  {p.assignments.filter((a) => a.course === c.id).length}{" "}
                  assessments
                </p>
              </div>
              <ArrowUpRight size={18} />
            </button>
          ))}
      </div>
    </>
  );
}
