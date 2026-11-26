import ThemeToggle from "../components/ThemeToggle";
import {
  BookOpen,
  Users,
  FileCheck2,
  Video,
  Plus,
  Upload,
  Bell,
  ChevronRight,
  CalendarDays,
  ArrowUpRight,
  Clock3,
  Mail,
} from "lucide-react";
import { Avatar, Badge, Progress, CourseArt } from "../components/ui";
import { teacherCourses, getCourse, formatDate } from "../data";
import type { PortalProps } from "../types";
export default function TeacherDashboard(p: PortalProps) {
  const totalStudents = teacherCourses.reduce((s, c) => s + c.students, 0);
  const pending = p.assignments.filter((a) => a.status !== "Graded");
  return (
    <>
      <div className="page-heading teacher-page-heading">
        <div>
          <div className="breadcrumb">TEACHING WORKSPACE / OVERVIEW</div>
          <h1>A good day to make a difference.</h1>
          <p>Welcome back, Thomas. Here’s what needs your attention.</p>
        </div>
        <div className="dashboard-header-actions">
          <ThemeToggle />{" "}
          <button
            className="primary-button"
            onClick={() => p.joinLecture("business")}
          >
            <Video size={17} />
            Start a live lecture
          </button>
        </div>
      </div>
      <div className="teacher-quick-actions">
        <button onClick={p.openNewAssignment}>
          <span>
            <Plus size={18} />
          </span>
          Create assignment
        </button>
        <button onClick={p.openUpload}>
          <span>
            <Upload size={18} />
          </span>
          Upload material
        </button>
        <button onClick={p.openAnnouncement}>
          <span>
            <Bell size={18} />
          </span>
          Post announcement
        </button>
        <button onClick={p.openEvent}>
          <span>
            <CalendarDays size={18} />
          </span>
          Schedule lecture
        </button>
      </div>
      <div className="teacher-stat-grid">
        {[
          {
            label: "Courses you’re teaching",
            value: teacherCourses.length,
            detail: "Autumn semester",
            icon: BookOpen,
          },
          {
            label: "Enrolled students",
            value: totalStudents,
            detail: "Across 3 courses",
            icon: Users,
          },
          {
            label: "Submissions to review",
            value: pending.reduce((n, a) => n + a.submitted, 0),
            detail: `${pending.length} open assignments`,
            icon: FileCheck2,
          },
          {
            label: "Sessions this week",
            value: p.events.filter(
              (e) =>
                teacherCourses.some((c) => c.id === e.course) &&
                e.date >= "2026-11-23" &&
                e.date <= "2026-11-29",
            ).length,
            detail: "Next session today, 13:00",
            icon: Video,
          },
        ].map((s) => (
          <div className="teacher-stat panel" key={s.label}>
            <div>
              <s.icon size={20} />
              <span>{s.label}</span>
            </div>
            <strong>{s.value}</strong>
            <p>{s.detail}</p>
          </div>
        ))}
      </div>
      <div className="teacher-layout">
        <div>
          <div className="section-heading">
            <div>
              <h2>Your teaching portfolio</h2>
              <p>Your courses. Your students. A clear way forward.</p>
            </div>
            <button
              className="text-button"
              onClick={() => p.navigate("Courses")}
            >
              Manage courses
              <ChevronRight size={15} />
            </button>
          </div>
          <div className="teaching-courses">
            {teacherCourses.map((c) => (
              <article key={c.id} className="teaching-course panel">
                <div className="teaching-course-art">
                  <CourseArt kind={c.art} />
                </div>
                <div className="teaching-course-info">
                  <span className="eyebrow">{c.code} · AUTUMN 2026</span>
                  <button onClick={() => p.openCourse(c.id)}>
                    <h2>{c.title}</h2>
                  </button>
                  <div>
                    <span>
                      <Users size={14} />
                      {c.students} students
                    </span>
                    <span>
                      <FileCheck2 size={14} />
                      {
                        p.assignments.filter((a) => a.course === c.id).length
                      }{" "}
                      assignments
                    </span>
                  </div>
                  <p>{c.next}</p>
                </div>
                <div className="teaching-course-actions">
                  <button
                    className="primary-button"
                    onClick={() => p.openCourse(c.id)}
                  >
                    Manage course
                  </button>
                  <button
                    className="text-button"
                    onClick={() => p.joinLecture(c.id)}
                  >
                    <Video size={15} />
                    Start lecture
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="section-heading spaced-section">
            <div>
              <h2>Ready for your feedback</h2>
              <p>Help your students take their next step.</p>
            </div>
            <button
              className="text-button"
              onClick={() => p.navigate("Assignments")}
            >
              All assignments
              <ChevronRight size={15} />
            </button>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Assignment</th>
                  <th>Submissions</th>
                  <th>Due date</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {pending.slice(0, 4).map((a) => (
                  <tr
                    key={a.id}
                    onClick={() => p.openCourse(a.course)}
                    tabIndex={0}
                    onKeyDown={(e) =>
                      e.key === "Enter" && p.openCourse(a.course)
                    }
                  >
                    <td>
                      <strong>{a.title}</strong>
                      <small>{getCourse(a.course).title}</small>
                    </td>
                    <td>
                      {a.submitted} / {getCourse(a.course).students}
                      <Progress
                        value={
                          (a.submitted / getCourse(a.course).students) * 100
                        }
                      />
                    </td>
                    <td>{formatDate(a.due)}</td>
                    <td>
                      <button
                        className="secondary-button"
                        onClick={(e) => {
                          e.stopPropagation();
                          p.openAssignment(a);
                        }}
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <aside>
          <section className="teacher-session-card">
            <Badge tone="green">UP NEXT · TODAY</Badge>
            <h2>
              Business models
              <br />& innovation
            </h2>
            <p>Business Development · BUS201</p>
            <div>
              <Clock3 size={16} />
              13:00 – 14:30<span>32 students</span>
            </div>
            <button
              className="primary-button full-width"
              onClick={() => p.joinLecture("business")}
            >
              <Video size={17} />
              Open teaching room
            </button>
            <span className="teacher-session-note">
              Demo classroom · Ready when you are
            </span>
          </section>
          <section className="panel teacher-notices">
            <div className="panel-heading">
              <h2>Course communications</h2>
              <Bell size={18} />
            </div>
            <p>Keep your students informed and connected.</p>
            {p.announcements.slice(0, 2).map((a) => (
              <button
                key={a.id}
                className="teacher-notice-row"
                onClick={() => p.openNotice(a.id)}
              >
                <Badge>
                  {a.course === "all" ? "Campus" : getCourse(a.course).code}
                </Badge>
                <h3>{a.title}</h3>
                <span>Published on your noticeboard</span>
              </button>
            ))}
            <button
              className="secondary-button full-width"
              onClick={p.openAnnouncement}
            >
              <Plus size={15} />
              New announcement
            </button>
          </section>
          <button
            className="teacher-tip panel"
            onClick={() => p.navigate("Messages")}
          >
            <Mail size={23} />
            <div>
              <h3>A conversation can change a course.</h3>
              <p>Check in with your students.</p>
              <span>
                Open communications
                <ChevronRight size={14} />
              </span>
            </div>
          </button>
        </aside>
      </div>
    </>
  );
}
