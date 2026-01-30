import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";
import { useEffect, useState } from "react";
import api from "../api/axios";

const COLORS = ['#06b6d4', '#a855f7', '#ec4899', '#f59e0b', '#10b981'];

export default function CategoryChart({refresh}) {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/expenses/analytics/category-breakdown")
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, [refresh]);

  const CustomLegend = () => (
    <div className="grid grid-cols-2 gap-2 text-sm">
      {data.map((entry, index) => (
        <div key={index} className="flex items-center gap-2">
          <div 
            className="w-3 h-3 rounded-full" 
            style={{ backgroundColor: COLORS[index % COLORS.length] }}
          />
          <span className="text-gray-400">{entry.category}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="glass-card-glow rounded-2xl p-6 h-full">
      <h3 className="text-lg font-medium text-gray-300 mb-6">Category-wise Expenses</h3>

      <div className="flex flex-col items-center">
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={data}
              dataKey="total"
              nameKey="category"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
            >
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        <div className="mt-4 w-full">
          <CustomLegend />
        </div>
      </div>
    </div>
  );
}
