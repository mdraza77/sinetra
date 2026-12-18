// ============================================================
// >>> CHANGE THIS LINE to reset the countdown <<<
// Reset to 30 days from today (2026-12-18 + 30 days = 2027-01-17).
// To set a new launch, replace the date below with your new date.
// ============================================================
const target = new Date("2027-01-17T00:00:00").getTime();

const pad = n => String(n).padStart(2, "0");
const el = id => document.getElementById(id);

function tick() {
  const left = Math.max(0, target - Date.now());
  const d = Math.floor(left / 864e5);
  const h = Math.floor(left / 36e5) % 24;
  const m = Math.floor(left / 6e4) % 60;
  const s = Math.floor(left / 1e3) % 60;

  el("days").textContent = pad(d);
  el("hours").textContent = pad(h);
  el("mins").textContent = pad(m);
  el("secs").textContent = pad(s);
}

tick();
setInterval(tick, 1000);

el("year").textContent = new Date().getFullYear();

el("notify").addEventListener("submit", e => {
  e.preventDefault();
  el("msg").textContent = "You're on the list. We'll be in touch soon!";
  e.target.reset();
});
