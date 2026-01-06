console.log(canvas);

ctx = canvas.getContext("2d");

function clear() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function place_point({ x, y }) {
  const s = 10;
  ctx.fillStyle = "#00FF00";
  ctx.fillRect(x - s / 2, y - s / 2, s, s);
}

function project({ x, y, z }) {
  return {
    x: x / z,
    y: y / z,
  };
}

function screen({ x, y }) {
  return {
    x: ((x + 1) / 2) * canvas.width,
    y: ((y + 1) / 2) * canvas.height,
  };
}

function draw_line(left, right) {
  ctx.strokeWidth = 3;
  ctx.strokeStyle = "#00FF00";

  ctx.beginPath();
  ctx.moveTo(left.x, left.y);
  ctx.lineTo(right.x, right.y);
  ctx.stroke();
}

function rotate_z({ x, y, z }, angle) {
  const cosine_val = Math.cos(angle);
  const sin_val = Math.sin(angle);

  return {
    x: x * cosine_val - z * sin_val,
    y,
    z: x * sin_val + z * cosine_val,
  };
}

function translate_z({ x, y, z }, dz) {
  return {
    x,
    y,
    z: z + dz,
  };
}

const points = [
  { x: -0.5, y: -0.5, z: 0.5 },
  { x: 0.5, y: -0.5, z: 0.5 },
  { x: 0.5, y: 0.5, z: 0.5 },
  { x: -0.5, y: 0.5, z: 0.5 },

  { x: -0.5, y: -0.5, z: -0.5 },
  { x: 0.5, y: -0.5, z: -0.5 },
  { x: 0.5, y: 0.5, z: -0.5 },
  { x: -0.5, y: 0.5, z: -0.5 },
];

const fs = [
  [0, 1, 2, 3],
  [4, 5, 6, 7],
  [0, 4],
  [1, 5],
  [2, 6],
  [3, 7],
];

let dz = 2;
let angle = 0;

function main() {
  clear();

  // for (const point of points) {
  //   place_point(screen(project(translate_z(rotate_z(point, angle), dz))));
  // }

  for (const f of fs) {
    for (let i = 0; i < f.length; i++) {
      const a = points[f[i]];
      const b = points[f[(i + 1) % f.length]];

      draw_line(
        screen(project(translate_z(rotate_z(a, angle), dz))),
        screen(project(translate_z(rotate_z(b, angle), dz))),
      );
    }
  }

  angle += Math.PI * (dz / 700);
  requestAnimationFrame(main);
}

requestAnimationFrame(main);
