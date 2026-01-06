// src/components/HeroMagic.tsx
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Link } from "react-router-dom";
import rocket from '../Images/bit-rocket.png';

export default function HeroSection() {
  const root = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-heading", { y: 30, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 });
      gsap.from(".hero-sub", { y: 20, opacity: 0, duration: 0.9, delay: 0.15, ease: "power3.out" });
      gsap.from(".hero-cta", { scale: 0.98, opacity: 0, duration: 0.8, delay: 0.33, ease: "back.out(1.2)" });
      gsap.from(".hero-stats .stat", { x: -12, opacity: 0, duration: 0.7, delay: 0.5, stagger: 0.08, ease: "power2.out" });
      // subtle floating for the preview card
      gsap.to(".hero-card", { y: -8, duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, root);
    return () => ctx.revert();
  }, []);

  return (  
    <section ref={root} className="relative overflow-hidden bg-magic-hero min-h-[96vh] flex items-center ">
      {/* decoration glow */}
      

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20">
          <div>
            <p className="text-sm text-white/60 mb-3">Introducing — Magic Markets</p>

            <h1 className="hero-heading text-4xl sm:text-5xl lg:text-4xl font-extrabold leading-tight text-white">
              Trade confidently. <br />
              <span className="magic-accent">Clarity, speed, and custody all in one place.</span> 
            </h1>

            <p className="hero-sub mt-6 text-lg text-white/70 max-w-xl">
              A modern trading experience with crystal-clear settlement, elegant micro-interactions, and composable components
              that feel effortless. Built with reliability in mind.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <Link to="/lunch" className="hero-cta inline-flex items-center px-5 py-3 rounded-md text-base font-semibold bg-gradient-to-r from-[#FF8C59] to-[#FFB37A] text-white shadow-lg hover:scale-[1.01] transition-transform">
                Launch App
              </Link>

              <button className="hero-cta inline-flex items-center px-4 py-2 rounded-md text-sm glass border border-white/6 text-white/90">
                Learn more
              </button>
            </div>

            <div className="hero-stats mt-10 flex gap-8 text-white/80">
              <div className="stat">
                <div className="text-xs uppercase tracking-wide text-white/50">Volume</div>
                <div className="mt-1 font-semibold">$12.8B</div>
              </div>
              <div className="stat">
                <div className="text-xs uppercase tracking-wide text-white/50">Traders</div>
                <div className="mt-1 font-semibold">9.6K</div>
              </div>
              <div className="stat">
                <div className="text-xs uppercase tracking-wide text-white/50">24h Liquidity</div>
                <div className="mt-1 font-semibold">$480M</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="hero-card w-full max-w-lg p-6 rounded-2xl glass border border-white/6 soft-glow">
            <img src={rocket} alt="Hero Card Preview" className="w-full rounded-xl shadow-lg" />
              {/* <div className="flex items-center justify-between">
                <div className="text-sm text-white/70">BTC / USD</div>
                <div className="text-xs text-white/60">Live</div>
              </div>

              <div className="mt-4">
                <div className="text-3xl font-bold text-white">$36,182</div>
                <div className="text-sm text-white/60 mt-1">+2.3% (24h)</div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2">
                <button className="py-2 rounded-lg text-sm bg-white/6">Buy</button>
                <button className="py-2 rounded-lg text-sm bg-white/6">Sell</button>
                <button className="py-2 rounded-lg text-sm bg-gradient-to-r from-[#FF8C59] to-[#FFB37A] text-white">Quick</button>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
