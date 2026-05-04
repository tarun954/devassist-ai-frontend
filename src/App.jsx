import { useEffect, useState } from "react";
import "./App.css";

import Header from "./components/Header";
import Tabs from "./components/Tabs";
import TextAreaCard from "./components/TextAreaCard";
import ResultCard from "./components/ResultCard";
import EmptyState from "./components/EmptyState";
import HistoryPanel from "./components/HistoryPanel";

import {
  analyzeLogs,
  optimizeApi,
  getHistory,
  clearHistory,
} from "./services/api";

import { sampleLog, sampleApi } from "./data/samples";

export default function App() {
  const [activeTab, setActiveTab] = useState("logs");

  const [logText, setLogText] = useState("");
  const [apiResponse, setApiResponse] = useState("");

  const [logResult, setLogResult] = useState(null);
  const [apiResult, setApiResult] = useState(null);

  const [history, setHistory] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadHistory = async () => {
    try {
      const data = await getHistory();
      setHistory(data);
    } catch (err) {
      console.error("Failed to load history:", err);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleAnalyzeLogs = async () => {
    try {
      setLoading(true);
      setError("");
      setLogResult(null);

      const data = await analyzeLogs(logText);
      setLogResult(data);
      await loadHistory();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to analyze logs.");
    } finally {
      setLoading(false);
    }
  };

  const handleOptimizeApi = async () => {
    try {
      setLoading(true);
      setError("");
      setApiResult(null);

      const data = await optimizeApi(apiResponse);
      setApiResult(data);
      await loadHistory();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to optimize API response.");
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = async () => {
    try {
      await clearHistory();
      setHistory([]);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to clear history.");
    }
  };

  const currentResult = activeTab === "logs" ? logResult : apiResult;

  return (
    <main className="page">
      <div className="shell">
        <Header />

        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

        {error && <div className="error-banner">{error}</div>}

        <section className="workspace">
          <div>
            {activeTab === "logs" ? (
              <TextAreaCard
                title="Production Log Analyzer"
                description="Paste server logs, backend errors, stack traces, or failed API request logs."
                value={logText}
                onChange={setLogText}
                placeholder="Paste application logs here..."
                onSubmit={handleAnalyzeLogs}
                onSample={() => setLogText(sampleLog)}
                loading={loading}
                buttonText="Analyze Logs"
              />
            ) : (
              <TextAreaCard
                title="API Response Optimizer"
                description="Paste a messy JSON/API response and convert it into a cleaner developer-friendly structure."
                value={apiResponse}
                onChange={setApiResponse}
                placeholder="Paste API JSON here..."
                onSubmit={handleOptimizeApi}
                onSample={() => setApiResponse(sampleApi)}
                loading={loading}
                buttonText="Optimize API"
              />
            )}
          </div>

          <div>
            {currentResult ? (
              <ResultCard type={activeTab} result={currentResult} />
            ) : (
              <EmptyState />
            )}
          </div>
        </section>

        <HistoryPanel history={history} onClearHistory={handleClearHistory} />
      </div>
    </main>
  );
}