const revealItems = document.querySelectorAll(".reveal");
const stats = document.querySelectorAll("[data-count]");
const tiltCard = document.querySelector(".tilt-card");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("visible");

      if (entry.target.hasAttribute("data-count") && !entry.target.dataset.played) {
        animateCount(entry.target);
        entry.target.dataset.played = "true";
      }
    });
  },
  {
    threshold: 0.18,
  }
);

revealItems.forEach((item) => observer.observe(item));
stats.forEach((stat) => observer.observe(stat));

function animateCount(element) {
  const target = Number(element.dataset.count);
  const duration = 1400;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.round(target * eased);

    if (progress < 1) {
      requestAnimationFrame(tick);
      return;
    }

    element.textContent = `${target}+`;
  }

  requestAnimationFrame(tick);
}

if (tiltCard && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  tiltCard.addEventListener("mousemove", (event) => {
    const rect = tiltCard.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = (0.5 - (y / rect.height)) * 10;

    tiltCard.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
  });

  tiltCard.addEventListener("mouseleave", () => {
    tiltCard.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  });
}

window.addEventListener("scroll", () => {
  const offset = window.scrollY * 0.08;
  document.querySelectorAll(".visual-card").forEach((card, index) => {
    if (card.classList.contains("tilt-card")) return;
    const direction = index % 2 === 0 ? 1 : -1;
    card.style.transform = `translateY(${offset * direction}px)`;
  });
});
