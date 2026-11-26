# MYFEI — Learning, connected

**Live demo:** [Open the learning portal](https://lucasmelander.github.io/myfei-learning-portal/)

**Source code:** [GitHub repository](https://github.com/Lucasmelander/myfei-learning-portal)

**Start here:** [Complete project guide](PROJECT_GUIDE.md) — all features, report sections, data relationships, screenshot plan, and submission checklist in one place.

A React + TypeScript learning portal prototype for FEI. Two distinct workspaces bring student learning and teacher administration into one frontend.

## Run the project

```bash
npm install
npm run dev
```

Open the **Local** URL printed by Vite. It normally uses `http://127.0.0.1:5173`; if that port is busy, Vite selects the next available port. The development preview used during implementation is `http://127.0.0.1:5174/`.

```bash
npm run build    # TypeScript validation and production build in dist/
npm run preview  # Preview the production build
npm run format   # Format project source and documentation
```

Node.js 22.12+ recommended. Dependencies are installed with npm and locked in `package-lock.json`. If `vite: command not found` appears, run `npm install` first. If installation reports `ENOTFOUND registry.npmjs.org`, check your network connection and retry.

## Explore

Use the light/dark toggle in either dashboard header, or open the top-bar settings icon for theme, accent, density, dashboard widgets, and reduced-motion preferences. Settings save automatically in the browser.

Start on the student dashboard. Click any course to open its overview, assignments, resources, recordings, schedule, people, and progress. Use **Message teacher** to open the correct teacher conversation.

Use the switch in the top navbar to open the separate teacher workspace. The teacher has a different course portfolio: Business Development, Project Management, and Entrepreneurship. Open **Manage course → Submissions → Review & analyse** for the student document review flow and sample Turnitin report.

Join the **Live classroom** from the dashboard, a course, or the calendar. The interactive mockup includes presentation slides, participants, chat, captions, hand raising, media toggles, and teacher session tools.

## Frontend scope

This project has **no backend, authentication, database, email delivery, video service, AI service, or live Turnitin connection**. Data is fictional. Browser `localStorage` preserves demo submissions, grades, conversations, uploaded resource metadata, announcements, scheduled events, groups, feedback, bookmarks, and email drafts. The role switch is a demonstration control, not an authorization boundary.

File inputs save metadata only; documents are never uploaded. Resource previews and downloads are sample content. The classroom does not access your camera or microphone. Recording playback and AI transcripts are simulated. Email is saved as a local draft. Turnitin reports are explicitly illustrative and perform no originality check.

The initial academic calendar is anchored to **25 November 2026** for a consistent presentation. This date is deliberate and does not automatically advance to the current day.

## Project structure

```text
src/
  main.tsx                   React entry point
  App.tsx                    Navigation, role switching, application state
  academic.ts                Modules, enrollments, students, instructor assignments
  data.ts                    Typed fictional course, assignment, event, and resource data
  types.ts                   Shared page contracts
  hooks/useLocalStorage.ts   Persistent local demo state
  components/
    ui.tsx                   Shared cards, avatars, progress bars, dialogs, and SVG illustrations
    ModuleWorkspace.tsx      Course-specific modules and related learning records
    PortalDialogs.tsx        Assignment, upload, grading, scheduling, search, and other dialogs
  pages/
    Dashboard.tsx            Student home
    Courses.tsx              Searchable, filterable course catalogue
    MyStudies.tsx             Student study record and teacher enrollment register
    CourseDetail.tsx         Student course workspace
    Assignments.tsx          Assignment search, filters, deadlines, and status
    Calendar.tsx             Week calendar and agenda
    Grades.tsx               Grades, feedback, progress, and attendance
    Messages.tsx             Direct and group conversations
    Groups.tsx               Group creation, members, and chat links
    Library.tsx              Resources, recordings, filters, and bookmarks
    LiveClassroom.tsx         Interactive mock live lecture
    TeacherDashboard.tsx     Separate teaching home
    TeacherCourse.tsx        Course management and submission review
    TeacherGradebook.tsx     Teacher assessment overview
  styles/global.css          Responsive design system and workspace styles
  styles/academic.css        Module, study record, and enrollment layouts
  styles/personalization.css Light/dark themes, settings panel, and preferences
```

For presentation views, use [the screenshot guide](docs/SCREENSHOTS.md).

Read [the complete feature catalogue](docs/FEATURES.md) for behaviors, functions, and meeting requirement coverage. See [architecture and integration notes](docs/ARCHITECTURE.md) for the state model and future backend boundaries.

Typography uses DM Sans and Manrope through Google Fonts, with local sans-serif fallbacks. Icons come from Lucide. Course covers, the welcome illustration, and the classroom presenter are local SVG artwork; no image service is required.

## Publishing updates

GitHub Actions builds and deploys the portal to GitHub Pages whenever a commit is pushed to `master`. The workflow is in `.github/workflows/deploy.yml`; it installs locked dependencies with `npm ci`, runs the TypeScript/production build, and publishes `dist/`. You can also start it manually from the repository’s Actions tab.

Classmates can open the live demo without a GitHub account or local installation. The repository and demo are public; all academic content is fictional. Each visitor has independent browser-local demo data. Relative asset paths allow the same build to load from the repository path and a custom domain if configured later.
