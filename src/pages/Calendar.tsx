import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Video,
  MapPin,
  CalendarDays,
} from "lucide-react";
import { Badge } from "../components/ui";
import { courses, courseOptions, getCourse, formatDate } from "../data";
import type { PortalProps } from "../types";
export default function Calendar(p: PortalProps) {
  const [offset, setOffset] = useState(0),
    [view, setView] = useState("Week"),
    [filter, setFilter] = useState("all");
  const start = new Date("2026-11-23T12:00:00");
  start.setDate(start.getDate() + offset * 7);
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    return d.toISOString().slice(0, 10);
  });
  const all = [
    ...p.events.map((e) => ({ ...e, deadline: false })),
    ...p.assignments.map((a) => ({
      id: a.id,
      title: a.title,
      course: a.course,
      date: a.due,
      time: "23:59",
      end: "",
      type: "Deadline",
      location: "Assignment submission",
      deadline: true,
    })),
  ].filter(
    (e) =>
      courseOptions(p.teacher).some((c) => c.id === e.course) &&
      (filter === "all" || e.course === filter),
  );
  const selected = all
    .filter((e) => days.includes(e.date))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="breadcrumb">Make space for what matters</div>
          <h1>Calendar</h1>
          <p>Your lectures, workshops, and deadlines. All together.</p>
        </div>
        {p.teacher && (
          <button className="primary-button" onClick={p.openEvent}>
            <Plus size={17} />
            Schedule event
          </button>
        )}
      </div>
      <div className="calendar-toolbar">
        <div className="calendar-period">
          <button className="secondary-button" onClick={() => setOffset(0)}>
            Today
          </button>
          <button
            className="icon-button"
            aria-label="Previous week"
            onClick={() => setOffset(offset - 1)}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            className="icon-button"
            aria-label="Next week"
            onClick={() => setOffset(offset + 1)}
          >
            <ChevronRight size={18} />
          </button>
          <h2>
            {formatDate(days[0])} –{" "}
            {formatDate(days[6], {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </h2>
        </div>
        <div className="calendar-controls">
          <select
            aria-label="Calendar course filter"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All courses</option>
            {courseOptions(p.teacher).map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
          <div className="segmented">
            {["Week", "Agenda"].map((v) => (
              <button
                className={view === v ? "active" : ""}
                key={v}
                onClick={() => setView(v)}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>
      {view === "Week" ? (
        <div className="calendar-board">
          <div className="calendar-day-headers">
            {days.map((date) => (
              <div key={date} className={date === "2026-11-25" ? "today" : ""}>
                <span>{formatDate(date, { weekday: "short" })}</span>
                <strong>{Number(date.slice(-2))}</strong>
              </div>
            ))}
          </div>
          <div className="calendar-days">
            {days.map((date) => (
              <div
                key={date}
                className={`calendar-day ${date === "2026-11-25" ? "today" : ""}`}
              >
                {all
                  .filter((e) => e.date === date)
                  .sort((a, b) => a.time.localeCompare(b.time))
                  .map((e) => (
                    <button
                      key={e.id}
                      className={`calendar-event ${getCourse(e.course).color} ${e.deadline ? "deadline" : ""}`}
                      onClick={() =>
                        e.deadline
                          ? p.openAssignment(
                              p.assignments.find((a) => a.id === e.id)!,
                            )
                          : p.joinLecture(e.course)
                      }
                    >
                      <small>
                        {e.deadline ? "DUE BY " : ""}
                        {e.time}
                        {e.end && ` – ${e.end}`}
                      </small>
                      <h3>{e.title}</h3>
                      <p>{getCourse(e.course).title}</p>
                      <span>
                        {e.deadline ? (
                          <CalendarDays size={12} />
                        ) : (
                          <Video size={12} />
                        )}{" "}
                        {e.type}
                      </span>
                    </button>
                  ))}
                {!all.some((e) => e.date === date) && (
                  <span className="no-events">No events</span>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="agenda-list">
          {selected.map((e) => (
            <div className="agenda-event panel" key={e.id}>
              <div className="agenda-date">
                <strong>{Number(e.date.slice(-2))}</strong>
                <span>
                  {formatDate(e.date, { weekday: "short", month: "short" })}
                </span>
              </div>
              <div className="agenda-description">
                <Badge tone={e.deadline ? "orange" : "green"}>{e.type}</Badge>
                <h3>{e.title}</h3>
                <p>{getCourse(e.course).title}</p>
                <span>
                  <MapPin size={13} />
                  {e.location}
                </span>
              </div>
              <div className="agenda-action">
                <span>
                  {e.time}
                  {e.end && ` – ${e.end}`}
                </span>
                <button
                  className="secondary-button"
                  onClick={() =>
                    e.deadline
                      ? p.openAssignment(
                          p.assignments.find((a) => a.id === e.id)!,
                        )
                      : p.joinLecture(e.course)
                  }
                >
                  {e.deadline ? "View assignment" : "Open classroom"}
                </button>
              </div>
            </div>
          ))}
          {!selected.length && (
            <div className="empty">
              <CalendarDays size={30} />
              <h3>A little breathing room</h3>
              <p>No events this week. Try the next week.</p>
            </div>
          )}
        </div>
      )}
      <div className="calendar-legend">
        {courseOptions(p.teacher)
          .filter((c) => c.status === "Active")
          .map((c) => (
            <span key={c.id}>
              <i className={c.color} />
              {c.title}
            </span>
          ))}
      </div>
    </>
  );
}
