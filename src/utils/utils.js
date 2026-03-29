// ==================== Enterprise Overlay Logic ====================
function initEnterpriseOverlay() {
  const overlay = document.getElementById("enterprise-overlay");
  if (!overlay) return;
  const closeBtn = overlay.querySelector(".enterprise-close");
  // Find the correct navbar link (exact text match, not others)
  const navLinks = document.querySelectorAll("nav a");
  let enterpriseLink = null;
  navLinks.forEach((link) => {
    if (link.textContent.trim() === "Enterprise") {
      enterpriseLink = link;
    }
  });
  // Open overlay
  function openOverlay() {
    overlay.style.display = "flex";
    setTimeout(() => overlay.classList.add("active"), 10);
    document.body.classList.add("enterprise-modal-open");
    overlay.focus();
  }
  // Close overlay
  function closeOverlay() {
    overlay.classList.remove("active");
    setTimeout(() => {
      overlay.style.display = "none";
      document.body.classList.remove("enterprise-modal-open");
    }, 400);
  }
  // Click on navbar
  if (enterpriseLink) {
    enterpriseLink.addEventListener("click", function (e) {
      e.preventDefault();
      openOverlay();
    });
  }
  // Close button
  closeBtn.addEventListener("click", closeOverlay);
  // ESC key
  document.addEventListener("keydown", function (e) {
    if (
      overlay.style.display === "flex" &&
      (e.key === "Escape" || e.key === "Esc")
    ) {
      closeOverlay();
    }
  });
  // Click outside modal to close
  overlay.addEventListener("mousedown", function (e) {
    if (
      e.target === overlay ||
      e.target.classList.contains("enterprise-overlay-bg")
    ) {
      closeOverlay();
    }
  });
  // Prevent scroll on overlay
  overlay.addEventListener(
    "wheel",
    function (e) {
      if (overlay.classList.contains("active")) e.stopPropagation();
    },
    { passive: false },
  );
}
document.addEventListener("headerLoaded", initEnterpriseOverlay);
document.addEventListener("DOMContentLoaded", function () {
  // Fallback if header is already loaded
  if (document.querySelector("nav a")) initEnterpriseOverlay();
});
// ==================== Resources Overlay Logic ====================
function initResourcesOverlay() {
  const overlay = document.getElementById("resources-overlay");
  if (!overlay) return;
  const closeBtn = overlay.querySelector(".resources-close");
  // Find the correct navbar link (exact text match, not others)
  const navLinks = document.querySelectorAll("nav a");
  let resourcesLink = null;
  navLinks.forEach((link) => {
    if (link.textContent.trim() === "Resources") {
      resourcesLink = link;
    }
  });
  // Open overlay
  function openOverlay() {
    overlay.style.display = "flex";
    setTimeout(() => overlay.classList.add("active"), 10);
    document.body.classList.add("resources-modal-open");
    overlay.focus();
  }
  // Close overlay
  function closeOverlay() {
    overlay.classList.remove("active");
    setTimeout(() => {
      overlay.style.display = "none";
      document.body.classList.remove("resources-modal-open");
    }, 400);
  }
  // Click on navbar
  if (resourcesLink) {
    resourcesLink.addEventListener("click", function (e) {
      e.preventDefault();
      openOverlay();
    });
  }
  // Close button
  closeBtn.addEventListener("click", closeOverlay);
  // ESC key
  document.addEventListener("keydown", function (e) {
    if (
      overlay.style.display === "flex" &&
      (e.key === "Escape" || e.key === "Esc")
    ) {
      closeOverlay();
    }
  });
  // Click outside modal to close
  overlay.addEventListener("mousedown", function (e) {
    if (
      e.target === overlay ||
      e.target.classList.contains("resources-overlay-bg")
    ) {
      closeOverlay();
    }
  });
  // Prevent scroll on overlay
  overlay.addEventListener(
    "wheel",
    function (e) {
      if (overlay.classList.contains("active")) e.stopPropagation();
    },
    { passive: false },
  );
}
document.addEventListener("headerLoaded", initResourcesOverlay);
document.addEventListener("DOMContentLoaded", function () {
  // Fallback if header is already loaded
  if (document.querySelector("nav a")) initResourcesOverlay();
});
// ==================== Features Overlay Logic ====================
function initFeaturesOverlay() {
  const overlay = document.getElementById("features-overlay");
  if (!overlay) return;
  const closeBtn = overlay.querySelector(".features-close");
  // Find the correct navbar link (exact text match, not others)
  const navLinks = document.querySelectorAll("nav a");
  let featuresLink = null;
  navLinks.forEach((link) => {
    if (link.textContent.trim() === "Features") {
      featuresLink = link;
    }
  });
  // Open overlay
  function openOverlay() {
    overlay.style.display = "flex";
    setTimeout(() => overlay.classList.add("active"), 10);
    document.body.classList.add("features-modal-open");
    overlay.focus();
  }
  // Close overlay
  function closeOverlay() {
    overlay.classList.remove("active");
    setTimeout(() => {
      overlay.style.display = "none";
      document.body.classList.remove("features-modal-open");
    }, 400);
  }
  // Click on navbar
  if (featuresLink) {
    featuresLink.addEventListener("click", function (e) {
      e.preventDefault();
      openOverlay();
    });
  }
  // Close button
  closeBtn.addEventListener("click", closeOverlay);
  // ESC key
  document.addEventListener("keydown", function (e) {
    if (
      overlay.style.display === "flex" &&
      (e.key === "Escape" || e.key === "Esc")
    ) {
      closeOverlay();
    }
  });
  // Click outside modal to close
  overlay.addEventListener("mousedown", function (e) {
    if (
      e.target === overlay ||
      e.target.classList.contains("features-overlay-bg")
    ) {
      closeOverlay();
    }
  });
  // Prevent scroll on overlay
  overlay.addEventListener(
    "wheel",
    function (e) {
      if (overlay.classList.contains("active")) e.stopPropagation();
    },
    { passive: false },
  );
}
document.addEventListener("headerLoaded", initFeaturesOverlay);
document.addEventListener("DOMContentLoaded", function () {
  // Fallback if header is already loaded
  if (document.querySelector("nav a")) initFeaturesOverlay();
});
// ==================== Why Bireena Overlay Logic ====================
function initWhyBireenaOverlay() {
  const overlay = document.getElementById("why-bireena-overlay");
  if (!overlay) return;
  const closeBtn = overlay.querySelector(".why-bireena-close");
  // Find the correct navbar link (exact text match, not others)
  const navLinks = document.querySelectorAll("nav a");
  let whyBireenaLink = null;
  navLinks.forEach((link) => {
    if (link.textContent.trim() === "Why Bireena") {
      whyBireenaLink = link;
    }
  });
  // Open overlay
  function openOverlay() {
    overlay.style.display = "flex";
    setTimeout(() => overlay.classList.add("active"), 10);
    document.body.classList.add("why-bireena-modal-open");
    overlay.focus();
  }
  // Close overlay
  function closeOverlay() {
    overlay.classList.remove("active");
    setTimeout(() => {
      overlay.style.display = "none";
      document.body.classList.remove("why-bireena-modal-open");
    }, 400);
  }
  // Click on navbar
  if (whyBireenaLink) {
    whyBireenaLink.addEventListener("click", function (e) {
      e.preventDefault();
      openOverlay();
    });
  }
  // Close button
  closeBtn.addEventListener("click", closeOverlay);
  // ESC key
  document.addEventListener("keydown", function (e) {
    if (
      overlay.style.display === "flex" &&
      (e.key === "Escape" || e.key === "Esc")
    ) {
      closeOverlay();
    }
  });
  // Click outside modal to close
  overlay.addEventListener("mousedown", function (e) {
    if (
      e.target === overlay ||
      e.target.classList.contains("why-bireena-overlay-bg")
    ) {
      closeOverlay();
    }
  });
  // Prevent scroll on overlay
  overlay.addEventListener(
    "wheel",
    function (e) {
      if (overlay.classList.contains("active")) e.stopPropagation();
    },
    { passive: false },
  );
}
document.addEventListener("headerLoaded", initWhyBireenaOverlay);
document.addEventListener("DOMContentLoaded", function () {
  // Fallback if header is already loaded
  if (document.querySelector("nav a")) initWhyBireenaOverlay();
});
// Bireena HRM Website - Utility Functions

