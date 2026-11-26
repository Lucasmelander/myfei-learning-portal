import { allCourses, courses, teacherCourses } from "./data";
import type { Assignment, Resource } from "./data";

export type Student = {
  id: string;
  name: string;
  studentNumber: string;
  programme: string;
};
export type CourseModule = {
  id: string;
  courseId: string;
  code: string;
  title: string;
  summary: string;
  credits: number;
  progress: number;
  instructorId: string;
  instructor: string;
  outcomes: string[];
};
export type Enrollment = {
  id: string;
  studentId: string;
  courseId: string;
  term: string;
  enrolledOn: string;
  status: "Enrolled" | "Completed";
  attended: number;
  sessions: number;
  finalGrade: string | null;
};
export type InstructorAssignment = {
  id: string;
  instructorId: string;
  instructor: string;
  courseId: string;
  moduleId: string;
  role: string;
};

const names = [
  "Alex Morgan",
  "Sophie Eriksson",
  "Oliver Chen",
  "Maja Svensson",
  "Noah Larsson",
  "Ella Lind",
  "William Berg",
  "Isabella Holm",
  "Liam Andersson",
  "Alice Ek",
  "Elias Lund",
  "Olivia Dahl",
  "Hugo Strand",
  "Alma Nyberg",
  "Lucas Sand",
  "Freja Karlsson",
  "Adam Lind",
  "Clara West",
  "Leo Björk",
  "Ebba Lindström",
  "Oscar Vik",
  "Vera Lundgren",
  "Nils Bergman",
  "Julia Norén",
  "Theo Falk",
  "Astrid Eng",
  "Arvid Sjöberg",
  "Elsa Wall",
  "Felix Blom",
  "Agnes Sund",
  "Axel Lindahl",
  "Stella Öberg",
  "Emil Norberg",
  "Lilly Ekström",
];
export const students: Student[] = names.map((name, i) => ({
  id: i === 0 ? "s-alex" : `s-${i + 1}`,
  name,
  studentNumber: `FEI-${2026001 + i}`,
  programme: "Business Development & Management",
}));
export const currentStudent = students[0];
const moduleContent: Record<
  string,
  { titles: string[]; summaries: string[]; progress: number[] }
> = {
  business: {
    titles: [
      "Market opportunities",
      "Business models & value creation",
      "Strategy & sustainable growth",
    ],
    summaries: [
      "Identify customer needs and evaluate market evidence.",
      "Connect customer value, delivery, and revenue in a coherent model.",
      "Turn a tested business model into a sustainable growth strategy.",
    ],
    progress: [100, 80, 24],
  },
  marketing: {
    titles: [
      "Audience research",
      "Campaign planning & channels",
      "Measurement & optimization",
    ],
    summaries: [
      "Understand the people and motivations behind your audience.",
      "Build a connected campaign across the right channels.",
      "Measure impact and use evidence to improve a campaign.",
    ],
    progress: [100, 26, 0],
  },
  analytics: {
    titles: [
      "Exploring & preparing data",
      "Visualizing insights",
      "Communicating recommendations",
    ],
    summaries: [
      "Prepare a reliable dataset and explore its patterns.",
      "Choose visualizations that make analytical findings clear.",
      "Translate evidence into a concise, actionable recommendation.",
    ],
    progress: [100, 100, 25],
  },
  leadership: {
    titles: [
      "Your leadership approach",
      "Team dynamics & collaboration",
      "Leading through change",
    ],
    summaries: [
      "Reflect on your values, strengths, and leadership habits.",
      "Build trust and work effectively across different perspectives.",
      "Practice guiding a team through uncertainty.",
    ],
    progress: [70, 20, 0],
  },
  economics: {
    titles: [
      "Business economics foundations",
      "Financial statements",
      "Commercial decision-making",
    ],
    summaries: [
      "Understand costs, revenue, and economic value.",
      "Interpret the information in business financial statements.",
      "Apply financial evidence to practical business decisions.",
    ],
    progress: [100, 100, 100],
  },
  project: {
    titles: [
      "Project scope & stakeholders",
      "Planning & risk management",
      "Delivery & evaluation",
    ],
    summaries: [
      "Define a useful project brief and stakeholder responsibilities.",
      "Build a realistic plan and evaluate project risks.",
      "Track delivery, communicate changes, and reflect on outcomes.",
    ],
    progress: [100, 62, 0],
  },
  entrepreneurship: {
    titles: [
      "Problems worth solving",
      "Customer discovery",
      "Testing a venture",
    ],
    summaries: [
      "Find a meaningful problem and examine its context.",
      "Learn from potential customers through structured interviews.",
      "Design a small experiment to test a venture assumption.",
    ],
    progress: [85, 23, 0],
  },
};
export const modules: CourseModule[] = allCourses.flatMap((course) =>
  moduleContent[course.id].titles.map((title, i) => ({
    id: `${course.id}-m${i + 1}`,
    courseId: course.id,
    code: `${course.code}-M${i + 1}`,
    title,
    summary: moduleContent[course.id].summaries[i],
    credits: 5,
    progress: moduleContent[course.id].progress[i],
    instructorId: `i-${course.initials.toLowerCase()}`,
    instructor: course.teacher,
    outcomes: [
      moduleContent[course.id].summaries[i],
      i === 0
        ? "Explain the core concepts using a relevant example."
        : i === 1
          ? "Apply a course framework to a practical task."
          : "Evaluate your approach and communicate the next step.",
    ],
  })),
);
export const instructorAssignments: InstructorAssignment[] = modules.map(
  (m) => ({
    id: `ia-${m.id}`,
    instructorId: m.instructorId,
    instructor: m.instructor,
    courseId: m.courseId,
    moduleId: m.id,
    role: "Module instructor",
  }),
);
const attendanceByCourse: Record<string, [number, number]> = {
  business: [11, 12],
  marketing: [9, 10],
  analytics: [15, 16],
  leadership: [10, 12],
  economics: [12, 12],
  project: [8, 10],
  entrepreneurship: [7, 8],
};
export const enrollments: Enrollment[] = allCourses.flatMap((course) =>
  students
    .filter((s) => s.id !== "s-alex" || courses.some((c) => c.id === course.id))
    .slice(0, course.students)
    .map((student, i) => ({
      id: `en-${course.id}-${student.id}`,
      studentId: student.id,
      courseId: course.id,
      term: "Autumn 2026",
      enrolledOn: "2026-08-24",
      status: course.status === "Completed" ? "Completed" : "Enrolled",
      attended: Math.max(0, attendanceByCourse[course.id][0] - (i % 3)),
      sessions: attendanceByCourse[course.id][1],
      finalGrade: course.status === "Completed" ? "B" : null,
    })),
);
export const getModules = (courseId: string) =>
  modules.filter((m) => m.courseId === courseId);
