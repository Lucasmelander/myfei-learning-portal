import {
  getModules,
  studentProgress,
  studentAttendance,
  attendancePercent,
} from "../academic";
import { useState } from "react";
import { Award, CheckCheck, TrendingUp, ArrowUpRight } from "lucide-react";
import { courses, getCourse, formatDate } from "../data";
import { Badge, Progress } from "../components/ui";
import type { PortalProps } from "../types";
export default function Grades(p: PortalProps) {
  const [filter, setFilter] = useState("all");
  const items = p.assignments.filter(
    (a) => filter === "all" || a.course === filter,
  );
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="breadcrumb">See how far you’ve come</div>
          <h1>{p.teacher ? "Gradebook" : "Grades & progress"}</h1>
          <p>
            {p.teacher
              ? "Every student deserves feedback that moves them forward."
              : "Every step counts. Here’s a picture of your progress."}
          </p>
        </div>
        <span className="heading-icon">
          <Award size={28} />
        </span>
      </div>
      <div className="summary-strip">
        <div>
          <span className="stat-icon green">
            <Award size={21} />
          </span>
          <div>
            <strong>{p.teacher ? "122" : "A"}</strong>
            <span>
              {p.teacher ? "Enrolled students" : "Latest assignment grade"}
            </span>
          </div>
        </div>
        <div>
          <span className="stat-icon blue">
            <TrendingUp size={21} />
          </span>
          <div>
            <strong>{studentProgress}%</strong>
            <span>Academic progress</span>
          </div>
        </div>
        <div>
          <span className="stat-icon orange">
            <CheckCheck size={21} />
          </span>
          <div>
            <strong>
              {attendancePercent(
                studentAttendance.attended,
                studentAttendance.sessions,
              )}
              %
            </strong>
            <span>Overall attendance</span>
          </div>
        </div>
      </div>
      <div className="progress-layout">
        <section className="panel progress-panel">
          <div className="panel-heading">
            <h2>Course progress</h2>
            <span className="muted">Autumn 2026</span>
          </div>
          {courses.map((c) => (
            <div className="course-progress-row" key={c.id}>
              <div>
                <button onClick={() => p.openCourse(c.id)}>{c.title}</button>
                <span>{c.progress}%</span>
              </div>
              <Progress value={c.progress} />
              <small>
                {c.progress === 100
                  ? "Course complete — well done!"
                  : `${getModules(c.id).filter((m) => m.progress === 100).length} of ${getModules(c.id).length} modules completed`}
              </small>
            </div>
          ))}
        </section>
        <section className="panel progress-panel">
          <div className="panel-heading">
            <h2>Showing up matters</h2>
            <Badge tone="green">On track</Badge>
          </div>
          <div className="attendance-ring">
            <svg viewBox="0 0 160 160">
              <circle
                cx="80"
                cy="80"
                r="65"
                fill="none"
                stroke="#edf1e8"
                strokeWidth="11"
              />
              <circle
                cx="80"
                cy="80"
                r="65"
                fill="none"
                stroke="#7d9b67"
                strokeWidth="11"
                strokeDasharray="376 409"
                strokeLinecap="round"
                transform="rotate(-90 80 80)"
              />
            </svg>
            <div>
              <strong>
                {attendancePercent(
                  studentAttendance.attended,
                  studentAttendance.sessions,
                )}
                %
              </strong>
              <span>Attendance</span>
            </div>
          </div>
          <p className="attendance-caption">
            {studentAttendance.attended} of {studentAttendance.sessions}{" "}
            sessions attended
            <br />
            <span>You’re building a great learning habit.</span>
          </p>
          <div className="attendance-details">
            <span>
              Attended <strong>{studentAttendance.attended}</strong>
            </span>
            <span>
              Excused <strong>2</strong>
            </span>
            <span>
              Missed{" "}
              <strong>
                {studentAttendance.sessions - studentAttendance.attended - 2}
              </strong>
            </span>
          </div>
        </section>
      </div>
      <div className="section-heading">
        <div>
          <h2>
            {p.teacher ? "Assignments to review" : "Assignments & feedback"}
          </h2>
          <p>Clear expectations. Constructive conversations.</p>
        </div>
        <select
          aria-label="Grade course filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All courses</option>
          {courses.map((c) => (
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
              <th>Course</th>
              <th>{p.teacher ? "Submissions" : "Feedback date"}</th>
              <th>Grade / status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {items.map((a) => (
              <tr
                key={a.id}
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && p.openAssignment(a)}
                onClick={() => p.openAssignment(a)}
              >
                <td>
                  <strong>{a.title}</strong>
                </td>
                <td>{getCourse(a.course).title}</td>
                <td>
                  {p.teacher
                    ? `${a.submitted} / ${getCourse(a.course).students}`
                    : formatDate(a.feedbackDate)}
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
                    {a.grade || a.status}
                  </Badge>
                </td>
                <td>
                  <ArrowUpRight size={17} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
