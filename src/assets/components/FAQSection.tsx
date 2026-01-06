// src/components/FAQMagic.tsx
import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FAQ_ITEMS = [
  {
    q: "What is Magic Markets?",
    a: "Magic Markets is a modern trading UI environment designed for efficient on-chain derivatives and transparent settlement.",
  },
  {
    q: "How do I connect my wallet?",
    a: "Click Launch App, choose your preferred wallet provider, and approve the connection request from your wallet.",
  },
  {
    q: "Are funds custodied?",
    a: "You maintain custody at all times. Settlement happens on-chain using verifiable proofs and secure smart contracts.",
  },
  {
    q: "How is pricing derived?",
    a: "Pricing uses multi-source oracles and synchronized liquidity feeds to ensure consistency and resilient execution.",
  },
];

export default function FAQMagic() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray(".faq-card") as HTMLElement[];

      gsap.set(items, { autoAlpha: 0, y: 20 });

      gsap.fromTo(
        items,
        { autoAlpha: 0, y: 20 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 75%",
            toggleActions: "play none none reset",
            // markers: true
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative py-24 bg-gradient-to-t from-magic-olive to-magic-deep text-white overflow-hidden"
    >
      {/* Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[600px] h-[300px] bg-[radial-gradient(circle,rgba(255,150,90,0.18),transparent)] blur-3xl"></div>
        <div className="absolute bottom-0 right-20 w-[450px] h-[260px] bg-[radial-gradient(circle,rgba(0,220,255,0.15),transparent)] blur-2xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-10">
          Frequently Asked Questions
        </h3>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, i) => {
            const open = openIndex === i;

            return (
              <div
                key={i}
                className="faq-card rounded-xl overflow-hidden glass border border-white/10 transition-all"
              >
                {/* Button Header */}
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left bg-black/30 hover:bg-white/5 transition-all"
                  onClick={() => setOpenIndex(open ? null : i)}
                >
                  <span className="font-medium text-lg">{item.q}</span>

                  {/* Rotation animation for +/- */}
                  <span
                    className={`text-white/70 transform transition-transform duration-300 ${
                      open ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Answer body */}
                <div
                  className={`px-6 transition-all duration-300 text-white/70 ${
                    open ? "max-h-40 py-4 opacity-100" : "max-h-0 opacity-0 py-0"
                  }`}
                  style={{ overflow: "hidden" }}
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
