import { Link } from "react-router-dom";
import Navbar from "../components/Navbar"; // or adjust relative path accordingly


const Dashboard = () => {
  return (
    <div className="min-vh-100 bg-light">
      <Navbar/>



      {/* Welcome Section */}
      <div className="text-center mt-5 px-3">
        <h1 className="text-primary fw-bold display-5">Welcome to Tap2Track</h1>
        <p className="text-muted mt-2">
          Take control of your finances with our easy-to-use expense tracking tool. Monitor your income,
          track expenses, and visualize your spending patterns.
        </p>
      </div>

      {/* Card Grid */}
      <div className="container mt-5">
        <div className="row g-4 justify-content-center">
          {/* Manage Expenses */}
          <div className="col-md-5">
            <div className="card shadow-sm h-100 text-center">
              <div className="card-body">
                <img src="https://cdn-icons-png.flaticon.com/512/2331/2331949.png" alt="Expenses" className="mb-3" width="50" />
                <h5 className="card-title fw-semibold">Manage Expenses</h5>
                <p className="card-text text-muted">
                  Track and categorize your expenses. Add, edit, or delete records.
                </p>
                <Link to="/expenses" className="btn btn-danger">View Expenses</Link>
              </div>
            </div>
          </div>

          {/* Track Income */}
          <div className="col-md-5">
            <div className="card shadow-sm h-100 text-center">
              <div className="card-body">
                <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="Income" className="mb-3" width="50" />
                <h5 className="card-title fw-semibold">Track Income</h5>
                <p className="card-text text-muted">
                  Record income sources. Keep track of all your earnings.
                </p>
                <Link to="/income" className="btn btn-success mt-2">View Income</Link>
              </div>
            </div>
          </div>

          {/* View Statistics */}
          <div className="col-md-5">
            <div className="card shadow-sm h-100 text-center">
              <div className="card-body">
                <img src="https://cdn-icons-png.flaticon.com/512/1828/1828919.png" alt="Statistics" className="mb-3" width="50" />
                <h5 className="card-title fw-semibold">View Statistics</h5>
                <p className="card-text text-muted">
                  Analyze your financial data with detailed charts and graphs.
                </p>
                <Link to="/statistics" className="btn btn-secondary mt-2">View Stats</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
