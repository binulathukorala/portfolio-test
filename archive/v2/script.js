/*
  script.js = the BEHAVIOUR of your site.
  HTML = structure, CSS = looks, JavaScript = what happens when someone does something.
  Here we only need two small things.
*/

// 1. Footer year (only if the page has one)
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// 2. Lightbox (only on pages that have one)
const lightbox = document.getElementById("lightbox");
if (lightbox) {
  const lightboxImg = lightbox.querySelector("img");

  document.querySelectorAll(".work img, .case-strip img").forEach(function (img) {
    img.addEventListener("click", function () {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add("open");
    });
  });

  lightbox.addEventListener("click", function () {
    lightbox.classList.remove("open");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") lightbox.classList.remove("open");
  });
}

// 3. Scroll reveal: adds "visible" to .reveal elements as they enter the screen
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);        // animate once only
      }
    });
  }, { threshold: 0.2 });                        // fire when 20% of the element is visible

  revealEls.forEach(function (el) { observer.observe(el); });
} else {
  revealEls.forEach(function (el) { el.classList.add("visible"); });  // old browsers: just show it
}
