# MYFEI — Complete project & submission guide

**This is the group’s central reference:** the full feature list, what to write in the report, which screenshots to take, the data relationships to demonstrate, and the final submission checklist.

## 1. Scope and current status

We are designing a university information system for **students and instructors**, based on the supplied assignment brief. The deliverable is a set of UI mockups plus a design explanation, combined into **one document or presentation** and submitted through MyFei.

The React application is a tool for producing and exploring the mockups. The assignment explicitly says that working functionality is not required. Do not spend report space explaining npm, TypeScript internals, API endpoints, or hosting unless the instructor requests it.

- The student and instructor workspaces are separate, with different dashboards and tasks.
- The student overview brings multiple course enrollments, modules, deadlines, results, and attendance together around one person.
- Courses have named modules with an assigned instructor, learning outcomes, linked assignments and resources, progress, and attendance.
- Students can see their enrollment status; teachers can inspect enrollments and individual student profiles.
- Live lectures, AI transcription, email delivery, and Turnitin are **design concepts / mockups**, not connected external services.
- All names, academic records, reports, and documents in the prototype are fictional.

**Important verification still needed:** the actual attached _University Case_ and its diagram/schema have not been supplied in this chat. The design demonstrates the relationships described in the assignment brief. Before submission, compare the case’s exact entity names, cardinalities, enrollment rules, instructor assignments, and grade/attendance ownership with section 3 below. Do not claim the full case has already been verified.

## 2. Complete feature inventory

### Added for clearer alignment with the assignment

| Feature                            | Student view                                                                                                                                 | Instructor view                                                                                              | What it demonstrates                                                                                   |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Student-centered study summary     | Dashboard shows all active courses with individual progress, module counts, and attendance                                                   | Student learning profiles collect a person’s enrollments in taught courses                                   | The interface is organized around the person, not isolated course data                                 |
| My studies                         | Profile, student number, programme, five enrollment records, semester, status, course instructor, module count, credits, final course result | Not used as the teacher view                                                                                 | One student can be enrolled in multiple courses                                                        |
| Students & enrollments             | Students see only their own study record                                                                                                     | Search students/courses/enrollment IDs, course filter, enrollment register, student profile dialog           | Enrollment connects a student to a course and semester; a person may have several enrollment rows      |
| Named course modules               | Course → Modules, plus module shortcuts from the overview                                                                                    | Course → Modules                                                                                             | One course has multiple named modules; the sample uses three modules of 5 ECTS each per 15 ECTS course |
| Module workspace                   | Outcomes, instructor contact, progress, assignments/grades/feedback, materials/recordings, attendance                                        | Module instructor assignment, class progress, submission counts, resource/assignment actions                 | Modules connect learning activities and responsible instructors                                        |
| Module-specific assignments        | Assignment details identify the course module                                                                                                | Create/edit assignment includes a module selector that follows the selected course                           | An assessed assignment belongs to the appropriate course/module context                                |
| Module-specific resources          | Module lists and resource dialogs identify their module                                                                                      | Upload material includes course and module selection                                                         | Documents and recordings can be found in their learning context                                        |
| Instructor assignment information  | Each module names its instructor                                                                                                             | Course overview identifies the lead instructor and assigned module count; teacher has three teaching courses | One instructor can teach several courses/modules                                                       |
| Consistent progress and attendance | Overall progress is 63% across five sample enrollments; attendance is 57/62 sessions, rounded to 92%; individual courses differ              | Enrollment records display each student’s course attendance                                                  | Overall summaries combine individual records instead of repeating the same values everywhere           |
| Teacher gradebook                  | Student uses Grades & progress                                                                                                               | Assessment totals, course filtering, reviews saved, grading actions, course shortcuts                        | Instructor assessment tasks differ from student result viewing                                         |

### Personalization and appearance

