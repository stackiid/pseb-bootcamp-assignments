(() => {
  const btn = $("bulbBtn");
  btn.addEventListener("click", () => {
    const on = $("bulb").classList.toggle("on");
    btn.textContent = on ? "Turn off" : "Turn on";
    btn.setAttribute("aria-pressed", on);
    $("bulbStatus").textContent = `The light is ${on ? "on" : "off"}`;
  });
})();
