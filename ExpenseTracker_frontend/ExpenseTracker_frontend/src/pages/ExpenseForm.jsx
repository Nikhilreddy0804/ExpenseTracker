import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";
import ToastMessage from "../components/ToastMessage";
import Navbar from "../components/Navbar"; // or adjust relative path accordingly


const ExpenseForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [toastMsg, setToastMsg] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    amount: "",
    date: "",
  });

  useEffect(() => {
    if (isEdit) {
      axios
        .get(`http://localhost:8080/api/expense/${id}`)
        .then((res) => setFormData(res.data))
        .catch((err) => {
          console.error(err);
          setToastMsg("Error loading expense.");
        });
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await axios.put(`http://localhost:8080/api/expense/${id}`, formData);
        setToastMsg("Expense updated!");
      } else {
        await axios.post("http://localhost:8080/api/expense", formData);
        setToastMsg("Expense created!");
      }
      setTimeout(() => navigate("/expenses"), 1500);
    } catch (err) {
      console.error(err);
      setToastMsg("Failed to save expense.");
    }
  };

  return (
    <>
      {/* ✅ Navbar */}
   <Navbar />

      {/* ✅ Form Card */}
      <div className="container mt-5">
        <div className="card shadow-sm">
          <div className="card-header bg-primary text-white fw-bold fs-5">
            {isEdit ? "Edit Expense" : "Add New Expense"}
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              {/* Title */}
              <div className="mb-3">
                <label className="form-label">Title *</label>
                <input type="text" className="form-control" name="title" required
                  value={formData.title} onChange={handleChange} />
              </div>

              {/* Description */}
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea className="form-control" name="description" rows="2"
                  value={formData.description} onChange={handleChange} />
              </div>

              {/* Category */}
              <div className="mb-3">
                <label className="form-label">Category *</label>
                <select className="form-select" name="category" required
                  value={formData.category} onChange={handleChange}>
                  <option value="">Select a category</option>
                  <option value="Food & Dining">Food & Dining</option>
                  <option value="Bills & Utilities">Bills & Utilities</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Amount */}
              <div className="mb-3">
                <label className="form-label">Amount (₹) *</label>
                <input type="number" className="form-control" name="amount" required step="0.01"
                  value={formData.amount} onChange={handleChange} />
              </div>

              {/* Date */}
              <div className="mb-3">
                <label className="form-label">Date *</label>
                <input type="date" className="form-control" name="date" required
                  value={formData.date} onChange={handleChange} />
              </div>

              {/* Buttons */}
              <div className="d-flex justify-content-end gap-3">
                <button type="button" className="btn btn-secondary"
                  onClick={() => navigate("/expenses")}>Cancel</button>
                <button type="submit" className="btn btn-primary">
                  {isEdit ? "Update Expense" : "Create Expense"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* ✅ Toast */}
      {toastMsg && <ToastMessage message={toastMsg} type="success" />}
    </>
  );
};

export default ExpenseForm;