| Feature                     | Where to find it                                                         | Behavior / what to explain in the report                                                                                                          |
| --------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Personalization panel       | Sliders icon in the top navbar, or Settings & preferences in the sidebar | A side panel keeps personal preferences accessible without losing the current course or page                                                      |
| Dashboard light/dark toggle | Dashboard header in both student and instructor views                    | Switches the complete portal between light and dark appearance; accessible switch indicates the active state                                      |
| Light, Dark, System themes  | Personalization → Appearance                                             | System follows the device setting; the explicit dashboard toggle selects light or dark                                                            |
| Accent color                | Personalization → Forest, Ocean, Violet                                  | Updates key controls, progress indicators, and selected navigation while retaining course artwork and status colors                               |
| Display density             | Personalization → Comfortable or Compact                                 | Adjusts navigation, table, and card spacing to support a spacious view or more information at once                                                |
| Dashboard widgets           | Personalization → Your dashboard                                         | Show/hide the student study summary, dashboard noticeboard, and student library shortcut; course pages keep their contextual information          |
| Reduced motion              | Personalization → Comfort & accessibility                                | Disables interface animations and transitions; device reduced-motion preferences are also respected                                               |
| Automatic saving and reset  | Panel footer                                                             | Preferences persist on the device; Reset preferences restores light theme, Forest accent, comfortable spacing, visible widgets, and normal motion |

For the report, connect personalization to different viewing environments and information needs. Explain consistent light/dark surfaces and readable status labels; avoid claiming formal accessibility certification. An additional useful screenshot is the personalization panel open over a dark dashboard, paired with the same dashboard in light mode.

### Academic screen functions and helpers

| Function / component                                         | Purpose                                                                                                 |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `MyStudies`                                                  | Render the student's own enrollments or the instructor's searchable register and student profile dialog |
| `ModuleWorkspace`                                            | Show course modules and their instructor, outcomes, linked activities, resources, and attendance        |
| `getModules`, `getModule`                                    | Resolve modules belonging to a course or a module ID                                                    |
| `getEnrollment`                                              | Resolve the enrollment connecting a student to a course                                                 |
| `assignmentModule`, `resourceModule`                         | Resolve the correct module for new or seeded assignment/resource records                                |
| `moduleAttendance`, `attendancePercent`                      | Derive module attendance counts and readable attendance percentages                                     |
| `studentEnrollments`, `studentProgress`, `studentAttendance` | Build the current student's cross-course learning summary                                               |
| `instructorAssignments`, `teachingEnrollments`               | Represent module teaching responsibilities and enrollments in the instructor's courses                  |

The catalogue below contains the remaining screen functions, interactions, local demo behavior, and original meeting requirement coverage.

### Personalization functions

| Function / component                               | Responsibility                                                           |
| -------------------------------------------------- | ------------------------------------------------------------------------ |
| `PersonalizationProvider`, `usePersonalization`    | Share browser-local preferences and resolve the active light/dark theme  |
| `ThemeToggle`                                      | Provide the accessible dashboard appearance switch                       |
| `SettingsPanel`, `SettingSwitch`                   | Present preference choices, widget switches, automatic saving, and reset |
| `setPreference`, `toggleTheme`, `resetPreferences` | Update a single setting, switch theme, or restore defaults               |

### Student workspace

