const display = document.getElementById("display");
const startStop = document.getElementById("startStop");
const reset = document.getElementById("reset");
const setMin = document.getElementById("setMin");
const setSec = document.getElementById("setSec");
const setStart = document.getElementById("setStart");

let elapsed = 0;      // accumulated ms while paused
let startTime = 0;    // timestamp of current run start
let running = false;
let rafId = null;

function currentMs() {
  return running ? elapsed + (performance.now() - startTime) : elapsed;
}

function format(ms) {
  const totalSec = Math.floor(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  const millis = Math.floor(ms % 1000);
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(m)}:${pad(s)}.${String(millis).padStart(3, "0")}`;
}

function render() {
  display.textContent = format(currentMs());
  if (running) rafId = requestAnimationFrame(render);
}

function start() {
  running = true;
  startTime = performance.now();
  startStop.textContent = "Stop";
  startStop.classList.add("running");
  document.body.classList.add("running");
  render();
}

function stop() {
  running = false;
  elapsed = currentMs();
  cancelAnimationFrame(rafId);
  startStop.textContent = "Start";
  startStop.classList.remove("running");
  document.body.classList.remove("running");
}

startStop.addEventListener("click", () => (running ? stop() : start()));

reset.addEventListener("click", () => {
  stop();
  elapsed = 0;
  display.textContent = format(0);
});

setStart.addEventListener("click", () => {
  if (running) stop();
  const m = Math.max(0, parseInt(setMin.value, 10) || 0);
  const s = Math.min(59, Math.max(0, parseInt(setSec.value, 10) || 0));
  elapsed = (m * 60 + s) * 1000;
  display.textContent = format(elapsed);
});

// spacebar toggles start/stop
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    running ? stop() : start();
  }
});
