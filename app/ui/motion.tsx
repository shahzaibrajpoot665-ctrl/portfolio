"use client";
import { useEffect } from "react";
export function Motion() {
  useEffect(() => {
    const mq = matchMedia(
      "(prefers-reduced-motion: no-preference) and (hover:hover) and (pointer:fine)",
    );
    let dispose: (() => void) | undefined;
    let count = 0;
    async function setup() {
      const token = ++count;
      dispose?.();
      if (!mq.matches) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (token !== count) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".manifesto span",
          { color: "#90979f" },
          {
            color: "#f5f5f2",
            stagger: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".manifesto",
              start: "top 88%",
              end: "bottom 52%",
              scrub: true,
            },
          },
        );
        gsap.from(".track", {
          scaleY: 0,
          transformOrigin: "top",
          scrollTrigger: {
            trigger: ".history",
            start: "top 76%",
            end: "bottom 70%",
            scrub: true,
          },
        });
        document
          .querySelectorAll(".history article, .block-section .display")
          .forEach((el) =>
            gsap.from(el, {
              y: 24,
              clipPath: "inset(0 0 100% 0)",
              duration: 0.82,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 95%", once: true },
            }),
          );
      });
      const mm = gsap.matchMedia();
      mm.add("(hover:hover) and (pointer:fine) and (min-width: 900px)", () => {
        gsap.to(".photo", {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        const controller = new AbortController();
        const opt = { signal: controller.signal };
        document.querySelectorAll<HTMLElement>(".magnetic").forEach((el) => {
          const x = gsap.quickTo(el, "x", { duration: 0.32 }),
            y = gsap.quickTo(el, "y", { duration: 0.32 });
          el.addEventListener(
            "pointermove",
            (e) => {
              const r = el.getBoundingClientRect();
              x((e.clientX - r.left - r.width / 2) * 0.1);
              y((e.clientY - r.top - r.height / 2) * 0.16);
            },
            opt,
          );
          el.addEventListener(
            "pointerleave",
            () => {
              x(0);
              y(0);
            },
            opt,
          );
        });
        const hero = document.querySelector<HTMLElement>(".hero");
        hero?.addEventListener(
          "pointermove",
          (e) => {
            hero.style.setProperty("--x", e.clientX + "px");
            hero.style.setProperty("--y", e.clientY + scrollY + "px");
          },
          opt,
        );
        return () => controller.abort();
      });
      const obs = new ResizeObserver(() => ScrollTrigger.refresh());
      obs.observe(document.body);
      dispose = () => {
        obs.disconnect();
        mm.revert();
        ctx.revert();
      };
    }
    setup();
    mq.addEventListener("change", setup);
    return () => {
      ++count;
      mq.removeEventListener("change", setup);
      dispose?.();
    };
  }, []);
  return null;
}
