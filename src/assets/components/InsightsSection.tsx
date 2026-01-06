// src/components/InsightsMagic.tsx
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

// Example placeholder images — replace with real ones
import Img1 from "../Images/tranding-chart.png";
import Img2 from "../Images/trader.png";
import Img3 from "../Images/tranding-chart.png";

const posts = [
  {
    id: 1,
    title: "State of Liquidity — Q1",
    excerpt: "A short note on liquidity dynamics and positioning opportunities for the quarter.",
    img: Img1,
  },
  {
    id: 2,
    title: "Designing On-chain Collateral",
    excerpt: "Best practices for constructing resilient on-chain collateral systems.",
    img: Img2,
  },
  {
    id: 3,
    title: "A Trader’s Guide to Magic Markets",
    excerpt: "Product-led strategies and workflows for institutional traders.",
    img: Img3,
  },
];

export default function InsightsMagic() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".insight-card") as HTMLElement[];

      // Initial states
      gsap.set(cards, { autoAlpha: 0, y: 20 });

      // ScrollTrigger animation for cards
      gsap.fromTo(
        cards,
        { autoAlpha: 0, y: 20 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 75%",
            toggleActions: "play none none reset",
            // markers: true,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="relative py-24 bg-magic-deep text-white overflow-hidden">
      
      {/* BACKGROUND LIGHT EFFECTS */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-20 w-[500px] h-[260px] bg-[radial-gradient(circle,rgba(255,170,120,0.18),transparent)] blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-[380px] h-[240px] bg-[radial-gradient(circle,rgba(0,220,255,0.15),transparent)] blur-2xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="text-3xl font-bold">Insights & Perspectives</h3>
            <p className="text-white/70 mt-2">Research, analysis, and thought leadership from our team.</p>
          </div>
          <Link to="/insights" className="text-sm text-white/60 hover:text-white transition">View all</Link>
        </div>

        {/* POSTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((p) => (
            <article
              key={p.id}
              className="insight-card group glass rounded-2xl border border-white/10 overflow-hidden shadow-xl transition-all cursor-pointer hover:shadow-2xl hover:-translate-y-2 hover:border-white/20"
            >
              {/* IMAGE HEADER */}
              <div className="relative w-full h-44 overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.08]"
                />

                {/* Top gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent"></div>
              </div>

              {/* CONTENT */}
              <div className="p-6">
                <div className="text-xs uppercase tracking-wide text-white/60 mb-2">Analysis</div>

                <h4 className="font-semibold text-lg">{p.title}</h4>
                <p className="mt-2 text-white/70 text-sm">{p.excerpt}</p>

                <div className="mt-5 flex items-center justify-between">
                  <Link
                    to={`/insights/${p.id}`}
                    className="text-sm text-[#FF8C59] font-semibold hover:text-[#FFB37A] transition"
                  >
                    Read →
                  </Link>
                  <div className="text-xs text-white/60">4 min read</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
