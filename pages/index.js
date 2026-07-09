import { useState, useEffect } from "react";

export default function Home() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState("GENERAL");
  const [priority, setPriority] = useState("NORMAL");
  const [editingId, setEditingId] = useState(null);
  const [notices, setNotices] = useState([]);
  const [search, setSearch] = useState("");
  const [publishDate, setPublishDate] = useState("");

  async function loadNotices() {
    const res = await fetch("/api/notices");
    const data = await res.json();
    setNotices(data);
  }

  useEffect(() => {
    loadNotices();
  }, []);

  function editNotice(notice) {
    setEditingId(notice.id);
    setTitle(notice.title);
    setBody(notice.body);
    setCategory(notice.category);
    setPriority(notice.priority);
    console.log(notice.publishDate);
    setPublishDate(
  notice.publishDate
    ? notice.publishDate.slice(0, 10)
    : ""
);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function deleteNotice(id) {
    if (!confirm("Delete this notice?")) return;

    const res = await fetch("/api/notices", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      loadNotices();
    }
  }

  async function createNotice() {
    if (!title.trim()) {
      alert("Please enter title");
      return;
    }

    if (!body.trim()) {
  alert("Please enter description");
  return;
}

if (!publishDate) {
  alert("Please select publish date");
  return;
}

    const method = editingId ? "PUT" : "POST";

    const response = await fetch("/api/notices", {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: editingId,
        title,
        description: body,
        category,
        priority,
        publishDate,
      }),
    });

    const data = await response.json();

    if (!response.ok){
      alert(data.error);
      return;
    }

    if (response.ok) {
      loadNotices();

      setTitle("");
      setBody("");
      setCategory("GENERAL");
      setPriority("NORMAL");
      setEditingId(null);
      setPublishDate("");
    }
  }

  const filteredNotices = notices.filter((notice) =>
    notice.title.toLowerCase().includes(search.toLowerCase())
  );

  const total = notices.length;
  const urgent = notices.filter(
    (n) => n.priority === "URGENT"
  ).length;
  const academic = notices.filter(
    (n) => n.category === "ACADEMIC"
  ).length;
  const events = notices.filter(
    (n) => n.category === "EVENT"
  ).length;

  return (
    <div className="relative min-h-screen overflow-x-hidden text-white bg-[radial-gradient(circle_at_top_left,#38bdf81a,transparent_25%),radial-gradient(circle_at_bottom_right,#8b5cf61a,transparent_30%),radial-gradient(circle_at_center,#06b6d41a,transparent_38%),linear-gradient(135deg,#04070f,#08111f,#0f172a,#1b1238)]">

      {/* Floating Background */}
      <div className="pointer-events-none absolute -top-56 -left-56 w-[650px] h-[650px] rounded-full bg-sky-500/10 blur-[220px] animate-pulse"></div>

<div className="pointer-events-none absolute -bottom-64 -right-56 w-[700px] h-[700px] rounded-full bg-fuchsia-500/10 blur-[240px] animate-pulse"></div>

<div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[220px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto p-8">

        {/* Header */}

        <div className="mb-10">

          <div>
<p className="uppercase tracking-[0.35em] text-sky-300 text-sm font-semibold mb-3">
UNIVERSITY PORTAL
</p>

<h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-none break-words">
<span className="text-white">
Reno
</span>

<span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
 NoticeHub
</span>
</h1>

<p className="mt-5 text-slate-400 text-lg max-w-xl">
Create, organize and publish campus announcements with a modern administration dashboard.
</p>
</div>

          <p className="text-gray-300 mt-3 text-lg">

            Smart Campus Notice Management System

          </p>

        </div>

        {/* Dashboard */}

        <div className="grid md:grid-cols-4 gap-6 mb-10">

          <div className="backdrop-blur-2xl
bg-white/[0.04]
border
border-white/10
rounded-3xl
p-7
shadow-[0_20px_70px_rgba(0,0,0,.35)]
hover:border-sky-400/20
hover:shadow-[0_20px_80px_rgba(56,189,248,.15)]
hover:-translate-y-1
transition-all
duration-500">

            <h3 className="text-gray-400">
              Total Notices
            </h3>

            <p className="text-4xl font-bold text-cyan-400 mt-2">
              {total}
            </p>

          </div>

          <div className="backdrop-blur-2xl
bg-white/[0.04]
border
border-white/10
rounded-3xl
p-7
shadow-[0_20px_70px_rgba(0,0,0,.35)]
hover:border-sky-400/20
hover:shadow-[0_20px_80px_rgba(56,189,248,.15)]
hover:-translate-y-1
transition-all
duration-500">

            <h3 className="text-gray-400">
              Academic
            </h3>

            <p className="text-4xl font-bold text-blue-400 mt-2">
              {academic}
            </p>

          </div>

          <div className="backdrop-blur-xl bg-white/5 border border-purple-400/20 rounded-2xl p-6 hover:scale-105 transition">

            <h3 className="text-gray-400">
              Events
            </h3>

            <p className="text-4xl font-bold text-violet-400 mt-2">
              {events}
            </p>

          </div>

          <div className="backdrop-blur-2xl
bg-white/[0.04]
border
border-white/10
rounded-3xl
p-7
shadow-[0_20px_70px_rgba(0,0,0,.35)]
hover:border-sky-400/20
hover:shadow-[0_20px_80px_rgba(56,189,248,.15)]
hover:-translate-y-1
transition-all
duration-500">

            <h3 className="text-gray-400">
              Urgent
            </h3>

            <p className="text-4xl font-bold text-red-400 mt-2">
              {urgent}
            </p>

          </div>

        </div>

        {/* Notice Form */}

        < div className="backdrop-blur-2xl
bg-white/[0.04]
border
border-white/10
rounded-3xl
p-7
shadow-[0_20px_70px_rgba(0,0,0,.35)]
hover:border-sky-400/20
hover:shadow-[0_20px_80px_rgba(56,189,248,.15)]
hover:-translate-y-1
transition-all
duration-500">

          <h2 className="text-3xl font-bold mb-8">

            {editingId ? "✏ Update Notice" : "➕ Publish Notice"}

          </h2>

          <input
            className="w-full bg-white/[0.04] rounded-xl p-4 mb-5 outline-none border border-white/10 focus:border-sky-300 transition"
            placeholder="Notice Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            rows={5}
            className="w-full bg-white/[0.04] rounded-xl p-4 mb-5 outline-none border border-white/10 focus:border-sky-300 transition"
            placeholder="Notice Description"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />

          <div className="space-y-2">
  <label className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
    Category
  </label>

  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    className="w-full rounded-2xl bg-slate-900/70 border border-slate-700 px-5 py-4 text-white focus:outline-none focus:border-cyan-400 transition"
  >
    <option value="GENERAL">📢 General</option>
    <option value="ACADEMIC">🎓 Academic</option>
    <option value="EVENT">🎉 Event</option>
  </select>
  </div>

  <div className="space-y-2">
  <label className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
    Priority
  </label>

  <select
    value={priority}
    onChange={(e) => setPriority(e.target.value)}
    className="w-full rounded-2xl bg-slate-900/70 border border-slate-700 px-5 py-4 text-white focus:outline-none focus:border-cyan-400 transition"
  >
    <option value="NORMAL">🟢 Normal</option>
    <option value="URGENT">🔴 Urgent</option>
  </select>
</div>


<div className="space-y-2 mt-6">
  <label className="text-sm font-semibold uppercase tracking-wider text-slate-400">
    Publish Date
  </label>

  <input
    type="date"
    value={publishDate}
    onChange={(e) => setPublishDate(e.target.value)}
    className="w-full p-4 rounded-xl border border-slate-700 bg-slate-800 text-white cursor-pointer"
/>
</div>


<button
  onClick={createNotice}
  className="mt-8 px-8 py-4 rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-600 font-bold text-lg hover:brightness-110 hover:shadow-xl hover:shadow-cyan-500/30 transition-all duration-300"
>
  {editingId ? "✏ Update Notice" : "🚀 Publish Notice"}
</button>

</div>

{/* Search */}

<div className="mb-10">

<input
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  placeholder="🔍 Search notices..."
  className="w-full bg-white/[0.04] border border-white/10 rounded-2xl p-4 outline-none focus:border-cyan-400 transition shadow-lg
shadow-black/30"
/>

</div>

{/* Notices */}

<div className="mb-8">

<h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">

📋 All Notices

</h2>

<p className="text-gray-400 mt-2">

Manage, edit and organize every campus announcement.

</p>

</div>

{filteredNotices.map((notice) => (

<div
  key={notice.id}
  className="backdrop-blur-xl bg-white/[0.04] border border-white/10 rounded-3xl p-7 mb-8 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 shadow-[0_25px_70px_rgba(0,0,0,.35)]
hover:border-sky-400/20
hover:shadow-[0_30px_80px_rgba(56,189,248,.15)]"
>

<div className="flex flex-col md:flex-row md:justify-between md:items-start">

<div className="flex-1">

<h3 className="text-3xl font-bold text-white">

{notice.title}

</h3>

<p className="text-gray-300 mt-4 leading-8">

{notice.body}

</p>

<p className="text-sm text-gray-400 mt-4">
  📅 Published :{" "}
  {notice.publishDate
    ? new Date(notice.publishDate).toLocaleDateString("en-GB")
    : "Today"}
</p>

<div className="flex gap-3 mt-6">

<span
className={`px-4 py-2 rounded-full text-sm font-bold ${
notice.category==="ACADEMIC"
? "bg-sky-500/15 border border-sky-500/30 text-sky-300"
: notice.category==="EVENT"
? "bg-violet-500/15 border-violet-500/30 text-violet-300"
: "bg-gradient-to-r bg-white/10 border-white/10 text-slate-300"
}`}
>

{notice.category}

</span>

<span
className={`px-4 py-2 rounded-full text-sm font-bold ${
notice.priority==="URGENT"
? "bg-gradient-to-r bg-rose-500/15 border-rose-500/30 text-rose-300"
: "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
}`}
>

{notice.priority}

</span>

</div>

</div>

< div className="flex gap-3 mt-6 md:mt-0">

<button
  onClick={() => editNotice(notice)}
  className="px-5 py-3 rounded-xl bg-white/10 border border-white/10 text-white font-medium hover:bg-white/20 transition-all duration-300"
>
  ✏ Edit
</button>

<button
  onClick={() => deleteNotice(notice.id)}
  className="px-5 py-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 font-medium hover:bg-red-500/25 transition-all duration-300"
>
  🗑 Delete
</button>

</div>

</div>

</div>

))}

{filteredNotices.length === 0 && (

<div className="backdrop-blur-xl bg-white/5 border border-dashed border-cyan-400/20 rounded-3xl p-12 text-center">

<h3 className="text-3xl font-bold text-cyan-400">

📭 No Notices Found

</h3>

<p className="text-gray-400 mt-3">

Try creating a new notice or search with a different keyword.

</p>

</div>

)}

<footer className="mt-20 text-center text-gray-400 text-sm">

<div className="border-t border-white/10 pt-8">

<p>

Built with ❤️ using <span className="text-sky-300 font-semibold">Next.js</span>,
<span className="text-indigo-300 font-semibold"> Prisma</span>,
<span className="text-slate-300 font-semibold"> TiDB Cloud</span> &
<span className="text-emerald-400 font-semibold"> Tailwind CSS</span>

</p>

<p className="mt-3">

© {new Date().getFullYear()} Reno NoticeHub

</p>

</div>

</footer>

</div>

</div>

);
}