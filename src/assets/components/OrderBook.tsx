import { useEffect, useState } from "react";

export default function OrderBook() {
  const [bids, setBids] = useState<any[]>([]);
  const [asks, setAsks] = useState<any[]>([]);

  useEffect(() => {
    const ws = new WebSocket(
      "wss://stream.binance.com:9443/ws/btcusdt@depth5@100ms"
    );

    ws.onmessage = (e) => {
      const data = JSON.parse(e.data);
      setBids(data.b);
      setAsks(data.a);
    };

    return () => ws.close();
  }, []);

  return (
    <div className="glass rounded-xl p-4 border border-white/10">
      <h3 className="font-semibold mb-3">Order Book</h3>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <div className="text-red-400">Asks</div>
          {asks.map((a, i) => (
            <div key={i} className="flex justify-between">
              <span>{+a[0]}</span>
              <span className="text-white/60">{a[1]}</span>
            </div>
          ))}
        </div>

        <div>
          <div className="text-green-400">Bids</div>
          {bids.map((b, i) => (
            <div key={i} className="flex justify-between">
              <span>{+b[0]}</span>
              <span className="text-white/60">{b[1]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
