import { useState } from "react";
import { Users, MessagesSquare, Plus, Search, FolderOpen } from "lucide-react";
import { Avatar, Badge, Modal } from "../components/ui";
import { courses, courseOptions, getCourse } from "../data";
import type { PortalProps } from "../types";
export default function Groups(p: PortalProps) {
  const [search, setSearch] = useState(""),
    [create, setCreate] = useState(false),
    [members, setMembers] = useState<string | null>(null);
  function createGroup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget),
      name = String(f.get("name")),
      course = String(f.get("course")),
      id = crypto.randomUUID();
    p.setGroups((prev) => [
      ...prev,
      {
        id,
        name,
        course,
        members: [p.teacher ? "Thomas Lindberg" : "Alex Morgan"],
        description: String(f.get("description")),
      },
    ]);
    p.setConversations((prev) => [
      ...prev,
      {
        id,
        name,
        course,
        initials: name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .slice(0, 2),
        role: "Group",
        unread: 0,
        messages: [],
      },
    ]);
    setCreate(false);
    p.notify("Your group is ready. Start a conversation!");
  }
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="breadcrumb">Better, together</div>
          <h1>My groups</h1>
          <p>A shared space to connect, collaborate, and make things happen.</p>
        </div>
        <button className="primary-button" onClick={() => setCreate(true)}>
          <Plus size={17} />
          Create group
        </button>
      </div>
      <div className="filter-bar">
        <label className="search-field">
          <Search size={18} />
          <input
            placeholder="Find a group or course…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>
      <div className="group-grid">
        {p.groups
          .filter((g) =>
            (g.name + " " + getCourse(g.course).title)
              .toLowerCase()
              .includes(search.toLowerCase()),
          )
          .map((g) => (
            <article key={g.id} className="group-card panel">
              <div className="group-card-top">
                <span className={`group-symbol ${getCourse(g.course).color}`}>
                  <Users size={29} />
                </span>
                <Badge tone="green">Project group</Badge>
              </div>
              <span className="eyebrow">{getCourse(g.course).title}</span>
              <h2>{g.name}</h2>
              <p>{g.description}</p>
              <button
                className="group-members"
                onClick={() => setMembers(g.id)}
              >
                <span className="avatar-stack">
                  {g.members.slice(0, 4).map((m, i) => (
                    <Avatar
                      key={m}
                      initials={m
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                      color={i % 2 ? "blue" : "green"}
                    />
                  ))}
                </span>
                <span>
                  {g.members.length} member{g.members.length !== 1 ? "s" : ""} ·
                  View people
                </span>
              </button>
              <div className="group-actions">
                <button
                  className="primary-button"
                  onClick={() => p.startConversation(g.id)}
                >
                  <MessagesSquare size={16} />
                  Open group chat
                </button>
                <button
                  className="secondary-button"
                  onClick={() => p.openCourse(g.course)}
                >
                  <FolderOpen size={16} />
                  Resources
                </button>
              </div>
            </article>
          ))}
      </div>
      {create && (
        <Modal title="Create a learning group" onClose={() => setCreate(false)}>
          <form onSubmit={createGroup} className="form-stack">
            <p className="form-intro">
              Bring people and ideas together. Your group gets its own
              conversation.
            </p>
            <label>
              Group name
              <input
                name="name"
                placeholder="e.g. Strategy Studio"
                required
                maxLength={60}
              />
            </label>
            <label>
              Course
              <select name="course">
                {courseOptions(p.teacher)
                  .filter((c) => c.status === "Active")
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
              </select>
            </label>
            <label>
              What are you working on?
              <textarea
                name="description"
                placeholder="Tell your group a little about the project…"
                required
                maxLength={300}
              />
            </label>
            <button className="primary-button" type="submit">
              Create group
            </button>
          </form>
        </Modal>
      )}
      {members && (
        <Modal title="Group members" onClose={() => setMembers(null)}>
          <div className="members-list">
            {p.groups
              .find((g) => g.id === members)
              ?.members.map((name, i) => (
                <div key={name}>
                  <Avatar
                    initials={name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                    large
                    color={i % 2 ? "blue" : "green"}
                  />
                  <div>
                    <strong>{name}</strong>
                    <span>
                      {i === 0 ? "Group coordinator" : "Group member"}
                    </span>
                  </div>
                </div>
              ))}
          </div>
          {p.teacher && (
            <form
              className="form-stack"
              onSubmit={(e) => {
                e.preventDefault();
                const name = String(
                  new FormData(e.currentTarget).get("member"),
                ).trim();
                if (name) {
                  p.setGroups((prev) =>
                    prev.map((g) =>
                      g.id === members
                        ? { ...g, members: [...g.members, name] }
                        : g,
                    ),
                  );
                  e.currentTarget.reset();
                  p.notify("Demo member added to group.");
                }
              }}
            >
              <label>
                Add a demo student
                <input name="member" placeholder="Student name" required />
              </label>
              <button className="primary-button" type="submit">
                <Plus size={16} />
                Add member
              </button>
            </form>
          )}
        </Modal>
      )}
    </>
  );
}
