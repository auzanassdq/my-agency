"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Home() {
  const typedRef = useRef(null);
  const caretRef = useRef(null);
  const portfolioCovers = [
    { src: "/portfolio/halal/cover.jpg", title: "Halal" },
    { src: "/portfolio/layerss/cover.png", title: "Layerss" },
    { src: "/portfolio/vetra/cover.png", title: "Vetra" },
  ];

  useEffect(() => {
    const gsap = window.gsap;
    if (!gsap || !typedRef.current || !caretRef.current) return;
    const caret = caretRef.current;
    const updateCaret = () => {
      const w = typedRef.current?.offsetWidth || 0;
      gsap.set(caret, { x: w });
    };
    updateCaret();
    gsap.to(caret, { opacity: 0, duration: 0.6, repeat: -1, yoyo: true, ease: "power1.inOut" });
    const words = ["brand", "identity", "soul", "story", "value", "influence", "impact"];
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
    words.forEach((word) => {
      const state = { i: 0 };
      tl.add(() => { typedRef.current.textContent = ""; updateCaret(); });
      tl.to(state, {
        i: word.length,
        duration: 0.9,
        ease: "none",
        snap: { i: 1 },
        onUpdate: () => {
          typedRef.current.textContent = word.slice(0, state.i);
          updateCaret();
        },
      })
        .to({}, { duration: 1.0 })
        .to(state, {
          i: 0,
          duration: 0.6,
          ease: "none",
          snap: { i: 1 },
          onUpdate: () => {
            typedRef.current.textContent = word.slice(0, state.i);
            updateCaret();
          },
        });
    });
    return () => tl.kill();
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <section className="relative flex min-h-screen items-center justify-center bg-black px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-sm uppercase tracking-widest text-zinc-400">Website Development Agency</div>
          <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-6xl md:text-7xl">
            Your website is your
            <span className="inline-block align-baseline">
              <span className="relative inline-block w-[14ch]">
                <span className="inline-block" ref={typedRef} />
                <span className="absolute left-0 top-0 inline-block select-none opacity-80" ref={caretRef}>|</span>
              </span>
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg text-zinc-300">
            We design and build websites that are fast, responsive, and result-driven. Elegant visuals, smooth user experience, and optimal performance.
          </p>
          <div className="mt-10 flex gap-4">
            <a href="#cta" className="rounded-full bg-white px-6 py-3 text-black">Start Project</a>
            <a href="#portfolio" className="rounded-full border border-white/30 px-6 py-3">View Portfolio</a>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-black to-black" />
      </section>

      <section id="services" className="mx-auto w-full max-w-6xl px-6 py-20">
        <h2 className="text-2xl font-semibold md:text-3xl">Services</h2>
        <p className="mt-2 text-zinc-600">End-to-end solutions for your digital needs.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border bg-card p-6">
            <div className="text-lg font-medium">Desain UI/UX</div>
            <div className="mt-2 text-zinc-600">Modern, clean, and easy-to-use interfaces.</div>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <div className="text-lg font-medium">Website Development</div>
            <div className="mt-2 text-zinc-600">Cutting-edge technology with top performance.</div>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <div className="text-lg font-medium">SEO Optimization</div>
            <div className="mt-2 text-zinc-600">Increase visibility and organic traffic.</div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="mx-auto w-full max-w-6xl px-6 py-20">
        <h2 className="text-2xl font-semibold md:text-3xl">Portfolio</h2>
        <p className="mt-2 text-zinc-600">A snapshot of projects we've built.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioCovers.map((item) => (
            <div key={item.src} className="relative aspect-[4/3] overflow-hidden rounded-xl border bg-muted">
              <Image src={item.src} alt={item.title} fill className="object-cover" priority />
              <div className="absolute inset-x-0 bottom-0 bg-black/45 px-3 py-2 text-sm text-white">{item.title}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="process" className="mx-auto w-full max-w-6xl px-6 py-20">
        <h2 className="text-2xl font-semibold md:text-3xl">Process</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border bg-card p-6">
            <div className="text-sm text-zinc-500">01</div>
            <div className="mt-2 text-lg font-medium">Discovery</div>
            <div className="mt-2 text-zinc-600">Understand business goals and user needs.</div>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <div className="text-sm text-zinc-500">02</div>
            <div className="mt-2 text-lg font-medium">Desain</div>
            <div className="mt-2 text-zinc-600">Create wireframes and visual design.</div>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <div className="text-sm text-zinc-500">03</div>
            <div className="mt-2 text-lg font-medium">Development</div>
            <div className="mt-2 text-zinc-600">Implement frontend and backend.</div>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <div className="text-sm text-zinc-500">04</div>
            <div className="mt-2 text-lg font-medium">Launch</div>
            <div className="mt-2 text-zinc-600">Testing, optimization, and go-live.</div>
          </div>
        </div>
      </section>

      <section id="cta" className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="rounded-2xl bg-black p-10 text-white">
          <h3 className="text-2xl font-semibold md:text-3xl">Ready to build a website that makes an impact?</h3>
          <p className="mt-2 text-zinc-300">Contact us for a free consultation.</p>
          <a href="#" className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-black">Contact Us</a>
        </div>
      </section>

      <footer className="border-t px-6 py-10 text-center text-sm text-zinc-500">
        © {new Date().getFullYear()} My Agency. All rights reserved.
      </footer>
    </div>
  );
}
