import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import Navbar from "../components/Navbar"; // or adjust relative path accordingly


const Statistics = () => {
  const [stats, setStats] = useState({});
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    fetchStats();
    fetchChartData();
  }, []);

  // Fetch overall stats
  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/stats");
      setStats(res.data);
    } catch (err) {
      console.error("Stats fetch error:", err);
    }
  };

  // Fetch chart data from incomeList & expenseList
  const fetchChartData = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/stats/chart");
      const incomeList = res.data.incomeList || [];
      const expenseList = res.data.expenseList || [];

      const categoryMap = {};

      incomeList.forEach((income) => {
        const cat = income.category || "Uncategorized";
        if (!categoryMap[cat]) {
          categoryMap[cat] = { category: cat, income: 0, expense: 0 };
        }
        categoryMap[cat].income += income.amount;
      });

      expenseList.forEach((expense) => {
        const cat = expense.category || "Uncategorized";
        if (!categoryMap[cat]) {
          categoryMap[cat] = { category: cat, income: 0, expense: 0 };
        }
        categoryMap[cat].expense += expense.amount;
      });

      setChartData(Object.values(categoryMap));
    } catch (err) {
      console.error("Chart data fetch error:", err);
    }
  };

  return (
    <>
      {/* Navbar */}
       <Navbar />

      {/* Main Content */}
      <div className="container mt-5">
        <h3 className="fw-bold text-info mb-4">📊 Statistics</h3>

        {/* Cards */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="bg-primary text-white rounded p-3 text-center shadow-sm">
              <h5>Current Balance</h5>
              <h4>₹{(stats.balance || 0).toLocaleString("en-IN")}</h4>
            </div>
          </div>
          <div className="col-md-4">
            <div className="bg-success text-white rounded p-3 text-center shadow-sm">
              <h5>Total Income</h5>
              <h4>₹{(stats.income || 0).toLocaleString("en-IN")}</h4>
            </div>
          </div>
          <div className="col-md-4">
            <div className="bg-danger text-white rounded p-3 text-center shadow-sm">
              <h5>Total Expenses</h5>
              <h4>₹{(stats.expense || 0).toLocaleString("en-IN")}</h4>
            </div>
          </div>
        </div>

        {/* Min/Max Stats */}
        <div className="row mb-4">
          <div className="col-md-6">
            <div className="bg-light p-3 rounded shadow-sm">
              <h5 className="fw-bold text-success mb-2">Income Statistics</h5>
              <p><strong>Highest:</strong> ₹{(stats.maxIncome || 0).toLocaleString("en-IN")}</p>
              <p><strong>Lowest:</strong> ₹{(stats.minIncome || 0).toLocaleString("en-IN")}</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="bg-light p-3 rounded shadow-sm">
              <h5 className="fw-bold text-danger mb-2">Expense Statistics</h5>
              <p><strong>Highest:</strong> ₹{(stats.maxExpense || 0).toLocaleString("en-IN")}</p>
              <p><strong>Lowest:</strong> ₹{(stats.minExpense || 0).toLocaleString("en-IN")}</p>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white p-4 rounded shadow-sm">
          <h5 className="mb-3">Financial Overview by Category</h5>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="income" fill="#198754" name="Income" />
              <Bar dataKey="expense" fill="#dc3545" name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
};

export default Statistics;
