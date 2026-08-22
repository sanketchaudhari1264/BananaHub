import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome to BananaHub Admin Panel</p>
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-title">
            Today's Current Rate
          </div>

          <div className="stat-value">
            ₹1,700
          </div>

          <div className="stat-subtitle">
            / Quintal
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-title">
            Minimum Rate
          </div>

          <div className="stat-value">
            ₹1,000
          </div>

          <div className="stat-subtitle">
            / Quintal
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-title">
            Maximum Rate
          </div>

          <div className="stat-value">
            ₹2,400
          </div>

          <div className="stat-subtitle">
            / Quintal
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-title">
            Vehicle Arrivals
          </div>

          <div className="stat-value">
            193
          </div>

          <div className="stat-subtitle">
            Vehicles In
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-title">
            Vehicles Sold
          </div>

          <div className="stat-value">
            187
          </div>

          <div className="stat-subtitle">
            Vehicles
          </div>
        </div>

      </div>

      <section className="market-section">

        <div className="market-section-header">
          <div>
            <h2>Today's Market</h2>

            <div className="market-name">
              Burhanpur Market
            </div>
          </div>
        </div>

        <div className="market-data">

          <div className="market-data-item">
            <span className="market-data-label">
              Minimum
            </span>

            <span className="market-data-value">
              ₹1,000
            </span>
          </div>

          <div className="market-data-item">
            <span className="market-data-label">
              Current
            </span>

            <span className="market-data-value">
              ₹1,700
            </span>
          </div>

          <div className="market-data-item">
            <span className="market-data-label">
              Maximum
            </span>

            <span className="market-data-value">
              ₹2,400
            </span>
          </div>

          <div className="market-data-item">
            <span className="market-data-label">
              Vehicles In
            </span>

            <span className="market-data-value">
              193
            </span>
          </div>

          <div className="market-data-item">
            <span className="market-data-label">
              Vehicles Sold
            </span>

            <span className="market-data-value">
              187
            </span>
          </div>

        </div>

        <div className="market-actions">

          <button className="primary-button">
            Edit Today's Rate
          </button>

          <button className="secondary-button">
            View Details
          </button>

        </div>

      </section>

    </div>
  );
}

export default Dashboard;