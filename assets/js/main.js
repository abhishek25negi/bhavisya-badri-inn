/* ============================================================
   Bhavishya Badri Inn — interactions
   ============================================================ */
(function () {
  "use strict";

  var WHATSAPP = "918979880271";

  /* ---- Year ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Sticky header state ---- */
  var header = document.getElementById("header");
  function onScroll() {
    if (window.scrollY > 40) header.classList.add("header--solid");
    else header.classList.remove("header--solid");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Mobile nav ---- */
  var hamburger = document.getElementById("hamburger");
  var nav = document.getElementById("nav");
  function closeNav() {
    nav.classList.remove("is-open");
    hamburger.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
  }
  hamburger.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    hamburger.classList.toggle("is-open", open);
    hamburger.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeNav);
  });

  /* ---- Scroll reveal ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---- Room "Enquire" buttons pre-fill the form ---- */
  var roomSelect = document.getElementById("room");
  document.querySelectorAll("[data-room]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var val = btn.getAttribute("data-room");
      if (roomSelect) {
        Array.prototype.forEach.call(roomSelect.options, function (opt) {
          if (opt.value === val || opt.text === val) roomSelect.value = opt.value;
        });
      }
    });
  });

  /* ---- Booking form -> WhatsApp ---- */
  var form = document.getElementById("bookingForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = (data.get("name") || "").toString().trim();
      var checkin = (data.get("checkin") || "").toString();
      var nights = (data.get("nights") || "").toString();
      var guests = (data.get("guests") || "").toString();
      var room = (data.get("room") || "").toString();
      var message = (data.get("message") || "").toString().trim();

      var lines = [
        "Hello Bhavishya Badri Inn, I'd like to book a room.",
        "",
        "Name: " + name,
        "Check-in: " + checkin,
        "Nights: " + nights,
        "Guests: " + guests,
        "Room: " + room,
      ];
      if (message) lines.push("Note: " + message);

      var url =
        "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }

  /* ---- Lightbox gallery ---- */
  var grid = document.getElementById("galleryGrid");
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var items = grid ? Array.prototype.slice.call(grid.querySelectorAll(".gallery__item")) : [];
  var sources = items.map(function (it) {
    return it.getAttribute("data-src");
  });
  var current = 0;

  function openLightbox(i) {
    current = i;
    lightboxImg.setAttribute("src", sources[current]);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  function step(dir) {
    current = (current + dir + sources.length) % sources.length;
    lightboxImg.setAttribute("src", sources[current]);
  }

  items.forEach(function (it, i) {
    it.addEventListener("click", function () {
      openLightbox(i);
    });
  });
  if (lightbox) {
    lightbox.querySelector(".lightbox__close").addEventListener("click", closeLightbox);
    lightbox.querySelector(".lightbox__nav--prev").addEventListener("click", function () {
      step(-1);
    });
    lightbox.querySelector(".lightbox__nav--next").addEventListener("click", function () {
      step(1);
    });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }
})();
