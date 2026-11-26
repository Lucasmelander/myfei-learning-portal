import { useState } from "react";
import {
  Search,
  BookOpen,
  GraduationCap,
  Users,
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";
import { Avatar, Badge, Progress, Modal } from "../components/ui";
import {
  currentStudent,
  students,
  studentEnrollments,
  teachingEnrollments,
  getModules,
  studentProgress,
  studentAttendance,
  attendancePercent,
  enrollments,
} from "../academic";
import { getCourse, teacherCourses, formatDate } from "../data";
import type { PortalProps } from "../types";
export default function MyStudies(p: PortalProps) {
  const [filter, setFilter] = useState("all"),
    [search, setSearch] = useState(""),
    [studentId, setStudentId] = useState<string | null>(null);
  const selectedStudent = students.find((s) => s.id === studentId);
  const list = (p.teacher ? teachingEnrollments : studentEnrollments).filter(
    (e) =>
      (filter === "all" || e.courseId === filter) &&
      `${students.find((s) => s.id === e.studentId)?.name} ${getCourse(e.courseId).title} ${e.id}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="breadcrumb">
            {p.teacher
              ? "TEACHING WORKSPACE / PEOPLE & ENROLLMENTS"
              : "ONE STUDENT. EVERY PART OF YOUR JOURNEY."}
          </div>
          <h1>{p.teacher ? "Students & enrollments" : "My studies"}</h1>
          <p>
            {p.teacher
              ? "See who is enrolled, what they’re studying, and how they’re progressing."
              : "Your programme, course enrollments, results, and attendance—connected around you."}
          </p>
        </div>
        <span className="heading-icon">
          {p.teacher ? <Users size={27} /> : <GraduationCap size={27} />}
        </span>
      </div>
      {!p.teacher && (
        <section className="study-profile panel">
          <Avatar initials="AM" large color="green" />
          <div>
            <span className="eyebrow">{currentStudent.studentNumber}</span>
            <h2>{currentStudent.name}</h2>
            <p>{currentStudent.programme}</p>
          </div>
          <div className="study-profile-term">
            <Badge tone="green">Active student</Badge>
            <span>Autumn 2026 · Stockholm</span>
          </div>
        </section>
      )}
      <div className="summary-strip">
        <div>
          <span className="stat-icon green">
            <BookOpen size={21} />
          </span>
          <div>
            <strong>
              {p.teacher ? teacherCourses.length : studentEnrollments.length}
            </strong>
            <span>
              {p.teacher ? "Assigned teaching courses" : "Course enrollments"}
            </span>
          </div>
        </div>
        <div>
          <span className="stat-icon blue">
            <GraduationCap size={21} />
          </span>
          <div>
            <strong>
              {p.teacher
                ? new Set(teachingEnrollments.map((e) => e.studentId)).size
                : `${studentProgress}%`}
            </strong>
            <span>
              {p.teacher
                ? "Individual students"
                : "Progress across enrolled courses"}
            </span>
          </div>
        </div>
        <div>
          <span className="stat-icon orange">
            <CalendarDays size={21} />
          </span>
          <div>
            <strong>
              {p.teacher
                ? teachingEnrollments.length
                : `${attendancePercent(studentAttendance.attended, studentAttendance.sessions)}%`}
            </strong>
            <span>
              {p.teacher
                ? "Course enrollment records"
                : "Attendance across courses"}
            </span>
          </div>
        </div>
      </div>
      <div className="section-heading">
        <div>
          <h2>
            {p.teacher ? "Enrollment register" : "Your enrollment record"}
          </h2>
          <p>
            {p.teacher
              ? "One student can have several course enrollments. Each row is a separate enrollment."
              : "Each course has its own enrollment, modules, instructor, attendance, and result."}
          </p>
        </div>
      </div>
      <div className="filter-bar">
        <label className="search-field">
          <Search size={18} />
          <input
            placeholder={
              p.teacher
                ? "Search students, courses, or enrollment IDs…"
                : "Search your courses or enrollment IDs…"
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <select
          aria-label="Enrollment course filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All courses</option>
          {(p.teacher
            ? teacherCourses
            : studentEnrollments.map((e) => getCourse(e.courseId))
          ).map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
      </div>
      <div className="table-wrap">
        <table className="enrollment-table">
          <thead>
            <tr>
              {p.teacher && <th>Student</th>}
              <th>Course / enrollment</th>
              <th>Status & semester</th>
              <th>{p.teacher ? "Attendance" : "Modules / credits"}</th>
              <th>{p.teacher ? "Student profile" : "Final result"}</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {list.map((e) => {
              const c = getCourse(e.courseId),
                s = students.find((s) => s.id === e.studentId)!;
              return (
                <tr key={e.id}>
                  {p.teacher && (
                    <td>
                      <span className="student-cell">
                        <Avatar
                          initials={s.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        />
                        <span>
                          <strong>{s.name}</strong>
                          <small>{s.studentNumber}</small>
                        </span>
                      </span>
                    </td>
                  )}
                  <td>
                    <button
                      className="enrollment-course-button"
                      onClick={() => p.openCourse(c.id)}
                    >
                      {c.title}
                    </button>
                    <small>
                      {c.code} · {e.id}
                    </small>
                  </td>
                  <td>
                    <Badge tone={e.status === "Completed" ? "blue" : "green"}>
                      {e.status}
                    </Badge>
                    <small>
                      {e.term} · Since {formatDate(e.enrolledOn)}
                    </small>
                  </td>
                  <td>
                    {p.teacher ? (
                      <>
                        {e.attended}/{e.sessions} sessions
                        <Progress
                          value={attendancePercent(e.attended, e.sessions)}
                        />
                      </>
                    ) : (
                      <>
                        {getModules(c.id).length} modules · 15 ECTS
                        <small>{c.teacher}</small>
                      </>
                    )}
                  </td>
                  <td>
                    {p.teacher ? (
                      <button
                        className="secondary-button"
                        onClick={() => setStudentId(s.id)}
                      >
                        View student
                      </button>
                    ) : (
                      <Badge tone={e.finalGrade ? "green" : ""}>
                        {e.finalGrade
                          ? `Final grade ${e.finalGrade}`
                          : "In progress"}
                      </Badge>
                    )}
                  </td>
                  <td>
                    <button
                      className="icon-button"
                      aria-label={`Open ${c.title}`}
                      onClick={() => p.openCourse(c.id)}
                    >
                      <ArrowUpRight size={17} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!list.length && (
          <div className="empty">
            <h3>No matching enrollments</h3>
            <p>Try a different search or course.</p>
          </div>
        )}
      </div>
      {!p.teacher && (
        <div className="study-next panel">
          <span className="stat-icon green">
            <BookOpen size={23} />
          </span>
          <div>
            <h3>Your courses are connected around you.</h3>
            <p>
              Use a course to explore its modules, assessments, recordings, and
              feedback. Your calendar brings the deadlines together.
            </p>
          </div>
          <button
            className="secondary-button"
            onClick={() => p.navigate("Calendar")}
          >
            View my calendar
          </button>
        </div>
      )}
      {selectedStudent && (
        <Modal
          title="Student learning profile"
          onClose={() => setStudentId(null)}
          wide
        >
          <div className="study-profile student-modal-profile">
            <Avatar
              initials={selectedStudent.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
              large
              color="blue"
            />
            <div>
              <span className="eyebrow">{selectedStudent.studentNumber}</span>
              <h2>{selectedStudent.name}</h2>
              <p>{selectedStudent.programme}</p>
            </div>
          </div>
          <p className="section-copy">
            Enrollments in courses you teach. Grades, feedback, and attendance
            belong to the student’s learning record.
          </p>
          {enrollments
            .filter(
              (e) =>
                e.studentId === studentId &&
                teacherCourses.some((c) => c.id === e.courseId),
            )
            .map((e) => (
              <div className="student-enrollment-summary" key={e.id}>
                <div>
                  <h3>{getCourse(e.courseId).title}</h3>
                  <p>
                    {e.id} · {e.term}
                  </p>
                  <span>
                    {getModules(e.courseId).length} modules · Attendance{" "}
                    {e.attended}/{e.sessions}
                  </span>
                </div>
                <button
                  className="secondary-button"
                  onClick={() => {
                    p.openCourse(e.courseId);
                    setStudentId(null);
                  }}
                >
                  Open course
                </button>
              </div>
            ))}
        </Modal>
      )}
    </>
  );
}
