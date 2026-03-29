import { useEffect } from "react";

// Interactive Cursor Effects
class InteractiveCursorEffects {
  constructor() {
    this.mouse = { x: 0, y: 0 };
    this.elements = [];
    this.animationFrame = null;
    this.init();
  }

  init() {
    this.trackMouse();
    this.createInteractiveElements();
    this.animate();
  }

  trackMouse() {
    this.mouseMoveHandler = (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    };
    document.addEventListener("mousemove", this.mouseMoveHandler);
  }

  createInteractiveElements() {
    const container = document.querySelector(".hero-section");
    if (!container) return;

    for (let i = 0; i < 20; i++) {
      const element = document.createElement("div");
      element.className = "interactive-particle";

      const size = Math.random() * 40 + 20;
      const colors = ["#00bcd4", "#00d4e8", "#26c6da", "#4dd0e1"];
      const color = colors[Math.floor(Math.random() * colors.length)];

      element.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle, ${color}, transparent);
        border-radius: 50%;
        pointer-events: none;
        opacity: 0.4;
        transition: all 0.1s ease-out;
        box-shadow: 0 0 20px ${color};
      `;

      container.appendChild(element);

      this.elements.push({
        element: element,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: size,
      });
    }
  }

  animate() {
    this.elements.forEach((item) => {
      const dx = this.mouse.x - item.x;
      const dy = this.mouse.y - item.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const repelRadius = 150;
      if (distance < repelRadius) {
        const force = (repelRadius - distance) / repelRadius;
        const angle = Math.atan2(dy, dx);
        item.vx -= Math.cos(angle) * force * 0.5;
        item.vy -= Math.sin(angle) * force * 0.5;
      }

      item.x += item.vx;
      item.y += item.vy;

      if (item.x < 0 || item.x > window.innerWidth) {
        item.vx *= -0.8;
        item.x = Math.max(0, Math.min(window.innerWidth, item.x));
      }
      if (item.y < 0 || item.y > window.innerHeight) {
        item.vy *= -0.8;
        item.y = Math.max(0, Math.min(window.innerHeight, item.y));
      }

      item.vx *= 0.98;
      item.vy *= 0.98;

      item.element.style.left = item.x + "px";
      item.element.style.top = item.y + "px";
    });

    this.animationFrame = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
    document.removeEventListener("mousemove", this.mouseMoveHandler);
    this.elements.forEach((item) => item.element.remove());
  }
}

// Magnetic Elements Effect
class MagneticElements {
  constructor() {
    this.elements = [];
    this.handlers = [];
    this.init();
  }

  init() {
    const selectors = [".try-free-btn", ".login-link", "nav a", ".shape"];

    selectors.forEach((selector) => {
      document.querySelectorAll(selector).forEach((element) => {
        this.makeMagnetic(element);
      });
    });
  }

  makeMagnetic(element) {
    const strength = 0.3;

    const enterHandler = () => {
      element.style.transition =
        "transform 0.2s cubic-bezier(0.23, 1, 0.32, 1)";
    };

    const moveHandler = (e) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;

      element.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.05)`;
    };

    const leaveHandler = () => {
      element.style.transform = "translate(0, 0) scale(1)";
    };

    element.addEventListener("mouseenter", enterHandler);
    element.addEventListener("mousemove", moveHandler);
    element.addEventListener("mouseleave", leaveHandler);

    this.handlers.push({ element, enterHandler, moveHandler, leaveHandler });
  }

  destroy() {
    this.handlers.forEach(
      ({ element, enterHandler, moveHandler, leaveHandler }) => {
        element.removeEventListener("mouseenter", enterHandler);
        element.removeEventListener("mousemove", moveHandler);
        element.removeEventListener("mouseleave", leaveHandler);
        element.style.transform = "";
      },
    );
  }
}

// Trail Cursor Effect
class TrailCursor {
  constructor() {
    this.trails = [];
    this.maxTrails = 15;
    this.init();
  }

