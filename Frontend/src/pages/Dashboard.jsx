import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import MonthlyTotal from "../analytics/MonthlyTotal";
import CategoryChart from "../analytics/CategoryChart";
import ExpenseList from "../expenses/ExpenseList";
import AddExpense from "../expenses/AddExpense";

export default function Dashboard() {
  const [refresh, setRefresh] = useState(false);
  const navigate = useNavigate();

  const reload = () => setRefresh(!refresh);
  
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen p-6 md:p-10">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Expense Dashboard</h1>
            <div className="h-1 w-32 bg-gradient-to-r from-cyan-500 to-transparent rounded-full"></div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg border border-red-500/30 transition-all duration-200"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Top Row */}
        <div className="lg:col-span-1">
          <MonthlyTotal refresh={refresh} />
        </div>
        
        <div className="lg:col-span-1">
          <AddExpense onAdded={reload} />
        </div>

        {/* Bottom Row */}
        <div className="lg:col-span-1">
          <CategoryChart refresh={refresh} />
        </div>
        
        <div className="lg:col-span-1">
          <ExpenseList refresh={refresh} />
        </div>
      </div>
    </div>
  );
}
