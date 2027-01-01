/**
 * The live fight in the Chess Boxing section, ported from chessbox.ing. The
 * floppy boxers are the game's own puppets: points joined by bones and pulled
 * towards a stance. Visitors can throw punches. It is loaded only once the
 * section is near, and a still picture stands in until then.
 *
 * Part of Chess Boxing, so not covered by this repository's MIT licence. See
 * src/assets/chess-boxing/NOTICE.md.
 */
type Point = [number, number];
type Region = 'head' | 'body';
type Swing = 'jab' | 'hook' | 'uppercut';
type Look = {
  color: string;
  streak: string;
  skin: string;
  shade: string;
  top: string;
  /** The Viking: flaming trunks and two spare octopus arms. */
  viking?: boolean;
  /** The column of the face sheet that shows them out cold. */
  out?: number;
};

const INK = '#231b2e';
const CREAM = '#fff1d6';
const MUSTARD = '#f4b41a';
const RED = '#e5383b';

// The joints of a boxer, as indexes into `at`, `old` and STANCE.
const HEAD = 0;
const NECK = 1;
const HIP = 2;
const ELBOW_L = 3;
const ELBOW_R = 4;
const GLOVE_L = 5;
const GLOVE_R = 6;
const KNEE_L = 7;
const KNEE_R = 8;
const FOOT_L = 9;
const FOOT_R = 10;
const LEFT = [ELBOW_L, GLOVE_L, KNEE_L, FOOT_L];
const STANCE: Point[] = [
  [8, -262],
  [0, -208],
  [-8, -118],
  [44, -168],
  [22, -160],
  [84, -222],
  [56, -204],
  [24, -62],
  [-32, -60],
  [34, -8],
  [-44, -8],
];
/** Two joints and the length of the bone between them. */
const BONES: [number, number, number][] = [
  [HEAD, NECK, 52],
  [NECK, HIP, 92],
  [NECK, ELBOW_L, 60],
  [NECK, ELBOW_R, 60],
  [ELBOW_L, GLOVE_L, 66],
  [ELBOW_R, GLOVE_R, 66],
  [HIP, KNEE_L, 62],
  [HIP, KNEE_R, 62],
  [KNEE_L, FOOT_L, 60],
  [KNEE_R, FOOT_R, 60],
];

/** Seconds from the start of a swing to its landing, and of one step. */
const LEAD = 0.18;
const STEP = 1 / 60;
/** The canvas in the game's units, and where its corner is from the boxers'
    point of view. */
const WIDE = 700;
const HIGH = 520;
const ACROSS = 60;
const DOWN = 470;

const WORDS = ['POW!', 'BONK!', 'CHECK!', 'WALLOP!', 'SPLAT!', 'MATE!'];
const SAYS = [
  'Off my lawn!',
  'Mind the crown!',
  'Guards! GUARDS!',
  'That’s treason!',
  'I’m telling my queen!',
  'You shall not pass!',
];

const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const toward = (x: number, to: number, by: number) =>
  x < to ? Math.min(to, x + by) : Math.max(to, x - by);
const any = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)];

class Boxer {
  foe!: Boxer;
  hits = 0;
  downed = false;
  fell = 0;
  cheering = false;
  /** How far they have turned to face the crowd, from 0 to 1. */
  front = 0;
  struck = 0;
  /** How much of their own strength holds them up. */
  tone = 1;
  /** Seconds into a swing, or -1. */
  swinging = -1;
  arm = GLOVE_L;
  aim = HEAD;
  kind: Swing = 'jab';
  over: Point = [0, 0];
  trail: Point[] = [];
  at: Point[];
  old: Point[];

  constructor(
    readonly look: Look,
    readonly face: HTMLImageElement,
    readonly home: number,
    readonly facing: 1 | -1,
    public time: number
  ) {
    this.at = STANCE.map(([x, y]) => [home + x * facing, y]);
    this.old = this.at.map(([x, y]) => [x, y]);
  }