| Area               | Functions                                                                                                               | Demo behavior                                                                                                            |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Dashboard          | Today’s schedule, course shortcuts, upcoming assignments, progress, attendance, announcements, library, feedback prompt | Course and assignment links open their workspaces; Join lecture opens the mock classroom; notices open dialogs           |
| Courses            | Course search by title, code, or teacher; subject filter; active/completed tabs; grid/list display                      | Each course card opens a dedicated course page                                                                           |
| Course overview    | Description, instructor, enrollment, module journey, progress, attendance, next session, announcements                  | Modules lead to resources or assignments; Message teacher opens the course teacher conversation                          |
| Course assignments | Course-only task list, due dates, expected feedback dates, status                                                       | Opens instructions, local file submission, or teacher feedback                                                           |
| Course materials   | Documents, readings, datasets                                                                                           | Opens a sample document preview and downloadable sample file                                                             |
| Course recordings  | Past lectures and transcript access                                                                                     | Opens a simulated player with play/pause, seeking, and a demo AI transcript                                              |
| Course schedule    | Course lectures and assignment deadlines in date order                                                                  | Opens the classroom or assignment; full calendar link available                                                          |
| Course people      | Course teacher and sample students                                                                                      | Opens portal conversations                                                                                               |
| Course progress    | Academic completion and attendance                                                                                      | Readable progress bars and descriptive counts                                                                            |
| Assignments        | Full task list, course filter, title search, status tabs, due and expected feedback dates                               | Select a PDF, DOCX, PPTX, or ZIP (20 MB maximum) and submit metadata locally; reopen to replace; view grade and feedback |
| Calendar           | Seven-day schedule, previous/next week, Today reset, course filter, week/agenda toggle, lecture and deadline cards      | Calendar cards open classrooms or assignments; scoped to the active role’s courses                                       |
| Grades & progress  | Academic progress per course, assignment grades, feedback dates, attendance progress                                    | Assignment rows open feedback; course links open their workspaces                                                        |
| Direct messages    | Conversation list, search, role filter, course filter, composer, unread state                                           | New messages append to the selected conversation and persist locally; no message is sent externally                      |
| Groups             | Group search, member list, creation, course association, group chat, resource shortcut                                  | Creating a group also creates its conversation                                                                           |
| Library            | Cross-course resource search, type tabs, course filter, bookmarks, saved tab                                            | Includes documents, readings, datasets, recordings, and sample transcripts                                               |
| Notifications      | Grade, lecture, deadline, and completed-course feedback notices                                                         | Open the related destination and mark individual notices as read; mark-all-read supported                                |
| Course evaluation  | Completed-course prompt, five-star rating, written feedback                                                             | Saves locally and shows a thank-you state on subsequent visits                                                           |
| Global search      | Courses, assignments, and materials                                                                                     | Opens the selected result or its dialog                                                                                  |
| Profile & support  | Role-specific profile, programme details, portal help                                                                   | Informational dialogs                                                                                                    |

### Teacher workspace

Teacher mode uses a dark blue navigation sidebar, a separate dashboard composition, and a different teaching portfolio. It is not a relabelled student dashboard.

| Area                  | Functions                                                                                                        | Demo behavior                                                                                                          |
| --------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Teaching dashboard    | Teaching portfolio, enrollment totals, submissions, sessions, quick actions, next lecture, course communications | Dedicated navigation to course management, scheduling, uploads, assignments, and announcements                         |
| Teaching courses      | Business Development, Project Management, Entrepreneurship                                                       | Independent from the student’s registered course list; Business Development is shared to demonstrate both perspectives |
| Course overview       | Course information, credits, format, student count, assignment/resource/submission totals, submission inbox      | Statistic tiles open their corresponding management tab                                                                |
| Course submissions    | Student name, document filename, assignment, hand-in date, grade/review status                                   | Student/document search and assignment filtering; Review & analyse opens the document review workflow                  |
| Submission review     | Sample document preview, sample download, student details, grade, written feedback                               | Saves per-student review data locally; grading Alex’s assignment updates the shared student view                       |
| Turnitin panel        | Integration entry point and sample similarity report                                                             | Clearly marked as a sample. No document transmission, API call, plagiarism detection, or real similarity calculation   |
| Assignment management | Create title, course, instructions, deadline, expected feedback; view submission counts; edit                    | Publishes locally. Shared-course assignments appear in the student view; feedback date cannot precede the deadline     |
| Course materials      | Document and recording metadata uploads, type, title, description, course selection, preview                     | 50 MB file-size validation; metadata appears in the course and library; file bytes are not stored                      |
| Lecture management    | Planned sessions, date/time/location, Start session, past recordings                                             | Schedule new sessions locally; end time must follow start time                                                         |
| Course announcements  | Course-specific or campus-wide messages                                                                          | Published to the relevant course noticeboard and dashboard                                                             |
| Student roster        | Sample students, progress, attendance percentages, session attendance selector                                   | Course attendance status changes persist locally                                                                       |
| Course email          | Recipient course, subject, message, saved drafts                                                                 | Save email drafts only; no actual email delivery                                                                       |
| Groups                | Create groups, inspect members, add demo members, open chat                                                      | Locally persisted group membership                                                                                     |
| Student preview       | Navbar role switch                                                                                               | Switches to the separate student workspace; shared course context is retained when available in both portfolios        |

