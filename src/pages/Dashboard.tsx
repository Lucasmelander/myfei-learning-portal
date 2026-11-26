import ThemeToggle from "../components/ThemeToggle";
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Video,
  ChevronRight,
  Bell,
  BookOpen,
  CheckCheck,
  Users,
  TrendingUp,
  FileCheck2,
  Plus,
  Sparkles,
} from "lucide-react";
import { Avatar, Badge, CourseCard, HeroArt, Progress } from "../components/ui";
import {
  studentProgress,
  studentAttendance,
  attendancePercent,
  studentEnrollments,
  getModules,
} from "../academic";
import { courses, getCourse, formatDate } from "../data";
import type { PortalProps } from "../types";
export default function Dashboard(p: PortalProps) {
  const active = courses.filter((c) => c.status === "Active");
  const due = p.assignments
    .filter((a) => a.status === "To do")
    .sort((a, b) => a.due.localeCompare(b.due))
    .slice(0, 3);
  const dueLabel = (date: string) => {
    const days = Math.round(
      (Date.parse(date + "T12:00:00") - Date.parse("2026-11-25T12:00:00")) /
        86400000,
    );
    return days < 0
      ? `${Math.abs(days)} days overdue`
      : days === 0
        ? "Due today"
        : days === 1
          ? "Due tomorrow"
          : `In ${days} days`;
  };
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="breadcrumb">Your workspace, at a glance</div>
          <h1>
            Good afternoon, {p.teacher ? "Thomas" : "Alex"}{" "}
            <span className="wave">✳</span>
          </h1>
          <p>Let’s make a little progress today.</p>
        </div>
        <div className="dashboard-header-actions">
          <div className="date-pill">
            <CalendarDays size={16} />
            Wednesday, 25 November
          </div>
          <ThemeToggle />
        </div>
      </div>
      <div className="dashboard-grid">
        <div className="dashboard-main">
          <section className="welcome-banner">
            <div className="welcome-copy">
              <span className="hero-label">
                <span />{" "}
                {p.teacher
                  ? "A SPACE TO INSPIRE"
                  : "A LITTLE MOMENTUM, EVERY DAY"}
              </span>
              <h2>
                {p.teacher ? (
                  <>
                    Great teaching.
                    <br />
                    Meaningful connections.
                  </>
                ) : (
                  <>
                    Your next chapter
                    <br />
                    starts here.
                  </>
                )}
              </h2>
              <p>
                {p.teacher
                  ? "Everything you need to help your students thrive."
                  : "A new idea, a great conversation, a step closer to your goals."}
              </p>
              <button
                className="light-button"
                onClick={() => p.navigate("Courses")}
              >
                {p.teacher ? "Manage your courses" : "Explore your courses"}
                <BookOpen size={16} />
              </button>
            </div>
            <HeroArt />
          </section>
          <div className="stats-grid">
            {(p.teacher
              ? [
                  {
                    icon: BookOpen,
                    value: "4",
                    label: "Active courses",
                    sub: "This semester",
                    color: "green",
                  },
                  {
                    icon: Users,
                    value: "122",
                    label: "Enrolled students",
                    sub: "Across your courses",
                    color: "blue",
                  },
                  {
                    icon: FileCheck2,
                    value: String(
                      p.assignments.reduce((n, a) => n + a.submitted, 0),
                    ),
                    label: "Submissions",
                    sub: "Ready for your feedback",
                    color: "orange",
                  },
                ]
              : [
                  {
                    icon: BookOpen,
                    value: "4",
                    label: "Active courses",
                    sub: "Keep your curiosity going",
                    color: "green",
                  },
                  {
                    icon: CheckCheck,
                    value: `${studentProgress}%`,
                    label: "Overall progress",
                    sub: "Across all enrolled courses",
                    color: "blue",
                  },
                  {
                    icon: TrendingUp,
                    value: `${attendancePercent(studentAttendance.attended, studentAttendance.sessions)}%`,
                    label: "Attendance",
                    sub: "You’re showing up. Nice!",
                    color: "orange",
                  },
                ]
            ).map((s) => (
              <div className="stat-card" key={s.label}>
                <div className={`stat-icon ${s.color}`}>
                  <s.icon size={20} />
                </div>
                <div>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                  <div className="stat-sub">{s.sub}</div>
                </div>
              </div>
            ))}
          </div>
          <section className="study-summary">
            <div className="study-summary-top">
              <div>
                <h2>One place for your whole journey</h2>
                <p>
                  Alex Morgan · {studentEnrollments.length} course enrollments ·
                  Autumn 2026
                </p>
              </div>
              <button
                className="text-button"
                onClick={() => p.navigate("My studies")}
              >
                My studies
                <ChevronRight size={15} />
              </button>
            </div>
            <div className="study-summary-courses">
              {active.map((c) => {
                const enrollment = studentEnrollments.find(
                  (e) => e.courseId === c.id,
                )!;
                return (
                  <button key={c.id} onClick={() => p.openCourse(c.id)}>
                    <BookOpen size={17} />
                    <div>
                      <strong>{c.title}</strong>
                      <small>
                        {getModules(c.id).length} modules · {c.progress}%
                        progress ·{" "}
                        {attendancePercent(
                          enrollment.attended,
                          enrollment.sessions,
                        )}
                        % attendance
                      </small>
                    </div>
                    <ChevronRight size={15} />
                  </button>
                );
              })}
            </div>
          </section>
          <section>
            <div className="section-heading">
              <div>
                <h2>
                  My courses <span className="count">4</span>
                </h2>
                <p>A little closer to what’s next.</p>
              </div>
              <button
                className="text-button"
                onClick={() => p.navigate("Courses")}
              >
                See all courses
                <ChevronRight size={16} />
              </button>
            </div>
            <div className="courses-grid">
              {active.slice(0, 3).map((c) => (
                <CourseCard
                  key={c.id}
                  course={c}
                  onOpen={() => p.openCourse(c.id)}
                  teacher={p.teacher}
                />
              ))}
            </div>
          </section>
          <section className="assignments-section">
            <div className="section-heading">
              <div>
                <h2>
                  {p.teacher ? "Submission overview" : "Upcoming assignments"}
                </h2>
                <p>
                  {p.teacher
                    ? "A clear view of your students’ progress."
                    : "Room to plan. Time to do your best."}
                </p>
              </div>
              <button
                className="text-button"
                onClick={() => p.navigate("Assignments")}
              >
                View all
                <ChevronRight size={16} />
              </button>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Assignment</th>
                    <th>{p.teacher ? "Submissions" : "Due date"}</th>
                    <th>Status</th>
                    <th>
                      <span className="sr-only">Open</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {due.map((a, i) => (
                    <tr
                      key={a.id}
                      onClick={() => p.openAssignment(a)}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") p.openAssignment(a);
                      }}
                    >
                      <td>
                        <div className="assignment-cell">
                          <span
                            className={`small-file ${getCourse(a.course).color}`}
                          >
                            <FileCheck2 size={18} />
                          </span>
                          <div>
                            <strong>{a.title}</strong>
                            <small>{getCourse(a.course).title}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        {p.teacher ? (
                          <>
                            {a.submitted} / {getCourse(a.course).students}
                            <Progress
                              value={
                                (a.submitted / getCourse(a.course).students) *
                                100
                              }
                            />
                          </>
                        ) : (
                          <>
                            <span className={i === 0 ? "due-soon" : ""}>
                              {formatDate(a.due)}
                            </span>
                            <small>{dueLabel(a.due)}</small>
                          </>
                        )}
                      </td>
                      <td>
                        <Badge tone={i === 0 ? "orange" : ""}>
                          {p.teacher ? "Open" : "To do"}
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
          </section>
        </div>
        <aside className="dashboard-aside">
          <section className="panel today-panel">
            <div className="panel-heading">
              <h2>Today’s schedule</h2>
              <button
                className="icon-button"
                aria-label="Open calendar"
                onClick={() => p.navigate("Calendar")}
              >
                <CalendarDays size={18} />
              </button>
            </div>
            <MiniCalendar onOpen={() => p.navigate("Calendar")} />
            <div className="today-label">
              WEDNESDAY, 25 NOVEMBER <span>2 events</span>
            </div>
            <div className="schedule-event live">
              <div className="event-time">
                13:00<span>14:30</span>
              </div>
              <div className="event-main">
                <Badge tone="live">
                  <span className="live-dot" />{" "}
                  {p.teacher ? "STARTING SOON" : "LIVE LECTURE"}
                </Badge>
                <h3>
                  Business models
                  <br />& innovation
                </h3>
                <p>Business Development</p>
                <span className="event-location">
                  <Video size={13} /> Online classroom
                </span>
                <button
                  className="primary-button small"
                  onClick={() => p.joinLecture("business")}
                >
                  <Video size={15} />
                  {p.teacher ? "Open classroom" : "Join lecture"}
                </button>
              </div>
            </div>
            <div className="schedule-event">
              <div className="event-time">
                15:00<span>16:00</span>
              </div>
              <div className="event-main">
                <h3>Group project check-in</h3>
                <p>Leadership & Collaboration</p>
                <span className="event-location">
                  <Users size={13} /> Room A204
                </span>
              </div>
            </div>
            <button
              className="calendar-link"
              onClick={() => p.navigate("Calendar")}
            >
              View full calendar
              <ChevronRight size={15} />
            </button>
          </section>
          <section className="panel announcements-panel">
            <div className="panel-heading">
              <h2>Noticeboard</h2>
              <span className="notice-icon">
                <Bell size={17} />
              </span>
            </div>
            {p.announcements.slice(0, 2).map((a, i) => (
              <button
                key={a.id}
                className="notice-item"
                onClick={() => p.openNotice(a.id)}
              >
                <span className={`notice-marker ${i ? "blue" : ""}`}>
                  <span />
                </span>
                <div>
                  <span className="notice-meta">
                    {a.course === "all"
                      ? "CAMPUS LIFE"
                      : getCourse(a.course).title.toUpperCase()}{" "}
                    · {i ? "1D" : "2H"}
                  </span>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </div>
              </button>
            ))}
            {p.teacher && (
              <button className="text-button" onClick={p.openAnnouncement}>
                <Plus size={15} /> Post announcement
              </button>
            )}
          </section>
          <button
            className="library-callout"
            onClick={() => p.navigate("Library")}
          >
            <span className="library-illustration">
              <BookOpen size={26} />
            </span>
            <div>
              <h3>A world to discover</h3>
              <p>Your library, one click away.</p>
              <span>
                Explore the library
                <ArrowUpRight size={14} />
              </span>
            </div>
          </button>
          {!p.teacher && (
            <button className="feedback-callout" onClick={p.openFeedback}>
              <Sparkles size={18} />
              <div>
                <strong>Your voice makes a difference</strong>
                <p>Business Economics feedback is open.</p>
              </div>
              <ChevronRight size={17} />
            </button>
          )}
        </aside>
      </div>
      <footer className="dashboard-footer">
        <span>Made for your next chapter.</span>
        <span>MYFEI · Learning, connected.</span>
      </footer>
    </>
  );
}
function MiniCalendar({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="mini-calendar">
      <div className="mini-month">
        <strong>November 2026</strong>
        <span className="muted">Week 48</span>
      </div>
      <div className="mini-week">
        {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
          <button
            onClick={onOpen}
            key={i}
            className={i === 2 ? "selected" : ""}
          >
            <span>{day}</span>
            <strong>{23 + i}</strong>
            <i className={i === 2 || i === 4 ? "has-event" : ""} />
          </button>
        ))}
      </div>
    </div>
  );
}