export const getModule = (id: string) => modules.find((m) => m.id === id);
export const getEnrollment = (courseId: string, studentId = "s-alex") =>
  enrollments.find((e) => e.courseId === courseId && e.studentId === studentId);
export const studentEnrollments = enrollments.filter(
  (e) => e.studentId === currentStudent.id,
);
export const studentProgress = Math.round(
  courses.reduce((n, c) => n + c.progress, 0) / courses.length,
);
export const studentAttendance = {
  attended: studentEnrollments.reduce((n, e) => n + e.attended, 0),
  sessions: studentEnrollments.reduce((n, e) => n + e.sessions, 0),
};
export const attendancePercent = (attended: number, sessions: number) =>
  sessions ? Math.round((attended / sessions) * 100) : 0;
const assignmentModules: Record<string, number> = {
  a1: 2,
  a2: 2,
  a3: 3,
  a4: 1,
  a5: 1,
  a6: 1,
  a7: 2,
  a8: 2,
};
const resourceModules: Record<string, number> = {
  r1: 2,
  r2: 2,
  r3: 2,
  r4: 3,
  r5: 1,
  r6: 1,
  r7: 1,
  r8: 2,
  r9: 2,
  r10: 2,
  r11: 1,
  r12: 2,
  r13: 2,
  r14: 1,
  r15: 3,
};
export function assignmentModule(a: Assignment) {
  return (
    modules.find((m) => m.id === a.moduleId && m.courseId === a.course) ||
    getModules(a.course)[(assignmentModules[a.id] || 3) - 1]
  );
}
export function resourceModule(r: Resource) {
  return (
    modules.find((m) => m.id === r.moduleId && m.courseId === r.course) ||
    getModules(r.course)[(resourceModules[r.id] || 1) - 1]
  );
}
export function moduleAttendance(module: CourseModule, studentId = "s-alex") {
  const enrollment = getEnrollment(module.courseId, studentId);
  if (!enrollment) return { attended: 0, sessions: 0 };
  const index = getModules(module.courseId).findIndex(
      (m) => m.id === module.id,
    ),
    base = Math.floor(enrollment.sessions / 3),
    before = index * base,
    sessions = index === 2 ? enrollment.sessions - base * 2 : base;
  return {
    sessions,
    attended: Math.max(0, Math.min(sessions, enrollment.attended - before)),
  };
}
export const teachingEnrollments = enrollments.filter((e) =>
  teacherCourses.some((c) => c.id === e.courseId),
);