### Mock live classroom

- Join from the dashboard, course, or calendar; teachers can start from their dashboard or course.
- Course-aware title, presenter, session time, elapsed timer, and LIVE DEMO label.
- Presentation stage with four navigable slides and a business model canvas illustration.
- Illustrated presenter tile, participant tiles, sample participant roster.
- Chat and People panels, persistent local lecture chat, message composer.
- Simulated microphone/camera toggles; no device permissions requested.
- Raise/lower hand with visible participant state.
- Toggle sample captions.
- Focus mode expands the classroom and can be exited.
- Leave session screen with rejoin and back-to-course actions.
- Teacher presentation toggle, recording pause/resume, attendance controls, and CSV export.
- Every media interaction is simulated; no real meeting or recording is created.

### Recording and resource dialogs

- Play/pause and timeline seeking update the simulated playback counter.
- Sample transcript can be generated, searched, downloaded, and clicked to seek.
- Demo transcript text and document content are intentionally illustrative, not derived from uploaded files or an AI model.
- Resource downloads produce an actual text file or sample CSV on the device. Labels explain the sample format.
- Teacher uploads are resource metadata previews. Opening an uploaded document uses a sample preview, not the original bytes.

### Shared UI functions

| Component / function                           | Responsibility                                                                             |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `Avatar`                                       | Consistent initial avatars, sizes, and color variants                                      |
| `Progress`                                     | Accessible progress bar with numeric ARIA state                                            |
| `Badge`                                        | Compact status, type, course, and demo labels                                              |
| `Empty`                                        | Search/filter empty state with a clear explanation                                         |
| `Modal`                                        | Dialog overlay, focus management, focus trap, Escape close, scroll lock, focus restoration |
| `CourseArt`, `HeroArt`                         | Local SVG illustrations                                                                    |
| `CourseCard`                                   | Course summary, progress, next-session metadata, navigation action                         |
| `ResourceIcon`                                 | Resource-type visual marker                                                                |
| `Toast`                                        | Accessible status feedback for completed local actions                                     |
| `useLocalStorage`                              | Typed initial data loading, local writes, in-memory fallback if storage is unavailable     |
| `getCourse`                                    | Resolve student and teacher course metadata by ID                                          |
| `courseOptions`                                | Resolve the course portfolio for the active role                                           |
| `formatDate`                                   | Format date-only demo values consistently                                                  |
| `navigate`                                     | Switch page, clear course context, close mobile navigation, scroll to page start           |
| `openCourse`                                   | Resolve and open the role-appropriate course workspace                                     |
| `openAssignment`, `openResource`, `openNotice` | Open the corresponding detailed dialog                                                     |
| `joinLecture`                                  | Open the course-aware mock classroom                                                       |
| `startConversation`                            | Open a group/teacher conversation, creating a course teacher thread when needed            |
| `notify`                                       | Display temporary local action feedback                                                    |
| `pageContent`                                  | Render the current page and role-specific dashboard/course view                            |
| Dialog form handlers                           | Validate form input and update the relevant browser-local collection                       |

### Meeting requirement coverage

