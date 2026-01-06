export default function PortfolioTable() {
  return (
    <div className="glass rounded-xl p-6 border border-white/10">
      <h3 className="font-semibold mb-4">Portfolio</h3>

      <table className="w-full text-sm">
        <thead className="text-white/50">
          <tr>
            <th>Asset</th>
            <th>Qty</th>
            <th>PnL</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t border-white/10">
            <td>BTC</td>
            <td>0.45</td>
            <td className="text-green-400">+ $820</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
