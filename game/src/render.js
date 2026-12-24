// Drawing Ember Vale: terrain, roads, landmarks, the traveller, the car,
// the quest marker and route, the minimap and the HUD. Pixels only —
// all state lives in main.js.

import { WORLD, QUEST, LANDMARKS, ROADS, HOUSES, TREES } from "./world.js";

function house(ctx, x, y) {
  ctx.fillStyle = "#e8dcc0";
  ctx.fillRect(x - 26, y - 18, 52, 40);
  ctx.fillStyle = "#a34a32";
  ctx.beginPath();
  ctx.moveTo(x - 32, y - 16); ctx.lineTo(x, y - 44); ctx.lineTo(x + 32, y - 16);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#5a3a22";
  ctx.fillRect(x - 7, y + 2, 14, 20);
}

function tree(ctx, x, y, s) {
  ctx.fillStyle = "#5a3a22";
  ctx.fillRect(x - 3 * s, y, 6 * s, 14 * s);
  ctx.fillStyle = "#2e6b3e";
  ctx.beginPath(); ctx.arc(x, y - 14 * s, 20 * s, 0, 7); ctx.fill();
  ctx.fillStyle = "#3a8550";
  ctx.beginPath(); ctx.arc(x - 8 * s, y - 22 * s, 13 * s, 0, 7); ctx.fill();
}

function landmark(ctx, lm, t) {
  const { x, y } = lm;
  if (lm.kind === "mountain") {
    ctx.fillStyle = "#7d8590";
    ctx.beginPath();
    ctx.moveTo(x - 190, y + 130); ctx.lineTo(x, y - 190); ctx.lineTo(x + 190, y + 130);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#f4f6f8";
    ctx.beginPath();
    ctx.moveTo(x - 48, y - 118); ctx.lineTo(x, y - 190); ctx.lineTo(x + 48, y - 118);
    ctx.lineTo(x + 18, y - 132); ctx.lineTo(x, y - 108); ctx.lineTo(x - 20, y - 134);
    ctx.closePath(); ctx.fill();
  } else if (lm.kind === "lake") {
    ctx.fillStyle = "#4a90c4";
    ctx.beginPath(); ctx.ellipse(x, y, 300, 170, 0.2, 0, 7); ctx.fill();
    ctx.fillStyle = "#7db8dd";
    ctx.beginPath(); ctx.ellipse(x - 60, y - 40, 170, 80, 0.2, 0, 7); ctx.fill();
  } else if (lm.kind === "lighthouse") {
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i % 2 ? "#f2ede2" : "#c33f2e";
      ctx.fillRect(x - 26 + i * 2, y - 20 - i * 34, 52 - i * 4, 34);
    }
    ctx.fillStyle = "#2b2b33"; ctx.fillRect(x - 20, y - 208, 40, 22);
    const glow = 0.55 + 0.45 * Math.sin(t / 500);
    ctx.fillStyle = `rgba(255,214,110,${0.75 * glow})`;
    ctx.beginPath(); ctx.arc(x, y - 197, 15, 0, 7); ctx.fill();
    ctx.fillStyle = `rgba(255,214,110,${0.16 * glow})`;
    ctx.beginPath();
    ctx.moveTo(x, y - 197); ctx.lineTo(x - 430, y - 290); ctx.lineTo(x - 430, y - 110);
    ctx.closePath(); ctx.fill();
  } else if (lm.kind === "castle") {
    ctx.fillStyle = "#9aa0a8";
    ctx.fillRect(x - 95, y - 90, 190, 130);
    for (const dx of [-95, 55]) {
      ctx.fillRect(x + dx, y - 150, 40, 190);
      ctx.fillStyle = "#5b4a8a";
      ctx.beginPath();
      ctx.moveTo(x + dx - 6, y - 148); ctx.lineTo(x + dx + 20, y - 205); ctx.lineTo(x + dx + 46, y - 148);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#9aa0a8";
    }
    ctx.fillStyle = "#3a2e22";
    ctx.beginPath(); ctx.arc(x, y + 40, 26, Math.PI, 0); ctx.fillRect(x - 26, y + 40, 52, 4); ctx.fill();
    ctx.fillStyle = "#e8b13c";
    ctx.fillRect(x + 16, y - 200, 34, 18);
  } else if (lm.kind === "harbor") {
    ctx.fillStyle = "#4a90c4";
    ctx.beginPath(); ctx.ellipse(x + 130, y + 60, 260, 210, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "#8a6a45";
    ctx.fillRect(x - 60, y + 30, 230, 22);
    for (const bx of [x + 30, x + 120]) {
      ctx.fillStyle = "#7a4a2c";
      ctx.beginPath();
      ctx.moveTo(bx - 34, y + 78); ctx.lineTo(bx + 34, y + 78); ctx.lineTo(bx + 20, y + 98); ctx.lineTo(bx - 20, y + 98);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#4a3520"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(bx, y + 78); ctx.lineTo(bx, y + 8); ctx.stroke();
      ctx.fillStyle = "#f6f1e2";
      ctx.beginPath();
      ctx.moveTo(bx + 3, y + 12); ctx.lineTo(bx + 3, y + 72); ctx.lineTo(bx + 32, y + 72);
      ctx.closePath(); ctx.fill();
    }
  }
  ctx.font = "bold 25px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(20,34,24,0.75)";
  const labelY = lm.kind === "mountain" ? y + 168 : y + 86;
  ctx.fillText(lm.name, x + 2, labelY + 2);
  ctx.fillStyle = "#fdf6dd";
  ctx.fillText(lm.name, x, labelY);
}

