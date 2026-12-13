
import "./Dashboard.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TransactionForm from "../components/TransactionForm";
import API from "../services/api";

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const fetchTransactions = async () => {
    try {
      const response = await API.get("/transactions");

      const result = response.data.transactions ??
        response.data.data ??
        [];

      setTransactions(Array.isArray(result) ? result : []);
      setError("");
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
        return;
      }

      setError(
        err.response?.data?.message || "Could not load transactions."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login", { replace: true });
      return;
    }

    fetchTransactions();
  }, []);

  const addTransaction = async (newTransaction) => {
    try {
      await API.post("/transactions", newTransaction);
      await fetchTransactions();
      return true;
    } catch (err) {
      alert(
        err.response?.data?.message || "Could not add transaction."
      );
      return false;
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await API.delete(`/transactions/${id}`);
      await fetchTransactions();
    } catch (err) {
      alert(
        err.response?.data?.message || "Could not delete transaction."
      );
    }
  };

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((total, t) => total + Number(t.amount), 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((total, t) => total + Number(t.amount), 0);

  const totalBalance = totalIncome - totalExpenses;

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>SpendWise</h1>
        <h2>Welcome to SpendWise!</h2>
        <button onClick={logout}>Logout</button>
      </div>

      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Balance</h3>
          <p>${totalBalance.toFixed(2)}</p>
        </div>

        <div className="summary-card">
          <h3>Income</h3>
          <p>${totalIncome.toFixed(2)}</p>
        </div>

        <div className="summary-card">
          <h3>Expenses</h3>
          <p>${totalExpenses.toFixed(2)}</p>
        </div>
      </div>

      <TransactionForm onAddTransaction={addTransaction} />

      <h3>Recent Transactions</h3>

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p>Loading transactions...</p>
      ) : (
        <div className="transaction-section">
          {transactions.length === 0 ? (
            <p>No transactions yet. Add your first transaction!</p>
          ) : (
            transactions.map((transaction) => (
              <div
                key={transaction._id}
                className="transaction-item"
              >
                <p>{transaction.title}</p>
                <p>{transaction.type}</p>
                <p>${Number(transaction.amount).toFixed(2)}</p>
                <p>{transaction.category}</p>
                <p>
                  {transaction.date
                    ? new Date(transaction.date).toLocaleDateString()
                    : ""}
                </p>

                <button
                  onClick={() => deleteTransaction(transaction._id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
