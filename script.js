const carouselImages = [
  {
    src: "assets/images/hero.png",
    alt: "HDPE pipe coils arranged at an industrial site",
  },
  {
    src: "assets/images/hero.png",
    alt: "HDPE pipe manufacturing and inspection view",
  },
  {
    src: "assets/images/industry.png",
    alt: "Manufacturing plant for HDPE piping systems",
  },
  {
    src: "assets/images/helmet.png",
    alt: "Industrial installation support for piping projects",
  },
  {
    src: "assets/images/hero.png",
    alt: "Close view of HDPE pipe product surface",
  },
  {
    src: "assets/images/industry.png",
    alt: "Factory process for engineered pipe solutions",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  initMobileNav();
  initStickyHeader();
  initCarousel();
  initFaq();
  initApplications();
  initProcessTabs();
  initModals();
  initForms();
});

function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primaryNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  });
}

function initStickyHeader() {
  const root = document.documentElement;
  const stickyProduct = document.getElementById("stickyProduct");
  const header = document.getElementById("siteHeader");
  const firstFold = document.querySelector("[data-first-fold]");
  if (!stickyProduct || !header || !firstFold) return;

  // The sticky product bar is revealed after the hero fold and sits above the nav.
  const update = () => {
    const foldBottom = firstFold.offsetTop + firstFold.offsetHeight;
    const shouldShowProductBar = window.scrollY > foldBottom - 80;

    stickyProduct.classList.toggle("is-visible", shouldShowProductBar);
    stickyProduct.setAttribute("aria-hidden", String(!shouldShowProductBar));
    stickyProduct.toggleAttribute("inert", !shouldShowProductBar);
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    root.style.setProperty("--sticky-height", shouldShowProductBar ? "72px" : "0px");
  };

  window.addEventListener("scroll", throttle(update, 50), { passive: true });
  window.addEventListener("resize", throttle(update, 100));
  update();
}

function initCarousel() {
  const carousel = document.getElementById("productCarousel");
  if (!carousel) return;

  const track = carousel.querySelector(".carousel__track");
  const viewport = carousel.querySelector(".carousel__viewport");
  const thumbs = document.querySelector(".carousel__thumbs");
  const lens = carousel.querySelector(".zoom-lens");
  const zoomResult = carousel.querySelector(".zoom-result");
  const zoomImg = zoomResult?.querySelector("img");
  let activeIndex = 0;

  carouselImages.forEach((image, index) => {
    const slide = document.createElement("div");
    slide.className = "carousel__slide";
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-label", `${index + 1} of ${carouselImages.length}`);
    slide.innerHTML = `<img src="${image.src}" alt="${image.alt}" width="860" height="560" />`;
    track.appendChild(slide);

    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.setAttribute("role", "tab");
    thumb.setAttribute("aria-label", `Show image ${index + 1}`);
    thumb.addEventListener("click", () => setActive(index));
    thumbs.appendChild(thumb);
  });

  const slides = Array.from(track.children);
  const thumbButtons = Array.from(thumbs.children);

  const setActive = (index) => {
    activeIndex = (index + carouselImages.length) % carouselImages.length;
    track.style.transform = `translateX(-${activeIndex * 100}%)`;

    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
    });

    thumbButtons.forEach((thumb, thumbIndex) => {
      thumb.setAttribute("aria-selected", String(thumbIndex === activeIndex));
    });

    if (zoomImg) {
      zoomImg.src = carouselImages[activeIndex].src;
    }
  };

  viewport.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") setActive(activeIndex - 1);
    if (event.key === "ArrowRight") setActive(activeIndex + 1);
  });

  viewport.addEventListener("pointermove", (event) => {
    if (!lens || !zoomImg || window.matchMedia("(max-width: 760px)").matches) return;
    const rect = viewport.getBoundingClientRect();
    const x = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
    const y = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);

    carousel.classList.add("is-zooming");
    lens.style.left = `${x * 100}%`;
    lens.style.top = `${y * 100}%`;
    zoomImg.style.transform = `translate(${-x * 54}%, ${-y * 54}%)`;
  });

  viewport.addEventListener("pointerleave", () => {
    carousel.classList.remove("is-zooming");
  });

  setActive(0);
}

function initFaq() {
  const list = document.getElementById("faqList");
  if (!list) return;

  list.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    const item = button.closest(".faq-item");
    const panel = item.querySelector("div");
    const isOpen = button.getAttribute("aria-expanded") === "true";

    list.querySelectorAll(".faq-item").forEach((faq) => {
      const faqButton = faq.querySelector("button");
      const faqPanel = faq.querySelector("div");
      faqButton.setAttribute("aria-expanded", "false");
      faqPanel.hidden = true;
    });

    button.setAttribute("aria-expanded", String(!isOpen));
    panel.hidden = isOpen;
  });
}