| Requested improvement                                                          | Location                                                  |
| ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Assignments easier to find per course                                          | Course → Assignments, global Assignments filters          |
| Calendar clear and visible on home                                             | Dashboard schedule and Calendar                           |
| Submission, lecture, assessment notices                                        | Notifications, assignments, dashboard                     |
| Direct messages inside the portal                                              | Messages and Message teacher                              |
| Easy group access and communication                                            | Groups and group chat                                     |
| Teacher active courses                                                         | Teaching dashboard and Courses                            |
| Teacher lectures and submissions calendar                                      | Calendar and Course → Lectures                            |
| Enrollment count per course                                                    | Teaching portfolio and course statistics                  |
| Submission count per task                                                      | Teaching dashboard, assignment list, submission inbox     |
| Teacher can see student interface                                              | Navbar role switch                                        |
| Search/filter See all Courses                                                  | Searchable Courses page with subject/status/view controls |
| Dashboard announcement popup                                                   | Noticeboard dialog and Notifications                      |
| Academic progress visualization                                                | Dashboard, course statistics, progress, grades            |
| Preliminary assignment feedback date                                           | Assignment tables and detailed assignment dialog          |
| Library integrated with dashboard                                              | Dashboard library shortcut and Library                    |
| Teacher email tool                                                             | Messages → Compose course email (local drafts)            |
| DM filter without knowing name                                                 | Role and course filters                                   |
| Attendance progress                                                            | Dashboard, course progress, attendance ring and bar       |
| End-of-course feedback notification                                            | Notifications and dashboard feedback prompt               |
| AI recorded lesson transcription                                               | Recording dialog → Generate demo transcript               |
| Live lecture mockup                                                            | Live classroom                                            |
| Course statistics, lectures, recordings, course calendar, due dates, documents | Dedicated student course tabs                             |
| Distinct teacher dashboard and management                                      | TeacherDashboard and TeacherCourse                        |
| Student name, document, hand-in date, review/analyse                           | Teacher course → Submissions                              |
| Turnitin entry point                                                           | Review & analyse → Turnitin sample report                 |

School decisions such as AI usage permission and any contribution statement mentioned in the meeting notes remain matters for the project team and instructor; this prototype does not imply those decisions have been approved.

## 3. Data relationships to explain and show

Use this as the data-model section of your report. Adapt the wording to the actual University Case after checking it.

| Entity / relationship                    | What to explain                                                                                                        | Evidence in the UI                                                                                     |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Student                                  | A person needs a coherent view of their own studies across courses                                                     | Student identity on Dashboard and My studies                                                           |
| Student → enrollments                    | One student can have several course enrollment records                                                                 | Alex’s five enrollment rows; teacher student profile with multiple taught courses                      |
| Course → enrollments                     | A course has multiple enrolled students                                                                                | Teacher enrollment register and course roster                                                          |
| Enrollment → student + course            | Enrollment links a particular student, course, semester, and status; it is not just a course title                     | Enrollment ID, student number, course code, semester, Enrolled/Completed status                        |
| Course → modules                         | A course contains multiple modules                                                                                     | Course overview and Modules tab                                                                        |
| Instructor → teaching assignments        | An instructor can be assigned to more than one course/module                                                           | Teacher’s three-course portfolio and named module instructors                                          |
| Module → assignments                     | Assignments belong to a learning context and have deadlines                                                            | Module task list; course/module fields in assignment creation and details                              |
| Assignment → student submission          | Each student’s hand-in is reviewed separately                                                                          | Student name, document, hand-in date, review action                                                    |
| Submission → grade + feedback            | The instructor’s assessment and comments relate to the student’s submitted work                                        | Review form and corresponding student feedback dialog                                                  |
| Enrollment → course result               | A final course result differs from a single assignment grade                                                           | Completed Business Economics enrollment shows a final course grade; assignment results remain separate |
| Module/course → resources                | Documents and recordings belong to the relevant learning context                                                       | Module resources, course materials, library filters                                                    |
| Student + session → attendance           | Attendance concerns a student’s participation in particular learning sessions, then can be summarized by module/course | Module attendance, course attendance, teacher session roster, My studies summary                       |
| Course/session → calendar                | Lectures, workshops, and assessment deadlines are shown together without losing course context                         | Dashboard schedule, full Calendar, course Schedule                                                     |
| Student/instructor/group → communication | A conversation is linked to its people and relevant course/group                                                       | Teacher shortcut, role/course message filters, group chat                                              |

**Assumptions to state openly:** the sample uses Autumn 2026, three modules per course, 5 ECTS per module, one named module instructor, and fictional enrollment data. These are presentation choices until confirmed against the case. If the case permits shared modules, multiple instructors per module, repeated course attempts, or separate module enrollments, discuss those relationships explicitly and revise the corresponding mockup if needed.

The prototype stores demo values locally; it is not a production implementation of the university’s database. Keep the report focused on what the interface communicates and how it would support the required relationships.

## 4. What to write in the report

### A. Introduction and problem definition