  /** How battered the face is, which picks its column of the sheet. */
  get level() {
    return this.hits >= 5 ? 2 : this.hits >= 2 ? 1 : 0;
  }

  swing(kind: Swing, region: Region) {
    this.kind = kind;
    this.arm = kind === 'jab' || this.arm === GLOVE_R ? GLOVE_L : GLOVE_R;
    this.aim = region === 'head' ? HEAD : HIP;
    this.over = [10 * this.facing, region === 'body' ? -25 : 0];
    this.swinging = 0;
  }

  shove(region: Region, force: number, up: number) {
    const push = (i: number, by: number) => {
      this.old[i][0] += this.facing * force * by;
      this.old[i][1] += up * by;
    };
    this.struck = 0.28;
    if (region === 'head') {
      push(HEAD, 1);
      push(NECK, 0.45);
    } else {
      push(HIP, 0.9);
      push(NECK, 0.25);
    }
  }

  /** Where a joint wants to be. */
  goal(i: number, lunge: number, sway: Point): Point {
    if (this.cheering && !this.downed) {
      const side = (LEFT.includes(i) ? 1 : -1) * this.facing;
      const pump = Math.sin(this.time * 9) * 9;
      const x = this.home;
      if (i === HEAD) return [x + Math.sin(this.time * 4.5) * 6, -262];
      if (i === NECK) return [x, -208];
      if (i === HIP) return [x, -118];
      if (i <= ELBOW_R) return [x + side * 62, -226 + pump / 2];
      if (i <= GLOVE_R) return [x + side * 92, -292 + pump];
      return i <= KNEE_R ? [x + side * 27, -62] : [x + side * 38, -8];
    }
    const to: Point = [
      this.home + (STANCE[i][0] + lunge) * this.facing,
      STANCE[i][1],
    ];
    if (i <= GLOVE_R) {
      const more = i === HEAD ? 1.6 : 1;
      to[0] += sway[0] * more + Math.sin(this.time * 3.3 + i * 2) * 7;
      to[1] += sway[1] * more + Math.cos(this.time * 4.1 + i) * 7;
    }
    return to;
  }

  lying(i: number): Point {
    const hip = this.at[HIP][0];
    const way = Math.sign(this.at[HEAD][0] - hip) || -this.facing;
    if (i === HEAD) return [hip + way * 144, -40];
    if (i === NECK) return [hip + way * 92, -24];
    if (i === HIP) return [hip, -24];
    return i <= KNEE_R ? [hip - way * 62, -14] : [hip - way * 122, -8];
  }