  init() {
    this.mouseMoveHandler = (e) => this.createTrail(e);
    document.addEventListener("mousemove", this.mouseMoveHandler);
  }

  createTrail(e) {
    const trail = document.createElement("div");
    trail.className = "cursor-trail";
    trail.style.cssText = `
      position: fixed;
      width: 10px;
      height: 10px;
      background: radial-gradient(circle, #00bcd4, transparent);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      left: ${e.clientX - 5}px;
      top: ${e.clientY - 5}px;
      opacity: 1;
      animation: trailFade 0.8s ease-out forwards;
      box-shadow: 0 0 10px #00bcd4;
    `;

    document.body.appendChild(trail);
    this.trails.push(trail);

    setTimeout(() => {
      trail.remove();
      this.trails.shift();
    }, 800);

    if (this.trails.length > this.maxTrails) {
      const oldTrail = this.trails.shift();
      if (oldTrail) oldTrail.remove();
    }
  }

  destroy() {
    document.removeEventListener("mousemove", this.mouseMoveHandler);
    this.trails.forEach((trail) => trail.remove());
  }
}

// Gravitational Pull Effect
class GravitationalPull {
  constructor() {
    this.particles = [];
    this.mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    this.animationFrame = null;
    this.init();
  }

  init() {
    this.createParticles();
    this.mouseMoveHandler = (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    };
    document.addEventListener("mousemove", this.mouseMoveHandler);
    this.animate();
  }

  createParticles() {
    const container = document.querySelector(".hero-section");
    if (!container) return;

    for (let i = 0; i < 30; i++) {
      const particle = document.createElement("div");
      particle.className = "gravity-particle";

      const size = Math.random() * 6 + 2;

      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: #00bcd4;
        border-radius: 50%;
        pointer-events: none;
        opacity: 0.6;
        box-shadow: 0 0 10px #00bcd4;
      `;

      container.appendChild(particle);

      this.particles.push({
        element: particle,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: 0,
        vy: 0,
        size: size,
      });
    }
  }

  animate() {
    this.particles.forEach((particle) => {
      const dx = this.mouse.x - particle.x;
      const dy = this.mouse.y - particle.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 0 && distance < 300) {
        const force = 50 / (distance * distance);
        const angle = Math.atan2(dy, dx);
        particle.vx += Math.cos(angle) * force;
        particle.vy += Math.sin(angle) * force;
      }

      particle.x += particle.vx;
      particle.y += particle.vy;

      particle.vx *= 0.95;
      particle.vy *= 0.95;

      if (particle.x < 0) particle.x = window.innerWidth;
      if (particle.x > window.innerWidth) particle.x = 0;
      if (particle.y < 0) particle.y = window.innerHeight;
      if (particle.y > window.innerHeight) particle.y = 0;

      particle.element.style.left = particle.x + "px";
      particle.element.style.top = particle.y + "px";
    });

    this.animationFrame = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
    document.removeEventListener("mousemove", this.mouseMoveHandler);
    this.particles.forEach((particle) => particle.element.remove());
  }
}

// React Hook
export const useCursorEffects = ({ enabled = true } = {}) => {
  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

    if (prefersReducedMotion || !hasFinePointer) {
      return undefined;
    }

    // Add CSS animations
    const style = document.createElement("style");
    style.id = "cursor-effects-style";
    style.textContent = `
      @keyframes trailFade {
        0% {
          opacity: 1;
          transform: scale(1);
        }
        100% {
          opacity: 0;
          transform: scale(0.3);
        }
      }
      
      .interactive-particle,
      .gravity-particle {
        will-change: transform;
      }
    `;
    document.head.appendChild(style);

    // Keep only lightweight hover interactions enabled globally.
    const magneticElements = new MagneticElements();

    // Cleanup
    return () => {
      magneticElements.destroy();

      const styleElement = document.getElementById("cursor-effects-style");
      if (styleElement) {
        styleElement.remove();
      }
    };
  }, [enabled]);
};
