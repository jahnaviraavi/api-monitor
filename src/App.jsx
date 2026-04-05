import { useEffect, useState } from "react";
import ApiForm from "./components/ApiForm";
import ResultCard from "./components/ResultCard";
import HistoryTable from "./components/HistoryTable";
import ChartView from "./components/ChartView";
import { supabase } from "./lib/supabase";
import "./App.css";

function App() {
  const [result, setResult] = useState(null);
  const [tests, setTests] = useState([]);

  const fetchTests = async () => {
    const { data, error } = await supabase
      .from("api_tests")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) {
      setTests(data);
    }
  };

  useEffect(() => {
    fetchTests();
  }, []);

  const handleResult = (data) => {
    setResult(data);
    fetchTests();
  };

  const totalTests = tests.length;
  const slowTests = tests.filter((t) => t.is_slow).length;
  const avgTime =
    totalTests > 0
      ? Math.round(
          tests.reduce((sum, item) => sum + item.response_time_ms, 0) / totalTests
        )
      : 0;

  const latestDate =
    tests.length > 0
      ? new Date(tests[0].created_at).toLocaleDateString()
      : "No tests yet";

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">⚡</div>
          <div className="sidebar-brand-text">
            <h2>API Monitor</h2>
            <p>Testing Dashboard</p>
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-label">Overview</div>
          <div className="sidebar-nav">
            <div className="sidebar-nav-item active">
              <span className="sidebar-nav-icon">📊</span>
              Dashboard
            </div>

            <a href="#apitest" className="sidebar-nav-item">
              <span className="sidebar-nav-icon">🧪</span>
              API Tests
            </a>

            <a href="#history" className="sidebar-nav-item">
              <span className="sidebar-nav-icon">📜</span>
              History
            </a>

            <a href="#perform" className="sidebar-nav-item">
              <span className="sidebar-nav-icon">📈</span>
              Trends
            </a>
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-avatar">J</div>
          <div className="sidebar-user-text">
            <p>Jahnavi</p>
            <p>Project Demo</p>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <div className="main-header">
          <div className="main-header-left">
            <h1>API Testing Dashboard</h1>
            <p>Test APIs, monitor response time, and track slow requests</p>
          </div>
          <div className="main-header-date">{latestDate}</div>
        </div>

        <div className="main-body">
          <div className="stats-row">
            <div className="stat-card stat-blue">
              <div className="stat-label">Total Tests</div>
              <div className="stat-value">{totalTests}</div>
              <div className="stat-sub">All recorded API runs</div>
            </div>

            <div className="stat-card stat-green">
              <div className="stat-label">Average Time</div>
              <div className="stat-value">
                {avgTime}
                <span className="stat-unit"> ms</span>
              </div>
              <div className="stat-sub">Average response time</div>
            </div>

            <div className="stat-card stat-red">
              <div className="stat-label">Slow APIs</div>
              <div className="stat-value">{slowTests}</div>
              <div className="stat-sub">Exceeded threshold</div>
            </div>
          </div>

          <div className="two-col">
            <div className="card" id="apitest">
              <div className="card-header">
                <div className="card-title">Run API Test</div>
                <div className="card-hint">GET / POST requests</div>
              </div>
              <ApiForm onResult={handleResult} />
            </div>

            <div>
              <ResultCard result={result} />
              <div className="chart-card" id="perform">
                <h2>Performance Trend</h2>
                <ChartView data={tests} />
              </div>
            </div>
          </div>

          <div className="card" id="history">
            <div className="section-label">API Test History</div>
            <HistoryTable tests={tests} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;