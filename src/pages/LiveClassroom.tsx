import { useState, useEffect } from "react";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  Hand,
  MonitorUp,
  PhoneOff,
  Send,
  Users,
  MessagesSquare,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Captions,
  Check,
  Download,
  Radio,
} from "lucide-react";
import { Avatar, Badge, Modal } from "../components/ui";
import { getCourse } from "../data";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { PortalProps } from "../types";
export default function LiveClassroom(
  p: PortalProps & { lectureCourse: string },
) {
  const c = getCourse(p.lectureCourse);
  const [mic, setMic] = useState(false),
    [camera, setCamera] = useState(false),
    [hand, setHand] = useState(false),
    [captions, setCaptions] = useState(false),
    [side, setSide] = useState("Chat"),
    [slide, setSlide] = useState(0),
    [draft, setDraft] = useState(""),
    [seconds, setSeconds] = useState(18 * 60 + 24),
    [expanded, setExpanded] = useState(false),
    [sharing, setSharing] = useState(false),
    [recording, setRecording] = useState(true),
    [attendance, setAttendance] = useState(false),
    [joined, setJoined] = useState(true);
  const [roster, setRoster] = useLocalStorage<Record<string, string>>(
    "myfei.liveAttendance.v1",
    {},
  );
  const [chat, setChat] = useLocalStorage("myfei.livechat.v1", [
    {
      name: "Sophie Eriksson",
      initials: "SE",
      text: "The customer research example makes this so much clearer!",
      time: "13:17",
    },
    {
      name: "Oliver Chen",
      initials: "OC",
      text: "Is the canvas template available in the course materials?",
      time: "13:18",
    },
    {
      name: c.teacher,
      initials: c.initials,
      text: "Yes! You can find it under Materials. We’ll work through it together after the break.",
      time: "13:18",
    },
  ]);
  useEffect(() => {
    if (!joined) return;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [joined]);
  const titles =
    c.id === "business"
      ? [
          "The business model canvas",
          "Start with the customer",
          "Create a compelling value proposition",
          "Connect the building blocks",
        ]
      : [
          "From ideas to practice",
          "Understand the bigger picture",
          "Explore the key frameworks",
          "Put your learning into action",
        ];
  const participants = [
    { name: c.teacher, initials: c.initials, role: "Teacher" },
    ...[
      "Alex Morgan",
      "Sophie Eriksson",
      "Oliver Chen",
      "Maja Svensson",
      "Noah Larsson",
      "Ella Lind",
    ].map((name) => ({
      name,
      initials: name
        .split(" ")
        .map((n) => n[0])
        .join(""),
      role: "Student",
    })),
  ];
  function send(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    setChat((prev) => [
      ...prev,
      {
        name: p.teacher ? c.teacher : "Alex Morgan",
        initials: p.teacher ? c.initials : "AM",
        text: draft.trim(),
        time: `${13 + Math.floor(seconds / 3600)}:${String(Math.floor(seconds / 60) % 60).padStart(2, "0")}`,
      },
    ]);
    setDraft("");
  }
  function downloadAttendance() {
    const csv =
      "Student,Attendance,Session\n" +
      participants
        .map(
          (a) => `${a.name},${roster[c.id + a.name] || "Present"},${c.title}`,
        )
        .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "demo-lecture-attendance.csv";
    a.click();
    URL.revokeObjectURL(url);
    p.notify("Demo attendance exported.");
  }
  if (!joined)
    return (
      <div className="lecture-ended panel">
        <span className="heading-icon">
          <Check size={32} />
        </span>
        <h1>A little more knowledge. A little more you.</h1>
        <p>
          You’ve left the demo lecture. Your attendance has been noted for this
          session.
        </p>
        <div>
          <button className="primary-button" onClick={() => setJoined(true)}>
            <Video size={17} />
            Rejoin classroom
          </button>
          <button
            className="secondary-button"
            onClick={() => p.openCourse(c.id)}
          >
            Back to course
          </button>
        </div>
        <span>
          Demo classroom · No camera, microphone, or real session was connected.
        </span>
      </div>
    );
  return (
    <div className={`live-workspace ${expanded ? "expanded" : ""}`}>
      <div className="live-page-heading">
        <div>
          <button className="back-link" onClick={() => p.openCourse(c.id)}>
            <ChevronLeft size={14} />
            {c.title}
          </button>
          <h1>
            {c.id === "business"
              ? "Business models & innovation"
              : c.title + " in practice"}
          </h1>
          <p>
            <Badge tone="green">
              <Radio size={11} />
              LIVE DEMO
            </Badge>
            <span>{c.teacher} · 13:00 – 14:30</span>
            <span className="live-timer">
              {String(Math.floor(seconds / 60)).padStart(2, "0")}:
              {String(seconds % 60).padStart(2, "0")}
            </span>
          </p>
        </div>
        <button
          className="secondary-button"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
          <span>{expanded ? "Exit focus" : "Focus mode"}</span>
        </button>
      </div>
      <div className="classroom-layout">
        <div className="classroom-main">
          <div className="lecture-stage">
            <div className="stage-top">
              <span>
                <MonitorUp size={13} />
                {sharing
                  ? "You are presenting a demo slide"
                  : `${c.teacher} is presenting`}
              </span>
              <span className="recording-label">
                <i className={recording ? "recording" : ""} />
                {recording ? "REC" : "RECORDING PAUSED"}
              </span>
            </div>
            <div className="presentation-slide">
              <div className="slide-brand">
                FEI <span>BUSINESS SCHOOL</span>
              </div>
              <span className="slide-eyebrow">
                {c.code} / A NEW WAY TO THINK
              </span>
              <h2>{titles[slide]}</h2>
              <p>
                {slide === 0
                  ? "A shared language for creating, delivering, and capturing value."
                  : slide === 1
                    ? "Great ideas begin with understanding the people you want to help."
                    : slide === 2
                      ? "Turn a meaningful customer need into a reason to choose you."
                      : "Small connections. A stronger, more sustainable business."}
              </p>
              {slide === 0 ? (
                <div className="canvas-diagram">
                  {[
                    "Key partners",
                    "Key activities",
                    "Value propositions",
                    "Customer relationships",
                    "Customer segments",
                    "Key resources",
                    "Channels",
                    "Cost structure",
                    "Revenue streams",
                  ].map((v, i) => (
                    <div className={`canvas-block block-${i}`} key={v}>
                      <span>0{i + 1}</span>
                      <strong>{v}</strong>
                      <i />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="slide-concepts">
                  {(slide === 1
                    ? [
                        "Listen with curiosity",
                        "Find the real need",
                        "Test your assumptions",
                      ]
                    : slide === 2
                      ? [
                          "What matters most?",
                          "What can you solve?",
                          "Why your approach?",
                        ]
                      : ["Create value", "Deliver value", "Capture value"]
                  ).map((v, i) => (
                    <div key={v}>
                      <span>{["01", "02", "03"][i]}</span>
                      <h3>{v}</h3>
                      <p>
                        {
                          [
                            "Begin with a question.",
                            "Look for the connection.",
                            "Put the idea into practice.",
                          ][i]
                        }
                      </p>
                    </div>
                  ))}
                </div>
              )}
              <div className="slide-footer">
                <span>{c.title} · Autumn 2026</span>
                <span>LEARN. CONNECT. GROW.</span>
              </div>
            </div>
            <div className="presenter-tile">
              <Presenter />
              <span>
                <i />
                {c.teacher}
              </span>
            </div>
            {captions && (
              <div className="live-captions">
                “Start with the customer. What problem are we helping them
                solve?”
              </div>
            )}
            <div className="slide-navigation">
              <button
                aria-label="Previous slide"
                disabled={slide === 0}
                onClick={() => setSlide(slide - 1)}
              >
                <ChevronLeft size={17} />
              </button>
              <span>{slide + 1} / 4</span>
              <button
                aria-label="Next slide"
                disabled={slide === 3}
                onClick={() => setSlide(slide + 1)}
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
          <div className="participant-strip">
            {(p.teacher
              ? [participants[0], ...participants.slice(2, 5)]
              : participants.slice(1, 5)
            ).map((a, i) => (
              <div className={`participant-tile tile-${i}`} key={a.name}>
                <Avatar initials={a.initials} large />
                <span>
                  {i === 0
                    ? p.teacher
                      ? "You · Thomas"
                      : `You · Alex`
                    : a.name.split(" ")[0]}{" "}
                  {i === 0 && hand && <Hand size={12} />}
                </span>
                {i === 0 && camera && (
                  <Badge tone="green">Camera demo on</Badge>
                )}
                <MicOff size={12} />
              </div>
            ))}
            <button
              className="more-participants"
              onClick={() => setSide("People")}
            >
              <Users size={24} />
              <strong>+24</strong>
              <span>View everyone</span>
            </button>
          </div>
          <div className="classroom-controls">
            <div className="media-controls">
              <button
                className={mic ? "enabled" : ""}
                onClick={() => setMic(!mic)}
                aria-label={mic ? "Mute microphone" : "Unmute microphone"}
              >
                {mic ? <Mic size={20} /> : <MicOff size={20} />}
                <span>{mic ? "Mic on" : "Mic off"}</span>
              </button>
              <button
                className={camera ? "enabled" : ""}
                onClick={() => setCamera(!camera)}
                aria-label={camera ? "Turn camera off" : "Turn camera on"}
              >
                {camera ? <Video size={20} /> : <VideoOff size={20} />}
                <span>{camera ? "Camera on" : "Camera off"}</span>
              </button>
              <button
                className={hand ? "enabled" : ""}
                onClick={() => setHand(!hand)}
              >
                <Hand size={20} />
                <span>{hand ? "Lower hand" : "Raise hand"}</span>
              </button>
              <button
                className={captions ? "enabled" : ""}
                onClick={() => setCaptions(!captions)}
              >
                <Captions size={20} />
                <span>Captions</span>
              </button>
              {p.teacher && (
                <button
                  className={sharing ? "enabled" : ""}
                  onClick={() => setSharing(!sharing)}
                >
                  <MonitorUp size={20} />
                  <span>{sharing ? "Stop presenting" : "Present"}</span>
                </button>
              )}
            </div>
            <button className="leave-button" onClick={() => setJoined(false)}>
              <PhoneOff size={18} />
              <span>Leave</span>
            </button>
          </div>
          <div className="classroom-demo-note">
            Interactive classroom mockup · Media controls are simulated. No
            device access or real broadcast.
          </div>
          {p.teacher && (
            <div className="teacher-session-tools">
              <button
                className="secondary-button"
                onClick={() => setAttendance(true)}
              >
                <Users size={16} />
                Manage attendance
              </button>
              <button
                className="secondary-button"
                onClick={() => setRecording(!recording)}
              >
                <Radio size={16} />
                {recording ? "Pause recording" : "Resume recording"}
              </button>
            </div>
          )}
        </div>
        <aside className="classroom-sidebar">
          <div className="tabs">
            {["Chat", "People"].map((s) => (
              <button
                className={side === s ? "active" : ""}
                key={s}
                onClick={() => setSide(s)}
              >
                {s === "Chat" ? (
                  <MessagesSquare size={16} />
                ) : (
                  <Users size={16} />
                )}{" "}
                {s}
                {s === "People" && <span>28</span>}
              </button>
            ))}
          </div>
          {side === "Chat" ? (
            <>
              <div className="lecture-chat">
                <div className="lecture-chat-note">
                  <MessagesSquare size={18} />
                  <p>
                    A space to ask, connect, and share ideas.
                    <span>Be kind. Stay curious.</span>
                  </p>
                </div>
                {chat.map((m, i) => (
                  <div className="lecture-chat-message" key={i}>
                    <Avatar
                      initials={m.initials}
                      color={m.initials === c.initials ? "green" : "blue"}
                    />
                    <div>
                      <strong>
                        {m.name}
                        <small>{m.time}</small>
                      </strong>
                      <p>{m.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <form className="lecture-chat-form" onSubmit={send}>
                <input
                  aria-label="Lecture chat message"
                  placeholder="Share a thought…"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  maxLength={1000}
                />
                <button
                  className="icon-button"
                  aria-label="Send lecture message"
                  type="submit"
                  disabled={!draft.trim()}
                >
                  <Send size={17} />
                </button>
              </form>
              <span className="chat-visible-note">
                Visible in this local demo only
              </span>
            </>
          ) : (
            <div className="lecture-people">
              <p>28 attendees · Showing sample participants</p>
              {participants.map((a) => (
                <div key={a.name}>
                  <Avatar initials={a.initials} />
                  <span>
                    <strong>{a.name}</strong>
                    <small>{a.role}</small>
                  </span>
                  {a.name === "Alex Morgan" && hand ? (
                    <Hand size={15} />
                  ) : (
                    <MicOff size={14} />
                  )}
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
      {attendance && (
        <Modal
          title="Session attendance · Demo"
          onClose={() => setAttendance(false)}
        >
          <p className="form-intro">
            Sample attendees for this classroom. Changes are local to this demo
            session.
          </p>
          <div className="attendance-roster">
            {participants
              .filter((a) => a.role !== "Teacher")
              .map((a) => (
                <label key={a.name}>
                  <span>
                    <Avatar initials={a.initials} />
                    {a.name}
                  </span>
                  <select
                    aria-label={`Attendance for ${a.name}`}
                    value={roster[c.id + a.name] || "Present"}
                    onChange={(e) =>
                      setRoster((prev) => ({
                        ...prev,
                        [c.id + a.name]: e.target.value,
                      }))
                    }
                  >
                    <option>Present</option>
                    <option>Late</option>
                    <option>Absent</option>
                    <option>Excused</option>
                  </select>
                </label>
              ))}
          </div>
          <button
            className="primary-button full-width"
            onClick={downloadAttendance}
          >
            <Download size={16} />
            Export demo attendance
          </button>
        </Modal>
      )}
    </div>
  );
}
function Presenter() {
  return (
    <svg viewBox="0 0 180 135" aria-label="Illustrated mock presenter">
      <rect width="180" height="135" fill="#c8d0bc" />
      <rect x="117" y="15" width="47" height="68" rx="3" fill="#a3b397" />
      <path d="M127 70V27h27v43" stroke="#dee4cc" fill="none" strokeWidth="2" />
      <rect x="10" y="15" width="70" height="7" fill="#9aaa8d" />
      <path d="M8 135c0-39 31-62 80-62s70 25 73 62" fill="#314f43" />
      <path d="M69 73v19c12 13 29 13 40-1V73" fill="#c49371" />
      <ellipse cx="89" cy="54" rx="30" ry="36" fill="#d4aa88" />
      <path
        d="M59 53c-7-31 12-44 32-44 23 0 34 14 30 38-12-3-21-14-24-23-10 14-24 19-38 18"
        fill="#6c6554"
      />
      <path
        d="M69 51h14m14 0h14m-28 1h14"
        fill="none"
        stroke="#4d5346"
        strokeWidth="3"
      />
      <path d="M80 72q10 7 20-1" stroke="#8a604b" strokeWidth="2" fill="none" />
      <path d="m69 91 19 14 21-14-2 44H70" fill="#e0e5d4" />
      <path
        d="m66 90-20 13 10 32h23l8-30zM111 90l24 14-9 31h-25l-11-30z"
        fill="#365548"
      />
    </svg>
  );
}
