import { useEffect, useState } from "react";
import { IndianRupee } from "lucide-react";
import api from "../api/axios";

export default function MonthlyTotal({ refresh }) {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    
    api.get(`/expenses/analytics/monthly-total?year=${year}&month=${month}`)
      .then((res) => setTotal(res.data.total_expense))
      .catch((err) => console.error(err));
  }, [refresh]);

  return (
    <div className="glass-card-glow rounded-2xl p-6 h-full">
      <h3 className="text-lg font-medium text-gray-300 mb-6">Monthly Total</h3>
      <div className="flex items-start gap-2">
        <IndianRupee className="w-8 h-8 text-cyan-400 mt-1" />
        <div>
          <div className="text-5xl font-bold text-cyan-400">
            {total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <p className="text-gray-400 mt-2">Monthly Total</p>
        </div>
      </div>
    </div>
  );
}
