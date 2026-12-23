(() => {
  let hour12 = true;

  function tick() {
    const now = new Date();
    $("clock").textContent = now.toLocaleTimeString("en-US", { hour12, hour: "2-digit", minute: "2-digit", second: "2-digit" });
    $("date").textContent = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
    $("seconds").style.width = `${(now.getSeconds() / 59) * 100}%`;
  }

  $("format").onclick = (e) => {
    hour12 = !hour12;
    e.target.textContent = hour12 ? "Use 24-hour" : "Use 12-hour";
    tick();
  };

  tick();
  setInterval(tick, 1000);
})();
