const clockMessage = document.getElementById('clock-text');
const sun = document.getElementById('sun');

function clockText(minutes) {
  const hour = Math.floor(minutes / 60), min = minutes % 60;
  return `${hour % 12 || 12}:${String(min).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`;
}

// The sun rises at 5 AM and sets at 7 PM. At night it waits on the horizon.
const sunrise = 300, sunset = 1140;

// Put the sun on its arc for any time of day
function placeSun(minutes) {
  const angle = (minutes - sunrise) / (sunset - sunrise) * Math.PI;
  sun.style.setProperty('--x', -230 * Math.cos(angle));
  sun.style.setProperty('--y', -90 - 250 * Math.sin(angle));
}

// Move the sun through the day a little each frame, so it follows the arc
function animateSun(target) {
  const start = performance.now(), length = 1500;
  function step(time) {
    const done = Math.min(1, Math.max(0, (time - start) / length));
    const eased = 1 - (1 - done) ** 3; // slows down near the end
    placeSun(sunrise + (target - sunrise) * eased);
    if (done < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// Update the text and return where the sun should be
function updateClock() {
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const weekend = now.getDay() === 0 || now.getDay() === 6;
  const opens = weekend ? 420 : 360, closes = weekend ? 960 : 1080;

  let message = `We're open until ${clockText(closes)} today.`;
  if (minutes < opens) message = `Doors open at ${clockText(opens)} today.`;
  if (minutes >= closes) message = 'Closed for the day. See you in the morning.';
  clockMessage.textContent = `It's ${clockText(minutes)}. ${message}`;
  return Math.min(sunset, Math.max(sunrise, minutes));
}

drawBigDonut(sun, 30, green);
// Wait for the sign's font before drawing the city
document.fonts.load('36px Italianno').catch(() => {}).then(drawCity);

const target = updateClock();
if (matchMedia('(prefers-reduced-motion: reduce)').matches) placeSun(target);
else animateSun(target);
setInterval(() => placeSun(updateClock()), 60000);
