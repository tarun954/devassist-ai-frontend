export default function HistoryPanel({ history, onClearHistory }) {
    return (
      <section className="history-panel">
        <div className="history-header">
          <div>
            <p className="eyebrow small">Saved Results</p>
            <h3>Recent Analysis History</h3>
          </div>
  
          <button className="ghost-btn" onClick={onClearHistory} type="button">
            Clear History
          </button>
        </div>
  
        {history.length === 0 ? (
          <p className="history-empty">No history yet. Run an analysis first.</p>
        ) : (
          <div className="history-list">
            {history.map((item) => (
              <div className="history-item" key={item._id}>
                <div>
                  <span className="history-type">
                    {item.type === "logs" ? "Log Analysis" : "API Optimization"}
                  </span>
                  <p>{item.result?.summary || "No summary available"}</p>
                </div>
  
                <small>{new Date(item.createdAt).toLocaleString()}</small>
              </div>
            ))}
          </div>
        )}
      </section>
    );
  }