function initApplications() {
  const track = document.getElementById("applicationsTrack");
  const prev = document.querySelector("[data-app-prev]");
  const next = document.querySelector("[data-app-next]");
  if (!track || !prev || !next) return;

  const scrollByCard = (direction) => {
    const firstCard = track.querySelector(".application-card");
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width + 16 : 260;
    track.scrollBy({ left: direction * cardWidth, behavior: "smooth" });
  };

  prev.addEventListener("click", () => scrollByCard(-1));
  next.addEventListener("click", () => scrollByCard(1));

  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") scrollByCard(-1);
    if (event.key === "ArrowRight") scrollByCard(1);
  });
}

const processSteps = {
  raw: {
    title: "High-Grade Raw Material Selection",
    text: "PE100 grade resin and controlled additives establish the required mechanical strength, stability, and service life.",
    bullets: ["Certified polymer sourcing", "Material batch traceability"],
    image: "assets/images/hero.png",
    alt: "HDPE raw material and pipe production",
  },
  extrusion: {
    title: "Precision Extrusion",
    text: "Controlled heat, pressure, and screw speed help maintain uniform wall thickness across every production run.",
    bullets: ["Stable melt flow", "Consistent pipe geometry"],
    image: "assets/images/industry.png",
    alt: "HDPE pipe extrusion process",
  },
  cooling: {
    title: "Calibrated Cooling",
    text: "Managed cooling preserves roundness, surface finish, and structural stability before downstream inspection.",
    bullets: ["Controlled cooling rate", "Improved surface finish"],
    image: "assets/images/hero.png",
    alt: "Cooling stage for HDPE pipes",
  },
  sizing: {
    title: "Sizing and Marking",
    text: "Inline sizing systems keep diameter, wall thickness, and printed identification aligned to the specification.",
    bullets: ["Diameter control", "Readable product marking"],
    image: "assets/images/helmet.png",
    alt: "Pipe sizing and marking inspection",
  },
  testing: {
    title: "Quality Testing",
    text: "Batch checks confirm pressure behavior, dimensional accuracy, and finish quality before dispatch approval.",
    bullets: ["Pressure validation", "Dimensional inspection"],
    image: "assets/images/industry.png",
    alt: "Quality testing for HDPE pipes",
  },
  dispatch: {
    title: "Packing and Dispatch",
    text: "Secure packing protects the product during storage and transport so quality is preserved through delivery.",
    bullets: ["Protected handling", "Delivery-ready documentation"],
    image: "assets/images/hero.png",
    alt: "Packed HDPE pipes ready for dispatch",
  },
};

function initProcessTabs() {
  const tabs = Array.from(document.querySelectorAll("[data-process-tab]"));
  const panel = document.getElementById("processPanel");
  if (!tabs.length || !panel) return;

  const render = (key) => {
    const step = processSteps[key];
    if (!step) return;

    tabs.forEach((tab) => {
      const isActive = tab.dataset.processTab === key;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    panel.innerHTML = `
      <div>
        <h3>${escapeHtml(step.title)}</h3>
        <p>${escapeHtml(step.text)}</p>
        <ul>
          ${step.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("")}
        </ul>
      </div>
      <img src="${step.image}" alt="${escapeHtml(step.alt)}" loading="lazy" />
    `;
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => render(tab.dataset.processTab));
  });
}

function initModals() {
  const openers = document.querySelectorAll("[data-modal-open]");
  const closers = document.querySelectorAll("[data-modal-close]");

  openers.forEach((opener) => {
    opener.addEventListener("click", (event) => {
      event.preventDefault();
      const modalId = opener.getAttribute("data-modal-open");
      const modal = document.getElementById(modalId);

      if (modalId === "downloadModal") {
        const title = opener.getAttribute("data-download-title") || "Download PDF";
        const titleNode = document.getElementById("downloadTitle");
        const textNode = document.getElementById("downloadText");
        titleNode.textContent = title;
        textNode.textContent = "Enter your email to receive the PDF link.";
      }

      openModal(modal);
    });
  });

  closers.forEach((closer) => {
    closer.addEventListener("click", () => closeModal(closer.closest(".modal")));
  });

  document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal(modal);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    document.querySelectorAll(".modal.is-open").forEach(closeModal);
  });
}

function openModal(modal) {
  if (!modal) return;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  updateModalSubmitState(modal);
  modal.querySelector(".modal__body input, .modal__body textarea, .modal__body select")?.focus();
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function initForms() {
  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("input", () => updateModalSubmitState(form.closest(".modal")));

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.reset();
      closeModal(form.closest(".modal"));
      showToast("Thank you for submission.");
    });
  });
}

function updateModalSubmitState(modal) {
  if (!modal) return;
  modal.querySelectorAll("[data-requires-email]").forEach((button) => {
    const form = button.closest("form");
    const email = form?.querySelector('input[type="email"]');
    button.disabled = !email?.checkValidity();
  });
}

let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function throttle(callback, delay) {
  let lastRun = 0;
  let timer;

  return (...args) => {
    const now = Date.now();
    const remaining = delay - (now - lastRun);

    if (remaining <= 0) {
      window.clearTimeout(timer);
      lastRun = now;
      callback(...args);
      return;
    }

    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      lastRun = Date.now();
      callback(...args);
    }, remaining);
  };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
