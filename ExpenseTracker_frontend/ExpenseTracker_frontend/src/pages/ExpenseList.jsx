import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import ToastMessage from "../components/ToastMessage";
import Navbar from "../components/Navbar"; // or adjust relative path accordingly


const ExpenseList = () => {
  const [expenseList, setExpenseList] = useState([]);
  const [toastMsg, setToastMsg] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [months, setMonths] = useState([]);

  const navigate = useNavigate();

  const getUniqueMonths = (data) => {
    const months = new Set();
    data.forEach(item => {
      if (item.date) {
        const month = item.date.slice(0, 7); // 'YYYY-MM'
        months.add(month);
      }
    });
    return Array.from(months).sort().reverse(); // latest first
  };

  const fetchExpenses = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/expense/all");
      setExpenseList(res.data);
      setMonths(getUniqueMonths(res.data));
    } catch (err) {
      console.error("Failed to fetch expenses:", err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:8080/api/expense/${deleteId}`);
      setToastMsg("Expense deleted successfully!");
      setShowModal(false);
      fetchExpenses();
    } catch (err) {
      console.error("Delete error", err);
      setToastMsg("Error deleting expense.");
      setShowModal(false);
    }
  };

  const filteredExpenses = selectedMonth
    ? expenseList.filter(item => item.date.startsWith(selectedMonth))
    : expenseList;

  return (
    <>
      {/* Navbar */}
       <Navbar />

      {/* Page Header */}
      <div className="container mt-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold text-danger">📉 Expenses</h3>
          <button className="btn btn-danger" onClick={() => navigate("/expenses/new")}>
            Add Expense
          </button>
        </div>

        {/* Filter Dropdown */}
        <div className="mb-3">
          <label className="me-2 fw-semibold">Filter by Month:</label>
          <select
            className="form-select w-auto d-inline"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            <option value="">All</option>
            {months.map((month) => (
              <option key={month} value={month}>
                {new Date(month + "-01").toLocaleString("default", {
                  month: "long",
                  year: "numeric",
                })}
              </option>
            ))}
          </select>
        </div>

        {/* Expense Table */}
        <div className="table-responsive shadow-sm bg-white rounded">
          <table className="table table-bordered">
            <thead className="table-light text-center">
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {filteredExpenses.map((exp) => (
                <tr key={exp.id}>
                  <td>{exp.title}</td>
                  <td>{exp.description}</td>
                  <td><span className="badge bg-danger">{exp.category}</span></td>
                  <td className="fw-semibold text-danger">₹{parseFloat(exp.amount).toLocaleString("en-IN")}</td>
                  <td>{exp.date}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => navigate(`/expenses/edit/${exp.id}`)}>
                      Edit
                    </button>
                    <button className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDeleteClick(exp.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {expenseList.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center text-muted">No expense records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMsg && <ToastMessage message={toastMsg} type="success" />}

      {/* Delete Modal */}
      {showModal && (
        <>
          <div className="modal show fade d-block" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header bg-danger text-white">
                  <h5 className="modal-title">Confirm Delete</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body">
                  <p>Are you sure you want to delete this expense? This action cannot be undone.</p>
                </div>
                <div className="modal-footer">
                  <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button className="btn btn-danger" onClick={confirmDelete}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </>
  );
};

export default ExpenseList;
