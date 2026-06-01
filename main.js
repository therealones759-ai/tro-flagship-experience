const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const caption = document.querySelector(".method-caption");

document.querySelectorAll(".method-step").forEach((step) => {
  step.addEventListener("mouseenter", () => {
    caption.textContent = step.dataset.copy;
  });
  step.addEventListener("focus", () => {
    caption.textContent = step.dataset.copy;
  });
});

if (gsap && ScrollTrigger && !prefersReducedMotion) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.set(".reveal", { y: 42, opacity: 0 });

  gsap.utils.toArray(".reveal").forEach((item) => {
    gsap.to(item, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 84%",
      },
    });
  });

  gsap.utils.toArray(".chapter-gate").forEach((gate) => {
    gsap.from(gate.querySelector("h2"), {
      yPercent: 18,
      opacity: 0,
      duration: 1.3,
      ease: "power4.out",
      scrollTrigger: {
        trigger: gate,
        start: "top 70%",
      },
    });
  });

  const path = document.querySelector(".ascent-path path");
  const pathLength = path.getTotalLength();
  gsap.set(path, { strokeDasharray: pathLength, strokeDashoffset: pathLength });
  gsap.to(path, {
    strokeDashoffset: 0,
    ease: "none",
    scrollTrigger: {
      trigger: ".ascent",
      start: "top 65%",
      end: "bottom 40%",
      scrub: 1,
    },
  });

  gsap.to(".cover-mark img", {
    y: -24,
    scale: 0.96,
    ease: "none",
    scrollTrigger: {
      trigger: ".cover",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });
}
