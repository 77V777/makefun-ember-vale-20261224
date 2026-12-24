// Ember Vale: boot, input and the loop. Walk or drive the vale, follow the
// gold route through the four errand stops, gather coins on the way.
// ?shot=1|2|3 stages a scene for screenshots instead of running the loop.

import { WORLD, QUEST, COINS, CAR_START } from "./world.js";
import { draw } from "./render.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const state = {
  player: { x: 420, y: 1460 },
  car: { x: CAR_START.x, y: CAR_START.y, angle: 0 },
  cam: { x: 0, y: 0 },
  driving: false,
  questStep: 0,
  coins: COINS.map(([x, y]) => ({ x, y, taken: false })),
  coinCount: 0,
  waypoint: null,
  startedAt: performance.now(),
  finishTime: 0,
};

const keys = new Set();
addEventListener("keydown", (e) => {
  keys.add(e.key.toLowerCase());
  if (e.key.toLowerCase() === "e") toggleCar();
});
addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
canvas.addEventListener("click", (e) => {
  const r = canvas.getBoundingClientRect();
  state.waypoint = {
    x: state.cam.x + ((e.clientX - r.left) / r.width) * canvas.width,
    y: state.cam.y + ((e.clientY - r.top) / r.height) * canvas.height,
  };
});

function toggleCar() {
  if (state.driving) {
    state.driving = false;
    state.player.x = state.car.x + 46;
    state.player.y = state.car.y + 30;
  } else if (Math.hypot(state.car.x - state.player.x, state.car.y - state.player.y) < 80) {
    state.driving = true;
  }
}

function step(dt) {
  let dx = 0, dy = 0;
  if (keys.has("a") || keys.has("arrowleft")) dx -= 1;
  if (keys.has("d") || keys.has("arrowright")) dx += 1;
  if (keys.has("w") || keys.has("arrowup")) dy -= 1;
  if (keys.has("s") || keys.has("arrowdown")) dy += 1;
  const len = Math.hypot(dx, dy) || 1;
  const sprint = keys.has("shift") ? 1.6 : 1;
  const speed = (state.driving ? 520 : 235) * sprint;
  const body = state.driving ? state.car : state.player;
  body.x = Math.max(30, Math.min(WORLD.w - 30, body.x + (dx / len) * speed * dt));
  body.y = Math.max(30, Math.min(WORLD.h - 30, body.y + (dy / len) * speed * dt));
  if (state.driving) {
    if (dx || dy) state.car.angle = Math.atan2(dy, dx);
    state.player.x = state.car.x;
    state.player.y = state.car.y;
  }
  for (const c of state.coins) {
    if (!c.taken && Math.hypot(c.x - state.player.x, c.y - state.player.y) < 42) {
      c.taken = true;
      state.coinCount++;
    }
  }
  const stop = QUEST[state.questStep];
  if (stop && Math.hypot(stop.x - state.player.x, stop.y - state.player.y) < 70) {
    state.questStep++;
    if (state.questStep >= QUEST.length) {
      state.finishTime = Math.round((performance.now() - state.startedAt) / 1000);
    }
  }
  state.cam.x = Math.max(0, Math.min(WORLD.w - canvas.width, state.player.x - canvas.width / 2));
  state.cam.y = Math.max(0, Math.min(WORLD.h - canvas.height, state.player.y - canvas.height / 2));
}

// Screenshot staging: ?shot=1 village start, 2 driving the north road,
// 3 the lighthouse at the end of the route.
const shot = new URLSearchParams(location.search).get("shot");
if (shot === "2") {
  state.questStep = 1;
  state.driving = true;
  state.car.x = 1500; state.car.y = 1420; state.car.angle = 0;
  state.player.x = 1500; state.player.y = 1420;
  state.coinCount = 3;
  state.coins.slice(0, 3).forEach((c) => (c.taken = true));
} else if (shot === "3") {
  state.questStep = 2;
  state.player.x = 2190; state.player.y = 470;
  state.car.x = 2260; state.car.y = 520; state.car.angle = -0.6;
  state.coinCount = 6;
  state.coins.slice(0, 6).forEach((c) => (c.taken = true));
} else if (shot === "1") {
  state.player.x = 455; state.player.y = 1435;
}
if (shot) {
  step(0);
  draw(ctx, state, 1200);
} else {
  let last = performance.now();
  const frame = (now) => {
    step(Math.min(0.05, (now - last) / 1000));
    last = now;
    draw(ctx, state, now);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
