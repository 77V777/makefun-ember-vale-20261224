// Ember Vale: the world itself — size, landmarks, roads, quest route, coins.
// Everything is plain data; main.js moves the player through it and
// render.js draws it. Coordinates are world pixels, origin top-left.

export const WORLD = { w: 2600, h: 1900 };

// The errand: carry the parcel through every stop, in order.
export const QUEST = [
  { name: "Millbrook Village", x: 420, y: 1420, note: "Pick up the parcel at the mill" },
  { name: "Ember Lighthouse", x: 2280, y: 360, note: "Deliver the lamp oil to the keeper" },
  { name: "Castle Thornwick", x: 1350, y: 300, note: "Bring the keeper's reply to the castle" },
  { name: "Harbor of Gulls", x: 2380, y: 1580, note: "Catch the evening ferry home" },
];

export const LANDMARKS = [
  { kind: "village", name: "Millbrook", x: 420, y: 1420 },
  { kind: "lighthouse", name: "Ember Lighthouse", x: 2280, y: 360 },
  { kind: "castle", name: "Castle Thornwick", x: 1350, y: 300 },
  { kind: "harbor", name: "Harbor of Gulls", x: 2380, y: 1580 },
  { kind: "mountain", name: "Mount Cinder", x: 700, y: 420 },
  { kind: "forest", name: "Whisperwood", x: 950, y: 1050 },
  { kind: "lake", name: "Mirror Lake", x: 1750, y: 1150 },
];

// Roads connect the stops; the car is fastest on them.
export const ROADS = [
  [[420, 1420], [900, 1380], [1500, 1420], [2050, 1500], [2380, 1580]],
  [[420, 1420], [620, 1050], [900, 760], [1350, 300]],
  [[1350, 300], [1850, 320], [2280, 360]],
  [[2280, 360], [2400, 900], [2380, 1580]],
  [[900, 760], [1500, 1420]],
];

export const HOUSES = [
  [330, 1330], [500, 1340], [360, 1520], [520, 1510], [440, 1240],
  [1280, 420], [1440, 430], [2300, 1480], [2220, 1660], [2460, 1460],
];

export const TREES = [];
{
  let seed = 1234567;
  const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = 0; i < 260; i++) {
    const x = 60 + rnd() * (WORLD.w - 120);
    const y = 60 + rnd() * (WORLD.h - 120);
    const inForest = Math.hypot(x - 950, y - 1050) < 430;
    if (inForest || rnd() < 0.25) TREES.push([x, y, 0.8 + rnd() * 0.7]);
  }
}

export const COINS = [
  [700, 1390], [1100, 1400], [1750, 1450], [700, 950], [1050, 560],
  [1600, 310], [2050, 340], [2360, 700], [2390, 1200], [1200, 1050],
];

export const CAR_START = { x: 560, y: 1445 };
