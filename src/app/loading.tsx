export default function Loading() {
  return (
    <div className="wrap" style={{ padding: "110px 0", textAlign: "center" }} role="status" aria-label="Loading">
      <p style={{ fontFamily: "var(--mono)", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--accent-dark)" }}>GET / — loading</p>
      <p style={{ fontFamily: "var(--font-bricolage), sans-serif", fontWeight: 800, fontSize: "2rem", textTransform: "uppercase", marginTop: 16 }}>
        Samiul Hasan <span className="serif" style={{ textTransform: "none", color: "var(--accent)" }}>Sojib</span>
      </p>
    </div>
  );
}
