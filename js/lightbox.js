(function () {
  var lightbox = document.getElementById("lightbox");
  var image = document.getElementById("lightbox-image");
  if (!lightbox || !image) return;

  var lastFocus = null;

  function openFrom(button) {
    var full = button.getAttribute("data-full");
    var fallback = button.getAttribute("data-fallback") || full;
    var img = button.querySelector("img");
    var alt = (img && img.getAttribute("alt")) || "";

    lastFocus = button;
    image.alt = alt;

    var trySrc = full || fallback;
    image.onerror = function () {
      if (fallback && image.src.indexOf(fallback) === -1) {
        image.src = fallback;
      }
    };
    image.src = trySrc;

    lightbox.hidden = false;
    document.body.classList.add("is-locked");
    lightbox.focus();
  }

  function close() {
    lightbox.hidden = true;
    document.body.classList.remove("is-locked");
    image.removeAttribute("src");
    image.alt = "";
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
    lastFocus = null;
  }

  document.querySelectorAll(".zoom").forEach(function (button) {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      openFrom(button);
    });
  });

  lightbox.addEventListener("click", function () {
    close();
  });

  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      close();
    }
  });

  lightbox.setAttribute("tabindex", "-1");
})();
