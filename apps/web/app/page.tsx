const cards = [
  { title: "A Cozy Night In", tag: "Movie + recipe" },
  { title: "City Food Walk", tag: "Weekend" },
  { title: "Late Night Vinyls", tag: "At home" }
];

export default function Page() {
  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: 24 }}>
      <h1 style={{ fontSize: 44, marginBottom: 8 }}>What’s on for tonight?</h1>
      <p style={{ color: "#d8c4b6", marginBottom: 24 }}>Browse your shared collection and pick something you both want to do.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
        {cards.map((c) => (
          <div key={c.title} style={{ background: "#2a1f16", borderRadius: 18, padding: 16, border: "1px solid #4a3323" }}>
            <div style={{ height: 120, borderRadius: 12, background: "linear-gradient(135deg,#3a2a1e,#5f3f25)" }} />
            <h3 style={{ margin: "12px 0 4px" }}>{c.title}</h3>
            <p style={{ margin: 0, color: "#c9a27d" }}>{c.tag}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
