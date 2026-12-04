const green = '#10291D', saffron = '#F7C64A', salt = '#F7F7F7', gray = '#7F7F9C';

function circle(c, x, y, r, color) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = color;
  c.fill();
  c.stroke();
}

function line(c, x1, y1, x2, y2) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
}

// Spread sprinkles evenly, each one centered on its spot
function sprinkles(c, x, y, count, inner, outer, size) {
  for (let i = 0; i < count; i++) {
    const angle = i * 2.4, tilt = i * 67;
    const r = Math.sqrt(inner * inner + (outer * outer - inner * inner) * (i + 0.5) / count);
    const sx = x + r * Math.cos(angle), sy = y + r * Math.sin(angle);
    const dx = size / 2 * Math.cos(tilt), dy = size / 2 * Math.sin(tilt);
    line(c, sx - dx, sy - dy, sx + dx, sy + dy);
  }
}

function drawBigDonut(canvas, count, hole) {
  const c = canvas.getContext('2d'), mid = canvas.width / 2;
  c.lineWidth = mid / 22;
  c.lineJoin = 'round';
  c.strokeStyle = green;
  circle(c, mid, mid, mid * 0.94, saffron);
  circle(c, mid, mid, mid * 0.36, hole);
  sprinkles(c, mid, mid, count, mid * 0.5, mid * 0.82, mid * 0.13);
}

// Small donuts are drawn on a 200 by 200 canvas
function drawDonut(canvas) {
  const c = canvas.getContext('2d'), type = canvas.dataset.type;
  const icing = { cream: green, chocolate: green, berries: salt, drizzle: salt }[type] || saffron;
  c.lineWidth = 5;
  c.lineJoin = 'round';
  c.strokeStyle = green;

  if (type === 'twist') {
    for (let i = 0; i < 5; i++) circle(c, 40 + i * 30, 140 - i * 20, 34, i % 2 ? salt : saffron);
    return;
  }
  if (type === 'bacon') {
    c.fillStyle = saffron;
    c.beginPath();
    c.roundRect(10, 55, 180, 90, 40);
    c.fill();
    c.stroke();
    c.lineWidth = 12;
    for (let x = 35; x < 160; x += 25) {
      line(c, x, 90, x + 13, 80);
      line(c, x + 13, 80, x + 25, 90);
      line(c, x, 120, x + 13, 110);
      line(c, x + 13, 110, x + 25, 120);
    }
    return;
  }

  circle(c, 100, 100, 93, salt);
  circle(c, 100, 100, 78, icing);
  if (type === 'cream') circle(c, 100, 100, 25, saffron);
  else if (type === 'jam') circle(c, 100, 100, 25, gray);
  else if (type === 'drizzle') {
    c.strokeStyle = saffron;
    c.lineWidth = 9;
    for (let x = 50; x < 140; x += 20) {
      line(c, x, 50, x + 10, 150);
      line(c, x + 10, 150, x + 20, 50);
    }
  }
  else circle(c, 100, 100, 28, salt);

  if (type === 'sprinkles') sprinkles(c, 100, 100, 18, 42, 66, 12);
  if (type === 'seeds') sprinkles(c, 100, 100, 40, 40, 68, 4);
  if (type === 'chocolate') { c.strokeStyle = saffron; sprinkles(c, 100, 100, 10, 40, 62, 16); }
  if (type === 'berries') { c.strokeStyle = gray; for (let i = 0; i < 10; i++) circle(c, 100 + 54 * Math.cos(i * 2.4), 100 + 54 * Math.sin(i * 2.4), 8, gray); }
}

function box(c, x, y, w, h) {
  c.fillStyle = green;
  c.fillRect(x, y, w, h);
  line(c, x, y + h, x, y);
  line(c, x, y, x + w, y);
  line(c, x + w, y, x + w, y + h);
}

function drawCity() {
  const c = document.getElementById('city').getContext('2d');
  const sizes = [[110, 90], [60, 230], [100, 150], [80, 260], [120, 110], [64, 180], [90, 120], [70, 190]];
  c.strokeStyle = saffron;
  c.lineWidth = 3;
  let left = 1080, right = 1320;
  for (let i = 0; i < 16; i++) {
    const [w, h] = sizes[i % 8], [w2, h2] = sizes[(i + 2) % 8];
    left -= w;
    building(c, left, w, h);
    building(c, right, w2, h2);
    right += w2;
  }

  // The shop
  box(c, 1090, 388, 220, 132);
  c.fillStyle = saffron;
  c.font = '36px Italianno';
  c.textAlign = 'center';
  c.fillText('Downtown Donuts', 1200, 428);
  for (let x = 1080; x < 1320; x += 30) {
    c.fillStyle = x % 60 === 0 ? saffron : green;
    c.fillRect(x, 446, 30, 26);
  }
  c.strokeRect(1080, 446, 240, 26);
  c.fillStyle = saffron;
  c.fillRect(1106, 484, 114, 28);
  box(c, 1246, 478, 40, 42);
}

function building(c, x, w, h) {
  box(c, x, 520 - h, w, h);
  for (let y = 545 - h; y < 495; y += 34) {
    for (let wx = x + 16; wx < x + w - 8; wx += 24) line(c, wx, y, wx, y + 12);
  }
}

document.querySelectorAll('[data-type]').forEach(drawDonut);

const yearDonut = document.getElementById('year-donut');
if (yearDonut) drawBigDonut(yearDonut, Number(yearDonut.dataset.years), salt);
