export default function Tabs({ activeTab, setActiveTab }) {
    return (
      <div className="tabs">
        <button
          className={activeTab === "logs" ? "tab active" : "tab"}
          onClick={() => setActiveTab("logs")}
        >
          Log Analyzer
        </button>
  
        <button
          className={activeTab === "api" ? "tab active" : "tab"}
          onClick={() => setActiveTab("api")}
        >
          API Optimizer
        </button>
      </div>
    );
  }