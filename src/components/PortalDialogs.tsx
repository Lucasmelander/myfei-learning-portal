import { getModules, assignmentModule, resourceModule } from "../academic";
import { useState, useEffect } from "react";
import {
  Upload,
  FileText,
  Download,
  CheckCircle2,
  Video,
  Play,
  Pause,
  Sparkles,
  Search,
  Bell,
  CalendarDays,
  MessageSquare,
  Star,
  Plus,
  Mail,
  BookOpen,
} from "lucide-react";
import { Modal, Avatar, Badge, Progress } from "./ui";
import {
  courses,
  courseOptions,
  getCourse,
  formatDate,
  resources,
  transcript,
} from "../data";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { PortalProps } from "../types";
export type DialogState = {
  type:
    | "assignment"
    | "newAssignment"
    | "event"
    | "announcement"
    | "feedback"
    | "resource"
    | "email"
    | "search"
    | "notifications"
    | "profile"
    | "help"
    | "notice"
    | "upload";
  id?: string;
} | null;
export default function PortalDialogs(
  p: PortalProps & {
    dialog: DialogState;
    close: () => void;
    show: (dialog: DialogState) => void;
  },
) {
  if (!p.dialog) return null;
  return (
    <DialogContents
      key={p.dialog.type + (p.dialog.id || "")}
      {...p}
      dialog={p.dialog}
    />
  );
}
function DialogContents(
  p: PortalProps & {
    dialog: NonNullable<DialogState>;
    close: () => void;
    show: (d: DialogState) => void;
  },
) {
  const d = p.dialog;
  const assignment = p.assignments.find((a) => a.id === d.id);
  const resource = p.materials.find((r) => r.id === d.id);
  const [formCourse, setFormCourse] = useState(
    assignment?.course || p.course?.id || "business",
  );
  const [file, setFile] = useState<File | null>(null),
    [search, setSearch] = useState(""),
    [rating, setRating] = useState(0),
    [playing, setPlaying] = useState(false),
    [playTime, setPlayTime] = useState(0),
    [activeTranscript, setActiveTranscript] = useState(false),
    [student, setStudent] = useState("Alex Morgan");
  const [evaluations, setEvaluations] = useLocalStorage<
    Record<string, { grade: string; feedback: string }>
  >("myfei.evaluations.v1", {});
  const [feedbacks, setFeedbacks] = useLocalStorage<
    Record<string, { rating: number; comment: string }>
  >("myfei.feedback.v1", {});
  const [emailDrafts, setEmailDrafts] = useLocalStorage<
    { id: string; course: string; subject: string; body: string }[]
  >("myfei.email.v1", []);
  const [readNotifications, setReadNotifications] = useLocalStorage<string[]>(
    "myfei.readNotifications.v1",
    [],
  );
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(
      () =>
        setPlayTime((n) =>
          Math.min(
            n + 1,
            resource?.type === "Recording"
              ? parseInt(resource.size) * 60 || 3840
              : 3840,
          ),
        ),
      1000,
    );
    return () => clearInterval(timer);
  }, [playing]);
  function download(name: string, text: string, mime = "text/plain") {
    const url = URL.createObjectURL(new Blob([text], { type: mime }));
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.click();
    URL.revokeObjectURL(url);
    p.notify("Demo resource downloaded.");
  }
  if (d.type === "assignment" && assignment) {
    const c = getCourse(assignment.course);
    const evaluation = evaluations[`${assignment.id}:${student}`];
    return (
      <Modal title="Assignment workspace" onClose={p.close} wide>
        <div className="assignment-modal-title">
          <Badge tone="green">
            {c.code} · {c.title}
          </Badge>
          <h2>{assignment.title}</h2>
          <p className="assignment-module-context">
            Module: {assignmentModule(assignment)?.code} ·{" "}
            {assignmentModule(assignment)?.title}
          </p>
          <div>
            <span>
              <CalendarDays size={14} />
              Due{" "}
              {formatDate(assignment.due, {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
              , 23:59
            </span>
            <span>Expected feedback {formatDate(assignment.feedbackDate)}</span>
          </div>
        </div>
        <div className="assignment-instructions">
          <h3>Your brief</h3>
          <p>{assignment.description}</p>
          <div className="assignment-requirements">
            <FileText size={16} />
            Accepted formats: PDF, DOCX, PPTX, ZIP · Max 20 MB
          </div>
        </div>
        {p.teacher ? (
          <>
            <div className="submission-overview">
              <div>
                <strong>
                  {assignment.submitted} / {c.students}
                </strong>
                <span>students submitted</span>
              </div>
              <Progress value={(assignment.submitted / c.students) * 100} />
            </div>
            <form
              className="form-stack"
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget),
                  grade = String(f.get("grade")),
                  feedback = String(f.get("feedback"));
                setEvaluations((prev) => ({
                  ...prev,
                  [`${assignment.id}:${student}`]: { grade, feedback },
                }));
                if (student === "Alex Morgan")
                  p.setAssignments((prev) =>
                    prev.map((a) =>
                      a.id === assignment.id
                        ? { ...a, status: "Graded", grade, feedback }
                        : a,
                    ),
                  );
                p.notify(`Grade and feedback saved for ${student}.`);
                p.close();
              }}
            >
              <label>
                Review student
                <select
                  value={student}
                  onChange={(e) => setStudent(e.target.value)}
                >
                  {[
                    "Alex Morgan",
                    "Sophie Eriksson",
                    "Oliver Chen",
                    "Maja Svensson",
                  ].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <div className="submitted-file">
                <FileText size={21} />
                <div>
                  <strong>
                    {student.toLowerCase().replaceAll(" ", "_")}_submission.pdf
                  </strong>
                  <small>Sample submission · Frontend demo</small>
                </div>
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Download sample submission"
                  onClick={() =>
                    download(
                      "sample-submission.txt",
                      `Sample submission for ${assignment.title}\nStudent: ${student}\n\nThis is a frontend demonstration of a submitted assignment.`,
                    )
                  }
                >
                  <Download size={18} />
                </button>
              </div>
              <div key={student} className="form-stack">
                <label>
                  Grade
                  <select
                    name="grade"
                    defaultValue={
                      evaluation?.grade ||
                      (student === "Alex Morgan" ? assignment.grade : "") ||
                      "A"
                    }
                  >
                    {["A", "B", "C", "D", "E", "F", "Pass", "Revise"].map(
                      (g) => (
                        <option key={g}>{g}</option>
                      ),
                    )}
                  </select>
                </label>
                <label>
                  Constructive feedback
                  <textarea
                    name="feedback"
                    defaultValue={
                      evaluation?.feedback ||
                      (student === "Alex Morgan" ? assignment.feedback : "") ||
                      ""
                    }
                    placeholder="What went well? What could they develop next?"
                    required
                    minLength={5}
                  />
                </label>
              </div>
              <button className="primary-button" type="submit">
                <CheckCircle2 size={17} />
                Save grade & feedback
              </button>
            </form>
            <button
              className="text-button"
              onClick={() =>
                p.show({ type: "newAssignment", id: assignment.id })
              }
            >
              Edit assignment details
            </button>
          </>
        ) : assignment.status === "Graded" ? (
          <div className="graded-feedback">
            <span className="grade-letter">{assignment.grade}</span>
            <div>
              <h3>Your teacher’s feedback</h3>
              <p>{assignment.feedback}</p>
              <span>
                {c.teacher} · {formatDate(assignment.feedbackDate)}
              </span>
            </div>
          </div>
        ) : assignment.status === "Submitted" ? (
          <div className="submission-success">
            <CheckCircle2 size={28} />
            <div>
              <h3>All submitted. Take a breath.</h3>
              <p>
                {assignment.file} · Your teacher will share feedback around{" "}
                {formatDate(assignment.feedbackDate)}.
              </p>
              <button
                className="text-button"
                onClick={() => {
                  p.setAssignments((prev) =>
                    prev.map((a) =>
                      a.id === assignment.id
                        ? {
                            ...a,
                            status: "To do",
                            submitted: Math.max(0, a.submitted - 1),
                            file: undefined,
                          }
                        : a,
                    ),
                  );
                  p.notify(
                    "Submission reopened. You can choose a replacement file.",
                  );
                }}
              >
                Replace submission
              </button>
            </div>
          </div>
        ) : (
          <form
            className="form-stack"
            onSubmit={(e) => {
              e.preventDefault();
              if (!file) return;
              p.setAssignments((prev) =>
                prev.map((a) =>
                  a.id === assignment.id
                    ? {
                        ...a,
                        status: "Submitted",
                        submitted: Math.min(c.students, a.submitted + 1),
                        file: file.name,
                      }
                    : a,
                ),
              );
              p.notify("Assignment submitted in this demo. Nice work!");
              p.close();
            }}
          >
            <label className="upload-zone">
              <Upload size={26} />
              <strong>
                {file ? file.name : "Choose your assignment file"}
              </strong>
              <span>
                {file
                  ? `${(file.size / 1024).toFixed(0)} KB · Ready to submit`
                  : "Select a document from your device · Up to 20 MB"}
              </span>
              <input
                type="file"
                aria-label="Assignment file"
                accept=".pdf,.docx,.pptx,.zip"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f && f.size > 20 * 1024 * 1024) {
                    p.notify("Please choose a file smaller than 20 MB.");
                    e.target.value = "";
                    setFile(null);
                  } else setFile(f || null);
                }}
                required
              />
            </label>
            <p className="local-note">
              Demo only: the filename is saved locally. Your file is never
              uploaded.
            </p>
            <button className="primary-button" type="submit" disabled={!file}>
              <Upload size={16} />
              Submit assignment
            </button>
          </form>
        )}
      </Modal>
    );
  }
  if (d.type === "newAssignment") {
    const editing = p.assignments.find((a) => a.id === d.id);
    return (
      <Modal
        title={editing ? "Edit assignment" : "Create an assignment"}
        onClose={p.close}
      >
        <form
          className="form-stack"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const data = {
              title: String(f.get("title")),
              course: String(f.get("course")),
              moduleId: String(f.get("moduleId")),
              due: String(f.get("due")),
              feedbackDate: String(f.get("feedbackDate")),
              description: String(f.get("description")),
            };
            if (data.feedbackDate < data.due) {
              p.notify("The feedback date must be on or after the deadline.");
              return;
            }
            p.setAssignments((prev) =>
              editing
                ? prev.map((a) => (a.id === editing.id ? { ...a, ...data } : a))
                : [
                    ...prev,
                    {
                      ...data,
                      id: crypto.randomUUID(),
                      status: "To do",
                      grade: "",
                      submitted: 0,
                    },
                  ],
            );
            p.notify(
              editing
                ? "Assignment updated."
                : "Assignment created and visible in the student workspace.",
            );
            p.close();
          }}
        >
          <label>
            Assignment title
            <input
              name="title"
              defaultValue={editing?.title}
              placeholder="Give your assignment a clear title"
              required
              maxLength={100}
            />
          </label>
          <label>
            Course
            <select
              name="course"
              value={formCourse}
              onChange={(e) => setFormCourse(e.target.value)}
            >
              {courseOptions(p.teacher)
                .filter((c) => c.status === "Active")
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
            </select>
          </label>
          <label>
            Course module
            <select
              name="moduleId"
              key={formCourse}
              defaultValue={
                editing && editing.course === formCourse
                  ? assignmentModule(editing)?.id
                  : getModules(formCourse)[0]?.id
              }
            >
              {getModules(formCourse).map((m) => (
                <option value={m.id} key={m.id}>
                  {m.code} · {m.title}
                </option>
              ))}
            </select>
          </label>
          <div className="form-row">
            <label>
              Due date
              <input
                name="due"
                type="date"
                defaultValue={editing?.due || "2026-12-04"}
                required
              />
            </label>
            <label>
              Expected feedback
              <input
                name="feedbackDate"
                type="date"
                defaultValue={editing?.feedbackDate || "2026-12-11"}
                required
              />
            </label>
          </div>
          <label>
            Instructions
            <textarea
              name="description"
              defaultValue={editing?.description}
              placeholder="The task, expected outcome, and what students should submit…"
              required
              minLength={10}
            />
          </label>
          <button type="submit" className="primary-button">
            <Plus size={16} />
            {editing ? "Save changes" : "Publish assignment locally"}
          </button>
        </form>
      </Modal>
    );
  }
  if (d.type === "event")
    return (
      <Modal title="Schedule a learning session" onClose={p.close}>
        <form
          className="form-stack"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            if (String(f.get("end")) <= String(f.get("time"))) {
              p.notify("End time must be after the start time.");
              return;
            }
            p.setEvents((prev) => [
              ...prev,
              {
                id: crypto.randomUUID(),
                title: String(f.get("title")),
                course: String(f.get("course")),
                date: String(f.get("date")),
                time: String(f.get("time")),
                end: String(f.get("end")),
                type: String(f.get("type")) as "Lecture" | "Workshop",
                location: String(f.get("location")),
              },
            ]);
            p.notify("Session added to the calendar and course schedule.");
            p.close();
          }}
        >
          <label>
            Session title
            <input
              name="title"
              required
              placeholder="e.g. Strategy in practice"
            />
          </label>
          <label>
            Course
            <select name="course" defaultValue={p.course?.id || "business"}>
              {courseOptions(p.teacher)
                .filter((c) => c.status === "Active")
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
            </select>
          </label>
          <div className="form-row">
            <label>
              Session type
              <select name="type">
                <option>Lecture</option>
                <option>Workshop</option>
              </select>
            </label>
            <label>
              Date
              <input
                type="date"
                name="date"
                defaultValue="2026-11-27"
                required
              />
            </label>
          </div>
          <div className="form-row">
            <label>
              Starts
              <input type="time" name="time" defaultValue="13:00" required />
            </label>
            <label>
              Ends
              <input type="time" name="end" defaultValue="14:30" required />
            </label>
          </div>
          <label>
            Location
            <input
              name="location"
              defaultValue="Online · Live classroom"
              required
            />
          </label>
          <button className="primary-button" type="submit">
            <CalendarDays size={16} />
            Add to calendar
          </button>
        </form>
      </Modal>
    );
  if (d.type === "announcement")
    return (
      <Modal title="Share an announcement" onClose={p.close}>
        <form
          className="form-stack"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            p.setAnnouncements((prev) => [
              {
                id: crypto.randomUUID(),
                title: String(f.get("title")),
                text: String(f.get("text")),
                course: String(f.get("course")),
              },
              ...prev,
            ]);
            p.notify("Announcement posted to the noticeboard.");
            p.close();
          }}
        >
          <label>
            Audience
            <select name="course" defaultValue={p.course?.id || "all"}>
              <option value="all">All students · Campus noticeboard</option>
              {courseOptions(p.teacher).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Title
            <input
              name="title"
              placeholder="What should students know?"
              required
              maxLength={90}
            />
          </label>
          <label>
            Your message
            <textarea
              name="text"
              placeholder="Share the useful details…"
              required
              maxLength={1000}
            />
          </label>
          <button className="primary-button" type="submit">
            <Bell size={16} />
            Post announcement locally
          </button>
        </form>
      </Modal>
    );
  if (d.type === "feedback")
    return (
      <Modal title="Your voice shapes the next chapter" onClose={p.close}>
        <div className="feedback-intro">
          <span className="heading-icon">
            <Sparkles size={26} />
          </span>
          <Badge tone="green">ECO101 · Course completed</Badge>
          <h2>How was Business Economics?</h2>
          <p>
            A minute of your time can make the course better for the next group.
          </p>
        </div>
        {feedbacks.economics ? (
          <div className="submission-success">
            <CheckCircle2 size={28} />
            <div>
              <h3>Thank you for sharing.</h3>
              <p>
                Your course feedback is saved on this device. You rated the
                course {feedbacks.economics.rating} out of 5.
              </p>
            </div>
          </div>
        ) : (
          <form
            className="form-stack"
            onSubmit={(e) => {
              e.preventDefault();
              if (!rating) {
                p.notify("Choose a rating before submitting.");
                return;
              }
              setFeedbacks((prev) => ({
                ...prev,
                economics: {
                  rating,
                  comment: String(new FormData(e.currentTarget).get("comment")),
                },
              }));
              p.notify("Thank you! Your course feedback was saved locally.");
              p.close();
            }}
          >
            <label>Overall learning experience</label>
            <div className="rating-stars">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  type="button"
                  aria-label={`Rate ${n} out of 5`}
                  key={n}
                  onClick={() => setRating(n)}
                  className={n <= rating ? "selected" : ""}
                >
                  <Star
                    size={32}
                    fill={n <= rating ? "currentColor" : "none"}
                  />
                </button>
              ))}
            </div>
            <label>
              What worked well? What could be better?
              <textarea
                name="comment"
                placeholder="Tell us about your experience…"
                required
                minLength={5}
              />
            </label>
            <p className="local-note">
              Frontend demo · This feedback is stored locally and is not sent to
              the school.
            </p>
            <button className="primary-button" disabled={!rating} type="submit">
              Submit feedback
            </button>
          </form>
        )}
      </Modal>
    );
  if (d.type === "resource" && resource)
    return (
      <Modal
        title={
          resource.type === "Recording"
            ? "Recorded lesson"
            : "Learning resource"
        }
        onClose={p.close}
        wide
      >
        <div className="resource-modal-heading">
          <ResourceIconPreview type={resource.type} />
          <div>
            <Badge tone="green">{getCourse(resource.course).title}</Badge>
            <h2>{resource.title}</h2>
            <p className="resource-module-context">
              Module: {resourceModule(resource)?.code} ·{" "}
              {resourceModule(resource)?.title}
            </p>
            <p>{resource.description}</p>
          </div>
        </div>
        {resource.type === "Recording" ? (
          <>
            <div className="recording-player">
              <div className="recording-slide">
                <span className="eyebrow">
                  FEI BUSINESS SCHOOL · RECORDED LESSON
                </span>
                <h2>{resource.title}</h2>
                <p>
                  {
                    transcript[
                      Math.min(Math.floor(playTime / 10), transcript.length - 1)
                    ].text
                  }
                </p>
                <span>Illustrated playback demo · {resource.size}</span>
              </div>
              <button
                className="recording-play"
                onClick={() => setPlaying(!playing)}
                aria-label={
                  playing ? "Pause recording demo" : "Play recording demo"
                }
              >
                {playing ? <Pause size={25} /> : <Play size={25} />}
              </button>
              <div className="recording-timeline">
                <span>
                  {String(Math.floor(playTime / 60)).padStart(2, "0")}:
                  {String(playTime % 60).padStart(2, "0")}
                </span>
                <input
                  aria-label="Recording progress"
                  type="range"
                  min="0"
                  max={parseInt(resource.size) * 60 || 3840}
                  value={playTime}
                  onChange={(e) => setPlayTime(Number(e.target.value))}
                />
                <span>{parseInt(resource.size) || 64}:00</span>
              </div>
            </div>
            <div className="transcript-heading">
              <div>
                <h3>
                  <Sparkles size={17} />
                  AI transcript
                </h3>
                <p>Sample transcript · No AI service is connected.</p>
              </div>
              <button
                className="secondary-button"
                onClick={() => setActiveTranscript(!activeTranscript)}
              >
                {activeTranscript
                  ? "Hide transcript"
                  : "Generate demo transcript"}
              </button>
            </div>
            {activeTranscript && (
              <>
                <label className="search-field">
                  <Search size={16} />
                  <input
                    placeholder="Search this transcript…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </label>
                <div className="transcript-list">
                  {transcript
                    .filter((t) =>
                      t.text.toLowerCase().includes(search.toLowerCase()),
                    )
                    .map((t) => (
                      <button
                        key={t.time}
                        onClick={() => {
                          const [m, s] = t.time.split(":").map(Number);
                          setPlayTime(m * 60 + s);
                          setPlaying(true);
                        }}
                      >
                        <strong>{t.time}</strong>
                        <p>{t.text}</p>
                      </button>
                    ))}
                </div>
                <button
                  className="text-button"
                  onClick={() =>
                    download(
                      resource.title + "-transcript.txt",
                      transcript.map((t) => `${t.time} ${t.text}`).join("\n\n"),
                    )
                  }
                >
                  <Download size={15} />
                  Download transcript
                </button>
              </>
            )}
          </>
        ) : (
          <>
            <div className="document-preview">
              <span className="eyebrow">MYFEI · SAMPLE LEARNING DOCUMENT</span>
              <h2>{resource.title}</h2>
              <p>{resource.description}</p>
              <h3>Start with a clear question</h3>
              <p>
                What do you want to understand? Define the problem, identify
                what you already know, and consider the evidence you need.
              </p>
              <h3>Connect theory to practice</h3>
              <p>
                Use the frameworks from your lectures to explore a real example.
                Look for patterns and reflect on how the concepts apply.
              </p>
              <h3>Your next step</h3>
              <p>
                Capture three insights and one question to bring to your next
                session. Share your thinking with your project group.
              </p>
              <span>This is a sample document for the frontend prototype.</span>
            </div>
            <button
              className="primary-button"
              onClick={() =>
                resource.type === "Dataset"
                  ? download(
                      "sample-market-data.csv",
                      "Segment,Customers,Revenue\nStudents,120,12000\nProfessionals,240,48000\nBusinesses,48,96000",
                      "text/csv",
                    )
                  : download(
                      resource.title + ".txt",
                      `${resource.title}\n\n${resource.description}\n\nSample learning resource for the MYFEI frontend prototype.\n\n1. Define the question.\n2. Gather evidence.\n3. Apply the framework.\n4. Reflect and discuss.`,
                    )
              }
            >
              <Download size={16} />
              Download sample {resource.type === "Dataset" ? "CSV" : "document"}
            </button>
          </>
        )}
      </Modal>
    );
  if (d.type === "upload")
    return (
      <Modal title="Upload course material" onClose={p.close}>
        <form
          className="form-stack"
          onSubmit={(e) => {
            e.preventDefault();
            if (!file) return;
            const f = new FormData(e.currentTarget);
            p.setMaterials((prev) => [
              {
                id: crypto.randomUUID(),
                title: String(f.get("title")),
                course: String(f.get("course")),
                moduleId: String(f.get("moduleId")),
                type: String(f.get("type")),
                size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
                description: String(f.get("description")),
                filename: file.name,
                uploadedAt: "2026-11-25",
              },
              ...prev,
            ]);
            p.notify(
              "Material published locally and visible in the course library.",
            );
            p.close();
          }}
        >
          <p className="form-intro">
            Publish a resource to your course. This demo saves file metadata;
            files are not uploaded to a server.
          </p>
          <label>
            Resource title
            <input
              name="title"
              placeholder="e.g. Week 5 reading & workshop guide"
              required
            />
          </label>
          <label>
            Course
            <select
              name="course"
              value={formCourse}
              onChange={(e) => setFormCourse(e.target.value)}
            >
              {courseOptions(p.teacher).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Course module
            <select name="moduleId" key={formCourse}>
              {getModules(formCourse).map((m) => (
                <option value={m.id} key={m.id}>
                  {m.code} · {m.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Resource type
            <select name="type">
              <option>PDF</option>
              <option>Reading</option>
              <option>Dataset</option>
              <option>Recording</option>
            </select>
          </label>
          <label>
            Description
            <textarea
              name="description"
              placeholder="Help students understand how to use this resource"
              required
            />
          </label>
          <label className="upload-zone">
            <Upload size={25} />
            <strong>
              {file ? file.name : "Choose a document or recording"}
            </strong>
            <input
              type="file"
              required
              aria-label="Course material file"
              onChange={(e) => {
                const next = e.target.files?.[0];
                if (next && next.size > 50 * 1024 * 1024) {
                  p.notify("Choose a file smaller than 50 MB.");
                  e.target.value = "";
                  setFile(null);
                } else setFile(next || null);
              }}
            />
            <span>Up to 50 MB · Local metadata preview</span>
          </label>
          <button type="submit" className="primary-button" disabled={!file}>
            <Upload size={16} />
            Publish material locally
          </button>
        </form>
      </Modal>
    );
  if (d.type === "email")
    return (
      <Modal title="Course email · Local drafts" onClose={p.close}>
        <form
          className="form-stack"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            setEmailDrafts((prev) => [
              ...prev,
              {
                id: crypto.randomUUID(),
                course: String(f.get("course")),
                subject: String(f.get("subject")),
                body: String(f.get("body")),
              },
            ]);
            p.notify("Email draft saved locally. No email was sent.");
            p.close();
          }}
        >
          <p className="form-intro">
            Prepare a message for your course. Email delivery can be connected
            when a backend is added.
          </p>
          <label>
            Recipients
            <select name="course">
              {courseOptions(p.teacher)
                .filter((c) => c.status === "Active")
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} · {c.students} students
                  </option>
                ))}
            </select>
          </label>
          <label>
            Subject
            <input
              name="subject"
              placeholder="A clear, useful subject"
              required
            />
          </label>
          <label>
            Message
            <textarea
              name="body"
              placeholder="Hello everyone,…"
              required
              minLength={5}
            />
          </label>
          <button className="primary-button" type="submit">
            <Mail size={16} />
            Save email draft
          </button>
        </form>
        {emailDrafts.length > 0 && (
          <div className="saved-drafts">
            <h3>Saved drafts</h3>
            {emailDrafts.map((email) => (
              <div key={email.id}>
                <Mail size={17} />
                <span>
                  <strong>{email.subject}</strong>
                  <small>{getCourse(email.course).title}</small>
                  <p>{email.body}</p>
                </span>
              </div>
            ))}
          </div>
        )}
      </Modal>
    );
  if (d.type === "search")
    return (
      <Modal title="Find your next step" onClose={p.close}>
        <label className="search-field">
          <Search size={18} />
          <input
            autoFocus
            placeholder="Search courses, assignments, or resources…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <div className="global-search-results">
          {courseOptions(p.teacher)
            .filter((c) => c.title.toLowerCase().includes(search.toLowerCase()))
            .map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  p.openCourse(c.id);
                  p.close();
                }}
              >
                <BookOpen size={19} />
                <span>
                  <strong>{c.title}</strong>
                  <small>Course · {c.code}</small>
                </span>
              </button>
            ))}
          {p.assignments
            .filter(
              (a) =>
                search && a.title.toLowerCase().includes(search.toLowerCase()),
            )
            .map((a) => (
              <button
                key={a.id}
                onClick={() => p.show({ type: "assignment", id: a.id })}
              >
                <FileText size={19} />
                <span>
                  <strong>{a.title}</strong>
                  <small>Assignment · {getCourse(a.course).title}</small>
                </span>
              </button>
            ))}
          {p.materials
            .filter(
              (r) =>
                search && r.title.toLowerCase().includes(search.toLowerCase()),
            )
            .map((r) => (
              <button
                key={r.id}
                onClick={() => p.show({ type: "resource", id: r.id })}
              >
                <Video size={19} />
                <span>
                  <strong>{r.title}</strong>
                  <small>
                    {r.type} · {getCourse(r.course).title}
                  </small>
                </span>
              </button>
            ))}
        </div>
      </Modal>
    );
  if (d.type === "notifications") {
    const notices = [
      {
        id: "grade",
        icon: CheckCircle2,
        title: "New feedback, a new step forward",
        text: "Your market opportunity analysis has been graded.",
        action: () => p.show({ type: "assignment", id: "a4" }),
      },
      {
        id: "lecture",
        icon: Video,
        title: "Your classroom is ready",
        text: "Business models & innovation · Today at 13:00.",
        action: () => {
          p.joinLecture("business");
          p.close();
        },
      },
      {
        id: "deadline",
        icon: CalendarDays,
        title: "A little reminder for Friday",
        text: "Your Business model canvas is due on 27 November.",
        action: () => p.show({ type: "assignment", id: "a1" }),
      },
      {
        id: "feedback",
        icon: Sparkles,
        title: "How was Business Economics?",
        text: "Your course is complete. Share your feedback.",
        action: () => p.show({ type: "feedback" }),
      },
    ];
    return (
      <Modal title="Your notifications" onClose={p.close}>
        <div className="notifications-top">
          <span>
            {notices.filter((n) => !readNotifications.includes(n.id)).length}{" "}
            unread updates
          </span>
          <button
            className="text-button"
            onClick={() => setReadNotifications(notices.map((n) => n.id))}
          >
            Mark all as read
          </button>
        </div>
        <div className="notification-list">
          {notices.map((n) => (
            <button
              key={n.id}
              className={readNotifications.includes(n.id) ? "read" : ""}
              onClick={() => {
                setReadNotifications((prev) => [...new Set([...prev, n.id])]);
                n.action();
              }}
            >
              <span className="stat-icon">
                <n.icon size={20} />
              </span>
              <div>
                <h3>{n.title}</h3>
                <p>{n.text}</p>
                <small>Today · MYFEI</small>
              </div>
              {!readNotifications.includes(n.id) && <i />}
            </button>
          ))}
        </div>
      </Modal>
    );
  }
  if (d.type === "notice") {
    const notice = p.announcements.find((a) => a.id === d.id);
    return (
      <Modal title="Noticeboard" onClose={p.close}>
        <div className="notice-detail">
          <Badge tone="green">
            {notice?.course === "all"
              ? "Campus life"
              : getCourse(notice?.course || "business").title}
          </Badge>
          <h2>{notice?.title}</h2>
          <p>{notice?.text}</p>
        </div>
      </Modal>
    );
  }
  if (d.type === "profile")
    return (
      <Modal title="Your learning profile" onClose={p.close}>
        <div className="profile-detail">
          <Avatar initials={p.teacher ? "TL" : "AM"} large color="green" />
          <h2>{p.teacher ? "Thomas Lindberg" : "Alex Morgan"}</h2>
          <Badge tone="green">
            {p.teacher ? "Teacher" : "Student"} · FEI Business School
          </Badge>
          <p>Autumn semester 2026 · Stockholm</p>
        </div>
        <div className="profile-facts">
          <span>
            Programme<strong>Business Development & Management</strong>
          </span>
          <span>
            Workspace
            <strong>
              {p.teacher
                ? "Teaching & student preview"
                : "Student learning portal"}
            </strong>
          </span>
          <span>
            Prototype mode<strong>Frontend only · Local demo data</strong>
          </span>
        </div>
      </Modal>
    );
  return (
    <Modal title="A little help along the way" onClose={p.close}>
      <div className="support-content">
        <BookOpen size={34} />
        <h2>Welcome to your learning space.</h2>
        <p>
          Use Courses to find your assignments, materials, recordings, and
          teacher. Your calendar brings sessions and deadlines together.
          Messages keeps your conversations in the portal.
        </p>
        <h3>Need a hand?</h3>
        <p>
          Speak to your course teacher using the message button on your course
          page, or contact your school’s student support team.
        </p>
        <h3>Exploring the teacher view?</h3>
        <p>
          Use the switch in the top bar. You can create assignments, schedule
          sessions, post announcements, save course email drafts, and grade demo
          submissions.
        </p>
        <span className="local-note">
          This prototype runs entirely in your browser. The demo date is 25
          November 2026.
        </span>
      </div>
    </Modal>
  );
}
function ResourceIconPreview({ type }: { type: string }) {
  return (
    <span className="resource-icon">
      {type === "Recording" ? <Video size={25} /> : <FileText size={25} />}
    </span>
  );
}
