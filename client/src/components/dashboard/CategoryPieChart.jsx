import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Card, { CardHeader, CardTitle } from '../ui/Card';
import { CATEGORY_CHART_COLORS } from '../../utils/constants';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-dark-800 border border-white/10 rounded-xl p-3 shadow-xl">
        <p className="font-semibold text-white">{payload[0].name}</p>
        <p className="text-sm text-gray-400">₹{payload[0].value?.toLocaleString()}</p>
        <p className="text-xs text-primary-400">{payload[0].payload.percentage}%</p>
      </div>
    );
  }
  return null;
};

const CategoryPieChart = ({ data = [], loading = false }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Categories</CardTitle>
        <span className="text-xs text-gray-400">This month</span>
      </CardHeader>

      {loading ? (
        <div className="h-48 shimmer rounded-xl" />
      ) : data.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-gray-500 text-sm">
          No expenses this month
        </div>
      ) : (
        <>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="amount"
                  nameKey="category"
                  paddingAngle={3}
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={entry.category}
                      fill={CATEGORY_CHART_COLORS[index % CATEGORY_CHART_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="mt-2 space-y-2">
            {data.slice(0, 5).map((item, i) => (
              <div key={item.category} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: CATEGORY_CHART_COLORS[i % CATEGORY_CHART_COLORS.length] }}
                  />
                  <span className="text-gray-400">{item.category}</span>
                </div>
                <span className="font-medium text-white">₹{item.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </Card>
  );
};

export default CategoryPieChart;