export function draw(ctx, state, t) {
  const { cam, player, car, questStep, coins, waypoint } = state;
  const W = ctx.canvas.width, H = ctx.canvas.height;
  ctx.fillStyle = "#69a657";
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.translate(-cam.x, -cam.y);

  // meadow patches
  ctx.fillStyle = "#5d9c4c";
  for (let i = 0; i < 40; i++) {
    const px = (i * 613) % WORLD.w, py = (i * 389) % WORLD.h;
    ctx.beginPath(); ctx.ellipse(px, py, 190, 90, i, 0, 7); ctx.fill();
  }
  // sea edges east and south-east
  ctx.fillStyle = "#4a90c4";
  ctx.fillRect(2480, 0, WORLD.w - 2480, WORLD.h);

  // roads
  ctx.strokeStyle = "#c9b183";
  ctx.lineWidth = 34; ctx.lineJoin = "round"; ctx.lineCap = "round";
  for (const road of ROADS) {
    ctx.beginPath();
    road.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  }
  ctx.strokeStyle = "#a98f5f"; ctx.lineWidth = 3; ctx.setLineDash([16, 20]);
  for (const road of ROADS) {
    ctx.beginPath();
    road.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  }
  ctx.setLineDash([]);

  for (const lm of LANDMARKS) if (lm.kind !== "village" && lm.kind !== "forest") landmark(ctx, lm, t);
  for (const [x, y] of HOUSES) house(ctx, x, y);
  for (const [x, y, s] of TREES) tree(ctx, x, y, s);

  // coins
  for (const c of coins) {
    if (c.taken) continue;
    ctx.fillStyle = "#f2c33c";
    ctx.beginPath(); ctx.arc(c.x, c.y, 11, 0, 7); ctx.fill();
    ctx.fillStyle = "#c9961c";
    ctx.beginPath(); ctx.arc(c.x, c.y, 6, 0, 7); ctx.fill();
  }

  // quest route from the player to the current stop
  const stop = QUEST[questStep];
  if (stop) {
    ctx.strokeStyle = "rgba(255,214,110,0.9)";
    ctx.lineWidth = 5; ctx.setLineDash([4, 14]);
    ctx.beginPath(); ctx.moveTo(player.x, player.y); ctx.lineTo(stop.x, stop.y); ctx.stroke();
    ctx.setLineDash([]);
    const bob = Math.sin(t / 300) * 8;
    ctx.fillStyle = "#ffd66e";
    ctx.beginPath();
    ctx.moveTo(stop.x, stop.y - 78 + bob);
    ctx.lineTo(stop.x - 17, stop.y - 116 + bob);
    ctx.lineTo(stop.x + 17, stop.y - 116 + bob);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(255,214,110,0.8)"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(stop.x, stop.y, 52 + 8 * Math.sin(t / 300), 0, 7); ctx.stroke();
  }
  if (waypoint) {
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(waypoint.x, waypoint.y, 14, 0, 7); ctx.stroke();
  }

  // the car
  ctx.save();
  ctx.translate(car.x, car.y); ctx.rotate(car.angle);
  ctx.fillStyle = "#c33f2e";
  ctx.beginPath(); ctx.roundRect(-34, -17, 68, 34, 9); ctx.fill();
  ctx.fillStyle = "#8e2a1e";
  ctx.beginPath(); ctx.roundRect(-14, -14, 30, 28, 7); ctx.fill();
  ctx.fillStyle = "#bfe3f2";
  ctx.fillRect(2, -11, 11, 22);
  ctx.fillStyle = "#22222a";
  for (const [wx, wy] of [[-22, -18], [22, -18], [-22, 12], [22, 12]]) ctx.fillRect(wx, wy, 13, 7);
  ctx.restore();

  // the traveller (hidden while driving)
  if (!state.driving) {
    const p = player;
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.beginPath(); ctx.ellipse(p.x, p.y + 20, 15, 6, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "#31559c";
    ctx.beginPath(); ctx.roundRect(p.x - 11, p.y - 6, 22, 27, 8); ctx.fill();
    ctx.fillStyle = "#e8b98a";
    ctx.beginPath(); ctx.arc(p.x, p.y - 17, 11, 0, 7); ctx.fill();
    ctx.fillStyle = "#7a4a2c";
    ctx.beginPath(); ctx.arc(p.x, p.y - 21, 12, Math.PI, 0); ctx.fill();
    ctx.fillRect(p.x - 15, p.y - 22, 30, 5);
    if (questStep > 0) { // the parcel on the back
      ctx.fillStyle = "#c9a15f";
      ctx.fillRect(p.x - 19, p.y - 4, 11, 14);
    }
  }
  ctx.restore();

  drawHud(ctx, state, W, H);
  drawMinimap(ctx, state, W);
}

function drawHud(ctx, state, W, H) {
  const stop = QUEST[state.questStep];
  ctx.fillStyle = "rgba(18,30,22,0.82)";
  ctx.beginPath(); ctx.roundRect(18, 16, 560, 104, 14); ctx.fill();
  ctx.textAlign = "left";
  ctx.fillStyle = "#ffd66e";
  ctx.font = "bold 30px Georgia, serif";
  ctx.fillText("Ember Vale", 40, 56);
  ctx.fillStyle = "#fdf6dd";
  ctx.font = "21px Georgia, serif";
  if (stop) {
    const d = Math.round(Math.hypot(stop.x - state.player.x, stop.y - state.player.y) / 10);
    ctx.fillText(`Errand ${state.questStep + 1}/4 — ${stop.note}`, 40, 88);
    ctx.fillText(`${stop.name} · ${d} m`, 40, 112);
  } else {
    ctx.fillText(`Errand complete in ${state.finishTime}s — the ferry sails at dusk.`, 40, 92);
  }
  ctx.fillStyle = "rgba(18,30,22,0.82)";
  ctx.beginPath(); ctx.roundRect(18, H - 58, 760, 42, 12); ctx.fill();
  ctx.fillStyle = "#fdf6dd";
  ctx.font = "19px Georgia, serif";
  const nearCar = Math.hypot(state.car.x - state.player.x, state.car.y - state.player.y) < 70;
  ctx.fillText(
    state.driving
      ? "Driving — WASD / arrows to drive · E to get out · click sets a waypoint"
      : nearCar
        ? "WASD / arrows to walk · E to get in the car · click sets a waypoint"
        : "WASD / arrows to walk · follow the gold route · click sets a waypoint",
    38, H - 31,
  );
  ctx.textAlign = "right";
  ctx.font = "bold 24px Georgia, serif";
  ctx.fillStyle = "#ffd66e";
  ctx.fillText(`Coins ${state.coinCount}/10`, W - 300, 48);
}

function drawMinimap(ctx, state, W) {
  const mw = 262, mh = 192, mx = W - mw - 18, my = 16;
  const sx = mw / WORLD.w, sy = mh / WORLD.h;
  ctx.fillStyle = "rgba(18,30,22,0.85)";
  ctx.beginPath(); ctx.roundRect(mx - 8, my - 8, mw + 16, mh + 16, 14); ctx.fill();
  ctx.fillStyle = "#5d9c4c";
  ctx.fillRect(mx, my, mw, mh);
  ctx.fillStyle = "#4a90c4";
  ctx.fillRect(mx + 2480 * sx, my, mw - 2480 * sx, mh);
  ctx.strokeStyle = "#c9b183"; ctx.lineWidth = 3;
  for (const road of ROADS) {
    ctx.beginPath();
    road.forEach(([x, y], i) => (i ? ctx.lineTo(mx + x * sx, my + y * sy) : ctx.moveTo(mx + x * sx, my + y * sy)));
    ctx.stroke();
  }
  // the whole errand route
  ctx.strokeStyle = "#ffd66e"; ctx.lineWidth = 2.5; ctx.setLineDash([5, 5]);
  ctx.beginPath();
  QUEST.forEach((q, i) => (i ? ctx.lineTo(mx + q.x * sx, my + q.y * sy) : ctx.moveTo(mx + q.x * sx, my + q.y * sy)));
  ctx.stroke(); ctx.setLineDash([]);
  for (const lm of LANDMARKS) {
    ctx.fillStyle = "#fdf6dd";
    ctx.beginPath(); ctx.arc(mx + lm.x * sx, my + lm.y * sy, 3.5, 0, 7); ctx.fill();
  }
  const stop = QUEST[state.questStep];
  if (stop) {
    ctx.fillStyle = "#ffd66e";
    ctx.beginPath(); ctx.arc(mx + stop.x * sx, my + stop.y * sy, 6, 0, 7); ctx.fill();
  }
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#c33f2e"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(mx + state.player.x * sx, my + state.player.y * sy, 6, 0, 7);
  ctx.fill(); ctx.stroke();
  ctx.textAlign = "left";
  ctx.fillStyle = "#fdf6dd";
  ctx.font = "bold 15px Georgia, serif";
  ctx.fillText("EMBER VALE", mx + 4, my + 20);
}
