import ModuleWorkspace from "../components/ModuleWorkspace";
import {
  getModules,
  getEnrollment,
  attendancePercent,
  students as studentRecords,
} from "../academic";
import { useState } from "react";
import {
  ArrowLeft,
  Video,
  Plus,
  Upload,
  Users,
  FileCheck2,
  Bell,
  CalendarDays,
  FileText,
  Download,
  Search,
  ScanLine,
  ShieldCheck,
  ExternalLink,
  Check,
  MessageSquare,
  GraduationCap,
} from "lucide-react";
import { Avatar, Badge, Progress, Modal, ResourceIcon } from "../components/ui";
import { formatDate } from "../data";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { PortalProps } from "../types";
export default function TeacherCourse(p: PortalProps) {
  const c = p.course!;
  const [tab, setTab] = useState("Overview"),
    [search, setSearch] = useState(""),
    [task, setTask] = useState("all"),
    [review, setReview] = useState<{
      name: string;
      assignment: string;
      file: string;
      date: string;
    } | null>(null),
    [turnitin, setTurnitin] = useState(false),
    [checked, setChecked] = useState(false);
  const [evaluations, setEvaluations] = useLocalStorage<
    Record<string, { grade: string; feedback: string }>
  >("myfei.evaluations.v1", {});
  const [attendance, setAttendance] = useLocalStorage<Record<string, string>>(
    "myfei.courseAttendance.v1",
    {},
  );
  const tasks = p.assignments.filter((a) => a.course === c.id),
    sessions = p.events.filter((e) => e.course === c.id),
    material = p.materials.filter((r) => r.course === c.id);
  const studentNames = studentRecords
    .filter((s) => getEnrollment(c.id, s.id))
    .slice(0, 6)
    .map((s) => s.name);
  const submissions = tasks.flatMap((a) =>
    studentNames
      .filter((name) => name !== "Alex Morgan" || a.status !== "To do")
      .slice(0, Math.min(a.submitted, 6))
      .map((name, i) => ({
        name,
        assignment: a.id,
        file:
          name === "Alex Morgan" && a.file
            ? a.file
            : `${name.toLowerCase().replaceAll(" ", "_")}_${a.title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "_")}.pdf`,
        date: `${formatDate(i % 2 ? "2026-11-24" : "2026-11-25")} · ${i % 2 ? "16:42" : "09:18"}`,
      })),
  );
  const filtered = submissions.filter(
    (s) =>
      (task === "all" || s.assignment === task) &&
      (s.name + " " + s.file).toLowerCase().includes(search.toLowerCase()),
  );
  function downloadSubmission() {
    if (!review) return;
    const url = URL.createObjectURL(
      new Blob(
        [
          `Sample student submission\n\n${review.name}\n${tasks.find((t) => t.id === review.assignment)?.title}\n\nThis is a demo document for the MYFEI frontend prototype.\n\nExecutive summary\nThe proposed business model focuses on customer needs and sustainable value creation. Market research identifies three key customer segments and their challenges.\n\nRecommendation\nTest the core value proposition with a small pilot before expanding.`,
        ],
        { type: "text/plain" },
      ),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download =
      "demo-" + review.name.toLowerCase().replaceAll(" ", "_") + ".txt";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <>
      <button className="back-link" onClick={() => p.navigate("Dashboard")}>
        <ArrowLeft size={15} />
        Teaching dashboard
      </button>
      <div className="teacher-course-heading">
        <div>
          <Badge tone="blue">TEACHING · {c.code}</Badge>
          <h1>{c.title}</h1>
          <p>Autumn 2026 · {c.students} enrolled students · Thomas Lindberg</p>
        </div>
        <div>
          <button className="secondary-button" onClick={p.openUpload}>
            <Upload size={16} />
            Upload material
          </button>
          <button
            className="primary-button"
            onClick={() => p.joinLecture(c.id)}
          >
            <Video size={17} />
            Start live lecture
          </button>
        </div>
      </div>
      <div className="tabs teacher-tabs">
        {[
          "Overview",
          "Modules",
          "Submissions",
          "Assignments",
          "Materials",
          "Lectures",
          "Announcements",
          "Students",
        ].map((t) => (
          <button
            key={t}
            className={tab === t ? "active" : ""}
            onClick={() => setTab(t)}
          >
            {t}
            {t === "Submissions" && (
              <span>{tasks.reduce((n, a) => n + a.submitted, 0)}</span>
            )}
          </button>
        ))}
      </div>
      {tab === "Overview" ? (
        <>
          <div className="teacher-course-stats">
            {[
              { label: "Enrolled students", value: c.students, icon: Users },
              { label: "Assignments", value: tasks.length, icon: FileCheck2 },
              {
                label: "Submissions received",
                value: tasks.reduce((n, a) => n + a.submitted, 0),
                icon: Upload,
              },
              {
                label: "Course resources",
                value: material.length,
                icon: FileText,
              },
            ].map((s) => (
              <button
                className="panel"
                key={s.label}
                onClick={() =>
                  setTab(
                    s.label === "Enrolled students"
                      ? "Students"
                      : s.label === "Course resources"
                        ? "Materials"
                        : s.label === "Assignments"
                          ? "Assignments"
                          : "Submissions",
                  )
                }
              >
                <s.icon size={21} />
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </button>
            ))}
          </div>
          <div className="detail-grid">
            <div>
              <section className="panel detail-section">
                <div className="section-heading">
                  <h2>Course information</h2>
                  <Badge tone="green">Active</Badge>
                </div>
                <p className="section-copy">{c.description}</p>
                <div className="instructor-assignment-note">
                  <GraduationCap size={18} />
                  <span>
                    Instructor assignment
                    <strong>
                      Thomas Lindberg · Course lead & {getModules(c.id).length}{" "}
                      assigned modules
                    </strong>
                  </span>
                  <button
                    className="text-button"
                    onClick={() => setTab("Modules")}
                  >
                    View modules
                  </button>
                </div>
                <div className="course-info-grid">
                  <span>
                    Course lead<strong>Thomas Lindberg</strong>
                  </span>
                  <span>
                    Semester<strong>Autumn 2026</strong>
                  </span>
                  <span>
                    Teaching format<strong>Online & on campus</strong>
                  </span>
                  <span>
                    Credits<strong>15 ECTS</strong>
                  </span>
                </div>
              </section>
              <section className="panel detail-section">
                <div className="section-heading">
                  <h2>Submission inbox</h2>
                  <button
                    className="text-button"
                    onClick={() => setTab("Submissions")}
                  >
                    View all submissions
                  </button>
                </div>
                {submissions.slice(0, 3).map((s, i) => (
                  <button
                    className="submission-inbox-row"
                    key={i}
                    onClick={() => {
                      setReview(s);
                      setChecked(false);
                    }}
                  >
                    <Avatar
                      initials={s.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    />
                    <span>
                      <strong>{s.name}</strong>
                      <small>
                        {tasks.find((t) => t.id === s.assignment)?.title}
                      </small>
                    </span>
                    <Badge tone="blue">Review & analyse</Badge>
                  </button>
                ))}
                {!submissions.length && (
                  <p className="section-copy">
                    Student submissions will appear here once received.
                  </p>
                )}
              </section>
            </div>
            <aside>
              <section className="teacher-session-card">
                <span className="eyebrow">YOUR CLASSROOM</span>
                <h2>Ready for your next session?</h2>
                <p>Present, chat, and manage attendance in one space.</p>
                <button
                  className="primary-button full-width"
                  onClick={() => p.joinLecture(c.id)}
                >
                  <Video size={16} />
                  Start a lecture
                </button>
                <button className="text-button" onClick={p.openEvent}>
                  <Plus size={15} />
                  Schedule a future session
                </button>
              </section>
              <section className="panel detail-section">
                <h2>Keep everyone in the loop</h2>
                <p className="section-copy">
                  A quick update can make all the difference.
                </p>
                <button
                  className="secondary-button full-width"
                  onClick={p.openAnnouncement}
                >
                  <Bell size={15} />
                  Post course announcement
                </button>
              </section>
            </aside>
          </div>
        </>
      ) : tab === "Modules" ? (
        <ModuleWorkspace {...p} onSubmissions={() => setTab("Submissions")} />
      ) : tab === "Submissions" ? (
        <>
          <div className="section-heading">
            <div>
              <h2>Student submissions</h2>
              <p>Open the document, review the work, and share feedback.</p>
            </div>
            <Badge tone="blue">Sample student documents</Badge>
          </div>
          <div className="filter-bar">
            <label className="search-field">
              <Search size={18} />
              <input
                placeholder="Search student name or document…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
            <select
              aria-label="Filter submission assignment"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            >
              <option value="all">All assignments</option>
              {tasks.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.title}
                </option>
              ))}
            </select>
          </div>
          <div className="table-wrap">
            <table className="submissions-table">
              <thead>
                <tr>
                  <th>Student name</th>
                  <th>Document / assignment</th>
                  <th>Hand-in date</th>
                  <th>Status</th>
                  <th>Review</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s, i) => (
                  <tr key={s.assignment + s.name}>
                    <td>
                      <span className="student-cell">
                        <Avatar
                          initials={s.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        />
                        <strong>{s.name}</strong>
                      </span>
                    </td>
                    <td>
                      <span className="document-name">
                        <FileText size={15} />
                        {s.file}
                      </span>
                      <small>
                        {tasks.find((a) => a.id === s.assignment)?.title}
                      </small>
                    </td>
                    <td>{s.date}</td>
                    <td>
                      <Badge
                        tone={
                          evaluations[`${s.assignment}:${s.name}`]
                            ? "green"
                            : "orange"
                        }
                      >
                        {evaluations[`${s.assignment}:${s.name}`]
                          ? `Graded · ${evaluations[`${s.assignment}:${s.name}`].grade}`
                          : "Needs review"}
                      </Badge>
                    </td>
                    <td>
                      <button
                        className="secondary-button"
                        onClick={() => {
                          setReview(s);
                          setChecked(false);
                        }}
                      >
                        <ScanLine size={15} />
                        Review & analyse
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!filtered.length && (
              <div className="empty">
                <h3>No matching submissions</h3>
                <p>Try a different student name or assignment.</p>
              </div>
            )}
          </div>
          <p className="local-note">
            Showing a sample roster. Counts reflect the full mock course
            enrollment. Sample documents are generated for the frontend demo.
          </p>
        </>
      ) : tab === "Assignments" ? (
        <>
          <div className="section-heading">
            <h2>Course assignments</h2>
            <button className="primary-button" onClick={p.openNewAssignment}>
              <Plus size={16} />
              Create assignment
            </button>
          </div>
          {tasks.map((a) => (
            <div className="teacher-assignment-row panel" key={a.id}>
              <span className="resource-icon">
                <FileCheck2 size={23} />
              </span>
              <div>
                <h3>{a.title}</h3>
                <p>
                  Due {formatDate(a.due)} · Feedback{" "}
                  {formatDate(a.feedbackDate)}
                </p>
                <Progress value={(a.submitted / c.students) * 100} />
                <small>
                  {a.submitted} of {c.students} submitted
                </small>
              </div>
              <button
                className="secondary-button"
                onClick={() => {
                  setTask(a.id);
                  setTab("Submissions");
                }}
              >
                View submissions
              </button>
              <button
                className="icon-button"
                aria-label={`Edit or grade ${a.title}`}
                onClick={() => p.openAssignment(a)}
              >
                <FileText size={19} />
              </button>
            </div>
          ))}
        </>
      ) : tab === "Materials" ? (
        <>
          <div className="section-heading">
            <div>
              <h2>Course documents & resources</h2>
              <p>
                Materials published here appear in the student course workspace.
              </p>
            </div>
            <button className="primary-button" onClick={p.openUpload}>
              <Upload size={16} />
              Upload document
            </button>
          </div>
          <div className="resource-grid">
            {material.map((r) => (
              <article className="resource-card panel" key={r.id}>
                <ResourceIcon type={r.type} />
                <h3>{r.title}</h3>
                <p>{r.description}</p>
                {r.filename && <p className="local-note">{r.filename}</p>}
                <div className="resource-bottom">
                  <span>
                    {r.type} · {r.size}
                  </span>
                  <button
                    className="text-button"
                    onClick={() => p.openResource(r.id)}
                  >
                    Preview resource
                  </button>
                </div>
              </article>
            ))}
          </div>
          {!material.length && (
            <div className="empty">
              <Upload size={30} />
              <h3>A fresh space for learning</h3>
              <p>Upload your first course document to get started.</p>
              <button className="primary-button" onClick={p.openUpload}>
                Upload material
              </button>
            </div>
          )}
        </>
      ) : tab === "Lectures" ? (
        <>
          <div className="section-heading">
            <h2>Lecture schedule</h2>
            <button className="primary-button" onClick={p.openEvent}>
              <Plus size={16} />
              Schedule lecture
            </button>
          </div>
          {sessions.map((e) => (
            <div key={e.id} className="agenda-event panel">
              <div className="agenda-date">
                <strong>{e.date.slice(-2)}</strong>
                <span>{formatDate(e.date, { month: "short" })}</span>
              </div>
              <div className="agenda-description">
                <Badge tone="blue">{e.type}</Badge>
                <h3>{e.title}</h3>
                <p>
                  {e.time} – {e.end} · {e.location}
                </p>
              </div>
              <button
                className="primary-button"
                onClick={() => p.joinLecture(c.id)}
              >
                <Video size={16} />
                Start session
              </button>
            </div>
          ))}
          {!sessions.length && (
            <div className="empty">
              <CalendarDays size={30} />
              <h3>Your next session starts here</h3>
              <p>Schedule a lecture or open the teaching room now.</p>
            </div>
          )}
          <div className="section-heading spaced-section">
            <h2>Past recordings</h2>
            <button className="text-button" onClick={p.openUpload}>
              <Upload size={15} />
              Add recording
            </button>
          </div>
          <div className="resource-grid">
            {material
              .filter((r) => r.type === "Recording")
              .map((r) => (
                <button
                  key={r.id}
                  className="resource-card panel"
                  onClick={() => p.openResource(r.id)}
                >
                  <ResourceIcon type={r.type} />
                  <h3>{r.title}</h3>
                  <p>{r.size} · Demo AI transcript available</p>
                </button>
              ))}
          </div>
        </>
      ) : tab === "Announcements" ? (
        <>
          <div className="section-heading">
            <h2>Course noticeboard</h2>
            <button className="primary-button" onClick={p.openAnnouncement}>
              <Plus size={16} />
              Post announcement
            </button>
          </div>
          {p.announcements
            .filter((a) => a.course === c.id)
            .map((a) => (
              <section className="panel detail-section" key={a.id}>
                <Badge tone="green">Published · Course announcement</Badge>
                <h2 className="spaced-heading">{a.title}</h2>
                <p className="section-copy">{a.text}</p>
              </section>
            ))}
          {!p.announcements.some((a) => a.course === c.id) && (
            <div className="empty">
              <Bell size={30} />
              <h3>Keep your students in the loop</h3>
              <p>Publish a course update to start the conversation.</p>
            </div>
          )}
        </>
      ) : (
        <>
          <div className="section-heading">
            <div>
              <h2>Student roster & attendance</h2>
              <p>
                {c.students} enrolled · Showing {studentNames.length} sample
                students
              </p>
            </div>
            <button
              className="secondary-button"
              onClick={() => p.navigate("Messages")}
            >
              <MessageSquare size={16} />
              Course messages
            </button>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Enrollment</th>
                  <th>Course progress</th>
                  <th>Attendance</th>
                  <th>Today’s status</th>
                </tr>
              </thead>
              <tbody>
                {studentNames.map((name, i) => (
                  <tr key={name}>
                    <td>
                      <span className="student-cell">
                        <Avatar
                          initials={name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        />
                        <strong>{name}</strong>
                      </span>
                    </td>
                    <td>
                      <Badge tone="green">Enrolled</Badge>
                      <small>
                        {getEnrollment(
                          c.id,
                          studentRecords.find((s) => s.name === name)?.id,
                        )?.id || `en-${c.id}-sample`}
                      </small>
                    </td>
                    <td>
                      {Math.max(0, c.progress - i * 3)}%
                      <Progress value={Math.max(0, c.progress - i * 3)} />
                    </td>
                    <td>
                      {(() => {
                        const record = getEnrollment(
                          c.id,
                          studentRecords.find((s) => s.name === name)?.id,
                        );
                        return record
                          ? `${attendancePercent(record.attended, record.sessions)}%`
                          : "—";
                      })()}
                    </td>
                    <td>
                      <select
                        aria-label={`Course attendance for ${name}`}
                        value={attendance[c.id + name] || "Present"}
                        onChange={(e) => {
                          setAttendance((prev) => ({
                            ...prev,
                            [c.id + name]: e.target.value,
                          }));
                          p.notify("Attendance status saved locally.");
                        }}
                      >
                        {["Present", "Late", "Absent", "Excused"].map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      {review && (
        <Modal
          title="Submission review & analysis"
          onClose={() => {
            setReview(null);
            setTurnitin(false);
          }}
          wide
        >
          <div className="review-student-heading">
            <Avatar
              initials={review.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
              large
              color="blue"
            />
            <div>
              <h2>{review.name}</h2>
              <p>
                {tasks.find((a) => a.id === review.assignment)?.title} · Handed
                in {review.date}
              </p>
            </div>
            <button className="secondary-button" onClick={downloadSubmission}>
              <Download size={16} />
              Sample document
            </button>
          </div>
          <div className="review-document">
            <span className="eyebrow">SAMPLE SUBMISSION · FRONTEND DEMO</span>
            <h2>{tasks.find((a) => a.id === review.assignment)?.title}</h2>
            <p className="document-byline">Prepared by {review.name}</p>
            <h3>Executive summary</h3>
            <p>
              The proposed business model focuses on customer needs and
              sustainable value creation. Market research identifies three key
              customer segments, their challenges, and the opportunity to create
              a more accessible service.
            </p>
            <h3>Research & approach</h3>
            <p>
              Our analysis combines customer interviews, market observations,
              and a structured business model canvas. We recommend testing the
              core value proposition with a small pilot before expanding the
              offering.
            </p>
            <h3>Reflection</h3>
            <p>
              The strongest insight is that customer relationships and delivery
              channels need to develop together. Further research should
              validate the financial assumptions.
            </p>
          </div>
          <div className="turnitin-panel">
            <span className="turnitin-logo">
              <ShieldCheck size={22} />
              <strong>Turnitin</strong>
            </span>
            <div>
              <h3>Originality & similarity</h3>
              <p>Integration preview · No document is sent to Turnitin.</p>
            </div>
            <button
              className="secondary-button"
              onClick={() => {
                setTurnitin(!turnitin);
                setChecked(true);
              }}
            >
              <ScanLine size={16} />
              {turnitin ? "Hide demo report" : "View sample report"}
            </button>
          </div>
          {turnitin && (
            <div className="similarity-report">
              <Badge tone="orange">SAMPLE REPORT · NOT A REAL CHECK</Badge>
              <div className="similarity-score">
                <strong>8%</strong>
                <div>
                  <h3>Illustrative similarity score</h3>
                  <p>
                    A similarity score is a review signal, not a plagiarism
                    verdict.
                  </p>
                </div>
              </div>
              <div className="similarity-source">
                <span>1. Course reading: Business Model Generation</span>
                <strong>5%</strong>
              </div>
              <div className="similarity-source">
                <span>2. Sample online business article</span>
                <strong>3%</strong>
              </div>
              <p>
                Real checks require your institution’s Turnitin license, secure
                authentication, and backend API or LTI integration. This sample
                contains no actual analysis.
              </p>
            </div>
          )}
          <form
            className="form-stack review-form"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget),
                grade = String(f.get("grade")),
                feedback = String(f.get("feedback"));
              setEvaluations((prev) => ({
                ...prev,
                [`${review.assignment}:${review.name}`]: { grade, feedback },
              }));
              if (review.name === "Alex Morgan")
                p.setAssignments((prev) =>
                  prev.map((a) =>
                    a.id === review.assignment
                      ? { ...a, status: "Graded", grade, feedback }
                      : a,
                  ),
                );
              p.notify(`Review saved for ${review.name}.`);
              setReview(null);
              setTurnitin(false);
            }}
          >
            <div className="form-row">
              <label>
                Grade
                <select
                  name="grade"
                  defaultValue={
                    evaluations[`${review.assignment}:${review.name}`]?.grade ||
                    "A"
                  }
                >
                  {["A", "B", "C", "D", "E", "F", "Pass", "Revise"].map((g) => (
                    <option key={g}>{g}</option>
                  ))}
                </select>
              </label>
              <div className="review-status">
                <Badge tone={checked ? "blue" : "orange"}>
                  {checked ? "Demo report viewed" : "Review in progress"}
                </Badge>
              </div>
            </div>
            <label>
              Feedback for the student
              <textarea
                name="feedback"
                required
                minLength={5}
                defaultValue={
                  evaluations[`${review.assignment}:${review.name}`]
                    ?.feedback || ""
                }
                placeholder="Recognize what worked and suggest a helpful next step…"
              />
            </label>
            <button className="primary-button" type="submit">
              <Check size={16} />
              Save review & feedback
            </button>
          </form>
        </Modal>
      )}
    </>
  );
}
