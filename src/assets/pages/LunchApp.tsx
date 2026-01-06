import Sidebar from "../components/Sidebar";
import WalletConnect from "../components/WalletConnect";
import TradingChart from "../components/TradingChart";
import OrderBook from "../components/OrderBook";
import PortfolioTable from "../components/PortfolioTable";
import useLivePrice from "../hooks/useLivePrice";

export default function LunchApp() {
  const livePrice = useLivePrice("btcusdt");

  return (
    <main className="min-h-screen flex bg-gradient-to-b from-magic-deep to-black text-white">
      <Sidebar />

      <div className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-xl font-semibold">BTC / USDT</h1>
            <div className="text-green-400 text-sm">
              {livePrice ? `$${livePrice.toLocaleString()}` : "Loading..."}
            </div>
          </div>

          <WalletConnect />
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8 glass p-4 rounded-xl border border-white/10">
            <TradingChart />
          </div>

          <div className="col-span-12 lg:col-span-4">
            <OrderBook />
          </div>

          <div className="col-span-12">
            <PortfolioTable />
          </div>
        </div>
      </div>
    </main>
  );
}