// ==================== DOM Utilities ====================
const DOM = {
  select: (selector) => document.querySelector(selector),
  selectAll: (selector) => document.querySelectorAll(selector),
  create: (tag, className, content) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.textContent = content;
    return element;
  },
  addClass: (element, className) => element.classList.add(className),
  removeClass: (element, className) => element.classList.remove(className),
  toggleClass: (element, className) => element.classList.toggle(className),
  hasClass: (element, className) => element.classList.contains(className),
};

// ==================== Animation Utilities ====================
const AnimationUtils = {
  // Easing functions
  easing: {
    linear: (t) => t,
    easeInQuad: (t) => t * t,
    easeOutQuad: (t) => t * (2 - t),
    easeInOutQuad: (t) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t),
    easeInCubic: (t) => t * t * t,
    easeOutCubic: (t) => --t * t * t + 1,
    easeInOutCubic: (t) =>
      t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,
    easeInElastic: (t) => {
      const c4 = (2 * Math.PI) / 3;
      return t === 0
        ? 0
        : t === 1
          ? 1
          : -Math.pow(2, 10 * t - 10) * Math.sin((t * 10 - 10.75) * c4);
    },
    easeOutElastic: (t) => {
      const c4 = (2 * Math.PI) / 3;
      return t === 0
        ? 0
        : t === 1
          ? 1
          : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
    },
  },

  // Animate a value over time
  animate: (from, to, duration, onUpdate, easingFunc = "easeInOutQuad") => {
    const startTime = performance.now();
    const easing = AnimationUtils.easing[easingFunc];

    function step(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easing(progress);
      const currentValue = from + (to - from) * easedProgress;

      onUpdate(currentValue);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  },

  // Smooth scroll to position
  scrollTo: (target, duration = 800) => {
    const targetPosition =
      typeof target === "number" ? target : target.offsetTop;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;

    AnimationUtils.animate(startPosition, targetPosition, duration, (value) => {
      window.scrollTo(0, value);
    });
  },
};

