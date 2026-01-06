import { useState } from "react";
import { ChartBarIcon, WalletIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";

export default function Sidebar() {
  const [open, setOpen] = useState(true);

  return (
    <aside className={`h-screen ${open ? "w-56" : "w-16"} glass border-r border-white/10 p-4`}>
      <button onClick={() => setOpen(!open)} className="mb-6 text-white/70">☰</button>

      <Nav icon={<ChartBarIcon className="w-5" />} label="Trade" open={open} />
      <Nav icon={<WalletIcon className="w-5" />} label="Portfolio" open={open} />
      <Nav icon={<Cog6ToothIcon className="w-5" />} label="Settings" open={open} />
    </aside>
  );
}

function Nav({ icon, label, open }: any) {
  return (
    <div className="flex items-center gap-3 py-2 text-white/70 hover:text-white cursor-pointer">
      {icon}
      {open && <span>{label}</span>}
    </div>
  );
}
