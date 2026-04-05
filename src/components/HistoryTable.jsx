function HistoryTable({ tests }) {
  const getStatusClass = (status) => {
    if (status >= 200 && status < 300) return "status-badge status-2xx";
    if (status >= 400 && status < 500) return "status-badge status-4xx";
    return "status-badge";
  };

  const getMethodClass = (method) => {
    if (method === "GET") return "method-badge method-get";
    if (method === "POST") return "method-badge method-post";
    if (method === "PUT") return "method-badge method-put";
    if (method === "DELETE") return "method-badge method-delete";
    return "method-badge";
  };

  return (
    <table className="history-table">
      <thead>
        <tr>
          <th>API Name</th>
          <th>Method</th>
          <th>Status</th>
          <th>Time</th>
          <th>Slow</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {tests.map((test) => (
          <tr key={test.id}>
            <td className="api-name">{test.api_name}</td>
            <td>
              <span className={getMethodClass(test.method)}>{test.method}</span>
            </td>
            <td>
              <span className={getStatusClass(test.response_status)}>
                <span className="status-dot"></span>
                {test.response_status}
              </span>
            </td>
            <td
              className={`time-value ${
                test.is_slow ? "time-slow" : "time-fast"
              }`}
            >
              {test.response_time_ms} ms
            </td>
            <td>
              <span className={`slow-badge ${test.is_slow ? "slow-yes" : "slow-no"}`}>
                {test.is_slow ? "Yes" : "No"}
              </span>
            </td>
            <td className="date-val">
              {new Date(test.created_at).toLocaleString()}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default HistoryTable;