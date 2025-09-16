import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import ExpenseForm from "./pages/ExpenseForm";
import ExpenseList from "./pages/ExpenseList";
import IncomeForm from "./pages/IncomeForm";
import Statistics from "./pages/Statistics";
import IncomeList from './pages/IncomeList';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/expenses" element={<ExpenseList />} />
        <Route path="/expenses/new" element={<ExpenseForm />} />
        <Route path="/expenses/edit/:id" element={<ExpenseForm />} />
        <Route path="/statistics" element={<Statistics />} />
        <Route path="/income" element={<IncomeList />} />
        <Route path="/income/new" element={<IncomeForm />} />
        <Route path="/income/edit/:id" element={<IncomeForm />} />
      </Routes>
    </Router>
  );
}

export default App;
