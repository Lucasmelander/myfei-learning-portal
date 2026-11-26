import ModuleWorkspace from "../components/ModuleWorkspace";
import { getModules, getEnrollment, attendancePercent } from "../academic";
import { useState } from "react";
import {
  ArrowLeft,
  Video,
  Users,
  CalendarDays,
  FileText,
  Play,
  CheckCircle2,
  Plus,
  MessagesSquare,
  Mail,
  ChevronRight,
} from "lucide-react";
import {
  CourseArt,
  Avatar,
  Badge,
  Progress,
  ResourceIcon,
} from "../components/ui";
import { resources, formatDate } from "../data";
import type { PortalProps } from "../types";
export default function CourseDetail(p: PortalProps) {
  const [tab, setTab] = useState("Overview");
  const [selectedModule, setSelectedModule] = useState<string>();
  const c = p.course!;
  const courseModules = getModules(c.id);
  const enrollment = getEnrollment(c.id);
  const attendance = enrollment
    ? attendancePercent(enrollment.attended, enrollment.sessions)
    : 0;
  const tasks = p.assignments.filter((a) => a.course === c.id);
  const material = p.materials.filter((r) => r.course === c.id);
  const courseEvents = p.events.filter((e) => e.course === c.id);
  const members = [
    "Alex Morgan",
    "Sophie Eriksson",
    "Oliver Chen",
    "Maja Svensson",
    "Noah Larsson",
    "Ella Lind",
  ];
  return (
    <>
      <button className="back-link" onClick={() => p.navigate("Courses")}>
        <ArrowLeft size={15} />
        All courses
      </button>
      <div className={`course-detail-banner ${c.color}`}>
        <div className="course-detail-copy">
          <Badge tone="green">
            {c.code} · {c.status}
          </Badge>
          <h1>{c.title}</h1>
          <p>{c.description}</p>
          <div className="course-detail-meta">
            <Avatar initials={c.initials} />
            <span>{c.teacher}</span>
            <span className="vertical-divider" />
            <Users size={15} />
            <span>{c.students} students</span>
          </div>
        </div>
        <div className="detail-art">
          <CourseArt kind={c.art} />
        </div>
      </div>
      <div className="course-quick-stats">
        <span>
          <strong>{c.progress}%</strong>Course progress
        </span>
        <span>
          <strong>{attendance}%</strong>Attendance
        </span>
        <span>
          <strong>{tasks.filter((a) => a.status === "To do").length}</strong>
          Upcoming assignments
        </span>
        <span>
          <strong>{p.events.filter((e) => e.course === c.id).length}</strong>
          Planned sessions
        </span>
        <button
          className="secondary-button"
          onClick={() =>
            p.startConversation(
              c.id === "marketing"
                ? "m2"
                : c.id === "analytics"
                  ? "teacher-analytics"
                  : c.id === "leadership"
                    ? "teacher-leadership"
                    : "m1",
            )
          }
        >
          <MessagesSquare size={16} />
          Message teacher
        </button>
      </div>
      <div className="tabs">
        {[
          "Overview",
          "Modules",
          "Assignments",
          "Materials",
          "Recordings",
          "Schedule",
          "People",
          "Progress",
        ].map((t) => (
          <button
            key={t}
            className={t === tab ? "active" : ""}
            onClick={() => setTab(t)}
          >
            {t}
            {t === "Assignments" && <span>{tasks.length}</span>}
          </button>
        ))}
      </div>
      {tab === "Overview" ? (
        <div className="detail-grid">
          <div>
            <section className="panel detail-section">
              <div className="section-heading">
                <h2>Your learning journey</h2>
                <Badge tone="green">{c.progress}% complete</Badge>
              </div>
              <p className="section-copy">
                Build your understanding, one idea at a time. Work through the
                modules and put what you learn into practice.
              </p>
              <div className="module-list">
                {courseModules.map((module, i) => (
                  <button
                    key={module.id}
                    onClick={() => {
                      setSelectedModule(module.id);
                      setTab("Modules");
                    }}
                  >
                    <span
                      className={
                        module.progress === 100
                          ? "module-check"
                          : "module-number"
                      }
                    >
                      {module.progress === 100 ? (
                        <CheckCircle2 size={20} />
                      ) : (
                        i + 1
                      )}
                    </span>
                    <div>
                      <strong>{module.title}</strong>
                      <small>
                        {module.code} · {module.credits} ECTS ·{" "}
                        {module.instructor}
                      </small>
                      <small>
                        {module.progress === 100
                          ? "Completed"
                          : module.progress
                            ? "In progress"
                            : "Upcoming"}{" "}
                        · {module.progress}% · View assignments & resources
                      </small>
                    </div>
                    <ChevronRight size={17} />
                  </button>
                ))}
              </div>
            </section>
            <section className="panel detail-section">
              <div className="section-heading">
                <h2>Latest announcements</h2>
                {p.teacher && (
                  <button className="text-button" onClick={p.openAnnouncement}>
                    <Plus size={15} />
                    Post update
                  </button>
                )}
              </div>
              {p.announcements
                .filter((a) => a.course === c.id || a.course === "all")
                .map((a) => (
                  <div className="course-announcement" key={a.id}>
                    <h3>{a.title}</h3>
                    <p>{a.text}</p>
                  </div>
                ))}
            </section>
          </div>
          <aside>
            <section className="panel detail-section enrollment-card">
              <span className="eyebrow">YOUR ENROLLMENT</span>
              <h2 className="spaced-heading">
                A place in your learning journey
              </h2>
              <Badge tone="green">
                {enrollment?.status || "Enrolled"} · Autumn 2026
              </Badge>
              <p className="section-copy">
                {enrollment?.id}
                <br />
                {courseModules.length} modules · 15 ECTS
                <br />
                Student: Alex Morgan · FEI-2026001
              </p>
              <button
                className="text-button"
                onClick={() => p.navigate("My studies")}
              >
                View all my enrollments
                <ChevronRight size={15} />
              </button>
            </section>
            <section className="panel detail-section">
              <span className="eyebrow">NEXT LECTURE</span>
              <h2 className="spaced-heading">
                {c.id === "business"
                  ? "Business models & innovation"
                  : c.title + " in practice"}
              </h2>
              <p className="section-copy">{c.next}</p>
              <div className="detail-info">
                <Video size={16} />
                Online classroom
              </div>
              <button
                className="primary-button full-width"
                onClick={() => p.joinLecture(c.id)}
              >
                <Video size={16} />
                {p.teacher ? "Open teaching room" : "Join lecture"}
              </button>
            </section>
            <section className="panel detail-section">
              <h2>Keep your momentum</h2>
              <div className="progress-big">
                <strong>{c.progress}%</strong>
                <span>Course progress</span>
              </div>
              <Progress value={c.progress} />
              <button
                className="text-button"
                onClick={() => setTab("Progress")}
              >
                View your progress
                <ChevronRight size={15} />
              </button>
            </section>
            <section className="panel detail-section">
              <h2>Your teacher</h2>
              <div className="teacher-contact">
                <Avatar initials={c.initials} large />
                <div>
                  <strong>{c.teacher}</strong>
                  <span>Course lead</span>
                </div>
              </div>
              <button
                className="secondary-button full-width"
                onClick={() =>
                  p.startConversation(
                    c.id === "marketing"
                      ? "m2"
                      : c.id === "analytics"
                        ? "teacher-analytics"
                        : c.id === "leadership"
                          ? "teacher-leadership"
                          : "m1",
                  )
                }
              >
                <MessagesSquare size={15} />
                Send a message
              </button>
            </section>
          </aside>
        </div>
      ) : tab === "Modules" ? (
        <ModuleWorkspace
          key={selectedModule || c.id}
          {...p}
          initialId={selectedModule}
        />
      ) : tab === "Assignments" ? (
        <>
          <div className="section-heading">
            <h2>Course assignments</h2>
            {p.teacher && (
              <button className="primary-button" onClick={p.openNewAssignment}>
                <Plus size={16} />
                Create assignment
              </button>
            )}
          </div>
          {tasks.map((a) => (
            <button
              className="detail-assignment panel"
              key={a.id}
              onClick={() => p.openAssignment(a)}
            >
              <span className="resource-icon">
                <FileText size={22} />
              </span>
              <div>
                <h3>{a.title}</h3>
                <p>
                  Due {formatDate(a.due)} · Expected feedback{" "}
                  {formatDate(a.feedbackDate)}
                </p>
              </div>
              <Badge tone={a.status === "Graded" ? "green" : "orange"}>
                {p.teacher
                  ? `${a.submitted} / ${c.students} submitted`
                  : a.status}
              </Badge>
              <ChevronRight size={18} />
            </button>
          ))}
          {!tasks.length && (
            <div className="empty">
              <h3>No assignments yet</h3>
              <p>Check back for the next learning activity.</p>
            </div>
          )}
        </>
      ) : tab === "Materials" || tab === "Recordings" ? (
        <>
          <div className="section-heading">
            <h2>
              {tab === "Materials"
                ? "Your course resources"
                : "Recorded lessons"}
            </h2>
            <span className="muted">Available anytime</span>
          </div>
          <div className="resource-grid">
            {material
              .filter((r) =>
                tab === "Recordings"
                  ? r.type === "Recording"
                  : r.type !== "Recording",
              )
              .map((r) => (
                <button
                  className="resource-card panel resource-clickable"
                  key={r.id}
                  onClick={() => p.openResource(r.id)}
                >
                  <ResourceIcon type={r.type} />
                  <h3>{r.title}</h3>
                  <p>{r.description}</p>
                  <div className="resource-bottom">
                    <span>
                      {r.type} · {r.size}
                    </span>
                    {r.type === "Recording" ? (
                      <Play size={17} />
                    ) : (
                      <FileText size={17} />
                    )}
                  </div>
                </button>
              ))}
          </div>
          {!material.some((r) =>
            tab === "Recordings"
              ? r.type === "Recording"
              : r.type !== "Recording",
          ) && (
            <div className="empty">
              <Video size={28} />
              <h3>Nothing published here yet</h3>
              <p>Resources will appear here when they’re available.</p>
            </div>
          )}
        </>
      ) : tab === "Schedule" ? (
        <>
          <div className="section-heading">
            <div>
              <h2>Course calendar</h2>
              <p>Planned sessions and assignment deadlines for {c.title}.</p>
            </div>
            <button
              className="secondary-button"
              onClick={() => p.navigate("Calendar")}
            >
              <CalendarDays size={15} />
              Full calendar
            </button>
          </div>
          {[
            ...courseEvents.map((e) => ({
              id: e.id,
              date: e.date,
              title: e.title,
              time: `${e.time} – ${e.end}`,
              type: e.type,
              action: () => p.joinLecture(c.id),
            })),
            ...tasks.map((a) => ({
              id: a.id,
              date: a.due,
              title: a.title,
              time: "Submit by 23:59",
              type: "Deadline",
              action: () => p.openAssignment(a),
            })),
          ]
            .sort((a, b) => a.date.localeCompare(b.date))
            .map((e) => (
              <div className="agenda-event panel" key={e.id}>
                <div className="agenda-date">
                  <strong>{Number(e.date.slice(-2))}</strong>
                  <span>{formatDate(e.date, { month: "short" })}</span>
                </div>
                <div className="agenda-description">
                  <Badge tone={e.type === "Deadline" ? "orange" : "green"}>
                    {e.type}
                  </Badge>
                  <h3>{e.title}</h3>
                  <p>
                    {formatDate(e.date, { weekday: "long" })} · {e.time}
                  </p>
                </div>
                <button className="secondary-button" onClick={e.action}>
                  {e.type === "Deadline" ? "View assignment" : "Open classroom"}
                </button>
              </div>
            ))}
        </>
      ) : tab === "People" ? (
        <section className="panel detail-section">
          <div className="section-heading">
            <h2>
              Learning together{" "}
              <span className="count">{c.students} enrolled</span>
            </h2>
            {p.teacher && (
              <button
                className="secondary-button"
                onClick={() => p.navigate("Messages")}
              >
                <Mail size={15} />
                Course communications
              </button>
            )}
          </div>
          <p className="section-copy">
            Showing a sample of the course roster in this frontend demo.
          </p>
          <div className="people-grid">
            {[c.teacher, ...members].map((name, i) => (
              <div className="person-card" key={name}>
                <Avatar
                  large
                  initials={name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                  color={i % 2 ? "blue" : "green"}
                />
                <div>
                  <h3>{name}</h3>
                  <p>{i === 0 ? "Course teacher" : "Student"}</p>
                </div>
                <button
                  className="icon-button"
                  aria-label={`Message ${name}`}
                  onClick={() =>
                    p.startConversation(
                      i === 0
                        ? c.id === "marketing"
                          ? "m2"
                          : c.id === "analytics"
                            ? "teacher-analytics"
                            : c.id === "leadership"
                              ? "teacher-leadership"
                              : "m1"
                        : "m3",
                    )
                  }
                >
                  <MessagesSquare size={18} />
                </button>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <div className="progress-layout">
          <section className="panel detail-section">
            <h2>Academic progress</h2>
            <div className="progress-big">
              <strong>{c.progress}%</strong>
              <span>of your learning journey complete</span>
            </div>
            <Progress value={c.progress} />
            <div className="course-announcement">
              <h3>Keep the momentum going</h3>
              <p>
                Finish your next module and review your assignment feedback to
                take the next step.
              </p>
            </div>
            <button
              className="primary-button"
              onClick={() => setTab("Materials")}
            >
              Continue learning
            </button>
          </section>
          <section className="panel detail-section">
            <h2>Attendance</h2>
            <div className="progress-big">
              <strong>{attendance}%</strong>
              <span>
                {enrollment?.attended} of {enrollment?.sessions} course sessions
                attended
              </span>
            </div>
            <Progress value={attendance} />
            <p className="section-copy">
              You’re on track with your attendance target of 80%.
            </p>
          </section>
        </div>
      )}
    </>
  );
}
