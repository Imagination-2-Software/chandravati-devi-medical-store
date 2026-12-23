"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

export default function AboutAnimatedSection({
  children,
}: {
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.registerPlugin(ScrollTrigger);

      gsap.from(".about-image", {
        y: 20,
        scale: 0.96,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          once: true,
        },
      });

      const textTl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 82%",
          once: true,
        },
      });

      textTl
        .from(".about-label", { y: 10, duration: 0.55, clearProps: "transform" })
        .from(".about-heading", { y: 18, duration: 0.7, clearProps: "transform" }, "-=0.35")
        .from(
          ".about-para",
          { y: 14, duration: 0.65, stagger: 0.14, clearProps: "transform" },
          "-=0.35"
        )
        .from(
          ".about-feature",
          { y: 14, duration: 0.6, stagger: 0.12, clearProps: "transform" },
          "-=0.3"
        );
    },
    { scope: containerRef }
  );

  return <div ref={containerRef}>{children}</div>;
}
