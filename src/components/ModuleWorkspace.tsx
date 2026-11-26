import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  FileCheck2,
  FileText,
  GraduationCap,
  MessagesSquare,
  Upload,
  Users,
} from "lucide-react";
import { Badge, Progress, Avatar, ResourceIcon } from "./ui";
import {
  getModules,
  assignmentModule,
  resourceModule,
  moduleAttendance,
  attendancePercent,
} from "../academic";
import { formatDate } from "../data";
import type { PortalProps } from "../types";

export default function ModuleWorkspace(
  p: PortalProps & { initialId?: string; onSubmissions?: () => void },
) {
  const list = getModules(p.course!.id);
  const [selected, setSelected] = useState(
    p.initialId ||
      list.find((m) => m.progress > 0 && m.progress < 100)?.id ||
      list[0].id,
  );
  const module = list.find((m) => m.id === selected) || list[0];
  const tasks = p.assignments.filter(
    (a) => assignmentModule(a)?.id === module.id,
  );
  const resources = p.materials.filter(
    (r) => resourceModule(r)?.id === module.id,
  );
  const attendance = moduleAttendance(module);
  return (
    <div className="module-workspace">
      <aside className="module-navigation panel">
        <div className="module-nav-heading">
          <span className="eyebrow">{p.course!.code} · 15 ECTS</span>
          <h2>Course modules</h2>
          <p>Three connected steps in your learning.</p>
        </div>
        {list.map((m, i) => (
          <button
            key={m.id}
            className={module.id === m.id ? "selected" : ""}
            onClick={() => setSelected(m.id)}
          >
            <span className="module-index">
              {m.progress === 100 ? (
                <CheckCircle2 size={19} />
              ) : (
                String(i + 1).padStart(2, "0")
              )}
            </span>
            <div>
              <small>
                {m.code} · {m.credits} ECTS
              </small>
              <strong>{m.title}</strong>
              <Progress value={m.progress} />
              <span>
                {p.teacher
                  ? "Class learning progress"
                  : m.progress === 100
                    ? "Completed"
                    : m.progress === 0
                      ? "Upcoming"
                      : "In progress"}{" "}
                · {m.progress}%
              </span>
            </div>
          </button>
        ))}
      </aside>
      <section className="module-detail panel">
        <div className="module-detail-header">
          <Badge tone="green">
            {module.code} · {module.credits} ECTS
          </Badge>
          <Badge
            tone={
              module.progress === 100
                ? "green"
                : module.progress
                  ? "blue"
                  : "orange"
            }
          >
            {module.progress === 100
              ? "Completed"
              : module.progress
                ? "In progress"
                : "Upcoming"}
          </Badge>
        </div>
        <h2>{module.title}</h2>
        <p className="module-summary">{module.summary}</p>
        <div className="module-instructor">
          <Avatar
            initials={module.instructor
              .split(" ")
              .map((n) => n[0])
              .join("")}
          />
          <div>
            <span>Assigned module instructor</span>
            <strong>{module.instructor}</strong>
          </div>
          {!p.teacher && (
            <button
              className="text-button"
              onClick={() =>
                p.startConversation(
                  p.course!.id === "marketing"
                    ? "m2"
                    : p.course!.id === "analytics"
                      ? "teacher-analytics"
                      : p.course!.id === "leadership"
                        ? "teacher-leadership"
                        : "m1",
                )
              }
            >
              <MessagesSquare size={15} />
              Message
            </button>
          )}
        </div>
        <div className="module-metrics">
          <div>
            <BookOpen size={17} />
            <strong>{module.progress}%</strong>
            <span>{p.teacher ? "Class progress" : "Your progress"}</span>
          </div>
          <div>
            <FileCheck2 size={17} />
            <strong>{tasks.length}</strong>
            <span>Linked assignment{tasks.length !== 1 ? "s" : ""}</span>
          </div>
          <div>
            {p.teacher ? <Users size={17} /> : <GraduationCap size={17} />}
            <strong>
              {p.teacher
                ? p.course!.students
                : `${attendance.attended}/${attendance.sessions}`}
            </strong>
            <span>{p.teacher ? "Enrolled students" : "Sessions attended"}</span>
          </div>
        </div>
        <div className="module-outcomes">
          <h3>What you’ll learn</h3>
          {module.outcomes.map((outcome) => (
            <p key={outcome}>
              <CheckCircle2 size={15} />
              {outcome}
            </p>
          ))}
        </div>
        <div className="section-heading">
          <h3>Assignments & feedback</h3>
          {p.teacher && (
            <button className="text-button" onClick={p.openNewAssignment}>
              Create assignment
            </button>
          )}
        </div>
        {tasks.length ? (
          tasks.map((a) => (
            <button
              className="module-linked-item"
              key={a.id}
              onClick={() => p.openAssignment(a)}
            >
              <span className="resource-icon">
                <FileCheck2 size={20} />
              </span>
              <div>
                <h3>{a.title}</h3>
                <p>
                  Due {formatDate(a.due)} · Feedback{" "}
                  {formatDate(a.feedbackDate)}
                </p>
              </div>
              <Badge tone={a.status === "Graded" ? "green" : "blue"}>
                {p.teacher
                  ? `${a.submitted}/${p.course!.students} submitted`
                  : a.grade
                    ? `Grade ${a.grade}`
                    : a.status}
              </Badge>
            </button>
          ))
        ) : (
          <p className="module-hint">
            No assessed assignment is scheduled for this module. Continue with
            the learning outcomes and resources.
          </p>
        )}
        <div className="section-heading module-resource-heading">
          <h3>Module resources</h3>
          {p.teacher && (
            <button className="text-button" onClick={p.openUpload}>
              <Upload size={14} />
              Upload resource
            </button>
          )}
        </div>
        {resources.length ? (
          resources.map((r) => (
            <button
              key={r.id}
              className="module-linked-item"
              onClick={() => p.openResource(r.id)}
            >
              <ResourceIcon type={r.type} />
              <div>
                <h3>{r.title}</h3>
                <p>
                  {r.type} · {r.size}
                </p>
              </div>
              <span className="text-button">Open</span>
            </button>
          ))
        ) : (
          <p className="module-hint">
            Additional resources will be shared during the module session.
          </p>
        )}
        {!p.teacher && (
          <div className="module-attendance">
            <div>
              <h3>Module attendance</h3>
              <span>
                {attendance.attended} of {attendance.sessions} sessions ·{" "}
                {attendancePercent(attendance.attended, attendance.sessions)}%
              </span>
            </div>
            <Progress
              value={attendancePercent(
                attendance.attended,
                attendance.sessions,
              )}
            />
            <p>Part of your attendance record for {p.course!.title}.</p>
          </div>
        )}
        {p.teacher && (
          <button
            className="secondary-button full-width module-review-button"
            onClick={p.onSubmissions}
          >
            Open course submission inbox
          </button>
        )}
      </section>
    </div>
  );
}