Write about:

- The assignment: design a university information system for students and instructors.
- The problem in the case: organizing information primarily around courses/modules can fragment an individual student’s learning record.
- The consequences: searching across several course spaces for deadlines, grades, resources, feedback, attendance, and the correct contact.
- Your goal: preserve course/module context while providing a student-centered overview and a separate teaching workspace.
- Scope: high-quality UI mockups; real video, AI, email, and originality services are outside the implementation scope.

Suggested framing: “Our design brings a student’s learning information together across enrollments while giving instructors a dedicated workspace for teaching, communication, and assessment.”

### B. Users, needs, and requirements

Describe the two user groups separately.

**Students need to:** find their courses/modules, know what is due, join lectures, revisit recordings, access documents, understand grades and feedback, track attendance, contact teachers, and collaborate with groups.

**Instructors need to:** see assigned courses/modules and enrolled students, schedule/start lectures, upload resources, publish announcements, monitor hand-ins, inspect a student document, provide grades/feedback, and manage attendance and communication.

Explain how your meeting notes informed these requirements. You can attribute priorities to the group discussions on 16, 18, and 23 November. **Do not describe these discussions as formal user research or usability testing unless you actually conducted that work.**

### C. Information architecture and navigation

Explain:

- Why global navigation separates Courses, My studies/Enrollments, Assignments, Calendar, Grades/Gradebook, Messages, Groups, and Library.
- Why a course workspace has contextual tabs instead of making users search the entire portal.
- Why modules provide a deeper learning context for assignments and resources.
- Why the role switch opens a distinct teacher workspace.
- How global overviews connect to detailed records and provide a route back.
- Why course/role filters reduce the need to know a person’s name or an exact document title.

Include a simple navigation outline or annotated screenshot. You do not need to document every button in prose; use the feature inventory as your reference.

### D. Data model alignment

Use the relationship table in section 3. Include the case’s actual model or a properly attributed/redrawn version if permitted.

For each core relationship, identify the relevant screenshot and explain what the user can understand or do. Use a concrete example: Alex has multiple enrollments; Business Development contains three modules; one module contains an assignment and its supporting resources; the teacher reviews Alex’s hand-in and returns feedback.

Clearly distinguish **assignment grades, module progress, and final course results**. Explain attendance at the appropriate level specified by the case. Do not invent case constraints that are absent from the materials.

### E. Student interface and main journeys

Describe these journeys with screenshots:

1. Dashboard → My studies → course enrollment → course workspace.
2. Course → Modules → module assignment → instructions/deadline → submission state.
3. Notification/Grades → graded assignment → teacher feedback.
4. Dashboard/course calendar → live lecture → recording/transcript afterwards.
5. Course → Message teacher, or Groups → group conversation.

For each journey, write **the user’s goal, their steps, the information shown, and why the design makes the task easier**. Focus on the task rather than listing icons.

### F. Instructor interface and main journeys

Describe:

1. Teacher dashboard → assigned course → module overview and instructor responsibilities.
2. Course → Upload material → choose the correct course/module → resource appears in context.
3. Course → schedule/start lecture → classroom and attendance controls.
4. Course → Submissions → find student/document/hand-in date → Review & analyse → grade and feedback.
5. Enrollment register → individual student → enrollments and attendance in taught courses.
6. Course → announcement, or Messages → prepare a course email.

Explain why instructor tools and layout differ from the student interface. Describe the Turnitin panel as an integration concept and the sample report as illustrative, not a working originality check.

### G. Visual design, consistency, and accessibility

Explain your actual design choices:

- Green student workspace and blue instructor workspace help distinguish roles while retaining shared components.
- Consistent cards, tabs, status badges, avatars, buttons, and spacing make related functions recognizable.
- Dates and status labels use text alongside color; progress includes percentages and counts.
- Layout hierarchy puts urgent work and next sessions ahead of secondary material.
- Responsive layouts, readable contrast/text sizes, keyboard focus, labelled controls, and accessible dialogs support different users.
- Personalization supports light/dark/system appearance, accent colors, spacing density, dashboard widgets, and reduced motion. Explain how these choices let users adapt the space to their needs.

