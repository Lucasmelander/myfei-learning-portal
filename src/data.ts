export type Course = {
  id: string;
  code: string;
  title: string;
  teacher: string;
  initials: string;
  category: string;
  progress: number;
  students: number;
  color: string;
  art: string;
  next: string;
  status: "Active" | "Completed";
  description: string;
};
export const courses: Course[] = [
  {
    id: "business",
    code: "BUS201",
    title: "Business Development",
    teacher: "Thomas Lindberg",
    initials: "TL",
    category: "Business",
    progress: 68,
    students: 32,
    color: "green",
    art: "business",
    next: "Next lecture today, 13:00",
    status: "Active",
    description:
      "Turn ideas into impact. Explore business models, strategy, and sustainable growth through real-world cases and collaborative projects.",
  },
  {
    id: "marketing",
    code: "MKT102",
    title: "Digital Marketing",
    teacher: "Emma Andersson",
    initials: "EA",
    category: "Marketing",
    progress: 42,
    students: 28,
    color: "pink",
    art: "marketing",
    next: "Next lecture Thu, 10:00",
    status: "Active",
    description:
      "Build meaningful connections in a digital world. Learn audience research, content strategy, search, and campaign measurement.",
  },
  {
    id: "analytics",
    code: "DAT203",
    title: "Data & Analytics",
    teacher: "Johan Nilsson",
    initials: "JN",
    category: "Technology",
    progress: 75,
    students: 30,
    color: "blue",
    art: "analytics",
    next: "Next lecture Fri, 09:00",
    status: "Active",
    description:
      "Make confident decisions with data. Learn how to explore datasets, visualize insights, and communicate the story behind the numbers.",
  },
  {
    id: "leadership",
    code: "LDR101",
    title: "Leadership & Collaboration",
    teacher: "Sofia Berg",
    initials: "SB",
    category: "Leadership",
    progress: 30,
    students: 32,
    color: "orange",
    art: "leadership",
    next: "Next lecture Mon, 11:00",
    status: "Active",
    description:
      "Develop your own leadership style and learn to build inclusive, effective teams through practical workshops.",
  },
  {
    id: "economics",
    code: "ECO101",
    title: "Business Economics",
    teacher: "Thomas Lindberg",
    initials: "TL",
    category: "Business",
    progress: 100,
    students: 32,
    color: "purple",
    art: "analytics",
    next: "Course completed · feedback available",
    status: "Completed",
    description:
      "Understand the foundations of business economics, financial statements, and commercial decision-making.",
  },
];
export type Assignment = {
  moduleId?: string;
  id: string;
  course: string;
  title: string;
  due: string;
  feedbackDate: string;
  status: "To do" | "Submitted" | "Graded";
  grade: string;
  submitted: number;
  description: string;
  file?: string;
  feedback?: string;
};
export const initialAssignments: Assignment[] = [
  {
    id: "a1",
    course: "business",
    title: "Business model canvas",
    due: "2026-11-27",
    feedbackDate: "2026-12-04",
    status: "To do",
    grade: "",
    submitted: 24,
    description:
      "Develop a business model canvas for your chosen company. Cover all nine building blocks and explain how they connect. Submit a PDF of your canvas and a 500-word reflection.",
  },
  {
    id: "a2",
    course: "marketing",
    title: "Campaign strategy",
    due: "2026-11-29",
    feedbackDate: "2026-12-07",
    status: "To do",
    grade: "",
    submitted: 16,
    description:
      "Create a digital campaign strategy for a brand of your choice. Include your target audience, key channels, creative concept, timeline, and success metrics.",
  },
  {
    id: "a3",
    course: "analytics",
    title: "Data visualization report",
    due: "2026-12-02",
    feedbackDate: "2026-12-09",
    status: "To do",
    grade: "",
    submitted: 12,
    description:
      "Explore the course sample dataset and produce three visualizations. Explain the choice of chart types and summarize actionable insights in a concise report.",
  },
  {
    id: "a4",
    course: "business",
    title: "Market opportunity analysis",
    due: "2026-11-20",
    feedbackDate: "2026-11-25",
    status: "Graded",
    grade: "A",
    submitted: 32,
    description:
      "Identify a market opportunity and evaluate its feasibility using market research.",
    feedback:
      "Excellent analysis, Alex. Your market research is thorough and your recommendations are well supported. Keep developing your financial assumptions.",
  },
  {
    id: "a5",
    course: "leadership",
    title: "Personal leadership reflection",
    due: "2026-12-04",
    feedbackDate: "2026-12-11",
    status: "To do",
    grade: "",
    submitted: 8,
    description:
      "Reflect on your personal leadership style. Use two examples from your group work and connect them to the models discussed in class.",
  },
  {
    id: "a7",
    course: "project",
    title: "Project planning & risk register",
    due: "2026-11-30",
    feedbackDate: "2026-12-07",
    status: "To do",
    grade: "",
    submitted: 19,
    description:
      "Build a project plan with milestones, stakeholders, and a prioritized risk register. Submit your plan and a short explanation of your approach.",
  },
  {
    id: "a8",
    course: "entrepreneurship",
    title: "Customer discovery report",
    due: "2026-12-03",
    feedbackDate: "2026-12-10",
    status: "To do",
    grade: "",
    submitted: 14,
    description:
      "Interview five potential customers, identify patterns in their needs, and reflect on the assumptions you need to test next.",
  },
  {
    id: "a6",
    course: "analytics",
    title: "Exploratory data analysis",
    due: "2026-11-23",
    feedbackDate: "2026-11-30",
    status: "Submitted",
    grade: "",
    submitted: 29,
    description:
      "Clean and explore a sample dataset, document your process, and submit your findings.",
    file: "alex_exploratory_analysis.pdf",
  },
];
export type CalendarEvent = {
  id: string;
  title: string;
  course: string;
  date: string;
  time: string;
  end: string;
  type: "Lecture" | "Workshop" | "Deadline";
  location: string;
};
export const initialEvents: CalendarEvent[] = [
  {
    id: "e1",
    title: "Business models & innovation",
    course: "business",
    date: "2026-11-25",
    time: "13:00",
    end: "14:30",
    type: "Lecture",
    location: "Online · Live classroom",
  },
  {
    id: "e2",
    title: "Group project check-in",
    course: "leadership",
    date: "2026-11-25",
    time: "15:00",
    end: "16:00",
    type: "Workshop",
    location: "Room A204 · Stockholm",
  },
  {
    id: "e3",
    title: "Content that connects",
    course: "marketing",
    date: "2026-11-26",
    time: "10:00",
    end: "11:30",
    type: "Lecture",
    location: "Online · Live classroom",
  },
  {
    id: "e4",
    title: "Storytelling with data",
    course: "analytics",
    date: "2026-11-27",
    time: "09:00",
    end: "10:30",
    type: "Lecture",
    location: "Online · Live classroom",
  },
  {
    id: "e5",
    title: "Building effective teams",
    course: "leadership",
    date: "2026-11-30",
    time: "11:00",
    end: "12:30",
    type: "Workshop",
    location: "Room A204 · Stockholm",
  },
  {
    id: "e7",
    title: "Planning for the unexpected",
    course: "project",
    date: "2026-11-26",
    time: "14:00",
    end: "15:30",
    type: "Lecture",
    location: "Online · Live classroom",
  },
  {
    id: "e8",
    title: "Customer discovery in practice",
    course: "entrepreneurship",
    date: "2026-11-27",
    time: "11:00",
    end: "12:30",
    type: "Workshop",
    location: "Online · Live classroom",
  },
  {
    id: "e6",
    title: "Strategy in practice",
    course: "business",
    date: "2026-12-02",
    time: "13:00",
    end: "14:30",
    type: "Lecture",
    location: "Online · Live classroom",
  },
];
export type Message = { id: string; from: string; text: string; time: string };
export type Conversation = {
  id: string;
  name: string;
  initials: string;
  role: string;
  course: string;
  unread: number;
  messages: Message[];
};
export const initialConversations: Conversation[] = [
  {
    id: "m1",
    name: "Thomas Lindberg",
    initials: "TL",
    role: "Teacher",
    course: "business",
    unread: 1,
    messages: [
      {
        id: "m11",
        from: "Thomas Lindberg",
        text: "Hi Alex! Your market opportunity analysis was excellent. I have added some feedback — have a look when you get a chance.",
        time: "10:42",
      },
      {
        id: "m12",
        from: "You",
        text: "Thank you, Thomas! I’ll take a look before today’s lecture.",
        time: "10:45",
      },
      {
        id: "m13",
        from: "Thomas Lindberg",
        text: "Perfect. We’ll build on those ideas in our business model session today. See you there!",
        time: "10:46",
      },
    ],
  },
  {
    id: "m2",
    name: "Emma Andersson",
    initials: "EA",
    role: "Teacher",
    course: "marketing",
    unread: 0,
    messages: [
      {
        id: "m21",
        from: "Emma Andersson",
        text: "Hi! A quick reminder to include your channel strategy in the campaign assignment. The resources from last week should help.",
        time: "Yesterday",
      },
    ],
  },
  {
    id: "m3",
    name: "Sophie Eriksson",
    initials: "SE",
    role: "Student",
    course: "business",
    unread: 1,
    messages: [
      {
        id: "m31",
        from: "Sophie Eriksson",
        text: "Hey! Should we meet in the group room before the lecture to review our canvas?",
        time: "09:15",
      },
    ],
  },
  {
    id: "m4",
    name: "Project Atlas",
    initials: "PA",
    role: "Group",
    course: "business",
    unread: 0,
    messages: [
      {
        id: "m41",
        from: "Oliver Chen",
        text: "I’ve added the customer research to our shared resources. Ready for our check-in!",
        time: "Yesterday",
      },
      {
        id: "m42",
        from: "Maja Svensson",
        text: "Looks great! I’ll bring the updated value proposition.",
        time: "Yesterday",
      },
    ],
  },
  {
    id: "m5",
    name: "Data Collective",
    initials: "DC",
    role: "Group",
    course: "analytics",
    unread: 0,
    messages: [
      {
        id: "m51",
        from: "Noah Larsson",
        text: "The new dataset is ready. Let’s each pick a chart to explore.",
        time: "Monday",
      },
    ],
  },
];
export type Resource = {
  moduleId?: string;
  id: string;
  title: string;
  course: string;
  type: string;
  size: string;
  description: string;
  filename?: string;
  uploadedAt?: string;
};
export const resources: Resource[] = [
  {
    id: "r1",
    title: "The business model canvas",
    course: "business",
    type: "PDF",
    size: "2.4 MB",
    description: "A practical guide and editable canvas template.",
  },
  {
    id: "r2",
    title: "Business models & innovation",
    course: "business",
    type: "Recording",
    size: "64 min",
    description: "Recorded lecture with a demo AI transcript.",
  },
  {
    id: "r3",
    title: "Digital marketing playbook",
    course: "marketing",
    type: "PDF",
    size: "4.1 MB",
    description: "Core frameworks for planning a digital campaign.",
  },
  {
    id: "r4",
    title: "Storytelling with data",
    course: "analytics",
    type: "Recording",
    size: "52 min",
    description: "Turn analytical findings into compelling stories.",
  },
  {
    id: "r5",
    title: "Market research dataset",
    course: "analytics",
    type: "Dataset",
    size: "1.2 MB",
    description: "Sample market data for your next analysis.",
  },
  {
    id: "r6",
    title: "The collaborative leader",
    course: "leadership",
    type: "Reading",
    size: "12 min read",
    description: "An introduction to building trust in teams.",
  },
  {
    id: "r8",
    title: "Building effective teams",
    course: "leadership",
    type: "Recording",
    size: "48 min",
    description: "A recorded workshop on collaboration and team dynamics.",
  },
  {
    id: "r9",
    title: "Content strategy fundamentals",
    course: "marketing",
    type: "Recording",
    size: "56 min",
    description: "Plan meaningful content across your key channels.",
  },
  {
    id: "r10",
    title: "Project planning toolkit",
    course: "project",
    type: "PDF",
    size: "1.8 MB",
    description:
      "Milestone planning, stakeholder mapping, and risk register templates.",
  },
  {
    id: "r11",
    title: "From brief to project plan",
    course: "project",
    type: "Recording",
    size: "45 min",
    description: "A practical walkthrough of your first project plan.",
  },
  {
    id: "r12",
    title: "Customer interview guide",
    course: "entrepreneurship",
    type: "PDF",
    size: "980 KB",
    description:
      "Ask better questions and learn what your customers actually need.",
  },
  {
    id: "r13",
    title: "Finding your first customers",
    course: "entrepreneurship",
    type: "Recording",
    size: "50 min",
    description: "Explore the foundations of effective customer discovery.",
  },
  {
    id: "r14",
    title: "Economics revision guide",
    course: "economics",
    type: "PDF",
    size: "2.2 MB",
    description: "A summary of the key concepts from Business Economics.",
  },
  {
    id: "r15",
    title: "Understanding financial decisions",
    course: "economics",
    type: "Recording",
    size: "58 min",
    description: "Review the final economics session and key takeaways.",
  },
  {
    id: "r7",
    title: "Audience research worksheet",
    course: "marketing",
    type: "PDF",
    size: "840 KB",
    description: "A structured approach to understanding your audience.",
  },
];
export const transcript = [
  {
    time: "00:00",
    text: "Welcome, everyone. Today we’re exploring how a business model connects the value you create with the people who need it.",
  },
  {
    time: "02:18",
    text: "Start with the customer segment. Who are you helping, and what are they trying to achieve? Be specific about the problem before proposing a solution.",
  },
  {
    time: "08:42",
    text: "Your value proposition describes the benefit a customer gets from your product or service. Think about both practical needs and emotional outcomes.",
  },
  {
    time: "15:30",
    text: "The nine building blocks of the business model canvas work together. A change in your channels can affect your costs, customer relationships, and revenue streams.",
  },
  {
    time: "24:10",
    text: "Let’s look at a subscription model. Predictable revenue is valuable, but the relationship only works when customers continue to receive meaningful value.",
  },
  {
    time: "36:45",
    text: "For your assignment, test your assumptions. Talk to customers, look for evidence, and be clear about what you know and what you still need to validate.",
  },
];
export const teacherCourses: Course[] = [
  courses[0],
  {
    ...courses[3],
    id: "project",
    code: "PRJ204",
    title: "Project Management",
    teacher: "Thomas Lindberg",
    initials: "TL",
    category: "Management",
    progress: 54,
    students: 26,
    next: "Next lecture Thu, 14:00",
    description:
      "Give your students the frameworks and confidence to lead meaningful projects, from first brief to final delivery.",
  },
  {
    ...courses[1],
    id: "entrepreneurship",
    code: "ENT301",
    title: "Entrepreneurship",
    teacher: "Thomas Lindberg",
    initials: "TL",
    category: "Business",
    progress: 36,
    students: 24,
    next: "Next lecture Fri, 11:00",
    description:
      "Help the next generation of founders turn a customer problem into a tested business opportunity.",
  },
];
export const allCourses = [
  ...courses,
  ...teacherCourses.filter((c) => !courses.some((s) => s.id === c.id)),
];
export const courseOptions = (teacher: boolean) =>
  teacher ? teacherCourses : courses;
export const getCourse = (id: string) =>
  allCourses.find((c) => c.id === id) || courses[0];
export const formatDate = (
  date: string,
  options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" },
) => new Date(date + "T12:00:00").toLocaleDateString("en-GB", options);
