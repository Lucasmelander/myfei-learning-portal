import type {
  Assignment,
  CalendarEvent,
  Conversation,
  Course,
  Resource,
} from "./data";
export type Page =
  | "Dashboard"
  | "Courses"
  | "My studies"
  | "Assignments"
  | "Calendar"
  | "Grades"
  | "Messages"
  | "Groups"
  | "Library"
  | "Live classroom";
export type Announcement = {
  id: string;
  title: string;
  text: string;
  course: string;
};
export type Group = {
  id: string;
  name: string;
  course: string;
  members: string[];
  description: string;
};
export type PortalProps = {
  teacher: boolean;
  page: Page;
  materials: Resource[];
  setMaterials: (next: Resource[] | ((prev: Resource[]) => Resource[])) => void;
  navigate: (page: Page) => void;
  openCourse: (id: string) => void;
  assignments: Assignment[];
  setAssignments: (
    next: Assignment[] | ((prev: Assignment[]) => Assignment[]),
  ) => void;
  events: CalendarEvent[];
  setEvents: (
    next: CalendarEvent[] | ((prev: CalendarEvent[]) => CalendarEvent[]),
  ) => void;
  conversations: Conversation[];
  setConversations: (
    next: Conversation[] | ((prev: Conversation[]) => Conversation[]),
  ) => void;
  announcements: Announcement[];
  setAnnouncements: (
    next: Announcement[] | ((prev: Announcement[]) => Announcement[]),
  ) => void;
  groups: Group[];
  setGroups: (next: Group[] | ((prev: Group[]) => Group[])) => void;
  notify: (message: string) => void;
  openAssignment: (a: Assignment) => void;
  joinLecture: (course?: string) => void;
  openResource: (id: string) => void;
  openFeedback: () => void;
  openEvent: () => void;
  openNewAssignment: () => void;
  openAnnouncement: () => void;
  openUpload: () => void;
  openNotice: (id: string) => void;
  course: Course | null;
  startConversation: (id: string) => void;
};