Include any issues you find when reviewing the final screenshots. Do not claim WCAG certification or complete accessibility validation; describe the measures actually included and what still needs testing.

### H. Innovation and expected benefits

Choose the concepts most relevant to the assignment:

- One student-centered view across course enrollments.
- Course/module context plus a unified calendar and assignment overview.
- Integrated teacher contact and group communication.
- Visible expected feedback dates and completed-course evaluation prompts.
- Live lecture space connected to recordings and searchable transcript concepts.
- Teacher document review with a clearly scoped originality-service entry point.

For each selected idea, explain **the user problem, the proposed solution, and the expected benefit**. These are proposed benefits unless supported by actual user testing. Avoid claiming that AI or a similarity score guarantees accuracy or detects cheating.

### I. Evaluation, limitations, and next steps

Evaluate your design against the five stated criteria: effectiveness, clarity, data-model alignment, coherence, and innovation.

If time permits, ask someone to complete three tasks: find an assignment and its feedback date; find a module resource and message the instructor; find a student submission and open its review. Record where they hesitate and what you changed. Only report this testing if you perform it.

State limitations: fictional data, screenshot-oriented prototype, simulated external services, no production authentication, and any unverified case assumptions. Suggest relevant future improvements without turning the report into a backend development plan.

### J. Conclusion, references, and contribution details

Summarize how the design addresses the university case and each user group’s needs. Reference the University Case, course materials, and any external sources actually used. Include individual contributions and AI-use disclosure **if required by your instructor**. Your meeting notes say these points should be clarified with Thomas; do not present them as already approved.

## 5. Screenshot and annotation plan

Use a consistent browser width/zoom, role, term, and sample student across screenshots. A full-page browser capture is useful for taller screens. Crop deliberately so the relevant course title, role, and navigation context remain visible.

| ID  | Screen / how to reach it                            | What to capture and annotate                                                            | Suggested caption focus                                                                                  |
| --- | --------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| S1  | Student Dashboard                                   | Student identity, cross-course study summary, deadlines, schedule, noticeboard          | A student-centered overview brings information from several enrollments together.                        |
| S2  | My studies                                          | Profile, enrollment IDs, course codes, semester, status, modules/credits, final result  | One student has several distinct course enrollment records.                                              |
| S3  | Business Development → Overview                     | Named modules, progress, enrollment, next lecture, instructor contact                   | Course information retains the student’s enrollment and learning context.                                |
| S4  | Course → Modules → Business models & value creation | Module code, credits, instructor, outcomes, assignment, resources, attendance           | A module connects the activities and support needed for a specific part of a course.                     |
| S5  | Module assignment → details                         | Course/module breadcrumb, brief, deadline, expected feedback, submission state          | Students can understand what to submit and when to expect feedback.                                      |
| S6  | Calendar and course Schedule                        | Course-specific events, deadlines, week/agenda view                                     | A unified calendar reduces the need to inspect separate course spaces.                                   |
| S7  | Grades & progress → graded assignment               | Course/module progress, attendance, assignment grade and written feedback               | Students can distinguish progress, assessment results, and actionable feedback.                          |
| S8  | Join lecture / Live classroom                       | Presentation, teacher, chat, participant tiles, meeting controls                        | The lecture concept keeps participation and course communication in the portal.                          |
| S9  | Recording → Generate demo transcript                | Recording title, playback, searchable transcript                                        | Recorded material can support revision and different learning needs.                                     |
| S10 | Messages / Groups                                   | Role/course filters, teacher conversation, group membership and chat                    | Contextual communication makes it easier to find the right people.                                       |
| S11 | Library                                             | Course/type filters, materials, recordings, bookmarks                                   | Students can find learning resources across courses or within a module.                                  |
| T1  | Navbar switch → Teacher Dashboard                   | Distinct layout, assigned course portfolio, quick actions, enrollment/submission totals | Instructor priorities differ from student learning tasks.                                                |
| T2  | Teacher course → Overview / Modules                 | Teaching assignment, course/module structure, roster counts                             | An instructor may teach multiple courses and modules.                                                    |
| T3  | Enrollments → course filter → View student          | Student names/numbers, enrollment IDs, statuses, student profile with multiple courses  | Enrollment records connect people to courses without losing the individual student view.                 |
| T4  | Teacher course → Submissions                        | Student name, filename, hand-in date, status, Review & analyse action                   | Instructors can identify and open each student’s hand-in.                                                |
| T5  | Review & analyse                                    | Document preview, grade, feedback, Turnitin entry point                                 | Review and assessment are associated with the individual submission.                                     |
| T6  | View sample report                                  | Illustrative similarity score, source list, sample label                                | An optional originality-service concept supports instructor review, not an automatic misconduct verdict. |
| T7  | Upload material / Create assignment                 | Course and module selectors, document/task details                                      | Teaching content is assigned to the correct learning context.                                            |
| T8  | Course Lectures / live teaching room                | Planned session, host actions, attendance controls                                      | Instructors manage the lecture lifecycle and student attendance.                                         |
| T9  | Course Announcements / email draft                  | Audience, course update, communication composer                                         | Instructors can inform the correct course group.                                                         |

