import { useState } from "react";
import { Plus } from "lucide-react";
import api from "../api/axios";

export default function AddExpense({ onAdded }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post("/expenses/", {
      amount: Number(amount),
      category,
      description,
      expense_date: date,
    });

    setAmount("");
    setCategory("");
    setDescription("");
    setDate("");

    onAdded();
  };

  return (
    <div className="glass-card-glow rounded-2xl p-6 h-full">
      <h3 className="text-lg font-medium text-gray-300 mb-6">Add Expense</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Amount</label>
          <input
            placeholder="Deleted"
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            required
            className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Category</label>
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            required
            className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-cyan-500 transition-colors"
          >
            <option value="">Salash</option>
            <option value="Rent">Rent</option>
            <option value="Food">Food</option>
            <option value="Utilities">Utilities</option>
            <option value="Shopping">Shopping</option>
            <option value="Transport">Transport</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Date</label>
          <input
            placeholder="Salsh"
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            required
            className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Description</label>
          <input
            placeholder="Description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>

        <button 
          type="submit"
          className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-medium py-2.5 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add
        </button>
      </form>
    </div>
  );
}
