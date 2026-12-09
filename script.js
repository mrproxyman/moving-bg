const toggle = document.querySelector("#motion-toggle");

// Let visitors stop the moving background whenever they want.
toggle.addEventListener("click", () => {
  const paused = document.body.classList.toggle("is-paused");
  toggle.setAttribute("aria-pressed", String(paused));
  toggle.textContent = paused ? "Play animation" : "Pause animation";
});