  step(dt: number) {
    this.time += dt;
    this.struck -= dt;
    this.fell += dt;
    this.tone = toward(
      this.tone,
      this.downed ? 0 : 1,
      dt * (this.downed ? 9 : 1.4)
    );
    this.front = toward(
      this.front,
      this.cheering && !this.downed ? 1 : 0,
      dt * 4
    );
    const tired = clamp(this.hits * 0.08, 0, 1);
    let lunge = 0;
    if (this.swinging >= 0) {
      this.swinging += dt;
      lunge = 62 * Math.sin(clamp(this.swinging / 0.38, 0, 1) * Math.PI);
      if (this.swinging > 0.38) this.swinging = -1;
    }
    const sway: Point = [
      Math.sin(this.time * 2.1) * (9 + 22 * tired),
      Math.abs(Math.sin(this.time * 5)) * -9,
    ];
    this.at.forEach((p, i) => {
      const drag = this.downed ? 0.93 : 0.86;
      const was = this.old[i];
      const vx = (p[0] - was[0]) * drag;
      const vy = (p[1] - was[1]) * drag + 0.75;
      this.old[i] = [p[0], p[1]];
      p[0] += vx;
      p[1] += vy;
      let to = this.goal(i, lunge, sway);
      let stiff = i <= GLOVE_R ? mix(0.13, 0.075, tired) : 0.22;
      if (this.cheering && !this.downed && i >= ELBOW_L && i <= GLOVE_R) {
        stiff = 0.45;
      }
      if (this.swinging >= 0 && i === this.arm) {
        if (this.swinging < 0.09) {
          // Winding up.
          to[0] -= 60 * this.facing;
          to[1] += this.kind === 'uppercut' ? 30 : -20;
          stiff = 0.3;
        } else if (this.swinging < 0.26) {
          const aim = this.foe.at[this.aim];
          to = [aim[0] + this.over[0], aim[1] + this.over[1]];
          stiff = 0.5;
        }
      }
      p[0] += (to[0] - p[0]) * stiff * this.tone;
      p[1] += (to[1] - p[1]) * stiff * this.tone;
      if (this.downed && this.fell > 0.2 && (i <= HIP || i >= KNEE_L)) {
        to = this.lying(i);
        p[0] += (to[0] - p[0]) * 0.1;
        p[1] += (to[1] - p[1]) * 0.1;
      }
    });
    for (let pass = 0; pass < 6; pass++) {
      for (const [a, b, long] of BONES) {
        const p = this.at[a];
        const q = this.at[b];
        const x = q[0] - p[0];
        const y = q[1] - p[1];
        const gap = Math.hypot(x, y);
        if (gap < 0.01) continue;
        const fix = (gap - long) / gap / 2;
        p[0] += x * fix;
        p[1] += y * fix;
        q[0] -= x * fix;
        q[1] -= y * fix;
      }
      this.at.forEach((p, i) => {
        const floor = i === HEAD ? -40 : i <= HIP ? -24 : -8;
        if (p[1] > floor) {
          p[1] = floor;
          this.old[i][0] = mix(this.old[i][0], p[0], 0.35);
        }
        p[0] = clamp(p[0], 100, 690);
      });
    }
    if (this.swinging >= 0) {
      const glove = this.at[this.arm];
      this.trail.push([glove[0], glove[1]]);
    }
    if (this.trail.length > 7 || (this.swinging < 0 && this.trail.length)) {
      this.trail.shift();
    }
  }
}

// Vector helpers for the drawing.
const go = (p: Point, ...moves: [Point, number][]): Point =>
  moves.reduce<Point>((q, [d, by]) => [q[0] + d[0] * by, q[1] + d[1] * by], p);
const way = (from: Point, to: Point): Point => {
  const x = to[0] - from[0];
  const y = to[1] - from[1];
  const n = Math.hypot(x, y) || 1;
  return [x / n, y / n];
};
const beside = (d: Point): Point => [d[1], -d[0]];
const between = (p: Point, q: Point, t: number): Point => [
  mix(p[0], q[0], t),
  mix(p[1], q[1], t),
];

/** Draws a boxer. Everything is an ink shape with a slightly smaller coloured
    one on top, like the game's. */