You do not need a screenshot of every minor modal. Select enough views to prove the required relationships and main journeys without making the submission repetitive. T6 and the AI concepts are optional innovation details; S2, S4, T2, T3, T4, and T5 are stronger evidence of core data-model alignment.

For each selected screenshot, add 2–4 short callouts identifying **who is using it, their goal, the key information/relationship, and the design benefit**. Reuse a consistent numbering or annotation style in the report. Do not cover important controls with annotations.

## 6. Suggested order for the final combined document or presentation

1. Title, group members, course/assignment information.
2. Problem, users, and design objectives.
3. Core requirements and the case’s data relationships.
4. Navigation and visual design rationale.
5. Student mockups and annotated journeys.
6. Instructor mockups and annotated journeys.
7. Innovation and expected user benefits.
8. Evaluation, limitations, and conclusion.
9. References and any required contribution/AI-use statement.

Keep implementation documentation separate from the submitted design narrative unless requested. This guide helps you prepare the submission; it is not a claim that the group’s report, actual-case validation, or user testing is complete.

## 7. Final group checklist

### Core mockups

- [ ] Student and instructor interfaces are both included and clearly distinguished.
- [ ] One student’s multiple course enrollments are visible.
- [ ] One course’s multiple named modules are visible.
- [ ] One instructor’s multiple teaching assignments are visible.
- [ ] Module assignments, resources, grades/feedback, and attendance have clear context.
- [ ] Teacher submission review shows student, document, and hand-in date.
- [ ] Course result is distinguishable from an assignment grade.
- [ ] Calendar, communication, and navigation support the main user journeys.

### Report and evidence

- [ ] Compare the actual University Case and confirm or correct the assumptions in section 3.
- [ ] Explain design choices and user benefits, rather than only listing features.
- [ ] Include clear, consistent, readable screenshots with useful captions/callouts.
- [ ] Explain how each core data relationship appears in the interface.
- [ ] Label simulated service concepts accurately.
- [ ] Distinguish proposed benefits from findings supported by actual testing.
- [ ] Confirm requirements for AI use and a contribution statement with Thomas.
- [ ] Include references and group details.
- [ ] Combine the report and mockups into one organized document or presentation.
- [ ] Review the final export for readability, then submit it through MyFei.

## 8. Run and find the prototype

**Shareable website:** [Open the learning portal](https://lucasmelander.github.io/myfei-learning-portal/).

**Source code and guide:** [GitHub repository](https://github.com/Lucasmelander/myfei-learning-portal).

Classmates can use the website without installing anything. Each visitor’s changes stay in their own browser. Updates pushed to `master` publish automatically through GitHub Actions.

Run `npm install` once, then `npm run dev`. Open the Local URL printed by Vite; the preview used during development is `http://127.0.0.1:5174/`. Use the navbar role switch for the instructor view.

Technical reference: `README.md` covers setup and file organization; `docs/ARCHITECTURE.md` describes local demo state and future integration boundaries. All feature and report planning information is collected in this guide.
