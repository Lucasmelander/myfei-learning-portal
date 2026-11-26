# Architecture & future integration boundaries

## Stack and layout

React 19, TypeScript, Vite, and Lucide React. No server runtime or service credentials. One file per page lives in `src/pages`. `App.tsx` owns the selected page, selected course, active role, dialog, and shared browser-local collections. Pages receive typed actions and data through `PortalProps`; they do not call remote services.

Navigation is deliberately lightweight in-memory state for the frontend presentation. Refresh returns to the student dashboard. Demo collections survive refresh, but navigation and media controls do not. URL deep links and browser back/forward routing can be added with a router in a later phase.

`global.css` contains shared tokens, shell, dashboard, page-specific layouts, teaching mode, live classroom, form/dialog styles, responsive breakpoints, and reduced-motion support. CSS media queries adapt the layout at 1200, 1000, and 700 pixels. Mobile uses an expandable navigation sidebar; wide tables and calendars scroll within their own containers.

## Data types

- `Course`: code, title, description, teacher, category, academic progress, enrollment, cover art, and active/completed state.
- `Assignment`: course ID, title, description, due date, provisional feedback date, status, grade, submission count, filename, and feedback.
- `CalendarEvent`: course ID, date, start/end time, lecture/workshop type, and location.
- `Resource`: course ID, title, type, description, display size, optional filename and upload date.
- `Conversation` and `Message`: direct/group thread metadata, unread count, and message history.
- `Announcement`: course/campus audience, title, and body.
- `Group`: course ID, name, description, and sample members.
- Teacher reviews: map of `assignmentId:studentName` to grade/feedback.

The teacher roster and per-student documents are explicitly sample data. The enrollment and received-submission counts describe the larger fictional class; only a small roster is shown. Alex’s review maps into the shared student assignment state to demonstrate the grading experience from both sides.

## Local persistence

All keys use the `myfei.*.v1` namespace, plus `myfei.seed.v2` for a one-time additive seed migration. Existing user edits are preserved during this migration.

| Key               | Contents                                        |
| ----------------- | ----------------------------------------------- |
| assignments       | Task metadata and Alex’s submission/grade state |
| events            | Scheduled demo sessions                         |
| messages          | Direct and group conversations                  |
| announcements     | Published local noticeboard updates             |
| groups            | Local group and member records                  |
| materials         | Resource metadata, including teacher uploads    |
| evaluations       | Per-student teacher grades and feedback         |
| courseAttendance  | Teacher course attendance selections            |
| bookmarks         | Saved resource IDs                              |
| feedback          | Completed-course rating and comment             |
| email             | Teacher email drafts                            |
| liveAttendance    | Teacher mock-session attendance selections      |
| livechat          | Mock classroom message history                  |
| readNotifications | Read notification IDs                           |

State is per browser profile and origin (including port). Different localhost ports have separate localStorage. This demo does not synchronize data between devices or live browser tabs. Local changes are written on each action; reload another tab to load its latest state.

To reset the demonstration, clear this origin’s browser site storage and reload. Do not use `localStorage` for production authentication tokens, sensitive academic records, or actual student files.

## Validation and accessibility

- TypeScript strict mode and production bundling through `npm run build`.
- Required fields and format/type input controls for forms.
- Assignment feedback date validation and lecture start/end validation.
- File size limits: assignment 20 MB, teaching material 50 MB.
- Search and filter empty states.
- Visible keyboard focus, real buttons and labels, accessible progress bars, status toast announcements.
- Dialog Escape dismissal, focus trapping, body scroll lock, focus restoration.
- Reduced-motion media query.
- Fictional data; frontend role switch provides no security or access enforcement.

## Real services: later phase only

| Feature                    | Required future implementation                                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Authentication and roles   | School SSO, secure sessions, server-side role authorization, enrollment-based access                                                 |
| Courses and calendar       | API-backed course/term records, enrollment rules, timezone-aware timestamps                                                          |
| Submission files           | Authenticated object storage, upload validation, malware scanning, file-version history, secure downloads                            |
| Teacher grading            | Per-student/per-assignment records, rubric support, audit trail, release rules                                                       |
| Live lectures              | Authorized video provider or WebRTC infrastructure, session creation, attendance events, recording storage                           |
| Messages and notifications | Authenticated messaging APIs, server persistence, realtime updates, notification preferences                                         |
| Email                      | Approved sender/provider, recipient authorization, delivery backend, audit and delivery status                                       |
| Transcription              | Real recording ingestion, authorized speech-to-text provider, job processing, editable transcript storage                            |
| Turnitin                   | Institution-provisioned API or LTI access, secure backend integration, document handling, status callbacks, authorized report access |
| Feedback                   | Server records, eligibility at course completion, privacy policy, school-approved anonymity rules                                    |

### Turnitin contract

The UI contains a clearly labelled illustrative similarity report and an entry point where an institutional integration can be connected. It does not contact Turnitin, infer plagiarism, or analyze uploaded documents. The displayed 8% and source breakdown are fixed sample values.

A real implementation must follow the institution’s provisioned integration path. Do not put credentials or direct secret-authenticated Turnitin calls in the React client. A backend would authorize access, submit the actual file through the approved path, track report state, and return an authorized report reference. A similarity percentage is a review aid, not a plagiarism verdict.

## Academic model mockups

`src/academic.ts` provides typed students, enrollment records, course-specific modules, and instructor assignments. The new My studies/Enrollments screen and ModuleWorkspace make these relationships visible. New assignment and resource metadata include a module ID; seeded legacy resources resolve through a course/module mapping. Course attendance and the student summary derive from the same fictional enrollment records.

The sample assumes three 5 ECTS modules per 15 ECTS course. These are mockup assumptions pending comparison with the actual University Case. See PROJECT_GUIDE.md for the consolidated feature inventory and report plan.

## Personalization

`PersonalizationProvider` in `src/context/PersonalizationContext.tsx` owns `myfei.preferences.v1`. Theme, accent, density, motion, and dashboard widget preferences are applied to root data attributes; `src/styles/personalization.css` defines the appearance. `ThemeToggle` appears in both dashboard headers, while `SettingsPanel` opens from the top navbar or sidebar. The shared Modal supports a side-panel variant with the same focus trap, Escape handling, and focus restoration. System appearance listens for device color-scheme changes; explicit light/dark choices override it. Preferences are local to this origin and browser profile.