function painter(c: CanvasRenderingContext2D) {
  const disc = (at: Point, r: number, color: string) => {
    c.fillStyle = color;
    c.beginPath();
    c.arc(at[0], at[1], r, 0, 7);
    c.fill();
  };
  const shape = (points: Point[], color: string) => {
    c.fillStyle = color;
    c.beginPath();
    for (const p of points) c.lineTo(p[0], p[1]);
    c.closePath();
    c.fill();
  };
  const line = (
    path: Point[],
    width: number,
    color: string,
    cap: CanvasLineCap = 'butt'
  ) => {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineCap = cap;
    c.lineJoin = 'round';
    c.beginPath();
    for (const p of path) c.lineTo(p[0], p[1]);
    c.stroke();
  };
  const limb = (path: Point[], width: number, color: string) => {
    line(path, width + 10, INK, 'round');
    line(path, width, color, 'round');
  };

  function arm(b: Boxer, elbow: number, glove: number, skin: string) {
    const side = elbow === ELBOW_L ? 1 : -1;
    const from = go(b.at[NECK], [[25 * b.front * b.facing * side, 14], 1]);
    const at = b.at[glove];
    limb([from, b.at[elbow], at], 24, skin);
    disc(at, 35, INK);
    disc(at, 30, b.look.color);
    disc([at[0] - 8, at[1] - 10], 8.4, '#fff6');
  }

  function trunks(b: Boxer) {
    const { color, viking } = b.look;
    const hip = b.at[HIP];
    const spine = way(hip, b.at[NECK]);
    const across = beside(spine);
    const waist = go(hip, [spine, 30]);
    const legs = [b.at[KNEE_R], b.at[KNEE_L]].map((knee) => ({
      down: way(hip, knee),
      long: Math.hypot(knee[0] - hip[0], knee[1] - hip[1]),
    }));
    for (const [grow, fill] of [
      [5, INK],
      [0, color],
    ] as const) {
      for (const { down, long } of legs) {
        const side = beside(down);
        const top = go(hip, [down, -8 - grow]);
        const hem = go(hip, [down, long * 0.8 + grow]);
        shape(
          [
            go(top, [side, 25 + grow]),
            go(hem, [side, 31 + grow]),
            go(hem, [side, -31 - grow]),
            go(top, [side, -25 - grow]),
          ],
          fill
        );
      }
      disc(hip, 39 + grow, fill);
      shape(
        [
          go(waist, [across, 37 + grow]),
          go(hip, [across, 39 + grow]),
          go(hip, [across, -39 - grow]),
          go(waist, [across, -37 - grow]),
        ],
        fill
      );
    }
    if (viking) {
      legs.forEach(({ down, long }, k) => {
        const side = beside(down);
        const on = (x: number, y: number) =>
          go(hip, [side, x], [down, y * long * 0.8]);
        for (let i = 0; i < 4; i++) {
          for (const inner of [0, 1]) {
            const x = -21 + i * 14;
            const w = 9 - inner * 4;
            const lick = 0.12 * Math.sin(b.time * 8 + i * 2 + k);
            shape(
              [
                on(x - w, 0.9),
                on(x + w, 0.9),
                on(x, 0.3 + inner * 0.25 - lick),
              ],
              inner ? '#fff3b0' : MUSTARD
            );
          }
        }
      });
    }
    for (const { down, long } of legs) {
      const hem = go(hip, [down, long * 0.74]);
      const side = beside(down);
      line([go(hem, [side, -29]), go(hem, [side, 29])], 6, CREAM);
    }
    line([go(waist, [across, -42]), go(waist, [across, 42])], 25, INK);
    line([go(waist, [across, -37]), go(waist, [across, 37])], 15, CREAM);
  }

  function octopus(b: Boxer) {
    const neck = b.at[NECK];
    const f = b.facing;
    for (const i of [0, 1]) {
      let bend: Point = [
        neck[0] - f * (50 + i * 8),
        neck[1] + 10 + i * 46 + Math.sin(b.time * 6 + i * 2) * 14,
      ];
      let tip: Point = [
        bend[0] - f * 26,
        bend[1] - 46 + Math.cos(b.time * 7 + i) * 16,
      ];
      const late = b.swinging - i * 0.06;
      if (late > 0.05) {
        const out = Math.sin(clamp((late - 0.05) / 0.24, 0, 1) * Math.PI);
        const aim = b.foe.at[b.aim];
        tip = between(tip, [aim[0] - f * 24, aim[1] - 34 + i * 74], out);
        const half = between(neck, tip, 0.5);
        bend = between(bend, [half[0], half[1] + 34 * (i * 2 - 1)], out);
      }
      limb([[neck[0], neck[1] + 30 + i * 22], bend, tip], 17, '#8e5bd0');
      disc(tip, 24, INK);
      disc(tip, 19, b.look.color);
    }
  }

  function head(b: Boxer) {
    const at = b.at[HEAD];
    const r = 46;
    const hit = b.struck > 0 && !b.downed;
    const column = b.downed && b.look.out ? b.look.out : b.level;
    const big = (320 * r) / 100;
    c.drawImage(
      b.face,
      column * 320,
      hit ? 320 : 0,
      320,
      320,
      at[0] - big / 2,
      at[1] - (190 * r) / 100,
      big,
      big
    );
    if (hit || b.downed) return;
    for (const i of [0, 1]) {
      // A swollen eye is part of the face.
      if (b.level > i) continue;
      const eye: Point = [
        at[0] + (i ? -0.16 : 0.5) * b.facing * r,
        at[1] - 0.12 * r,
      ];
      const turn = b.time * (i ? -2 : 3);
      disc(eye, r * 0.23, '#fff');
      disc(
        [
          eye[0] + Math.cos(turn) * r * 0.09,
          eye[1] + Math.sin(turn) * r * 0.09,
        ],
        r * 0.1,
        INK
      );
    }
  }

  function boxer(b: Boxer) {
    const { at } = b;
    const { skin, shade, top, viking, streak } = b.look;
    const turned = b.front > 0.5;
    if (viking) octopus(b);
    b.trail.forEach((p, i) => {
      const fresh = (i + 1) / b.trail.length;
      c.globalAlpha = 0.34 * fresh;
      disc(p, 30 * (0.45 + 0.5 * fresh), streak);
    });
    c.globalAlpha = 1;
    arm(b, ELBOW_R, GLOVE_R, turned ? skin : shade);
    if (turned) arm(b, ELBOW_L, GLOVE_L, skin);
    for (const [knee, foot] of [
      [KNEE_R, FOOT_R],
      [KNEE_L, FOOT_L],
    ]) {
      limb([at[HIP], at[knee], at[foot]], 27, skin);
      const toe = turned && foot === FOOT_R ? -b.facing : b.facing;
      limb([at[foot], [at[foot][0] + 12 * toe, at[foot][1]]], 26, '#4f4958');
    }
    limb([between(at[NECK], at[HIP], 0.12), at[HIP]], 66, skin);
    const spine = way(at[HIP], at[NECK]);
    const across = beside(spine);
    const on = (p: Point, up: number, x: number) =>
      go(p, [spine, up], [across, x]);
    for (const x of [-21, 21]) {
      line([on(at[NECK], 12, x), on(at[NECK], -20, x)], 13, top);
    }
    shape(
      [
        on(at[NECK], -14, 33),
        on(at[HIP], 20, 33),
        on(at[HIP], 20, -33),
        on(at[NECK], -14, -33),
      ],
      top
    );
    line([on(at[NECK], -14, -33), on(at[NECK], -14, 33)], 5, INK);
    line([on(at[NECK], -48, -33), on(at[NECK], -48, 33)], 8, CREAM);
    trunks(b);
    if (!viking) {
      // The king's sash.
      const rope = [on(at[NECK], 0, 33), on(at[HIP], 34, -33)];
      line(rope, 21, INK);
      line(rope, 13, '#d9b27c');
    }
    head(b);
    if (!turned) arm(b, ELBOW_L, GLOVE_L, skin);
  }

  return { shape, boxer };
}

