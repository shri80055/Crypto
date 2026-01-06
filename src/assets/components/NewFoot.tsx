import React from "react";

export default function NewFoot() {
  return (
    <footer className="bg-gradient-to-t from-[#0b0706] via-[#120c0a] to-[#24170f] text-white ">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-md bg-gradient-to-br from-[#bb5b39] to-[#6b2b1a] flex items-center justify-center">
              <span className="font-bold">O</span>
            </div>
            <div>
              <div className="font-semibold">Ostium</div>
              <div className="text-sm text-white/60">Global asset trading. Transparent settlement.</div>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Product</h4>
          <ul className="space-y-2 text-white/70 text-sm">
            <li>Trade</li>
            <li>Vault</li>
            <li>Referrals</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-white/70 text-sm">
            <li>Careers</li>
            <li>Terms & Conditions</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Follow</h4>
          <div className="flex items-center gap-3">
            <a aria-label="twitter" href="#" className="w-9 h-9 rounded-md bg-white/6 flex items-center justify-center">T</a>
            <a aria-label="github" href="#" className="w-9 h-9 rounded-md bg-white/6 flex items-center justify-center">G</a>
            <a aria-label="discord" href="#" className="w-9 h-9 rounded-md bg-white/6 flex items-center justify-center">D</a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/6 py-6 text-center text-white/60 text-sm">
        © {new Date().getFullYear()} Ostium — All rights reserved.
      </div>
    </footer>
  );
}
