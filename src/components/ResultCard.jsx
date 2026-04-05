function ResultCard({ result }) {
  if (!result) {
    return (
      <div className="result-card">
        <div className="result-row">
          <div className="result-item">
            <div className="result-label">Status</div>
            <div className="result-value">--</div>
          </div>
          <div className="result-item">
            <div className="result-label">Response Time</div>
            <div className="result-value">--</div>
          </div>
          <div className="result-item">
            <div className="result-label">Slow API</div>
            <div className="result-value">--</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="result-card">
      <div className="result-row">
        <div className="result-item">
          <div className="result-label">Status</div>
          <div className="result-value">{result.status}</div>
        </div>

        <div className="result-item">
          <div className="result-label">Response Time</div>
          <div className="result-value">
            {result.responseTime}
            <span className="result-unit"> ms</span>
          </div>
        </div>

        <div className="result-item">
          <div className="result-label">Slow API</div>
          <div className="result-value">{result.isSlow ? "Yes" : "No"}</div>
        </div>
      </div>

      <div className="result-body">
        <div className="result-label">Response Preview</div>
        <pre className="result-pre">
          {result.responseData || result.error || "No response"}
        </pre>
      </div>
    </div>
  );
}

export default ResultCard;