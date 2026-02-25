"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const carRef = useRef(null);

  useEffect(() => {
    // Headline stagger animation
    gsap.from(".letter", {
      y: 40,
      opacity: 0,
      stagger: 0.05,
      duration: 1,
      ease: "power3.out",
    });

    // Stats stagger animation
    gsap.from(".stat", {
      y: 30,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      delay: 0.6,
      ease: "power3.out",
    });

    // Scroll animation (tied to progress)
    gsap.to(carRef.current, {
      x: window.innerWidth - 250,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "+=2000",
        scrub: 1.5,
        pin: true,
      },
    });

  }, []);

  const text = "WELCOME ITZFIZZ".split("");

  return (
    <main className="bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white overflow-x-hidden">

      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className="h-[300vh] relative"
      >
        <div className="sticky top-0 h-screen flex flex-col justify-center items-center">

          {/* HEADLINE */}
          <h1
            ref={headlineRef}
            className="text-6xl md:text-8xl font-extralight tracking-[1.5rem] mb-16 text-center"
          >
            {text.map((letter, i) => (
              <span key={i} className="letter inline-block">
                {letter}
              </span>
            ))}
          </h1>

          {/* STATS */}
          <div className="flex gap-16 mb-24">
            <div className="stat text-center">
              <h2 className="text-3xl font-bold">90%</h2>
              <p className="text-sm opacity-70">Faster Performance</p>
            </div>
            <div className="stat text-center">
              <h2 className="text-3xl font-bold">70%</h2>
              <p className="text-sm opacity-70">Improved UX</p>
            </div>
            <div className="stat text-center">
              <h2 className="text-3xl font-bold">100%</h2>
              <p className="text-sm opacity-70">Smooth Interaction</p>
            </div>
          </div>

          {/* CAR + ROAD */}
          <div className="absolute bottom-20 w-full">
            <img
              ref={carRef}
              src="/car.png"
              className="w-[200px] absolute left-0"
              alt="car"
            />
            <div className="h-[100px] bg-white w-full"></div>
          </div>

        </div>
      </section>

    </main>
  );
}