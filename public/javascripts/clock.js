const clockMessage = document.getElementById('clock-text');
const sun = document.getElementById('sun');

function clockText(minutes) {
  const hour = Math.floor(minutes / 60), min = minutes % 60;
  return `${hour % 12 || 12}:${String(min).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`;
}

// Put the sun where it belongs for the current time
function moveSun() {
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const weekend = now.getDay() === 0 || now.getDay() === 6;
  const opens = weekend ? 420 : 360, closes = weekend ? 960 : 1080;

  // The sun rises at 5 AM and sets at 7 PM. At night it waits on the horizon.
  const daytime = Math.min(1140, Math.max(300, minutes));
  const angle = (daytime - 300) / 840 * Math.PI;
  sun.style.setProperty('--x', -230 * Math.cos(angle));
  sun.style.setProperty('--y', -90 - 250 * Math.sin(angle));

  let message = `We're open until ${clockText(closes)} today.`;
  if (minutes < opens) message = `Doors open at ${clockText(opens)} today.`;
  if (minutes >= closes) message = 'Closed for the day. See you in the morning.';
  clockMessage.textContent = `It's ${clockText(minutes)}. ${message}`;
}

drawBigDonut(sun, 30, green);
// Wait for the sign's font before drawing the city
document.fonts.load('36px Italianno').catch(() => {}).then(drawCity);
setTimeout(moveSun, 100);
setInterval(moveSun, 60000);
