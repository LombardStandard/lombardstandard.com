const scrollers = document.querySelectorAll(".scroller");

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  scrollers.forEach((scroller) => {
    if (scroller.dataset.animated === "true") return;

    const inner = scroller.querySelector(".scroller__inner");
    if (!inner) return;

    scroller.dataset.animated = "true";

    Array.from(inner.children).forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");

      const images = [...clone.querySelectorAll("img")];

      Promise.all(
        images.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener("load", resolve, { once: true });
                img.addEventListener("error", resolve, { once: true });
              })
        )
      ).then(() => inner.appendChild(clone));
    });
  });
}
