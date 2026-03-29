import { useEffect } from "react";

// Custom hooks for animations
export const useScrollHeader = () => {
  useEffect(() => {
    const header = document.getElementById("mainHeader");

    if (!header) {
      return undefined;
    }

    let frameId = null;

    const updateHeaderState = () => {
      header.classList.toggle("scrolled", window.scrollY > 10);
      frameId = null;
    };

    const handleScroll = () => {
      if (frameId !== null) {
        return;
      }

      frameId = window.requestAnimationFrame(updateHeaderState);
    };

    updateHeaderState();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);
};

export const useParallaxEffect = (enabled = true) => {
  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const shapes = Array.from(document.querySelectorAll(".shape"));

    if (shapes.length === 0) {
      return undefined;
    }

    let frameId = null;

    const updateParallax = () => {
      const scrolled = window.scrollY;

      shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.18;
        const yPos = -(scrolled * speed);
        shape.style.transform = `translate3d(0, ${yPos}px, 0) rotate(${scrolled * 0.02}deg)`;
      });

      frameId = null;
    };

    const handleParallax = () => {
      if (frameId !== null) {
        return;
      }

      frameId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", handleParallax, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleParallax);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [enabled]);
};

export const useRippleEffect = () => {
  useEffect(() => {
    const createRipple = (e) => {
      const ripple = document.createElement("div");
      ripple.className = "ripple";
      ripple.style.cssText = `
        position: fixed;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(0, 229, 255, 0.6), rgba(0, 188, 212, 0.3), transparent);
        pointer-events: none;
        z-index: 9999;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        transform: translate(-50%, -50%);
        animation: rippleExpand 1s ease-out forwards;
      `;

      document.body.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 1000);
    };

    document.addEventListener("click", createRipple);
    return () => document.removeEventListener("click", createRipple);
  }, []);
};

// Initialize all animations
export const useAnimations = ({ enableParallax = true } = {}) => {
  useScrollHeader();
  useParallaxEffect(enableParallax);
  useRippleEffect();
};
