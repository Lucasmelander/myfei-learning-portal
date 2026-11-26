import { useState } from "react";
import { Search, Send, MessagesSquare, Mail, ChevronDown } from "lucide-react";
import { Avatar, Empty } from "../components/ui";
import { courses, courseOptions, getCourse } from "../data";
import type { PortalProps } from "../types";
export default function Messages(
  p: PortalProps & {
    selectedConversation: string;
    onSelect: (id: string) => void;
    openEmail: () => void;
  },
) {
  const [search, setSearch] = useState(""),
    [role, setRole] = useState("Everyone"),
    [course, setCourse] = useState("all"),
    [draft, setDraft] = useState("");
  const conv = p.conversations.find((c) => c.id === p.selectedConversation);
  const filtered = p.conversations.filter(
    (c) =>
      (c.name + " " + c.role + " " + getCourse(c.course).title)
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (role === "Everyone" || c.role === role) &&
      (course === "all" || c.course === course),
  );
  function send(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim() || !conv) return;
    const message = {
      id: crypto.randomUUID(),
      from: "You",
      text: draft.trim(),
      time: new Date().toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    p.setConversations((prev) =>
      prev.map((c) =>
        c.id === conv.id ? { ...c, messages: [...c.messages, message] } : c,
      ),
    );
    setDraft("");
  }
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="breadcrumb">
            Good learning starts with a conversation
          </div>
          <h1>Messages</h1>
          <p>Your people, right here. No more switching between apps.</p>
        </div>
        {p.teacher && (
          <button className="primary-button" onClick={p.openEmail}>
            <Mail size={17} />
            Compose course email
          </button>
        )}
      </div>
      <div className="messenger">
        <aside className="conversation-sidebar">
          <div className="conversation-filters">
            <label className="search-field">
              <Search size={17} />
              <input
                placeholder="Search people or courses…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
            <div className="message-filter-row">
              <select
                aria-label="Filter messages by role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                {["Everyone", "Teacher", "Student", "Group"].map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
              <select
                aria-label="Filter messages by course"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
              >
                <option value="all">All courses</option>
                {courseOptions(p.teacher).map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="conversation-list">
            {filtered.map((c) => (
              <button
                className={`conversation-item ${conv?.id === c.id ? "active" : ""}`}
                key={c.id}
                onClick={() => {
                  p.onSelect(c.id);
                  p.setConversations((prev) =>
                    prev.map((x) => (x.id === c.id ? { ...x, unread: 0 } : x)),
                  );
                }}
              >
                <Avatar
                  initials={c.initials}
                  large
                  color={
                    c.role === "Group"
                      ? "green"
                      : c.role === "Teacher"
                        ? "pink"
                        : "blue"
                  }
                />
                <div>
                  <span className="conversation-name">
                    {c.name}
                    <small>{c.messages.at(-1)?.time}</small>
                  </span>
                  <span className="conversation-role">
                    {c.role} · {getCourse(c.course).code}
                  </span>
                  <p>{c.messages.at(-1)?.text}</p>
                </div>
                {c.unread > 0 && <i />}
              </button>
            ))}
            {!filtered.length && (
              <Empty
                title="No conversations found"
                description="Try a different name, role, or course."
              />
            )}
          </div>
        </aside>
        <section className="chat-panel">
          {conv ? (
            <>
              <div className="chat-heading">
                <Avatar initials={conv.initials} large color="green" />
                <div>
                  <h3>{conv.name}</h3>
                  <span>
                    {conv.role} · {getCourse(conv.course).title}
                  </span>
                </div>
                <span className="chat-context">
                  Portal messages
                  <MessagesSquare size={18} />
                </span>
              </div>
              <div className="chat-messages">
                <div className="chat-date">Wednesday, 25 November</div>
                {conv.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`message-row ${m.from === "You" ? "own" : ""}`}
                  >
                    {m.from !== "You" && (
                      <Avatar
                        initials={m.from
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      />
                    )}
                    <div className="message-bubble">
                      {m.from !== "You" && conv.role === "Group" && (
                        <strong>{m.from}</strong>
                      )}
                      <p>{m.text}</p>
                      <span>
                        {m.time}
                        {m.from === "You" ? " · Sent locally" : ""}
                      </span>
                    </div>
                  </div>
                ))}
                <div className="chat-local-note">
                  Demo conversation · Messages are saved on this device.
                </div>
              </div>
              <form className="message-composer" onSubmit={send}>
                <input
                  aria-label="Message"
                  placeholder={`Message ${conv.name.split(" ")[0]}…`}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  maxLength={2000}
                />
                <button
                  className="primary-button"
                  type="submit"
                  disabled={!draft.trim()}
                  aria-label="Send message"
                >
                  <Send size={18} />
                </button>
              </form>
            </>
          ) : (
            <Empty
              title="Start with a conversation"
              description="Choose someone from your messages."
            />
          )}
        </section>
      </div>
    </>
  );
}
