import { useState } from "react";

function ApiForm({ onResult }) {
  const [url, setUrl] = useState("");
  const [method, setMethod] = useState("GET");
  const [body, setBody] = useState("");
  const [threshold, setThreshold] = useState(1000);

  const handleSubmit = async (e) => {
    e.preventDefault();

    let parsedBody = null;
    if (method === "POST" && body.trim()) {
      try {
        parsedBody = JSON.parse(body);
      } catch {
        alert("Enter valid JSON in request body");
        return;
      }
    }

    const res = await fetch("/.netlify/functions/test-api", {
      method: "POST",
      body: JSON.stringify({
        apiName: "Test API",
        url,
        method,
        body: parsedBody,
        threshold: Number(threshold),
      }),
    });

    const data = await res.json();
    onResult(data);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">API URL</label>
        <input
          className="url-input"
          type="text"
          placeholder="https://api.example.com/data"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Method</label>
          <select
            className="method-select"
            value={method}
            onChange={(e) => setMethod(e.target.value)}
          >
            <option>GET</option>
            <option>POST</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Threshold</label>
          <input
            className="threshold-input"
            type="number"
            placeholder="1000"
            value={threshold}
            onChange={(e) => setThreshold(e.target.value)}
          />
        </div>
      </div>

      {method === "POST" && (
        <div className="form-group">
          <label className="form-label">Request Body</label>
          <textarea
            className="body-input"
            rows="6"
            placeholder='{
  "title": "Jahnavi Project",
  "body": "API testing working",
  "userId": 1
}'
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>
      )}

      <button className="send-btn" type="submit">
        Send Request
      </button>
    </form>
  );
}

export default ApiForm;