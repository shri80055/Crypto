// src/components/FeaturesMagic.tsx
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MobileAppMock from "../Images/mobile-trading.png";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: "Composable Markets",
    desc: "Build bespoke positions from a modular order engine — combine perps, options and custom derivatives.",
    icon: IconComposable,
  },
  {
    title: "On-chain Settlement",
    desc: "Transparent settlement with verifiable proofs — auditable, permissionless, and fast.",
    icon: IconChain,
  },
  {
    title: "Delicate Risk Control",
    desc: "Smart risk engines and margin proposals that keep positions healthy while maximizing capital efficiency.",
    icon: IconShield,
  },
];

export default function TraditionalSection() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray(".feature-item") as HTMLElement[];
      const icons = gsap.utils.toArray(".feature-icon") as HTMLElement[];
      const imgEl = imageRef.current as HTMLElement | null;

      // SAFE INITIAL STATES
      gsap.set(items, { autoAlpha: 0, y: 22 });
      if (imgEl) gsap.set(imgEl, { autoAlpha: 0, scale: 0.96, y: 8 });
      gsap.set(icons, { rotation: 0, scale: 1 });

      // Reveal timeline for items + image (tied to ScrollTrigger)
      gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top center",     // when section top reaches center of viewport
          end: "bottom center",
          toggleActions: "play none none reset",
          // markers: true, // enable while debugging
        },
      })
        .to(items, {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.14,
          overwrite: "auto",
        }, 0)
        .to(imgEl, {
          autoAlpha: 1,
          scale: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
        }, 0.12); // slight offset so image follows items

      // After reveal, start subtle continuous animation on icons (rotation + pulse)
      // We create a separate timeline (infinite) and start it slightly after reveal
      const iconsPulse = gsap.timeline({ repeat: -1, yoyo: true, paused: true })
        .to(icons, { rotation: 10, duration: 1.2, ease: "sine.inOut", stagger: 0.12 }, 0)
        .to(icons, { scale: 1.06, duration: 0.9, ease: "sine.inOut", stagger: 0.12 }, 0);

      // Use a ScrollTrigger callback to start the pulse when reveal completes for first time
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top center",
        onEnter: () => {
          iconsPulse.play();
        },
        onLeaveBack: () => {
          // optional: pause when scrolling back up past the section
          iconsPulse.pause(0);
        },
      });

      // Helpful: ensure items and image get cleared props if component unmounts / replays
      // (gsap.context revert will handle inline styles on cleanup)
    }, rootRef);

    return () => {
      // revert will kill ScrollTriggers created inside the context and clear inline styles
      ctx.revert();
    };
  }, []);

  return (
    <section ref={rootRef} className="relative py-20 bg-magic-olive text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT TEXT */}
          <div>
            <h2 className="text-3xl font-bold leading-tight">Reimagining market infrastructure.</h2>
            <p className="mt-4 text-white/70 max-w-lg">
              A refined suite of components for traders, builders and institutions — performance-first UX combined with
              clear, auditable settlement.
            </p>

            <div className="mt-8 space-y-6">
              {features.map((f, i) => (
                <div
                  key={i}
                  className="feature-item flex gap-4 items-start opacity-0"
                >
                  <div className="w-14 h-14 flex-shrink-0 rounded-lg bg-white/6 border border-white/6 flex items-center justify-center">
                    {/* pass className to svg so GSAP can target it */}
                    <f.icon className="w-6 h-6 text-[#FFB37A] feature-icon" />
                  </div>

                  <div>
                    <h3 className="font-semibold">{f.title}</h3>
                    <p className="text-white/70 text-sm mt-1 max-w-xl">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex items-center justify-center">
            <img
              ref={imageRef}
              src={MobileAppMock}
              alt="features mock"
              className="rounded-2xl shadow-2xl w-full max-w-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----- Icons ----- */
function IconComposable({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 6h6v6H4zM14 12h6v6h-6zM10 2h4v4h-4z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconChain({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 14l-2 2a4 4 0 01-5.6 0 4 4 0 010-5.6l2-2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 10l2-2a4 4 0 015.6 0 4 4 0 010 5.6l-2 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconShield({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3l7 4v5c0 5-3 9-7 9s-7-4-7-9V7l7-4z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
