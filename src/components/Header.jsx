export default function Header() {
  return (
    <header className="header">
      <div>
        <p className="eyebrow">AI Developer Productivity Tool</p>
        <h1>DevAssist AI</h1>
        <p className="subtitle">
          Analyze production logs, detect root causes, and optimize messy API
          responses into clean developer-ready structures.
        </p>
      </div>

      <div className="stats-card">
        <span>2</span>
        <p>AI Tools</p>
      </div>
    </header>
  );
}