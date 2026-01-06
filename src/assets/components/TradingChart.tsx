import { useEffect, useRef } from "react";
import { createChart } from "lightweight-charts";

export default function TradingChart() {
  const chartRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = createChart(chartRef.current, {
      height: 260,
      layout: {
        background: { color: "transparent" },
        textColor: "#d1d5db",
      },
      grid: {
        vertLines: { color: "rgba(255,255,255,0.05)" },
        horzLines: { color: "rgba(255,255,255,0.05)" },
      },
    });

    const series = chart.addCandlestickSeries({
      upColor: "#22c55e",
      downColor: "#ef4444",
      borderVisible: false,
    });

    series.setData([
      { time: "2024-01-01", open: 32000, high: 35000, low: 31000, close: 33500 },
      { time: "2024-01-02", open: 33500, high: 35000, low: 25000, close: 34800 },
      { time: "2024-01-03", open: 34800, high: 36000, low: 34500, close: 35500 },
    ]);

    return () => chart.remove();
  }, []);

  return <div ref={chartRef} className="w-full h-[260px]" />;
}
