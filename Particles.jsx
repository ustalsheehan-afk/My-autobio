"use client";
import { useEffect } from "react";

export default function Particles() {
  useEffect(() => {
    const container = document.getElementById("particles-container");
    if (!container) return;

    const particleCount = 120; // number of particles
    const colors = ["#ffffff", "#ffd700", "#ff8c00", "#00ffff"]; // white, gold, orange, cyan

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      particle.classList.add("particle");

      // Random starting position
      particle.style.top = Math.random() * window.innerHeight + "px";
      particle.style.left = Math.random() * window.innerWidth + "px";

      // Random size
      const size = Math.random() * 4 + 2; // 2px to 6px
      particle.style.width = size + "px";
      particle.style.height = size + "px";

      // Random color & glow
      const color = colors[Math.floor(Math.random() * colors.length)];
      particle.style.background = color;
      particle.style.boxShadow = `0 0 8px ${color}`;

      // Random animation delay
      particle.style.animationDelay = Math.random() * 10 + "s";

      container.appendChild(particle);
    }
  }, []);

  return (
    <div
      id="particles-container"
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
    ></div>
  );
}
