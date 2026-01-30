import { useEffect, useState } from "react";
import { IndianRupee } from "lucide-react";
import api from "../api/axios";

export default function ExpenseList({ refresh }) {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    api.get("/expenses/")
      .then(res => setExpenses(res.data))
      .catch(err => console.error(err));
  }, [refresh]);

  return (
    <div className="glass-card-glow rounded-2xl p-6 h-full">
      <h3 className="text-lg font-medium text-gray-300 mb-6">Recent Expenses</h3>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="text-left text-sm font-medium text-gray-400 pb-3">Date</th>
              <th className="text-left text-sm font-medium text-gray-400 pb-3">Category</th>
              <th className="text-left text-sm font-medium text-gray-400 pb-3">Description</th>
            </tr>
          </thead>
          <tbody>
            {expenses.slice(0, 5).map(e => (
              <tr key={e.id} className="border-b border-gray-800/50">
                <td className="py-3 text-gray-300">{e.expense_date}</td>
                <td className="py-3 text-gray-300 flex items-center gap-1">
                  <IndianRupee className="w-3 h-3" />
                  {e.category}
                </td>
                <td className="py-3 text-gray-400">{e.description || e.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {expenses.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No expenses yet. Add your first expense!
          </div>
        )}
      </div>
    </div>
  );
}
