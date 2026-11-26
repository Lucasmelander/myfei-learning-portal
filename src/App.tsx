import { useState, useEffect, useCallback } from "react";
import SettingsPanel from "./components/SettingsPanel";
import MyStudies from "./pages/MyStudies";
import Calendar from "./pages/Calendar";
import Grades from "./pages/Grades";
import Messages from "./pages/Messages";
import Groups from "./pages/Groups";
import LibraryPage from "./pages/Library";
import CourseDetail from "./pages/CourseDetail";
import TeacherGradebook from "./pages/TeacherGradebook";
import TeacherDashboard from "./pages/TeacherDashboard";
import TeacherCourse from "./pages/TeacherCourse";
import LiveClassroom from "./pages/LiveClassroom";
import PortalDialogs from "./components/PortalDialogs";
import type { DialogState } from "./components/PortalDialogs";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Assignments from "./pages/Assignments";
import {
  initialAssignments,
  initialEvents,
  initialConversations,
  courses,
  getCourse,
  resources,
  teacherCourses,
} from "./data";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { Avatar, Toast } from "./components/ui";
import {
  LayoutDashboard,
  BookOpen,
  FileCheck2,
  CalendarDays,
  GraduationCap,
  MessagesSquare,
  Users,
  Library,
  Video,
  Search,
  Bell,
  ChevronDown,
  ArrowUpRight,
  HelpCircle,
  Menu,
  PanelLeftClose,
  Settings2,
} from "lucide-react";
import type { Page, PortalProps, Announcement, Group } from "./types";
const navigation = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Courses", icon: BookOpen },
  { label: "My studies", icon: GraduationCap },
  { label: "Assignments", icon: FileCheck2 },
  { label: "Calendar", icon: CalendarDays },
  { label: "Grades", icon: GraduationCap },
  { label: "Messages", icon: MessagesSquare },
  { label: "Groups", icon: Users },
  { label: "Library", icon: Library },
] as const;
export default function App() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const closeSettings = useCallback(() => setSettingsOpen(false), []);
  function openSettings() {
    setMobile(false);
    setSettingsOpen(true);
  }
  const [page, setPage] = useState<Page>("Dashboard"),
    [teacher, setTeacher] = useState(false),
    [courseId, setCourseId] = useState<string | null>(null),
    [toast, setToast] = useState(""),
    [mobile, setMobile] = useState(false),
    [dialog, setDialog] = useState<DialogState>(null),
    [selectedConversation, setSelectedConversation] = useState("m1"),
    [lectureCourse, setLectureCourse] = useState("business");
  const [materials, setMaterials] = useLocalStorage(
    "myfei.materials.v1",
    resources,
  );
  const [assignments, setAssignments] = useLocalStorage(
      "myfei.assignments.v1",
      initialAssignments,
    ),
    [events, setEvents] = useLocalStorage("myfei.events.v1", initialEvents),
    [conversations, setConversations] = useLocalStorage(
      "myfei.messages.v1",
      initialConversations,
    );
  const [announcements, setAnnouncements] = useLocalStorage<Announcement[]>(
    "myfei.announcements.v1",
    [
      {
        id: "n1",
        title: "Your next big idea starts here",
        text: "Join our entrepreneurship evening on 3 December. Meet founders, ask questions, get inspired.",
        course: "all",
      },
      {
        id: "n2",
        title: "New resources for your project",
        text: "The business model canvas template and this week’s reading are now in your course materials.",
        course: "business",
      },
    ],
  );
  const [groups, setGroups] = useLocalStorage<Group[]>("myfei.groups.v1", [
    {
      id: "m4",
      name: "Project Atlas",
      course: "business",
      members: [
        "Alex Morgan",
        "Sophie Eriksson",
        "Oliver Chen",
        "Maja Svensson",
      ],
      description: "Turning a big idea into a sustainable business model.",
    },
    {
      id: "m5",
      name: "Data Collective",
      course: "analytics",
      members: ["Alex Morgan", "Noah Larsson", "Ella Lind", "William Berg"],
      description: "Finding the story behind the numbers.",
    },
  ]);
  useEffect(() => {
    try {
      if (localStorage.getItem("myfei.seed.v2")) return;
      setAssignments((prev) => [
        ...prev,
        ...initialAssignments.filter((a) => !prev.some((x) => x.id === a.id)),
      ]);
      setEvents((prev) => [
        ...prev,
        ...initialEvents.filter((e) => !prev.some((x) => x.id === e.id)),
      ]);
      setMaterials((prev) => [
        ...prev,
        ...resources.filter((r) => !prev.some((x) => x.id === r.id)),
      ]);
      localStorage.setItem("myfei.seed.v2", "true");
    } catch {
      /* Continue with session state if browser storage is unavailable. */
    }
  }, []);
  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 4500);
  }
  function navigate(next: Page) {
    setPage(next);
    setCourseId(null);
    setMobile(false);
    window.scrollTo(0, 0);
  }
  const availableCourses = teacher ? teacherCourses : courses;
  const visibleAssignments = assignments.filter((a) =>
    availableCourses.some((c) => c.id === a.course),
  );
  const props: PortalProps = {
    teacher,
    page,
    materials,
    setMaterials,
    navigate,
    openCourse: (id) => {
      setCourseId(id);
      setPage("Courses");
      setMobile(false);
      window.scrollTo(0, 0);
    },
    assignments: visibleAssignments,
    setAssignments: (next) =>
      setAssignments((prev) => {
        const visible = prev.filter((a) =>
          availableCourses.some((c) => c.id === a.course),
        );
        const result = typeof next === "function" ? next(visible) : next;
        return [
          ...prev.filter(
            (a) => !availableCourses.some((c) => c.id === a.course),
          ),
          ...result,
        ];
      }),
    events,
    setEvents,
    conversations,
    setConversations,
    announcements,
    setAnnouncements,
    groups,
    setGroups,
    notify,
    openAssignment: (a) => setDialog({ type: "assignment", id: a.id }),
    joinLecture: (id = "business") => {
      setLectureCourse(id);
      navigate("Live classroom");
    },
    openResource: (id) => setDialog({ type: "resource", id }),
    openFeedback: () => setDialog({ type: "feedback" }),
    openEvent: () => setDialog({ type: "event" }),
    openNewAssignment: () => setDialog({ type: "newAssignment" }),
    openAnnouncement: () => setDialog({ type: "announcement" }),
    openUpload: () => setDialog({ type: "upload" }),
    openNotice: (id) => setDialog({ type: "notice", id }),
    course: courseId ? getCourse(courseId) : null,
    startConversation: (id) => {
      if (
        id === "m1" ||
        id === "m2" ||
        conversations.some((c) => c.id === id)
      ) {
        setSelectedConversation(id);
      } else {
        const teacherCourse =
          id === "teacher-analytics"
            ? courses[2]
            : id === "teacher-leadership"
              ? courses[3]
              : courses[0];
        setConversations((prev) => [
          ...prev,
          {
            id,
            name: teacherCourse.teacher,
            initials: teacherCourse.initials,
            role: "Teacher",
            course: teacherCourse.id,
            unread: 0,
            messages: [],
          },
        ]);
        setSelectedConversation(id);
      }
      navigate("Messages");
    },
  };
  function pageContent() {
    switch (page) {
      case "Dashboard":
        return teacher ? (
          <TeacherDashboard {...props} />
        ) : (
          <Dashboard {...props} />
        );
      case "Courses":
        return courseId ? (
          teacher ? (
            <TeacherCourse key={courseId} {...props} />
          ) : (
            <CourseDetail key={courseId} {...props} />
          )
        ) : (
          <Courses {...props} />
        );
      case "My studies":
        return <MyStudies {...props} />;
      case "Assignments":
        return <Assignments {...props} />;
      case "Calendar":
        return <Calendar {...props} />;
      case "Grades":
        return teacher ? (
          <TeacherGradebook {...props} />
        ) : (
          <Grades {...props} />
        );
      case "Messages":
        return (
          <Messages
            {...props}
            selectedConversation={selectedConversation}
            onSelect={setSelectedConversation}
            openEmail={() => setDialog({ type: "email" })}
          />
        );
      case "Groups":
        return <Groups {...props} />;
      case "Library":
        return <LibraryPage {...props} />;
      case "Live classroom":
        return (
          <LiveClassroom
            key={lectureCourse}
            {...props}
            lectureCourse={lectureCourse}
          />
        );
    }
  }

  return (
    <div className={`app-shell ${teacher ? "teacher-mode" : ""}`}>
      <aside className={`sidebar ${mobile ? "mobile-open" : ""}`}>
        <a
          href="#"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            navigate("Dashboard");
          }}
        >
          <span className="brand-mark">
            M<span />
          </span>
          <span>
            myfei<span className="brand-dot">.</span>
          </span>
        </a>
        <div className="workspace-label">
          {teacher ? "TEACHING WORKSPACE" : "YOUR LEARNING SPACE"}
        </div>
        <nav>
          {navigation.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${page === item.label ? "active" : ""}`}
              aria-current={page === item.label ? "page" : undefined}
              onClick={() => navigate(item.label)}
            >
              <item.icon size={19} />
              <span>
                {item.label === "My studies" && teacher
                  ? "Enrollments"
                  : item.label === "Grades" && teacher
                    ? "Gradebook"
                    : item.label}
              </span>
              {item.label === "Messages" && (
                <span className="nav-count">
                  {conversations.reduce((n, c) => n + c.unread, 0)}
                </span>
              )}
              {item.label === "Dashboard" && page === "Dashboard" && (
                <span className="nav-active-dot" />
              )}
            </button>
          ))}
        </nav>
        <div className="sidebar-classroom">
          <span className="classroom-icon">
            <Video size={21} />
          </span>
          <h3>
            {teacher ? "Your next great session." : "A seat in the front row."}
          </h3>
          <p>
            {teacher ? "Bring your ideas to life." : "Your next idea is one"}
            <br />
            {teacher ? "Connect with your students." : "conversation away."}
          </p>
          <button onClick={() => props.joinLecture("business")}>
            Live classroom
            <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="sidebar-bottom">
          <button
            className="help-button settings-nav-button"
            onClick={openSettings}
          >
            <Settings2 size={19} />
            Settings & preferences
          </button>
          <button
            className="help-button"
            onClick={() => setDialog({ type: "help" })}
          >
            <HelpCircle size={19} />
            Help & support
            <ArrowUpRight size={15} />
          </button>
          <div className="semester">
            <span />
            Autumn semester 2026
          </div>
          <button className="mobile-close" onClick={() => setMobile(false)}>
            <PanelLeftClose size={17} /> Close navigation
          </button>
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu icon-button"
              onClick={() => setMobile(!mobile)}
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>
            <span className="topbar-school">FEI Business School</span>
            <span className="topbar-divider" />
            <span className="topbar-semester">
              Autumn 2026
              <ChevronDown size={13} />
            </span>
          </div>
          <div className="topbar-actions">
            <button
              className="mode-switch"
              onClick={() => {
                setTeacher(!teacher);
                setSelectedConversation(teacher ? "m1" : "m3");
                if (
                  courseId &&
                  !(teacher ? courses : teacherCourses).some(
                    (c) => c.id === courseId,
                  )
                )
                  setCourseId(null);
              }}
              aria-label={`Switch to ${teacher ? "student" : "teacher"} mode`}
            >
              <GraduationCap size={17} />
              <span>{teacher ? "Teacher view" : "Student view"}</span>
              <span className={`switch-track ${teacher ? "on" : ""}`}>
                <i />
              </span>
            </button>
            <span className="action-divider" />
            <button
              className="icon-button"
              aria-label="Search portal"
              onClick={() => setDialog({ type: "search" })}
            >
              <Search size={20} />
            </button>
            <button
              className="icon-button notification-button"
              aria-label="Notifications"
              onClick={() => setDialog({ type: "notifications" })}
            >
              <Bell size={20} />
              <i />
            </button>
            <button
              className="icon-button settings-header-button"
              aria-label="Open personalization settings"
              title="Personalization settings"
              onClick={openSettings}
            >
              <Settings2 size={20} />
            </button>
            <span className="action-divider" />
            <button
              className="profile-button"
              onClick={() => setDialog({ type: "profile" })}
            >
              <Avatar initials={teacher ? "TL" : "AM"} />
              <span>
                <strong>{teacher ? "Thomas Lindberg" : "Alex Morgan"}</strong>
                <small>{teacher ? "Teacher" : "Student"}</small>
              </span>
              <ChevronDown size={14} />
            </button>
          </div>
        </header>
        <main>{pageContent()}</main>
      </div>
      <PortalDialogs
        {...props}
        dialog={dialog}
        close={() => setDialog(null)}
        show={setDialog}
      />
      {settingsOpen && <SettingsPanel onClose={closeSettings} />}
      {toast && <Toast text={toast} />}
    </div>
  );
}
