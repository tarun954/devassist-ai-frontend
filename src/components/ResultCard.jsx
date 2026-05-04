import { useState } from "react";
import { exportReport } from "../utils/exportReport";

export default function ResultCard({ type, result }) {
  const [format, setFormat] = useState("pdf");

  if (!result) return null;

  const reportName =
    type === "logs" ? "log-analysis-report" : "api-optimization-report";

  const handleExport = async () => {
    await exportReport(reportName, result, format);
  };

  if (type === "logs") {
    return (
      <div className="result-card">
        <div className="result-header">
          <div>
            <h3>Log Analysis</h3>
            <span className={`severity ${result.severity?.toLowerCase()}`}>
              {result.severity || "Unknown"}
            </span>
          </div>

          <ExportControls
            format={format}
            setFormat={setFormat}
            onExport={handleExport}
          />
        </div>

        <Info label="Summary" value={result.summary} />
        <Info label="Error Type" value={result.errorType} />
        <Info label="Root Cause" value={result.rootCause} />

        <div className="recommendation-box">
          <Info
            label="Recommended Code Change"
            value={result.recommendedCodeChange}
          />
          <CopyButton text={result.recommendedCodeChange} />
        </div>

        <List title="Possible Fixes" items={result.possibleFixes} />
        <List title="Prevention Tips" items={result.preventionTips} />

        {result.rawResponse && (
          <Code title="Raw AI Response" value={result.rawResponse} />
        )}
      </div>
    );
  }

  return (
    <div className="result-card">
      <div className="result-header">
        <div>
          <h3>API Optimization</h3>
          <span className="severity medium">Optimized</span>
        </div>

        <ExportControls
          format={format}
          setFormat={setFormat}
          onExport={handleExport}
        />
      </div>

      <Info label="Summary" value={result.summary} />
      <List title="Issues Found" items={result.issuesFound} />

      <Code
        title="Optimized JSON"
        value={JSON.stringify(result.optimizedJson, null, 2)}
      />

      <Code title="TypeScript Interface" value={result.typescriptInterface} />

      <Code
        title="MongoDB Schema Suggestion"
        value={result.mongodbSchemaSuggestion}
      />

      <List title="API Design Tips" items={result.apiDesignTips} />

      {result.rawResponse && (
        <Code title="Raw AI Response" value={result.rawResponse} />
      )}
    </div>
  );
}

function ExportControls({ format, setFormat, onExport }) {
  return (
    <div className="export-controls">
      <select
        className="export-select"
        value={format}
        onChange={(e) => setFormat(e.target.value)}
      >
        <option value="pdf">PDF</option>
        <option value="docx">DOCX</option>
        <option value="txt">TXT</option>
        <option value="json">JSON</option>
      </select>

      <button className="export-btn" onClick={onExport} type="button">
        Export
      </button>
    </div>
  );
}

function Info({ label, value }) {
  if (!value) return null;

  return (
    <div className="info-block">
      <span>{label}</span>
      <p>{value}</p>
    </div>
  );
}

function List({ title, items }) {
  if (!items || !Array.isArray(items)) return null;

  return (
    <div className="list-block">
      <h4>{title}</h4>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Code({ title, value }) {
  if (!value) return null;

  return (
    <div className="code-block">
      <div className="code-title-row">
        <h4>{title}</h4>
        <CopyButton text={value} />
      </div>

      <pre>{value}</pre>
    </div>
  );
}

function CopyButton({ text }) {
  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(text || "");
      alert("Copied to clipboard");
    } catch {
      alert("Failed to copy");
    }
  };

  return (
    <button className="copy-btn" onClick={copyText} type="button">
      Copy
    </button>
  );
}