

import "./Stats.css";

function Stats({ total, completed, pending }) {
  return (
    <section className="stats-container">
      <div className="stat-card total-card">
        <span>Total Tasks</span>
        <h2>{total}</h2>
      </div>

      <div className="stat-card completed-card">
        <span>Completed</span>
        <h2>{completed}</h2>
      </div>

      <div className="stat-card pending-card">
        <span>Pending</span>
        <h2>{pending}</h2>
      </div>
    </section>
  );
}

export default Stats;
