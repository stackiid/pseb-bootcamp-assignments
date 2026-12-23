(() => {
  let elapsed = 0; // milliseconds banked before the current run
  let startedAt = 0;
  let timer = null;

  const total = () => elapsed + (timer ? performance.now() - startedAt : 0);

  function render() {
    const ms = total();
    const min = Math.floor(ms / 60000);
    const sec = Math.floor(ms / 1000) % 60;
    const cs = Math.floor(ms / 10) % 100;
    $("time").textContent = `${pad(min)}:${pad(sec)}.${pad(cs)}`;
    $("ring").style.setProperty("--p", `${(ms % 60000) / 600}%`);
  }

  function setRunning(run) {
    $("start").disabled = run;
    $("stop").disabled = !run;
  }

  $("start").onclick = () => {
    startedAt = performance.now();
    timer = setInterval(render, 30);
    setRunning(true);
  };

  function stop() {
    elapsed = total();
    clearInterval(timer);
    timer = null;
    setRunning(false);
    render();
  }

  // Never lets the total drop below zero
  const adjust = (delta) => {
    elapsed += Math.max(delta, -total());
    render();
  };

  $("stop").onclick = stop;
  $("inc").onclick = () => adjust(1000);
  $("dec").onclick = () => adjust(-1000);
  $("reset").onclick = () => {
    stop();
    elapsed = 0;
    render();
  };
})();