// ==================== Math Utilities ====================
const MathUtils = {
  lerp: (start, end, t) => start * (1 - t) + end * t,
  clamp: (value, min, max) => Math.min(Math.max(value, min), max),
  map: (value, inMin, inMax, outMin, outMax) => {
    return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
  },
  random: (min, max) => Math.random() * (max - min) + min,
  randomInt: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
  distance: (x1, y1, x2, y2) =>
    Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2)),
  angle: (x1, y1, x2, y2) => Math.atan2(y2 - y1, x2 - x1),
};

// ==================== Color Utilities ====================
const ColorUtils = {
  hexToRgb: (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null;
  },

  rgbToHex: (r, g, b) => {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  },

  interpolate: (color1, color2, factor) => {
    const c1 = ColorUtils.hexToRgb(color1);
    const c2 = ColorUtils.hexToRgb(color2);

    const r = Math.round(c1.r + factor * (c2.r - c1.r));
    const g = Math.round(c1.g + factor * (c2.g - c1.g));
    const b = Math.round(c1.b + factor * (c2.b - c1.b));

    return ColorUtils.rgbToHex(r, g, b);
  },
};

// ==================== Device Detection ====================
const DeviceUtils = {
  isMobile: () =>
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    ),
  isTablet: () =>
    /(ipad|tablet|(android(?!.*mobile))|(windows(?!.*phone)(.*touch))|kindle|playbook|silk|(puffin(?!.*(IP|AP|WP))))/.test(
      navigator.userAgent.toLowerCase(),
    ),
  isDesktop: () => !DeviceUtils.isMobile() && !DeviceUtils.isTablet(),
  getViewportSize: () => ({
    width: Math.max(
      document.documentElement.clientWidth || 0,
      window.innerWidth || 0,
    ),
    height: Math.max(
      document.documentElement.clientHeight || 0,
      window.innerHeight || 0,
    ),
  }),
};

// ==================== Performance Utilities ====================
const PerformanceUtils = {
  debounce: (func, wait, immediate = false) => {
    let timeout;
    return function executedFunction(...args) {
      const context = this;
      const later = () => {
        timeout = null;
        if (!immediate) func.apply(context, args);
      };
      const callNow = immediate && !timeout;
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
      if (callNow) func.apply(context, args);
    };
  },

  throttle: (func, limit) => {
    let inThrottle;
    return function (...args) {
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  },

  fps: (() => {
    let fps = 0;
    let lastTime = performance.now();
    let frames = 0;

    return {
      measure: () => {
        frames++;
        const currentTime = performance.now();
        if (currentTime >= lastTime + 1000) {
          fps = Math.round((frames * 1000) / (currentTime - lastTime));
          frames = 0;
          lastTime = currentTime;
        }
        requestAnimationFrame(PerformanceUtils.fps.measure);
        return fps;
      },
      get: () => fps,
    };
  })(),
};

// ==================== Local Storage Utilities ====================
const StorageUtils = {
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error("Storage error:", e);
      return false;
    }
  },

  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.error("Storage error:", e);
      return defaultValue;
    }
  },

  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      console.error("Storage error:", e);
      return false;
    }
  },

  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (e) {
      console.error("Storage error:", e);
      return false;
    }
  },
};

// ==================== Event Emitter ====================
class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }

  off(event, callback) {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter((cb) => cb !== callback);
  }

  emit(event, data) {
    if (!this.events[event]) return;
    this.events[event].forEach((callback) => callback(data));
  }

  once(event, callback) {
    const onceCallback = (data) => {
      callback(data);
      this.off(event, onceCallback);
    };
    this.on(event, onceCallback);
  }
}

// ==================== Form Validation ====================
const FormUtils = {
  validateEmail: (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },

  validatePhone: (phone) => {
    const re = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    return re.test(phone);
  },

  validateURL: (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  sanitize: (str) => {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  },
};

// ==================== Export Utilities ====================
window.BireenaUtils = {
  DOM,
  AnimationUtils,
  MathUtils,
  ColorUtils,
  DeviceUtils,
  PerformanceUtils,
  StorageUtils,
  EventEmitter,
  FormUtils,
};

console.log("🛠️ Utility functions loaded successfully!");
