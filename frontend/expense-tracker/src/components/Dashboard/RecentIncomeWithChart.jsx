import React, { useEffect, useState } from "react";
import CustomPieChart from "../Charts/CustomPieChart"; // adjust path if needed

const COLORS = ["#4F46E5", "#06B6D4", "#10B981", "#F59E0B", "#EF4444"];

function RecentIncomeWithChart({ data }) {
  const [chartData, setChartData] = useState([]);
  const [totalIncome, setTotalIncome] = useState(0);

  const prepareChartData = () => {
    if (!data) return;

    const dataArr = data.map((item) => ({
      name: item?.source,
      amount: item?.amount,
    }));

    setChartData(dataArr);

    const total = dataArr.reduce((acc, curr) => acc + (curr.amount || 0), 0);
    setTotalIncome(total);
  };

  useEffect(() => {
    prepareChartData();
  }, [data]);

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg font-semibold">Last 60 Days Income</h5>
      </div>

      <CustomPieChart
        data={chartData}
        label="Total Income"
        totalAmount={`$${totalIncome}`}
        colors={COLORS}
      />
    </div>
  );
}

export default RecentIncomeWithChart;
