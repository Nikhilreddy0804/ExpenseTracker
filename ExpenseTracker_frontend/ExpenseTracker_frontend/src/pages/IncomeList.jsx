import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import ToastMessage from "../components/ToastMessage";
import Navbar from "../components/Navbar"; // or adjust relative path accordingly


const IncomeList = () => {
  const [incomeList, setIncomeList] = useState([]);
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


 const fetchIncomes = async () => {
  try {
    const res = await axios.get("http://localhost:8080/api/income/all");
    setIncomeList(res.data);
    setMonths(getUniqueMonths(res.data)); // <-- update this line
  } catch (err) {
    console.error("Failed to fetch income:", err);
  }
};


  useEffect(() => {
    fetchIncomes();
  }, []);

  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:8080/api/income/${deleteId}`);
      setToastMsg("Income deleted successfully!");
      setShowModal(false);
      fetchIncomes();
    } catch (err) {
      console.error("Delete error", err);
      setToastMsg("Error deleting income.");
      setShowModal(false);
    }
  };

const filteredIncome = selectedMonth
  ? incomeList.filter(item => item.date.startsWith(selectedMonth))
  : incomeList;


  return (
    <>
      {/* ✅ Navbar */}
       <Navbar />

      {/* ✅ Page Header */}
      <div className="container mt-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold text-success">💸 Income</h3>
          <button className="btn btn-success" onClick={() => navigate("/income/new")}>
            Add Income
          </button>
        </div>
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


    


        {/* ✅ Income Table */}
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
              {filteredIncome.map((inc) => (
                <tr key={inc.id}>
                  <td>{inc.title}</td>
                  <td>{inc.description}</td>
                  <td><span className="badge bg-success">{inc.category}</span></td>
                  <td className="fw-semibold text-success">₹{parseFloat(inc.amount).toLocaleString("en-IN")}</td>
                  <td>{inc.date}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => navigate(`/income/edit/${inc.id}`)}>
                      Edit
                    </button>
                    <button className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDeleteClick(inc.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {incomeList.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center text-muted">No income records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ✅ Toast Notification */}
      {toastMsg && <ToastMessage message={toastMsg} type="success" />}

      {/* ✅ Delete Confirmation Modal */}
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
                  <p>Are you sure you want to delete this income? This action cannot be undone.</p>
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

export default IncomeList;
