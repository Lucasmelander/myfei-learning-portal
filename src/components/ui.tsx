import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import {
  X,
  ArrowUpRight,
  BookOpen,
  Video,
  FileText,
  Users,
  Check,
  Search,
} from "lucide-react";
import type { Course } from "../data";
export function Avatar({
  initials,
  large = false,
  color = "",
}: {
  initials: string;
  large?: boolean;
  color?: string;
}) {
  return (
    <span className={`avatar ${large ? "large" : ""} ${color}`}>
      {initials}
    </span>
  );
}
export function Progress({
  value,
  color = "",
}: {
  value: number;
  color?: string;
}) {
  return (
    <div
      className={`progress ${color}`}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <span style={{ width: `${value}%` }} />
    </div>
  );
}
export function Badge({
  children,
  tone = "",
}: {
  children: ReactNode;
  tone?: string;
}) {
  return <span className={`badge ${tone}`}>{children}</span>;
}
export function Empty({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="empty">
      <Search size={30} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
export function Modal({
  title,
  children,
  onClose,
  wide = false,
  sidePanel = false,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  wide?: boolean;
  sidePanel?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prior = document.activeElement as HTMLElement;
    const dialog = ref.current;
    const focusable = () =>
      Array.from(
        dialog?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex="0"]',
        ) || [],
      ).filter((el) => !el.hasAttribute("disabled"));
    focusable()[0]?.focus();
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const els = focusable();
        const first = els[0],
          last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", handler);
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = before;
      prior?.focus();
    };
  }, [onClose]);
  return (
    <div
      className={`modal-backdrop ${sidePanel ? "settings-backdrop" : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={ref}
        className={`modal ${wide ? "wide" : ""} ${sidePanel ? "settings-panel" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="modal-header">
          <h2>{title}</h2>
          <button
            className="icon-button"
            aria-label="Close dialog"
            onClick={onClose}
          >
            <X size={21} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
export function CourseArt({ kind }: { kind: string }) {
  if (kind === "business")
    return (
      <svg
        viewBox="0 0 500 200"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="500" height="200" fill="#dbe9d9" />
        <circle cx="410" cy="38" r="110" fill="#cbdcc8" />
        <circle cx="80" cy="230" r="120" fill="#c3d9c2" />
        <path d="M135 190V92a43 43 0 0 1 86 0v98" fill="#89ac88" />
        <path d="M221 190V52a43 43 0 0 1 86 0v138" fill="#547b5c" />
        <path d="M307 190V110a43 43 0 0 1 86 0v80" fill="#274b3d" />
        <path d="M100 180h310" stroke="#f2f6e7" strokeWidth="2" />
        <circle cx="347" cy="45" r="17" fill="#f3f2cf" />
        <path
          d="m248 78 13-13 13 13m-13-13v49"
          stroke="#e4edd6"
          strokeWidth="3"
          fill="none"
        />
      </svg>
    );
  if (kind === "marketing")
    return (
      <svg
        viewBox="0 0 500 200"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="500" height="200" fill="#f1ddd7" />
        <circle cx="45" cy="10" r="100" fill="#e8cbc5" />
        <circle cx="450" cy="205" r="115" fill="#eacbc5" />
        <g transform="translate(194 27) rotate(-12 70 75)">
          <rect width="100" height="145" rx="13" fill="#a95254" />
          <rect x="8" y="9" width="84" height="124" rx="7" fill="#fff5ec" />
          <rect x="20" y="25" width="60" height="53" rx="3" fill="#d99484" />
          <path d="m25 66 18-22 14 14 10-10 10 18" fill="#f3c2a4" />
          <rect x="20" y="89" width="55" height="5" rx="2" fill="#d7b0a6" />
          <rect x="20" y="101" width="38" height="5" rx="2" fill="#e5c9be" />
        </g>
        <g transform="translate(290 53) rotate(12)">
          <rect width="75" height="58" rx="11" fill="#e4af9c" />
          <path
            d="M22 22c-9-9-20 7 15 24 35-17 24-33 15-24l-15 13z"
            transform="translate(-2 -2) scale(.85)"
            fill="#a95254"
          />
        </g>
        <circle cx="164" cy="133" r="25" fill="#b86362" />
        <path
          d="m155 131 7 7 14-15"
          fill="none"
          stroke="#ffe7cf"
          strokeWidth="4"
        />
      </svg>
    );
  if (kind === "analytics")
    return (
      <svg
        viewBox="0 0 500 200"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="500" height="200" fill="#dce6ef" />
        <circle cx="440" cy="15" r="105" fill="#cddce9" />
        <circle cx="45" cy="200" r="95" fill="#d0dfeb" />
        <rect x="133" y="30" width="234" height="144" rx="12" fill="#f0f5f7" />
        <path d="M157 150h185" stroke="#c7d7e1" />
        <rect x="165" y="110" width="25" height="40" rx="3" fill="#a7c0d1" />
        <rect x="205" y="88" width="25" height="62" rx="3" fill="#80a4be" />
        <rect x="245" y="97" width="25" height="53" rx="3" fill="#638aa8" />
        <rect x="285" y="66" width="25" height="84" rx="3" fill="#3b617b" />
        <path
          d="m165 93 47-24 42 9 49-36"
          fill="none"
          stroke="#7798b0"
          strokeWidth="3"
        />
        <circle cx="303" cy="42" r="5" fill="#3b617b" />
        <rect x="153" y="46" width="50" height="5" rx="2" fill="#c6d8e5" />
      </svg>
    );
  return (
    <svg
      viewBox="0 0 500 200"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="500" height="200" fill="#f0e5d5" />
      <circle cx="430" cy="25" r="98" fill="#e8d9c3" />
      <circle cx="70" cy="200" r="100" fill="#e9d9c0" />
      <path d="M146 165a45 45 0 0 1 90 0" fill="#b89468" />
      <circle cx="191" cy="96" r="25" fill="#c3a57f" />
      <path d="M218 174a52 52 0 0 1 104 0" fill="#8e7256" />
      <circle cx="270" cy="86" r="29" fill="#ae8c65" />
      <path d="M307 165a38 38 0 0 1 76 0" fill="#d1b58c" />
      <circle cx="345" cy="106" r="21" fill="#bc976c" />
      <path
        d="m205 50 22-9m93 14 17 13m-62-44v13"
        stroke="#927352"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 400 230" aria-hidden="true">
      <circle cx="275" cy="115" r="102" fill="#245348" />
      <circle
        cx="275"
        cy="115"
        r="78"
        fill="none"
        stroke="#467263"
        strokeWidth="1"
      />
      <path d="M213 194V94a61 61 0 0 1 122 0v100" fill="#8da98a" />
      <path d="M229 194V95a45 45 0 0 1 90 0v99" fill="#c0d0a8" />
      <path
        d="M274 50v144m-45-94h90m-90 46h90"
        stroke="#819c78"
        strokeWidth="2"
      />
      <g transform="rotate(-13 191 145)">
        <rect x="150" y="94" width="88" height="115" rx="7" fill="#e8e9ce" />
        <rect x="162" y="110" width="43" height="5" rx="2" fill="#8b9b78" />
        <rect x="162" y="125" width="60" height="3" rx="1" fill="#bec6a6" />
        <rect x="162" y="137" width="48" height="3" rx="1" fill="#bec6a6" />
        <circle cx="195" cy="169" r="20" fill="#b7c99a" />
        <path
          d="m186 168 7 7 12-14"
          stroke="#456448"
          fill="none"
          strokeWidth="3"
        />
      </g>
      <path d="M321 205v-62" stroke="#9fb58c" strokeWidth="3" />
      <path
        d="M321 176c-35 0-39-25-39-25 32-5 39 25 39 25m1-17c34-5 30-34 30-34-31 3-30 34-30 34m0 35c32 0 35-22 35-22-26-5-35 22-35 22"
        fill="#9fb58c"
      />
      <path d="m311 206 5 19h22l5-19" fill="#e3d3b5" />
      <path d="m123 53 3 10 10 3-10 3-3 10-3-10-10-3 10-3z" fill="#d6e6b7" />
      <circle cx="354" cy="74" r="4" fill="#b4cc9d" />
      <circle cx="140" cy="191" r="3" fill="#b4cc9d" />
      <path d="M125 225h240" stroke="#6a8b74" strokeWidth="2" />
    </svg>
  );
}
export function CourseCard({
  course,
  onOpen,
  teacher = false,
}: {
  course: Course;
  onOpen: () => void;
  teacher?: boolean;
}) {
  return (
    <button className={`course-card ${course.color}`} onClick={onOpen}>
      <div className="course-cover">
        <CourseArt kind={course.art} />
        <span className="cover-code">{course.code}</span>
        <span className="course-open">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="course-body">
        <span className="eyebrow">{course.category}</span>
        <h3>{course.title}</h3>
        <div className="course-teacher">
          <Avatar initials={course.initials} />
          <span>{course.teacher}</span>
        </div>
        <div className="course-progress-label">
          <span>{teacher ? "Enrolled students" : "Course progress"}</span>
          <strong>
            {teacher ? (
              <>
                <Users size={14} /> {course.students}
              </>
            ) : (
              `${course.progress}%`
            )}
          </strong>
        </div>
        <Progress value={course.progress} />
        <div className="course-next">
          <Video size={13} />
          {course.next}
        </div>
      </div>
    </button>
  );
}
export function ResourceIcon({ type }: { type: string }) {
  return (
    <span
      className={`resource-icon ${type === "Recording" ? "pink" : type === "Dataset" ? "blue" : ""}`}
    >
      {type === "Recording" ? (
        <Video size={21} />
      ) : type === "Reading" ? (
        <BookOpen size={21} />
      ) : (
        <FileText size={21} />
      )}
    </span>
  );
}
export function Toast({ text }: { text: string }) {
  return (
    <div className="toast" role="status">
      <span>
        <Check size={16} />
      </span>
      {text}
    </div>
  );
}