const ME: Look = {
  color: RED,
  streak: '#ee7d7f',
  skin: '#f0bd92',
  shade: '#d3a680',
  top: RED,
  viking: true,
};
const KING: Look = {
  color: '#d6478a',
  streak: '#e488b3',
  skin: '#f3d3bd',
  shade: '#d6baa6',
  top: '#8d99ae',
  out: 3,
};

export type Fight = {
  /** Throws the visitor's punch. */
  punch: () => void;
  /** Runs or freezes the fight. */
  run: (on: boolean) => void;
  stop: () => void;
};

/** Starts the fight on a canvas, frozen at the punch in the still picture. */
export function startFight({
  canvas,
  faces,
  say,
  thump,
}: {
  canvas: HTMLCanvasElement;
  /** The face sheets of the Viking and the king. */
  faces: [HTMLImageElement, HTMLImageElement];
  /** Puts words in the king's speech bubble, or clears it. `theirs` is an
      answer to the visitor's own punch. */
  say: (words: string, theirs?: boolean) => void;
  /** Called as a punch lands. `hard` is a knockout. */
  thump: (hard: boolean) => void;
}): Fight | null {
  const c = canvas.getContext('2d');
  if (!c) return null;
  const paint = painter(c);

  const me = new Boxer(ME, faces[0], 230, 1, 1);
  const king = new Boxer(KING, faces[1], 490, -1, 2);
  me.foe = king;
  king.foe = me;

  let hitter = me;
  let region: Region = 'head';
  let now = 0;
  /** When the swing lands, the next one starts, and the loser gets up. */
  let lands = -1;
  let next = 0.9;
  let rises = -1;
  let queued = false;
  let theirs = false;
  let word = { text: '', at: [0, 0] as Point, age: 9 };
  let flash = { at: [0, 0] as Point, age: 9, turn: 0 };

  // Up to the moment in the still picture, so nothing jumps when they swap.
  const warm = (steps: number, each?: (i: number) => void) => {
    for (let i = 0; i < steps; i++) {
      each?.(i);
      me.step(STEP);
      king.step(STEP);
    }
  };
  warm(30);
  me.swing('jab', 'head');
  warm(16, (i) => {
    if (i === 12) king.shove('head', 40, 8);
  });
  const neck = king.at[NECK];
  for (const [i, x, y] of [
    [ELBOW_L, 34, 40],
    [GLOVE_L, 82, 74],
    [ELBOW_R, 50, 8],
    [GLOVE_R, 106, -22],
  ]) {
    king.at[i] = [neck[0] + x, neck[1] + y];
    king.old[i] = [neck[0] + x, neck[1] + y];
  }
  king.hits = 1;
  flash = {
    at: [me.at[GLOVE_L][0] + 8, me.at[GLOVE_L][1]],
    age: 0,
    turn: 0.2,
  };

  function land() {
    const hurt = hitter.foe;
    const last = ++hurt.hits >= 8;
    if (last) {
      hurt.downed = true;
      hurt.fell = 0;
    }
    hurt.shove(region, last ? 58 : 34, last ? 34 : 12);
    const glove = hitter.at[hitter.arm];
    flash = {
      at: [glove[0] + 8 * hitter.facing, glove[1]],
      age: 0,
      turn: Math.random() * 6,
    };
    word = {
      text: last ? 'KO!' : any(WORDS),
      at: [hurt === king ? 296 : 215, -375],
      age: 0,
    };
    if (theirs) say(last ? 'Castle: vacant.' : any(SAYS), true);
    else if (last) say(hurt === me ? 'Castle wins!' : '');
    if (last) {
      hitter.cheering = true;
      hitter.old[GLOVE_L][1] += 26;
      hitter.old[GLOVE_R][1] += 26;
      rises = now + 2.6;
      queued = false;
    }
    thump(last);
  }

  function tick() {
    now += STEP;
    word.age += STEP;
    flash.age += STEP;
    if (rises >= 0) {
      if (now >= rises) {
        rises = -1;
        next = now + 1.4;
        for (const b of [me, king]) {
          b.hits = 0;
          b.downed = false;
          b.cheering = false;
        }
        say('Is that all?');
      }
    } else if (lands >= 0) {
      if (now >= lands) {
        lands = -1;
        land();
      }
    } else if (queued || now >= next) {
      theirs = queued;
      queued = false;
      hitter = theirs || Math.random() < 0.6 ? me : king;
      region = Math.random() < 0.75 ? 'head' : 'body';
      hitter.swing(any<Swing>(['jab', 'hook', 'uppercut']), region);
      lands = now + LEAD;
      next = now + 0.9 + Math.random() * 1.1;
    }
    me.step(STEP);
    king.step(STEP);
  }

  function draw() {
    if (!c) return;
    const unit = canvas.width / WIDE;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.setTransform(unit, 0, 0, unit, -ACROSS * unit, DOWN * unit);
    for (const b of [me, king]) {
      c.fillStyle = '#0003';
      c.beginPath();
      c.ellipse(b.at[HIP][0], 3, 85, 17, 0, 0, 7);
      c.fill();
    }
    paint.boxer(hitter.foe);
    if (flash.age < 0.3) {
      const fade = flash.age > 0.2 ? (0.3 - flash.age) * 10 : 1;
      for (const [r, color] of [
        [84, INK],
        [72, MUSTARD],
        [39, CREAM],
      ] as const) {
        paint.shape(
          Array.from({ length: 18 }, (_, k): Point => {
            const a = flash.turn + (Math.PI * k) / 9;
            const far = r * (k % 2 ? 0.55 : 1) * fade;
            return [
              flash.at[0] + Math.cos(a) * far,
              flash.at[1] + Math.sin(a) * far,
            ];
          }),
          color
        );
      }
    }
    paint.boxer(hitter);
    if (word.age < 0.7) {
      const pop = 1 + 0.5 * Math.max(0, 1 - word.age * 8);
      const big = (word.text === 'KO!' ? 96 : 58) * (cropped > 0 ? 0.8 : 1);
      c.save();
      c.font = `900 ${big}px "Noto Sans Variable", sans-serif`;
      // On a phone the word stays on the screen and under the speech bubble.
      const half = c.measureText(word.text).width / 2 + 24;
      const x = Math.max(word.at[0], ACROSS + cropped + half);
      const y = word.at[1] + (cropped > 0 ? 28 : 0);
      c.translate(x, y - word.age * (cropped > 0 ? 20 : 40));
      c.rotate(word.at[0] > 250 ? 0.12 : -0.12);
      c.scale(pop, pop);
      c.globalAlpha = Math.min(1, (0.7 - word.age) * 5);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.lineJoin = 'round';
      c.lineWidth = 20;
      c.strokeStyle = INK;
      c.fillStyle = MUSTARD;
      c.strokeText(word.text, 0, 0);
      c.fillText(word.text, 0, 0);
      c.restore();
    }
  }

  /** How much of the canvas is off the left of the screen, in its units. */
  let cropped = 0;

  function size() {
    const left = canvas.getBoundingClientRect().left;
    cropped = (Math.max(0, -left) * WIDE) / (canvas.clientWidth || WIDE);
    const width = Math.round(
      canvas.clientWidth * Math.min(2, window.devicePixelRatio)
    );
    if (width && canvas.width !== width) {
      canvas.width = width;
      canvas.height = Math.round((width * HIGH) / WIDE);
    }
    draw();
  }

  let handle = 0;
  let last = 0;
  let owed = 0;
  function frame(time: number) {
    owed = Math.min(owed + (time - last) / 1000, 0.1);
    last = time;
    for (; owed >= STEP; owed -= STEP) tick();
    draw();
    handle = requestAnimationFrame(frame);
  }

  const resized = new ResizeObserver(size);
  resized.observe(canvas);
  size();

  const run = (on: boolean) => {
    if (on === handle > 0) return;
    if (on) {
      last = performance.now();
      handle = requestAnimationFrame(frame);
    } else {
      cancelAnimationFrame(handle);
      handle = 0;
    }
  };

  return {
    punch() {
      if (rises < 0) queued = true;
    },
    run,
    stop() {
      run(false);
      resized.disconnect();
    },
  };
}
