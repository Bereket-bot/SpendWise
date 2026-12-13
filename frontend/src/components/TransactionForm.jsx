
import { useState } from "react";

const TransactionForm = ({ onAddTransaction }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !amount || !type || !category.trim()) {
      alert("Please fill in all fields!");
      return;
    }

    if (Number(amount) <= 0) {
      alert("Amount must be greater than zero!");
      return;
    }

    const success = await onAddTransaction({
      title: title.trim(),
      amount: Number(amount),
      type,
      category: category.trim(),
      date: new Date(),
    });

    if (success) {
      setTitle("");
      setAmount("");
      setType("");
      setCategory("");
    }
  };

  return (
    <div className="transaction-form">
      <h3>Add New Transaction</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Transaction title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">Select transaction type</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <input
          type="text"
          placeholder="Category (e.g. Food, Salary)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <button type="submit">Add Transaction</button>
      </form>
    </div>
  );
};

export default TransactionForm;
