import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import coin1 from '../Images/coin1.png';
import coin2 from '../Images/coin2.png';
import coin3 from '../Images/5023650.jpg';
import coin4 from '../Images/O3IICE0.jpg';
import coin5 from '../Images/5044527.jpg';
import coin6 from '../Images/coin6.png';

gsap.registerPlugin(ScrollTrigger);

const logos = [
  coin1,
  coin2,
  coin3,
  coin4,
  coin5,
  coin6,
];

export default function InvestorsSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray(".investor-logo") as HTMLElement[];

      // SAFE INITIAL STATE
      gsap.set(elements, { autoAlpha: 0, scale: 0.92, y: 18 });

      // Reveal animation
      gsap.fromTo(
        elements,
        { autoAlpha: 0, scale: 0.92, y: 18 },
        {
          autoAlpha: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%", // start when section enters lower middle
            toggleActions: "play none none reset",
            // markers: true,
          },
        }
      );

      // Hover animation — subtle scale + glow
      elements.forEach((el) => {
        el.addEventListener("mouseenter", () => {
          gsap.to(el, {
            scale: 1.08,
            filter: "drop-shadow(0px 4px 16px rgba(255,190,120,0.25))",
            duration: 0.3,
            ease: "power2.out",
          });
        });

        el.addEventListener("mouseleave", () => {
          gsap.to(el, {
            scale: 1,
            filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.15))",
            duration: 0.3,
            ease: "power2.out",
          });
        });
      });

      // Slow ambient floating effect
      gsap.to(".floaty", {
        y: -6,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative py-24 bg-gradient-to-b from-magic-deep to-magic-olive text-white overflow-hidden"
    >

      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[500px] h-[250px] bg-[radial-gradient(ellipse_at_center,rgba(255,150,90,0.15),transparent)] blur-3xl"></div>
        <div className="absolute bottom-0 right-20 w-[380px] h-[200px] bg-[radial-gradient(circle,rgba(0,220,255,0.12),transparent)] blur-2xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold">
            Backed by institutions that shape tomorrow
          </h3>
          <p className="mt-3 text-white/70 max-w-xl mx-auto">
            Respected partners and global liquidity providers supporting a new era of transparent markets.
          </p>
        </div>

        {/* Glass container */}
        <div className="glass p-10 rounded-3xl border border-white/10 shadow-xl floaty">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-10 items-center">
            {logos.map((imageSrc, i) => (
              <div
                key={i}
                className="investor-logo flex items-center justify-center transition-all cursor-pointer"
              >
                <img
                  src={imageSrc}
                  alt={`logo-${i}`}
                  className="max-h-18 opacity-90 hover:opacity-100 transition duration-200"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
