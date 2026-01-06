import { useState } from "react";

export default function WalletConnect() {
  const [connected, setConnected] = useState(false);

  return (
    <button
      onClick={() => setConnected(!connected)}
      className="px-4 py-2 rounded-md bg-gradient-to-r from-[#FF8C59] to-[#FFB37A] text-black font-semibold"
    >
      {connected ? "0x8F3A...92D1" : "Connect Wallet"}
    </button>
  );
}
