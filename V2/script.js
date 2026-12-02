/*
  script.js = the BEHAVIOUR of your site.
  HTML = structure, CSS = looks, JavaScript = what happens when someone does something.
  Here we only need two small things.
*/

// 1. Put the current year in the footer, so you never have to edit it.
//    document.getElementById("year") finds the <span id="year"> in index.html.
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Lightbox: click an image to see it large, click again to close.
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");

// Find every image inside a ".work" figure or the ".case-strip" row.
// The comma means "this OR that".
document.querySelectorAll(".work img, .case-strip img").forEach(function (img) {
  // When this image is clicked...
  img.addEventListener("click", function () {
    lightboxImg.src = img.src;          // copy its file into the big viewer
    lightboxImg.alt = img.alt;
    lightbox.classList.add("open");     // the "open" class makes CSS show it
  });
});

// Clicking anywhere on the dark overlay closes it
lightbox.addEventListener("click", function () {
  lightbox.classList.remove("open");
});

// Pressing the Escape key also closes it
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    lightbox.classList.remove("open");
  }
});
