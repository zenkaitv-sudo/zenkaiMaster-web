// vault ghost game engine with 100 campaign stages, endless vault, gadgets, skins, terminals, drones, music, and haptics

const WORLD_W = 420;
const WORLD_H = 820;
const ARENA_BOT = 702;
const PAD_TOP = 714;
const PAD_BOT = 806;
const STEER_PAD_RECT = { x: 18, y: PAD_TOP + 6, w: 184, h: PAD_BOT - PAD_TOP - 12 };
const STUN_BTN_CIRCLE = { x: 240, y: (PAD_TOP + PAD_BOT) * 0.5, r: 28 };
const PING_BTN_CIRCLE = { x: 306, y: (PAD_TOP + PAD_BOT) * 0.5, r: 28 };
const SMOKE_BTN_CIRCLE = { x: 372, y: (PAD_TOP + PAD_BOT) * 0.5, r: 28 };
const WALL_PAD = 18;
const TOP_SAFE = 78;
const STORAGE_KEY = "vault_ghost_save_v1";

const SKINS = [
    {
        id: "rogue",
        name: "Shadow Rogue",
        desc: "Classic midnight cloak and cyan goggles",
        starsRequired: 0,
        cloak: "#1e293b",
        cloakHighlight: "#334155",
        hood: "#293850",
        scarfA: "#14b8a6",
        scarfB: "#2dd4bf",
        collar: "#0d9488",
        goggles: "#67e8f9",
        glow: "#22d3ee",
        trail: "rgba(45, 212, 191, 0.55)"
    },
    {
        id: "crimson",
        name: "Crimson Phantom",
        desc: "Obsidian armor wrap with blood red scarf",
        starsRequired: 15,
        cloak: "#27141c",
        cloakHighlight: "#4c1d2b",
        hood: "#361823",
        scarfA: "#e11d48",
        scarfB: "#fb7185",
        collar: "#be123c",
        goggles: "#fda4af",
        glow: "#f43f5e",
        trail: "rgba(251, 113, 133, 0.6)"
    },
    {
        id: "solar",
        name: "Solar Viper",
        desc: "Charcoal stealth suit with gilded visor",
        starsRequired: 50,
        cloak: "#242014",
        cloakHighlight: "#473b1a",
        hood: "#332c19",
        scarfA: "#d97706",
        scarfB: "#fbbf24",
        collar: "#b45309",
        goggles: "#fef08a",
        glow: "#facc15",
        trail: "rgba(250, 204, 21, 0.6)"
    },
    {
        id: "neon",
        name: "Neon Ghost",
        desc: "Cyber violet weave with plasma lenses",
        starsRequired: 100,
        cloak: "#1f1635",
        cloakHighlight: "#3b2466",
        hood: "#2c1d4c",
        scarfA: "#9333ea",
        scarfB: "#e879f9",
        collar: "#7e22ce",
        goggles: "#f0abfc",
        glow: "#d946ef",
        trail: "rgba(217, 70, 239, 0.6)"
    },
    {
        id: "apex",
        name: "Apex Cyber",
        desc: "Titanium covert chassis with arctic glow",
        starsRequired: 180,
        cloak: "#334155",
        cloakHighlight: "#64748b",
        hood: "#475569",
        scarfA: "#0284c7",
        scarfB: "#7dd3fc",
        collar: "#0369a1",
        goggles: "#ffffff",
        glow: "#38bdf8",
        trail: "rgba(125, 211, 252, 0.7)"
    }
];

const UPGRADES = [
    {
        id: "smoke",
        name: "Smoke Pouches",
        desc: "Carry extra smoke bombs on every mission",
        maxLevel: 2,
        costs: [60, 140],
        badges: ["2 -> 3 BOMBS", "3 -> 4 BOMBS"]
    },
    {
        id: "ping",
        name: "Sonic Repeater",
        desc: "Faster decoy ping tactical recharge",
        maxLevel: 2,
        costs: [50, 120],
        badges: ["5.5S -> 4.0S", "4.0S -> 2.8S"]
    },
    {
        id: "cloak",
        name: "Stealth Battery",
        desc: "Longer phantom cloak and emp support duration",
        maxLevel: 2,
        costs: [75, 160],
        badges: ["+2.0S DURATION", "+4.0S DURATION"]
    },
    {
        id: "stun",
        name: "Shock Glove",
        desc: "Extended knockout time on silent back-stuns",
        maxLevel: 2,
        costs: [65, 150],
        badges: ["6.0S -> 8.0S KO", "8.0S -> 10.5S KO"]
    }
];

const TIER_THEMES = {
    easy: {
        label: "EASY",
        floorA: "#101829",
        floorB: "#0d1423",
        wallTop: "#334155",
        wallBot: "#1e293b",
        accent: "#38bdf8",
        sconce: "rgba(56, 189, 248, 0.55)"
    },
    moderate: {
        label: "MOD",
        floorA: "#0e1d26",
        floorB: "#0a161f",
        wallTop: "#2b4252",
        wallBot: "#182834",
        accent: "#2dd4bf",
        sconce: "rgba(45, 212, 191, 0.55)"
    },
    hard: {
        label: "HARD",
        floorA: "#1b1422",
        floorB: "#140e1a",
        wallTop: "#44324c",
        wallBot: "#291c30",
        accent: "#fb923c",
        sconce: "rgba(251, 146, 60, 0.6)"
    },
    veryhard: {
        label: "V.HARD",
        floorA: "#220f1a",
        floorB: "#180a13",
        wallTop: "#522536",
        wallBot: "#331421",
        accent: "#f43f5e",
        sconce: "rgba(244, 63, 94, 0.72)"
    },
    endless: {
        label: "ENDLESS",
        floorA: "#151126",
        floorB: "#0f0b1d",
        wallTop: "#3d2f63",
        wallBot: "#241b40",
        accent: "#c084fc",
        sconce: "rgba(192, 132, 252, 0.68)"
    },
    daily: {
        label: "DAILY",
        floorA: "#1c1917",
        floorB: "#14110f",
        wallTop: "#574826",
        wallBot: "#362b15",
        accent: "#facc15",
        sconce: "rgba(250, 204, 21, 0.65)"
    }
};

// returns today local date key and numeric seed for the daily vault heist
function getDailyInfo() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const key = y + m + d;
    return {
        key: key,
        seed: parseInt(key, 10) || 20260101,
        label: y + "-" + m + "-" + d
    };
}

const STAGE_PREFIXES = [
    "Shadow", "Silent", "Vault", "Neon", "Phantom", "Iron", "Midnight", "Cipher", "Crimson", "Obsidian",
    "Ghost", "Echo", "Laser", "Shattered", "Stealth", "Warden", "Locked", "Hidden", "Deep", "Apex"
];

const STAGE_SUFFIXES = [
    "Corridor", "Chamber", "Wing", "Gate", "Bypass", "Cross", "Vault", "Sector", "Run", "Core"
];

const HANDCRAFTED_INTRO = [
    {
        name: "First Shadow",
        tier: "easy",
        timeLimit: 50,
        alertRate: 2.3,
        playerStart: { x: 210, y: 650 },
        exit: { x: 210, y: 122, r: 24 },
        walls: [
            { x: 18, y: 78, w: 384, h: 16 },
            { x: 18, y: 686, w: 384, h: 16 },
            { x: 18, y: 78, w: 16, h: 624 },
            { x: 386, y: 78, w: 16, h: 624 },
            { x: 100, y: 380, w: 220, h: 24 },
            { x: 100, y: 230, w: 120, h: 22 }
        ],
        hideSpots: [
            { x: 64, y: 515, w: 54, h: 54, kind: "crate" },
            { x: 302, y: 455, w: 54, h: 54, kind: "bush" },
            { x: 280, y: 215, w: 54, h: 54, kind: "locker" }
        ],
        keys: [{ x: 80, y: 165 }],
        gems: [{ x: 338, y: 165 }],
        boosts: [],
        cameras: [],
        lasers: [],
        terminals: [],
        tunnels: [],
        noiseTiles: [],
        special: "",
        seekers: [
            { kind: "warden", waypoints: [{ x: 85, y: 315 }, { x: 335, y: 315 }], speed: 78, coneRange: 155, coneHalfAngle: 0.46 }
        ]
    },
    {
        name: "Twin Beams",
        tier: "easy",
        timeLimit: 58,
        alertRate: 2.35,
        playerStart: { x: 75, y: 645 },
        exit: { x: 340, y: 128, r: 24 },
        walls: [
            { x: 18, y: 78, w: 384, h: 16 },
            { x: 18, y: 686, w: 384, h: 16 },
            { x: 18, y: 78, w: 16, h: 624 },
            { x: 386, y: 78, w: 16, h: 624 },
            { x: 34, y: 500, w: 230, h: 22 },
            { x: 156, y: 340, w: 230, h: 22 },
            { x: 34, y: 195, w: 210, h: 22 }
        ],
        hideSpots: [
            { x: 315, y: 560, w: 52, h: 52, kind: "crate" },
            { x: 60, y: 410, w: 52, h: 52, kind: "bush" },
            { x: 310, y: 255, w: 52, h: 52, kind: "locker" }
        ],
        keys: [{ x: 340, y: 635 }, { x: 75, y: 140 }],
        gems: [{ x: 345, y: 472 }, { x: 75, y: 300 }],
        boosts: [],
        cameras: [],
        lasers: [],
        terminals: [],
        tunnels: [],
        noiseTiles: [],
        special: "",
        seekers: [
            { kind: "warden", waypoints: [{ x: 80, y: 430 }, { x: 330, y: 430 }], speed: 86, coneRange: 158, coneHalfAngle: 0.45 },
            { kind: "warden", waypoints: [{ x: 330, y: 270 }, { x: 85, y: 270 }], speed: 88, coneRange: 158, coneHalfAngle: 0.45 }
        ]
    },
    {
        name: "Storage Maze",
        tier: "easy",
        timeLimit: 62,
        alertRate: 2.4,
        playerStart: { x: 210, y: 650 },
        exit: { x: 210, y: 128, r: 24 },
        walls: [
            { x: 18, y: 78, w: 384, h: 16 },
            { x: 18, y: 686, w: 384, h: 16 },
            { x: 18, y: 78, w: 16, h: 624 },
            { x: 386, y: 78, w: 16, h: 624 },
            { x: 110, y: 530, w: 200, h: 22 },
            { x: 110, y: 390, w: 22, h: 140 },
            { x: 288, y: 240, w: 22, h: 170 },
            { x: 110, y: 240, w: 180, h: 22 }
        ],
        hideSpots: [
            { x: 48, y: 575, w: 50, h: 50, kind: "crate" },
            { x: 184, y: 435, w: 52, h: 52, kind: "locker" },
            { x: 324, y: 315, w: 50, h: 50, kind: "bush" },
            { x: 50, y: 185, w: 50, h: 50, kind: "crate" }
        ],
        keys: [{ x: 64, y: 440 }, { x: 345, y: 155 }],
        gems: [{ x: 210, y: 318 }, { x: 70, y: 148 }],
        boosts: [{ x: 210, y: 585 }],
        cameras: [],
        lasers: [],
        terminals: [],
        tunnels: [],
        noiseTiles: [],
        special: "",
        seekers: [
            { kind: "warden", waypoints: [{ x: 70, y: 310 }, { x: 240, y: 310 }], speed: 92, coneRange: 160, coneHalfAngle: 0.46 },
            { kind: "warden", waypoints: [{ x: 345, y: 470 }, { x: 345, y: 195 }], speed: 92, coneRange: 162, coneHalfAngle: 0.45 }
        ]
    },
    {
        name: "Courtyard Sweep",
        tier: "easy",
        timeLimit: 68,
        alertRate: 2.45,
        playerStart: { x: 70, y: 645 },
        exit: { x: 75, y: 132, r: 24 },
        walls: [
            { x: 18, y: 78, w: 384, h: 16 },
            { x: 18, y: 686, w: 384, h: 16 },
            { x: 18, y: 78, w: 16, h: 624 },
            { x: 386, y: 78, w: 16, h: 624 },
            { x: 145, y: 495, w: 130, h: 42 },
            { x: 145, y: 295, w: 130, h: 42 },
            { x: 34, y: 195, w: 145, h: 22 }
        ],
        hideSpots: [
            { x: 295, y: 585, w: 52, h: 52, kind: "bush" },
            { x: 56, y: 410, w: 52, h: 52, kind: "crate" },
            { x: 312, y: 390, w: 52, h: 52, kind: "bush" },
            { x: 295, y: 185, w: 52, h: 52, kind: "locker" }
        ],
        keys: [{ x: 245, y: 645 }, { x: 210, y: 410 }, { x: 345, y: 135 }],
        gems: [{ x: 340, y: 505 }, { x: 210, y: 160 }],
        boosts: [],
        cameras: [],
        lasers: [],
        terminals: [],
        tunnels: [],
        noiseTiles: [{ x: 210, y: 580, r: 21, kind: "puddle" }],
        special: "",
        seekers: [
            { kind: "warden", waypoints: [{ x: 335, y: 580 }, { x: 85, y: 580 }], speed: 94, coneRange: 160, coneHalfAngle: 0.46 },
            { kind: "warden", waypoints: [{ x: 335, y: 390 }, { x: 85, y: 390 }], speed: 96, coneRange: 162, coneHalfAngle: 0.45 }
        ]
    },
    {
        name: "Lockdown Hall",
        tier: "easy",
        timeLimit: 72,
        alertRate: 2.5,
        playerStart: { x: 210, y: 650 },
        exit: { x: 210, y: 128, r: 24 },
        walls: [
            { x: 18, y: 78, w: 384, h: 16 },
            { x: 18, y: 686, w: 384, h: 16 },
            { x: 18, y: 78, w: 16, h: 624 },
            { x: 386, y: 78, w: 16, h: 624 },
            { x: 34, y: 535, w: 130, h: 22 },
            { x: 256, y: 535, w: 130, h: 22 },
            { x: 155, y: 365, w: 110, h: 64 },
            { x: 34, y: 225, w: 130, h: 22 },
            { x: 256, y: 225, w: 130, h: 22 }
        ],
        hideSpots: [
            { x: 56, y: 455, w: 50, h: 50, kind: "locker" },
            { x: 314, y: 455, w: 50, h: 50, kind: "locker" },
            { x: 56, y: 290, w: 50, h: 50, kind: "crate" },
            { x: 314, y: 290, w: 50, h: 50, kind: "crate" }
        ],
        keys: [{ x: 75, y: 595 }, { x: 345, y: 395 }, { x: 75, y: 150 }],
        gems: [{ x: 345, y: 585 }, { x: 75, y: 395 }],
        boosts: [{ x: 210, y: 495 }],
        cameras: [],
        lasers: [],
        terminals: [],
        tunnels: [{ x: 345, y: 635 }, { x: 345, y: 155 }],
        noiseTiles: [{ x: 210, y: 545, r: 21, kind: "glass" }],
        special: "",
        seekers: [
            { kind: "warden", waypoints: [{ x: 85, y: 485 }, { x: 335, y: 485 }], speed: 96, coneRange: 164, coneHalfAngle: 0.45 },
            { kind: "warden", waypoints: [{ x: 105, y: 300 }, { x: 315, y: 300 }, { x: 315, y: 465 }, { x: 105, y: 465 }], speed: 96, coneRange: 158, coneHalfAngle: 0.44 }
        ]
    }
];

// deterministic pseudo random generator seeded per stage
function createRng(seed) {
    let a = seed >>> 0;
    return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// checks whether circle with given radius touches any wall rect
function circleHitsWalls(cx, cy, r, walls) {
    for (let i = 0; i < walls.length; i += 1) {
        const w = walls[i];
        const nx = Math.max(w.x, Math.min(cx, w.x + w.w));
        const ny = Math.max(w.y, Math.min(cy, w.y + w.h));
        if (Math.hypot(cx - nx, cy - ny) < r) {
            return true;
        }
    }
    return false;
}

// checks whether a straight corridor segment has clearance from walls
function segmentClearOfWalls(x1, y1, x2, y2, r, walls) {
    const d = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(2, Math.ceil(d / 12));
    for (let i = 0; i <= steps; i += 1) {
        const t = i / steps;
        const px = x1 + (x2 - x1) * t;
        const py = y1 + (y2 - y1) * t;
        if (circleHitsWalls(px, py, r, walls)) {
            return false;
        }
    }
    return true;
}

// computes shortest distance from a point to a line segment
function distPointToSegment(px, py, x1, y1, x2, y2) {
    const sx = x2 - x1;
    const sy = y2 - y1;
    const lenSq = sx * sx + sy * sy;
    if (lenSq <= 0) {
        return Math.hypot(px - x1, py - y1);
    }
    const t = Math.max(0, Math.min(1, ((px - x1) * sx + (py - y1) * sy) / lenSq));
    return Math.hypot(px - (x1 + t * sx), py - (y1 + t * sy));
}

// verifies all targets are reachable from start on a walkable grid
function verifyLevelConnectivity(walls, start, targets) {
    const cols = 17;
    const rows = 29;
    const step = 20;
    const startX = 48;
    const startY = 108;

    const toCell = (px, py) => ({
        c: Math.max(0, Math.min(cols - 1, Math.round((px - startX) / step))),
        r: Math.max(0, Math.min(rows - 1, Math.round((py - startY) / step)))
    });

    const walkable = new Uint8Array(cols * rows);
    for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
            const wx = startX + c * step;
            const wy = startY + r * step;
            if (!circleHitsWalls(wx, wy, 13.5, walls)) {
                walkable[r * cols + c] = 1;
            }
        }
    }

    const sCell = toCell(start.x, start.y);
    if (!walkable[sCell.r * cols + sCell.c]) {
        return false;
    }

    const visited = new Uint8Array(cols * rows);
    const queue = [sCell.r * cols + sCell.c];
    visited[sCell.r * cols + sCell.c] = 1;

    let head = 0;
    while (head < queue.length) {
        const idx = queue[head];
        head += 1;
        const c = idx % cols;
        const r = Math.floor(idx / cols);
        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        for (let d = 0; d < 4; d += 1) {
            const nc = c + dirs[d][0];
            const nr = r + dirs[d][1];
            if (nc >= 0 && nc < cols && nr >= 0 && nr < rows) {
                const nIdx = nr * cols + nc;
                if (walkable[nIdx] && !visited[nIdx]) {
                    visited[nIdx] = 1;
                    queue.push(nIdx);
                }
            }
        }
    }

    for (let i = 0; i < targets.length; i += 1) {
        const tCell = toCell(targets[i].x, targets[i].y);
        if (!visited[tCell.r * cols + tCell.c]) {
            return false;
        }
    }
    return true;
}

// returns difficulty tier for 100 levels with 20 easy, 35 moderate, 40 hard, 5 veryhard
function getTierForLevel(levelNum) {
    if (levelNum <= 20) return "easy";
    if (levelNum <= 55) return "moderate";
    if (levelNum <= 95) return "hard";
    return "veryhard";
}

// returns interior wall templates for the six procedural stage archetypes
function getArchetypeWalls(archetype) {
    if (archetype === "pillars") {
        return [
            { x: 100, y: 215, w: 48, h: 48 },
            { x: 272, y: 215, w: 48, h: 48 },
            { x: 100, y: 366, w: 48, h: 48 },
            { x: 272, y: 366, w: 48, h: 48 },
            { x: 100, y: 515, w: 48, h: 48 },
            { x: 272, y: 515, w: 48, h: 48 }
        ];
    }
    if (archetype === "central_vault") {
        return [
            { x: 120, y: 290, w: 180, h: 22 },
            { x: 120, y: 468, w: 180, h: 22 },
            { x: 120, y: 312, w: 22, h: 92 },
            { x: 278, y: 376, w: 22, h: 92 }
        ];
    }
    if (archetype === "zigzag") {
        return [
            { x: 34, y: 510, w: 196, h: 22 },
            { x: 208, y: 416, w: 22, h: 94 },
            { x: 190, y: 248, w: 196, h: 22 },
            { x: 190, y: 270, w: 22, h: 94 }
        ];
    }
    if (archetype === "cross_chambers") {
        return [
            { x: 199, y: 190, w: 22, h: 126 },
            { x: 199, y: 464, w: 22, h: 126 },
            { x: 34, y: 379, w: 112, h: 22 },
            { x: 274, y: 379, w: 112, h: 22 }
        ];
    }
    if (archetype === "twin_bunkers") {
        return [
            { x: 96, y: 228, w: 96, h: 22 },
            { x: 96, y: 250, w: 22, h: 108 },
            { x: 228, y: 522, w: 96, h: 22 },
            { x: 302, y: 414, w: 22, h: 108 }
        ];
    }
    return [
        { x: 34, y: 505, w: 220, h: 22 },
        { x: 166, y: 375, w: 220, h: 22 },
        { x: 34, y: 245, w: 220, h: 22 }
    ];
}

// checks whether a laser segment clears walls, objectives, player spawn, exit, and hiding spots
function isLaserPlacementValid(lx1, ly1, lx2, ly2, walls, playerStart, exit, keys, gems, terminals, tunnels, boosts, hideSpots, lasers) {
    if (!segmentClearOfWalls(lx1, ly1, lx2, ly2, 8, walls)) return false;
    if (distPointToSegment(playerStart.x, playerStart.y, lx1, ly1, lx2, ly2) < 52) return false;
    if (distPointToSegment(exit.x, exit.y, lx1, ly1, lx2, ly2) < 36) return false;

    const pointSets = [keys, gems, terminals, tunnels, boosts];
    for (let s = 0; s < pointSets.length; s += 1) {
        const list = pointSets[s];
        for (let i = 0; i < list.length; i += 1) {
            if (distPointToSegment(list[i].x, list[i].y, lx1, ly1, lx2, ly2) < 28) {
                return false;
            }
        }
    }

    const steps = Math.max(4, Math.ceil(Math.hypot(lx2 - lx1, ly2 - ly1) / 6));
    for (let i = 0; i <= steps; i += 1) {
        const t = i / steps;
        const px = lx1 + (lx2 - lx1) * t;
        const py = ly1 + (ly2 - ly1) * t;
        for (let hIdx = 0; hIdx < hideSpots.length; hIdx += 1) {
            const h = hideSpots[hIdx];
            if (px >= h.x - 28 && px <= h.x + h.w + 28 && py >= h.y - 28 && py <= h.y + h.h + 28) {
                return false;
            }
        }
    }

    for (let i = 0; i < lasers.length; i += 1) {
        const ex = lasers[i];
        const midX = (lx1 + lx2) * 0.5;
        const midY = (ly1 + ly2) * 0.5;
        if (distPointToSegment(midX, midY, ex.x1, ex.y1, ex.x2, ex.y2) < 32 ||
            distPointToSegment(lx1, ly1, ex.x1, ex.y1, ex.x2, ex.y2) < 28 ||
            distPointToSegment(lx2, ly2, ex.x1, ex.y1, ex.x2, ex.y2) < 28) {
            return false;
        }
    }

    return true;
}

// checks whether a point lies too close to or directly in front of a camera lens
function isPointInFrontOfCamera(pt, cam, interiorWalls, strictArc) {
    const dx = pt.x - cam.x;
    const dy = pt.y - cam.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 72) return true;
    const maxDist = strictArc ? cam.range + 16 : cam.range;
    if (dist > maxDist) return false;
    let diff = Math.atan2(dy, dx) - cam.baseAngle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    const halfSpan = strictArc ? (cam.sweepArc + cam.halfCone) : 0.48;
    if (Math.abs(diff) > halfSpan) return false;
    return segmentClearOfWalls(cam.x, cam.y, pt.x, pt.y, 4, interiorWalls);
}

// generates a single verified procedural stage for campaign, daily heist, or endless mode
function generateProceduralLevel(num, isEndless, customMode) {
    const baseWalls = [
        { x: 18, y: 78, w: 384, h: 16 },
        { x: 18, y: 686, w: 384, h: 16 },
        { x: 18, y: 78, w: 16, h: 624 },
        { x: 386, y: 78, w: 16, h: 624 }
    ];
    const spotKinds = ["crate", "bush", "locker"];
    const archetypes = ["corridors", "pillars", "central_vault", "zigzag", "cross_chambers", "twin_bunkers"];
    const tier = customMode === "daily" ? "daily" : (isEndless ? "endless" : getTierForLevel(num));
    const seed = customMode === "daily"
        ? ((num * 48271) ^ 0x51a7) >>> 0
        : (isEndless ? (777001 + num * 3571) : (9041 + num * 7919));
    const rng = createRng(seed);
    const effNum = customMode === "daily" ? 68 : (isEndless ? Math.min(115, 25 + num * 5) : num);
    const progress = Math.min(1, (effNum - 1) / 99);

    let special = "";
    if (!isEndless && customMode !== "daily" && num % 10 === 0) {
        special = num % 20 === 0 ? "boss" : "blackout";
    } else if (customMode === "daily" && num % 2 === 1) {
        special = "blackout";
    }

    const name = customMode === "daily"
        ? ("Daily " + STAGE_PREFIXES[(num % STAGE_PREFIXES.length)] + " Vault")
        : (isEndless
            ? ("Vault Floor " + num)
            : (STAGE_PREFIXES[(num * 3) % STAGE_PREFIXES.length] + " " + STAGE_SUFFIXES[(num * 7) % STAGE_SUFFIXES.length]));

    let seekerCount = 2;
    let keyCount = 2;
    let cameraCount = 0;
    let laserCount = 0;
    let wallBudget = 4;
    let seekerSpeed = 88;
    let coneRange = 160;
    let coneHalf = 0.45;
    let alertRate = 2.4;
    let timeLimit = 60;

    if (tier === "easy") {
        const p = (num - 1) / 19;
        seekerCount = num < 10 ? 1 : 2;
        keyCount = num < 12 ? 2 : 3;
        wallBudget = 3 + Math.floor(p * 3);
        seekerSpeed = 84 + p * 18;
        coneRange = 158 + p * 10;
        coneHalf = 0.44 + p * 0.03;
        alertRate = 2.4 + p * 0.3;
        timeLimit = 58 + keyCount * 5;
    } else if (tier === "moderate") {
        const p = (num - 21) / 34;
        seekerCount = p < 0.45 ? 2 : 3;
        keyCount = p < 0.55 ? 2 : 3;
        cameraCount = num >= 24 ? (p < 0.65 ? 1 : 2) : 0;
        laserCount = num >= 36 ? 1 : 0;
        wallBudget = 5 + Math.floor(p * 3);
        seekerSpeed = 104 + p * 22;
        coneRange = 168 + p * 16;
        coneHalf = 0.45 + p * 0.03;
        alertRate = 2.75 + p * 0.4;
        timeLimit = 68 + Math.round(p * 12);
    } else if (tier === "hard") {
        const p = (num - 56) / 39;
        seekerCount = p < 0.5 ? 3 : 4;
        keyCount = p < 0.4 ? 3 : 4;
        cameraCount = p < 0.5 ? 1 : 2;
        laserCount = p < 0.6 ? 1 : 2;
        wallBudget = 6 + Math.floor(p * 3);
        seekerSpeed = 128 + p * 24;
        coneRange = 178 + p * 18;
        coneHalf = 0.46 + p * 0.04;
        alertRate = 3.2 + p * 0.6;
        timeLimit = 82 + Math.round(p * 16);
    } else if (tier === "veryhard") {
        const p = (num - 96) / 4;
        seekerCount = 5;
        keyCount = p < 0.5 ? 4 : 5;
        cameraCount = p < 0.5 ? 2 : 3;
        laserCount = p < 0.5 ? 2 : 3;
        wallBudget = 8;
        seekerSpeed = 154 + p * 16;
        coneRange = 192 + p * 16;
        coneHalf = 0.49 + p * 0.03;
        alertRate = 3.9 + p * 0.45;
        timeLimit = 102 + Math.round(p * 14);
    } else if (tier === "daily") {
        seekerCount = 4;
        keyCount = 3;
        cameraCount = 2;
        laserCount = 1;
        wallBudget = 7;
        seekerSpeed = 128 + (num % 19);
        coneRange = 178;
        coneHalf = 0.47;
        alertRate = 3.25;
        timeLimit = 86;
    } else {
        seekerCount = Math.min(5, 2 + Math.floor(num / 3));
        keyCount = Math.min(5, 2 + Math.floor(num / 4));
        cameraCount = Math.min(3, Math.floor(num / 2));
        laserCount = Math.min(3, Math.floor((num + 1) / 3));
        wallBudget = Math.min(8, 4 + Math.floor(num / 2));
        seekerSpeed = Math.min(168, 96 + num * 4);
        coneRange = Math.min(205, 162 + num * 3);
        coneHalf = 0.46;
        alertRate = Math.min(4.2, 2.7 + num * 0.08);
        timeLimit = Math.min(115, 62 + keyCount * 8);
    }

    const startX = [74, 210, 346][num % 3];
    const exitX = [342, 210, 78][(num + 1) % 3];
    const playerStart = { x: startX, y: 646 };
    const exit = { x: exitX, y: 128, r: 24 };

    const walls = baseWalls.map((w) => ({ ...w }));
    const archetype = archetypes[(num + (isEndless ? 2 : 0)) % 6];
    const archWalls = getArchetypeWalls(archetype);
    for (let i = 0; i < archWalls.length; i += 1) {
        const cand = archWalls[i];
        if (circleHitsWalls(playerStart.x, playerStart.y, 34, [cand])) continue;
        if (circleHitsWalls(exit.x, exit.y, 40, [cand])) continue;
        const testWalls = walls.concat([cand]);
        if (verifyLevelConnectivity(testWalls, playerStart, [exit])) {
            walls.push(cand);
        }
    }

    const laneYs = [195, 285, 375, 465, 555];
    const accentBudget = Math.max(1, wallBudget - 2);
    for (let b = 0; b < accentBudget; b += 1) {
        for (let attempt = 0; attempt < 8; attempt += 1) {
            const isVert = rng() < 0.28;
            let cand = null;
            if (isVert) {
                const vx = 95 + Math.floor(rng() * 5) * 52;
                const vy = 190 + Math.floor(rng() * 4) * 90;
                const vh = 88 + Math.floor(rng() * 50);
                cand = { x: vx, y: vy, w: 22, h: Math.min(vh, 575 - vy) };
            } else {
                const ly = laneYs[Math.floor(rng() * laneYs.length)] + Math.floor((rng() - 0.5) * 18);
                const vw = 85 + Math.floor(rng() * 115);
                const vx = 34 + Math.floor(rng() * Math.max(1, 352 - vw));
                cand = { x: vx, y: ly, w: vw, h: 22 };
            }
            if (cand.h < 20 || cand.w < 20) continue;
            if (circleHitsWalls(playerStart.x, playerStart.y, 34, [cand])) continue;
            if (circleHitsWalls(exit.x, exit.y, 40, [cand])) continue;

            const testWalls = walls.concat([cand]);
            if (verifyLevelConnectivity(testWalls, playerStart, [exit])) {
                walls.push(cand);
                break;
            }
        }
    }

    const interiorWalls = walls.slice(4);
    const openSpots = [];
    for (let gy = 148; gy <= 618; gy += 46) {
        for (let gx = 64; gx <= 356; gx += 48) {
            if (Math.hypot(gx - playerStart.x, gy - playerStart.y) < 58) continue;
            if (Math.hypot(gx - exit.x, gy - exit.y) < 58) continue;
            if (!circleHitsWalls(gx, gy, 24, walls)) {
                openSpots.push({ x: gx, y: gy });
            }
        }
    }

    for (let idx = openSpots.length - 1; idx > 0; idx -= 1) {
        const j = Math.floor(rng() * (idx + 1));
        const tmp = openSpots[idx];
        openSpots[idx] = openSpots[j];
        openSpots[j] = tmp;
    }

    const hideSpots = [];
    const hideCount = tier === "easy" ? 3 : 4;
    for (let i = 0; i < openSpots.length && hideSpots.length < hideCount; i += 1) {
        const pt = openSpots[i];
        if (circleHitsWalls(pt.x, pt.y, 30, walls)) continue;
        const tooClose = hideSpots.some((h) => Math.hypot((h.x + 25) - pt.x, (h.y + 25) - pt.y) < 88);
        if (tooClose) continue;
        hideSpots.push({
            x: Math.round(pt.x - 25),
            y: Math.round(pt.y - 25),
            w: 50,
            h: 50,
            kind: spotKinds[(num + hideSpots.length) % spotKinds.length]
        });
    }

    const keys = [];
    for (let i = 0; i < openSpots.length && keys.length < keyCount; i += 1) {
        const pt = openSpots[i];
        if (Math.hypot(pt.x - playerStart.x, pt.y - playerStart.y) < 120) continue;
        const onHide = hideSpots.some((h) => Math.hypot((h.x + 25) - pt.x, (h.y + 25) - pt.y) < 48);
        if (onHide) continue;
        const nearKey = keys.some((k) => Math.hypot(k.x - pt.x, k.y - pt.y) < 95);
        if (nearKey) continue;
        if (verifyLevelConnectivity(walls, playerStart, [pt])) {
            keys.push({ x: pt.x, y: pt.y });
        }
    }
    if (keys.length === 0) {
        for (let i = 0; i < openSpots.length; i += 1) {
            const pt = openSpots[i];
            if (!circleHitsWalls(pt.x, pt.y, 16, walls) && verifyLevelConnectivity(walls, playerStart, [pt])) {
                keys.push({ x: pt.x, y: pt.y });
                break;
            }
        }
    }
    if (keys.length === 0) {
        for (let gy = 136; gy <= 636 && keys.length === 0; gy += 24) {
            for (let gx = 58; gx <= 362; gx += 24) {
                if (Math.hypot(gx - playerStart.x, gy - playerStart.y) < 56) continue;
                const cand = { x: gx, y: gy };
                if (!circleHitsWalls(gx, gy, 16, walls) && verifyLevelConnectivity(walls, playerStart, [cand])) {
                    keys.push(cand);
                    break;
                }
            }
        }
    }

    const boosts = [];
    if (effNum >= 6 && (num % 2 === 0 || tier !== "easy")) {
        for (let i = 0; i < openSpots.length; i += 1) {
            const pt = openSpots[i];
            const nearKey = keys.some((k) => Math.hypot(k.x - pt.x, k.y - pt.y) < 55);
            const onHide = hideSpots.some((h) => Math.hypot((h.x + 25) - pt.x, (h.y + 25) - pt.y) < 50);
            if (!nearKey && !onHide && verifyLevelConnectivity(walls, playerStart, [pt])) {
                boosts.push({ x: pt.x, y: pt.y });
                break;
            }
        }
    }

    // place hackable security terminal when stage has cameras or lasers
    const terminals = [];
    if (cameraCount > 0 || laserCount > 0) {
        for (let i = 0; i < openSpots.length; i += 1) {
            const pt = openSpots[i];
            const nearKey = keys.some((k) => Math.hypot(k.x - pt.x, k.y - pt.y) < 50);
            const nearBoost = boosts.some((b) => Math.hypot(b.x - pt.x, b.y - pt.y) < 50);
            const onHide = hideSpots.some((h) => Math.hypot((h.x + 25) - pt.x, (h.y + 25) - pt.y) < 52);
            if (!nearKey && !nearBoost && !onHide && verifyLevelConnectivity(walls, playerStart, [pt])) {
                terminals.push({ x: pt.x, y: pt.y });
                break;
            }
        }
    }

    // place optional risk reward vault gems for coin and score bonuses
    const gems = [];
    const gemTargetCount = tier === "easy" ? 2 : 3;
    for (let i = 0; i < openSpots.length && gems.length < gemTargetCount; i += 1) {
        const pt = openSpots[i];
        if (Math.hypot(pt.x - playerStart.x, pt.y - playerStart.y) < 92) continue;
        const nearKey = keys.some((k) => Math.hypot(k.x - pt.x, k.y - pt.y) < 48);
        const nearBoost = boosts.some((b) => Math.hypot(b.x - pt.x, b.y - pt.y) < 46);
        const nearTerm = terminals.some((t) => Math.hypot(t.x - pt.x, t.y - pt.y) < 48);
        const onHide = hideSpots.some((h) => Math.hypot((h.x + 25) - pt.x, (h.y + 25) - pt.y) < 44);
        const nearGem = gems.some((g) => Math.hypot(g.x - pt.x, g.y - pt.y) < 75);
        if (!nearKey && !nearBoost && !nearTerm && !onHide && !nearGem && verifyLevelConnectivity(walls, playerStart, [pt])) {
            gems.push({ x: pt.x, y: pt.y });
        }
    }

    // place wall cameras first with line of sight clearance so tunnels avoid camera lenses
    const cameras = [];
    const camHeights = [220, 360, 500];
    for (let cIdx = 0; cIdx < cameraCount; cIdx += 1) {
        const onLeft = (num + cIdx) % 2 === 0;
        const cx = onLeft ? 36 : 384;
        const baseAngle = onLeft ? 0 : Math.PI;
        const cosA = Math.cos(baseAngle);
        const sinA = Math.sin(baseAngle);
        const prefY = camHeights[cIdx % camHeights.length] + ((num * 11) % 30) - 15;
        const candYs = [prefY, prefY - 38, prefY + 38, prefY - 76, prefY + 76, 190, 260, 330, 400, 470, 540];
        for (let scanY = 152; scanY <= 568; scanY += 24) {
            candYs.push(scanY);
        }

        for (let yIdx = 0; yIdx < candYs.length; yIdx += 1) {
            const cy = candYs[yIdx];
            if (cy < 148 || cy > 572) continue;
            if (circleHitsWalls(cx, cy, 10, interiorWalls)) continue;
            if (!segmentClearOfWalls(cx + cosA * 6, cy + sinA * 6, cx + cosA * 48, cy + sinA * 48, 8, interiorWalls)) continue;
            if (cameras.some((c) => Math.hypot(c.x - cx, c.y - cy) < 75)) continue;
            if (Math.hypot(cx - playerStart.x, cy - playerStart.y) < 95) continue;
            if (Math.hypot(cx - exit.x, cy - exit.y) < 80) continue;
            if (hideSpots.some((h) => Math.hypot((h.x + 25) - cx, (h.y + 25) - cy) < 48)) continue;
            if (keys.some((k) => Math.hypot(k.x - cx, k.y - cy) < 42)) continue;
            if (terminals.some((t) => Math.hypot(t.x - cx, t.y - cy) < 42)) continue;
            if (gems.some((g) => Math.hypot(g.x - cx, g.y - cy) < 38)) continue;

            cameras.push({
                x: cx,
                y: cy,
                baseAngle: baseAngle,
                sweepArc: 0.92,
                sweepSpeed: 1.05 + progress * 0.55,
                phase: cIdx * 1.9,
                range: 145 + progress * 25,
                halfCone: 0.28
            });
            break;
        }
    }

    // place paired secret duct tunnels across distant chambers away from cameras
    const tunnels = [];
    if (effNum >= 14 || isEndless || tier === "daily") {
        for (let pass = 0; pass < 2 && tunnels.length === 0; pass += 1) {
            const strictCam = pass === 0;
            let firstTunnel = null;
            for (let i = 0; i < openSpots.length; i += 1) {
                const pt = openSpots[i];
                const busy = keys.some((k) => Math.hypot(k.x - pt.x, k.y - pt.y) < 44) ||
                    boosts.some((b) => Math.hypot(b.x - pt.x, b.y - pt.y) < 44) ||
                    terminals.some((t) => Math.hypot(t.x - pt.x, t.y - pt.y) < 46) ||
                    gems.some((g) => Math.hypot(g.x - pt.x, g.y - pt.y) < 42) ||
                    hideSpots.some((h) => Math.hypot((h.x + 25) - pt.x, (h.y + 25) - pt.y) < 46) ||
                    cameras.some((c) => isPointInFrontOfCamera(pt, c, interiorWalls, strictCam));
                if (busy || !verifyLevelConnectivity(walls, playerStart, [pt])) continue;
                if (!firstTunnel) {
                    firstTunnel = pt;
                } else if (Math.hypot(pt.x - firstTunnel.x, pt.y - firstTunnel.y) >= 185) {
                    tunnels.push({ x: firstTunnel.x, y: firstTunnel.y });
                    tunnels.push({ x: pt.x, y: pt.y });
                    break;
                }
            }
        }
    }

    // place broken glass and water puddle noise hazards on later floors
    const noiseTiles = [];
    if (effNum >= 16 || isEndless || tier === "daily") {
        const noiseTarget = tier === "easy" ? 1 : (tier === "moderate" ? 2 : 3);
        for (let i = openSpots.length - 1; i >= 0 && noiseTiles.length < noiseTarget; i -= 1) {
            const pt = openSpots[i];
            const busy = keys.some((k) => Math.hypot(k.x - pt.x, k.y - pt.y) < 44) ||
                gems.some((g) => Math.hypot(g.x - pt.x, g.y - pt.y) < 42) ||
                terminals.some((t) => Math.hypot(t.x - pt.x, t.y - pt.y) < 44) ||
                tunnels.some((tn) => Math.hypot(tn.x - pt.x, tn.y - pt.y) < 48) ||
                hideSpots.some((h) => Math.hypot((h.x + 25) - pt.x, (h.y + 25) - pt.y) < 46) ||
                noiseTiles.some((nt) => Math.hypot(nt.x - pt.x, nt.y - pt.y) < 80);
            if (!busy && verifyLevelConnectivity(walls, playerStart, [pt])) {
                noiseTiles.push({
                    x: pt.x,
                    y: pt.y,
                    r: 21,
                    kind: noiseTiles.length % 2 === 0 ? "glass" : "puddle"
                });
            }
        }
    }

    const seekers = [];
    const patrolBands = [520, 425, 330, 235, 165];
    const patrolClearR = 19;
    for (let sIdx = 0; sIdx < seekerCount; sIdx += 1) {
        let route = null;
        const bandY = patrolBands[sIdx % patrolBands.length];

        for (let tries = 0; tries < 14; tries += 1) {
            const vertical = (sIdx + tries) % 3 === 2;
            let a, b;
            if (vertical) {
                const px = 70 + Math.floor(rng() * 5) * 70;
                const y1 = 165 + Math.floor(rng() * 3) * 85;
                const y2 = Math.min(585, y1 + 135 + Math.floor(rng() * 80));
                a = { x: px, y: y1 };
                b = { x: px, y: y2 };
            } else {
                const py = Math.max(150, Math.min(585, bandY + Math.floor((rng() - 0.5) * 42)));
                const x1 = 68 + Math.floor(rng() * 45);
                const x2 = 352 - Math.floor(rng() * 45);
                a = (sIdx % 2 === 0) ? { x: x1, y: py } : { x: x2, y: py };
                b = (sIdx % 2 === 0) ? { x: x2, y: py } : { x: x1, y: py };
            }

            if (Math.hypot(a.x - playerStart.x, a.y - playerStart.y) < 88) continue;
            if (Math.hypot(b.x - playerStart.x, b.y - playerStart.y) < 76) continue;
            if (segmentClearOfWalls(a.x, a.y, b.x, b.y, patrolClearR, walls)) {
                route = [a, b];
                break;
            }
        }

        if (!route && openSpots.length >= 2) {
            for (let k = 0; k < openSpots.length && !route; k += 1) {
                const a = openSpots[k];
                if (Math.hypot(a.x - playerStart.x, a.y - playerStart.y) < 90) continue;
                for (let step = 1; step < openSpots.length; step += 1) {
                    const b = openSpots[(k + step + sIdx) % openSpots.length];
                    if (Math.hypot(a.x - b.x, a.y - b.y) > 85 &&
                        Math.hypot(b.x - playerStart.x, b.y - playerStart.y) > 76 &&
                        segmentClearOfWalls(a.x, a.y, b.x, b.y, patrolClearR, walls)) {
                        route = [a, b];
                        break;
                    }
                }
            }
        }

        if (!route) {
            for (let gy = 160; gy <= 560 && !route; gy += 40) {
                for (let gx = 68; gx <= 240; gx += 40) {
                    const a = { x: gx, y: gy };
                    const b = { x: gx + 96, y: gy };
                    if (Math.hypot(a.x - playerStart.x, a.y - playerStart.y) >= 88 &&
                        Math.hypot(b.x - playerStart.x, b.y - playerStart.y) >= 76 &&
                        segmentClearOfWalls(a.x, a.y, b.x, b.y, patrolClearR, walls)) {
                        route = [a, b];
                        break;
                    }
                }
            }
        }

        if (route) {
            let kind = "warden";
            if (special === "boss" && sIdx === 0) {
                kind = "boss";
            } else if ((tier === "moderate" && effNum >= 30 && sIdx === seekerCount - 1) ||
                ((tier === "hard" || tier === "veryhard" || tier === "endless" || tier === "daily") && sIdx === seekerCount - 1)) {
                kind = "drone";
            } else if ((tier === "hard" || tier === "veryhard" || tier === "endless" || tier === "daily") && sIdx === 0) {
                kind = "elite";
            }

            seekers.push({
                kind: kind,
                waypoints: route,
                speed: kind === "boss"
                    ? seekerSpeed * 0.94
                    : (seekerSpeed + (kind === "drone" ? 16 : (sIdx % 2) * 5) + progress * 4),
                coneRange: kind === "boss"
                    ? coneRange + 26
                    : (kind === "drone" ? 132 : (kind === "elite" ? coneRange + 14 : coneRange)),
                coneHalfAngle: kind === "boss" ? 0.34 : (kind === "drone" ? 0.36 : coneHalf)
            });
        }
    }

    const lasers = [];
    const baseLaserYs = [255, 395, 520, 200, 325, 455, 575, 168, 290, 425, 550];
    const baseLaserXs = [46, 134, 224, 88, 178, 260];
    for (let lIdx = 0; lIdx < laserCount; lIdx += 1) {
        let placed = false;
        for (let yOff = 0; yOff < baseLaserYs.length && !placed; yOff += 1) {
            const ly = baseLaserYs[(lIdx + num + yOff) % baseLaserYs.length];
            for (let xOff = 0; xOff < baseLaserXs.length; xOff += 1) {
                const lx1 = baseLaserXs[(lIdx + xOff) % baseLaserXs.length];
                const lx2 = lx1 + 112;
                if (isLaserPlacementValid(lx1, ly, lx2, ly, walls, playerStart, exit, keys, gems, terminals, tunnels, boosts, hideSpots, lasers)) {
                    lasers.push({
                        x1: lx1,
                        y1: ly,
                        x2: lx2,
                        y2: ly,
                        period: 4.6,
                        phase: lIdx * 1.6
                    });
                    placed = true;
                    break;
                }
            }
        }
        if (!placed) {
            const vertXs = [90, 165, 255, 330];
            const vertYs = [175, 305, 435];
            for (let vxIdx = 0; vxIdx < vertXs.length && !placed; vxIdx += 1) {
                const lx = vertXs[(lIdx + vxIdx) % vertXs.length];
                for (let vyIdx = 0; vyIdx < vertYs.length; vyIdx += 1) {
                    const ly1 = vertYs[(lIdx + vyIdx) % vertYs.length];
                    const ly2 = ly1 + 110;
                    if (isLaserPlacementValid(lx, ly1, lx, ly2, walls, playerStart, exit, keys, gems, terminals, tunnels, boosts, hideSpots, lasers)) {
                        lasers.push({
                            x1: lx,
                            y1: ly1,
                            x2: lx,
                            y2: ly2,
                            period: 4.6,
                            phase: lIdx * 1.6
                        });
                        placed = true;
                        break;
                    }
                }
            }
        }
    }

    const vents = [];
    for (let i = 0; i < openSpots.length && vents.length < 2; i += 1) {
        const v = openSpots[openSpots.length - 1 - i];
        if (circleHitsWalls(v.x, v.y, 18, walls)) continue;
        const tooClose =
            Math.hypot(v.x - playerStart.x, v.y - playerStart.y) < 42 ||
            Math.hypot(v.x - exit.x, v.y - exit.y) < 42 ||
            noiseTiles.some((nt) => Math.hypot(nt.x - v.x, nt.y - v.y) < 42) ||
            tunnels.some((tn) => Math.hypot(tn.x - v.x, tn.y - v.y) < 42) ||
            keys.some((k) => Math.hypot(k.x - v.x, k.y - v.y) < 42) ||
            gems.some((g) => Math.hypot(g.x - v.x, g.y - v.y) < 42) ||
            terminals.some((t) => Math.hypot(t.x - v.x, t.y - v.y) < 42) ||
            boosts.some((b) => Math.hypot(b.x - v.x, b.y - v.y) < 42) ||
            hideSpots.some((h) => Math.hypot((h.x + h.w * 0.5) - v.x, (h.y + h.h * 0.5) - v.y) < 46) ||
            lasers.some((l) => distPointToSegment(v.x, v.y, l.x1, l.y1, l.x2, l.y2) < 28) ||
            vents.some((ev) => Math.hypot(ev.x - v.x, ev.y - v.y) < 72);
        if (!tooClose) {
            vents.push({ x: v.x, y: v.y });
        }
    }

    return {
        name: name,
        tier: tier,
        special: special,
        timeLimit: timeLimit,
        alertRate: alertRate,
        playerStart: playerStart,
        exit: exit,
        walls: walls,
        hideSpots: hideSpots,
        keys: keys,
        gems: gems,
        tunnels: tunnels,
        noiseTiles: noiseTiles,
        boosts: boosts,
        terminals: terminals,
        cameras: cameras,
        lasers: lasers,
        vents: vents,
        seekers: seekers
    };
}

// builds all 100 campaign levels
function buildAllLevels() {
    const list = [];
    for (let i = 0; i < HANDCRAFTED_INTRO.length; i += 1) {
        list.push({ ...HANDCRAFTED_INTRO[i], vents: [{ x: 120, y: 615 }, { x: 300, y: 170 }] });
    }
    for (let num = HANDCRAFTED_INTRO.length + 1; num <= 100; num += 1) {
        list.push(generateProceduralLevel(num, false));
    }
    return list;
}

const LEVELS = buildAllLevels();

const state = {
    canvas: null,
    ctx: null,
    scale: 1,
    offsetX: 0,
    offsetY: 0,
    mode: "campaign",
    gameState: "welcome",
    armoryReturnTo: "welcome",
    howToReturnTo: "welcome",
    armoryTab: "suits",
    activeTier: "easy",
    freePlay: false,
    hapticsEnabled: true,
    resetArmed: false,
    currentLevel: 0,
    activeLevelDef: LEVELS[0],
    endlessFloor: 1,
    endlessBestFloor: 1,
    endlessScore: 0,
    endlessHighScore: 0,
    unlockedLevel: 0,
    stars: [],
    sRanks: [],
    coins: 0,
    dailyCompletedDate: "",
    upgrades: { smoke: 0, ping: 0, cloak: 0, stun: 0 },
    selectedSkin: "rogue",
    audioMode: "bgm",
    audioCtx: null,
    musicAccum: 0,
    musicBeat: 0,
    heartAccum: 0,
    timeLeft: 60,
    animTime: 0,
    wasAlerted: false,
    caughtReason: "",
    levelFails: {},
    supportSpawnedThisRun: false,
    empTimer: 0,
    securityHacked: false,
    runGemCoins: 0,
    lastCoinGain: 0,
    sRankEarnedThisRun: false,
    player: {
        x: 210,
        y: 640,
        r: 13,
        speed: 168,
        vx: 0,
        vy: 0,
        angle: -Math.PI / 2,
        stride: 0,
        moving: false,
        stepAccum: 0,
        boostTimer: 0,
        cloakTimer: 0,
        trailTimer: 0,
        tunnelCooldown: 0,
        hidden: false,
        hideSpotKind: "",
        pingCooldown: 0,
        smokeCharges: 2,
        moveTarget: null,
        path: []
    },
    seekers: [],
    roamNodes: [],
    walls: [],
    hideSpots: [],
    keys: [],
    gems: [],
    tunnels: [],
    noiseTiles: [],
    noiseRipples: [],
    boosts: [],
    terminals: [],
    supportItems: [],
    smokeClouds: [],
    decoys: [],
    cameras: [],
    lasers: [],
    vents: [],
    keysCollected: 0,
    gemsCollected: 0,
    exit: { x: 210, y: 120, r: 24 },
    particles: [],
    confetti: [],
    popups: [],
    afterimages: [],
    dustMotes: [],
    darkCanvas: null,
    welcomeImg: null,
    welcomeEmbers: [],
    radarPulse: 0,
    shotEffect: null,
    catchingTimer: 0,
    winningTimer: 0,
    shakeTime: 0,
    joy: { active: false, engaged: false, id: null, startX: 0, startY: 0, curX: 0, curY: 0, dx: 0, dy: 0, startTime: 0, maxMoved: 0 },
    keyboard: { up: false, down: false, left: false, right: false },
    lastTimestamp: 0
};

// triggers native android vibration cleanly when bridge is available and haptics are enabled
function triggerHaptic(ms) {
    if (!state.hapticsEnabled) return;
    try {
        if (window.AndroidBridge && typeof window.AndroidBridge.vibrate === "function") {
            window.AndroidBridge.vibrate(ms);
        }
    } catch (err) {}
}

// clears active joystick and keyboard movement flags so inputs never stick
function resetInputs() {
    state.joy.active = false;
    state.joy.engaged = false;
    state.joy.id = null;
    state.joy.dx = 0;
    state.joy.dy = 0;
    state.keyboard.up = false;
    state.keyboard.down = false;
    state.keyboard.left = false;
    state.keyboard.right = false;
}

// receives safe top inset from android host activity
window.setSafeTopInset = function(dp) {
    document.documentElement.style.setProperty("--safe-top", Math.max(0, Number(dp) || 0) + "px");
};

// pauses active gameplay and clears held inputs when app backgrounds or loses focus
window.onAppPause = function() {
    resetInputs();
    if (state.gameState === "playing") {
        setGameState("paused");
    }
};

// returns currently equipped nyx skin palette object
function getActiveSkin() {
    for (let i = 0; i < SKINS.length; i += 1) {
        if (SKINS[i].id === state.selectedSkin) {
            return SKINS[i];
        }
    }
    return SKINS[0];
}

// computes total stars earned across all 100 campaign stages
function getTotalStars() {
    let total = 0;
    for (let i = 0; i < state.stars.length; i += 1) {
        total += state.stars[i] || 0;
    }
    return total;
}

// initializes canvas sizing, saved progress, listeners, back button handler, and frame loop
function initGame() {
    state.canvas = document.getElementById("gameCanvas");
    state.ctx = state.canvas.getContext("2d");

    try {
        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY) ||
            localStorage.getItem("shadow_hide_save_v2") ||
            localStorage.getItem("shadow_hide_save_v1") ||
            "{}"
        );
        if (typeof saved.unlockedLevel === "number") {
            state.unlockedLevel = Math.max(0, Math.min(LEVELS.length - 1, saved.unlockedLevel));
        }
        if (Array.isArray(saved.stars)) {
            state.stars = saved.stars.slice(0, LEVELS.length);
        }
        if (Array.isArray(saved.sRanks)) {
            state.sRanks = saved.sRanks.slice(0, LEVELS.length);
        }
        if (typeof saved.coins === "number") {
            state.coins = Math.max(0, Math.floor(saved.coins));
        }
        if (typeof saved.dailyCompletedDate === "string") {
            state.dailyCompletedDate = saved.dailyCompletedDate;
        }
        if (saved.upgrades && typeof saved.upgrades === "object") {
            state.upgrades = {
                smoke: Math.min(2, Math.max(0, saved.upgrades.smoke || 0)),
                ping: Math.min(2, Math.max(0, saved.upgrades.ping || 0)),
                cloak: Math.min(2, Math.max(0, saved.upgrades.cloak || 0)),
                stun: Math.min(2, Math.max(0, saved.upgrades.stun || 0))
            };
        }
        if (typeof saved.freePlay === "boolean") {
            state.freePlay = saved.freePlay;
        }
        if (typeof saved.selectedSkin === "string") {
            state.selectedSkin = saved.selectedSkin;
        }
        if (typeof saved.audioMode === "string") {
            state.audioMode = saved.audioMode;
        } else if (typeof saved.muted === "boolean") {
            state.audioMode = saved.muted ? "off" : "bgm";
        }
        if (typeof saved.endlessBestFloor === "number") {
            state.endlessBestFloor = Math.max(1, saved.endlessBestFloor);
        }
        if (typeof saved.endlessHighScore === "number") {
            state.endlessHighScore = Math.max(0, saved.endlessHighScore);
        }
    } catch (err) {
        state.unlockedLevel = 0;
        state.stars = [];
    }

    while (state.stars.length < LEVELS.length) {
        state.stars.push(0);
    }
    while (state.sRanks.length < LEVELS.length) {
        state.sRanks.push(0);
    }
    try {
        const storedHaptics = localStorage.getItem("hapticsEnabled");
        if (storedHaptics === "false") {
            state.hapticsEnabled = false;
        } else if (storedHaptics === "true") {
            state.hapticsEnabled = true;
        }
    } catch (err) {}
    state.currentLevel = state.unlockedLevel;
    state.activeTier = LEVELS[state.currentLevel].tier;

    for (let i = 0; i < 28; i += 1) {
        state.dustMotes.push({
            x: WALL_PAD + Math.random() * (WORLD_W - WALL_PAD * 2),
            y: TOP_SAFE + Math.random() * (ARENA_BOT - TOP_SAFE - 24),
            vx: (Math.random() - 0.5) * 9,
            vy: (Math.random() - 0.5) * 9,
            size: 1 + Math.random() * 1.5,
            phase: Math.random() * Math.PI * 2
        });
    }

    const wImg = new Image();
    wImg.onload = () => {
        state.welcomeImg = wImg;
    };
    wImg.src = "welcome_bg.jpg";

    for (let i = 0; i < 30; i += 1) {
        state.welcomeEmbers.push({
            x: Math.random(),
            y: Math.random(),
            vy: 0.04 + Math.random() * 0.07,
            vx: (Math.random() - 0.5) * 0.02,
            size: 1.2 + Math.random() * 2.2,
            color: i % 3 === 0 ? "#fb923c" : "#38bdf8",
            phase: Math.random() * Math.PI * 2
        });
    }

    const resizeCanvas = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = window.innerWidth;
        const h = window.innerHeight;
        state.canvas.width = Math.floor(w * dpr);
        state.canvas.height = Math.floor(h * dpr);
        state.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        state.scale = Math.min(w / WORLD_W, h / WORLD_H);
        state.offsetX = (w - WORLD_W * state.scale) * 0.5;
        state.offsetY = (h - WORLD_H * state.scale) * 0.5;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    state.canvas.addEventListener("touchstart", handleTouchInput, { passive: false });
    state.canvas.addEventListener("touchmove", handleTouchInput, { passive: false });
    state.canvas.addEventListener("touchend", handleTouchInput, { passive: false });
    state.canvas.addEventListener("touchcancel", handleTouchInput, { passive: false });

    state.canvas.addEventListener("mousedown", handleTouchInput);
    window.addEventListener("mousemove", handleTouchInput);
    window.addEventListener("mouseup", handleTouchInput);

    window.addEventListener("keydown", (e) => {
        if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") state.keyboard.up = true;
        if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") state.keyboard.down = true;
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") state.keyboard.left = true;
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") state.keyboard.right = true;
        if (e.key === "q" || e.key === "Q") triggerDecoyPing();
        if (e.key === "e" || e.key === "E") triggerSmokeBomb();
        if (e.key === "f" || e.key === "F" || e.key === " ") {
            e.preventDefault();
            triggerBackStun();
        }
    });

    window.addEventListener("keyup", (e) => {
        if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") state.keyboard.up = false;
        if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") state.keyboard.down = false;
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") state.keyboard.left = false;
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") state.keyboard.right = false;
    });

    document.getElementById("btnWelcomeStart").addEventListener("click", () => {
        playSound("tap");
        state.mode = "campaign";
        state.activeTier = LEVELS[state.currentLevel].tier;
        setGameState("menu");
    });

    document.getElementById("btnWelcomeContinue").addEventListener("click", () => {
        playSound("tap");
        state.mode = "campaign";
        loadLevel(state.unlockedLevel);
        setGameState("playing");
    });

    document.getElementById("btnWelcomeEndless").addEventListener("click", () => {
        playSound("tap");
        state.mode = "endless";
        state.endlessFloor = 1;
        state.endlessScore = 0;
        loadEndlessFloor(1);
        setGameState("playing");
    });

    document.getElementById("btnWelcomeDaily").addEventListener("click", () => {
        playSound("tap");
        loadDailyHeist();
        setGameState("playing");
    });

    document.getElementById("btnWelcomeArmory").addEventListener("click", () => {
        playSound("tap");
        state.armoryReturnTo = "welcome";
        setGameState("armory");
    });

    document.getElementById("btnWelcomeHowTo").addEventListener("click", () => {
        playSound("tap");
        state.howToReturnTo = "welcome";
        setGameState("howto");
    });

    document.getElementById("btnWelcomeSettings").addEventListener("click", () => {
        playSound("tap");
        setGameState("settings");
    });

    document.getElementById("btnHowToPause").addEventListener("click", () => {
        playSound("tap");
        state.howToReturnTo = "paused";
        setGameState("howto");
    });

    const exitHowTo = () => {
        playSound("tap");
        setGameState(state.howToReturnTo || "welcome");
    };
    document.getElementById("btnBackHowTo").addEventListener("click", exitHowTo);
    document.getElementById("btnDoneHowTo").addEventListener("click", exitHowTo);

    const exitSettings = () => {
        playSound("tap");
        setGameState("welcome");
    };
    document.getElementById("btnBackSettings").addEventListener("click", exitSettings);
    document.getElementById("btnDoneSettings").addEventListener("click", exitSettings);

    document.getElementById("tabSuits").addEventListener("click", () => {
        playSound("tap");
        state.armoryTab = "suits";
        setGameState("armory");
    });

    document.getElementById("tabUpgrades").addEventListener("click", () => {
        playSound("tap");
        state.armoryTab = "upgrades";
        setGameState("armory");
    });

    document.getElementById("btnMenuArmory").addEventListener("click", () => {
        playSound("tap");
        state.armoryReturnTo = "menu";
        setGameState("armory");
    });

    const exitArmory = () => {
        playSound("tap");
        setGameState(state.armoryReturnTo || "welcome");
    };
    document.getElementById("btnBackArmory").addEventListener("click", exitArmory);
    document.getElementById("btnDoneArmory").addEventListener("click", exitArmory);

    document.getElementById("btnBackWelcome").addEventListener("click", () => {
        playSound("tap");
        setGameState("welcome");
    });

    document.getElementById("btnFreePlay").addEventListener("click", () => {
        playSound("tap");
        state.freePlay = !state.freePlay;
        if (!state.freePlay && state.currentLevel > state.unlockedLevel) {
            state.currentLevel = state.unlockedLevel;
        }
        saveProgress();
        setGameState("menu");
    });

    const tierButtons = document.querySelectorAll(".tier-btn");
    for (let i = 0; i < tierButtons.length; i += 1) {
        tierButtons[i].addEventListener("click", (ev) => {
            playSound("tap");
            state.activeTier = ev.currentTarget.getAttribute("data-tier");
            setGameState("menu");
        });
    }

    document.getElementById("btnPlay").addEventListener("click", () => {
        if (!state.freePlay && state.currentLevel > state.unlockedLevel) return;
        playSound("tap");
        state.mode = "campaign";
        loadLevel(state.currentLevel);
        setGameState("playing");
    });

    document.getElementById("btnPause").addEventListener("click", () => {
        if (state.gameState === "playing") {
            playSound("tap");
            setGameState("paused");
        }
    });

    const syncAudioControls = () => {
        const label = state.audioMode === "bgm" ? "BGM" : (state.audioMode === "sfx" ? "SFX" : "OFF");
        document.getElementById("btnMute").textContent = label;
        const audioButtons = document.querySelectorAll(".seg-btn");
        for (let i = 0; i < audioButtons.length; i += 1) {
            const mode = audioButtons[i].getAttribute("data-audio");
            audioButtons[i].classList.toggle("active", mode === state.audioMode);
        }
    };
    const setAudioMode = (nextMode) => {
        state.audioMode = nextMode;
        syncAudioControls();
        saveProgress();
    };
    document.getElementById("btnMute").addEventListener("click", () => {
        const nextMode = state.audioMode === "bgm" ? "sfx" : (state.audioMode === "sfx" ? "off" : "bgm");
        setAudioMode(nextMode);
    });
    const audioButtons = document.querySelectorAll(".seg-btn");
    for (let i = 0; i < audioButtons.length; i += 1) {
        audioButtons[i].addEventListener("click", (ev) => {
            const nextMode = ev.currentTarget.getAttribute("data-audio");
            setAudioMode(nextMode);
            playSound("tap");
        });
    }
    syncAudioControls();

    document.getElementById("btnToggleHaptics").addEventListener("click", () => {
        state.hapticsEnabled = !state.hapticsEnabled;
        try {
            localStorage.setItem("hapticsEnabled", state.hapticsEnabled ? "true" : "false");
        } catch (err) {}
        playSound("tap");
        if (state.hapticsEnabled) {
            triggerHaptic(18);
        }
        setGameState("settings");
    });

    document.getElementById("btnResetProgress").addEventListener("click", () => {
        const resetBtn = document.getElementById("btnResetProgress");
        if (!state.resetArmed) {
            state.resetArmed = true;
            playSound("tap");
            resetBtn.textContent = "TAP AGAIN TO CONFIRM RESET";
            resetBtn.classList.add("confirming");
            return;
        }
        state.resetArmed = false;
        state.unlockedLevel = 0;
        state.currentLevel = 0;
        state.activeTier = "easy";
        state.freePlay = false;
        state.stars = new Array(LEVELS.length).fill(0);
        state.sRanks = new Array(LEVELS.length).fill(0);
        state.coins = 0;
        state.dailyCompletedDate = "";
        state.upgrades = { smoke: 0, ping: 0, cloak: 0, stun: 0 };
        state.selectedSkin = "rogue";
        state.endlessFloor = 1;
        state.endlessBestFloor = 1;
        state.endlessScore = 0;
        state.endlessHighScore = 0;
        state.levelFails = {};
        saveProgress();
        loadLevel(0);
        playSound("tap");
        triggerHaptic(32);
        resetBtn.textContent = "CAMPAIGN PROGRESS RESET";
        resetBtn.classList.remove("confirming");
    });

    document.getElementById("btnResume").addEventListener("click", () => {
        playSound("tap");
        setGameState("playing");
    });

    document.getElementById("btnRestartPause").addEventListener("click", () => {
        playSound("tap");
        if (state.mode === "endless") {
            loadEndlessFloor(state.endlessFloor);
        } else if (state.mode === "daily") {
            loadDailyHeist();
        } else {
            loadLevel(state.currentLevel);
        }
        setGameState("playing");
    });

    document.getElementById("btnRetry").addEventListener("click", () => {
        playSound("tap");
        if (state.mode === "endless") {
            state.endlessFloor = 1;
            state.endlessScore = 0;
            loadEndlessFloor(1);
        } else if (state.mode === "daily") {
            loadDailyHeist();
        } else {
            loadLevel(state.currentLevel);
        }
        setGameState("playing");
    });

    document.getElementById("btnReplayWin").addEventListener("click", () => {
        playSound("tap");
        if (state.mode === "endless") {
            loadEndlessFloor(state.endlessFloor);
        } else if (state.mode === "daily") {
            loadDailyHeist();
        } else {
            loadLevel(state.currentLevel);
        }
        setGameState("playing");
    });

    document.getElementById("btnNextLevel").addEventListener("click", () => {
        playSound("tap");
        if (state.mode === "endless") {
            state.endlessFloor += 1;
            loadEndlessFloor(state.endlessFloor);
            setGameState("playing");
        } else if (state.mode === "daily") {
            state.mode = "campaign";
            state.activeTier = LEVELS[state.currentLevel].tier;
            setGameState("menu");
        } else {
            const next = (state.currentLevel + 1) % LEVELS.length;
            state.currentLevel = next;
            state.activeTier = LEVELS[next].tier;
            loadLevel(next);
            setGameState("playing");
        }
    });

    const goMenu = () => {
        playSound("tap");
        if (state.mode === "endless" || state.mode === "daily") {
            setGameState("welcome");
        } else {
            state.activeTier = LEVELS[state.currentLevel].tier;
            setGameState("menu");
        }
    };
    document.getElementById("btnMenuPause").addEventListener("click", goMenu);
    document.getElementById("btnMenuCaught").addEventListener("click", goMenu);
    document.getElementById("btnMenuWin").addEventListener("click", goMenu);

    window.handleAndroidBack = handleAndroidBack;
    document.addEventListener("visibilitychange", () => {
        if (document.hidden && typeof window.onAppPause === "function") {
            window.onAppPause();
        }
    });
    window.addEventListener("blur", () => {
        if (typeof window.onAppPause === "function") {
            window.onAppPause();
        }
    });

    loadLevel(state.currentLevel);
    setGameState("welcome");

    const tick = (ts) => {
        if (!state.lastTimestamp) {
            state.lastTimestamp = ts;
        }
        const dt = Math.min(0.05, Math.max(0, (ts - state.lastTimestamp) / 1000));
        state.lastTimestamp = ts;

        if (state.gameState === "playing") {
            updateGame(dt);
        } else if (state.gameState === "catching") {
            updateVisualEffects(dt);
            state.catchingTimer -= dt;
            if (state.shotEffect) {
                state.shotEffect.elapsed += dt;
            }
            if (state.shakeTime > 0) {
                state.shakeTime = Math.max(0, state.shakeTime - dt);
            }
            if (state.catchingTimer <= 0) {
                playSound("caught");
                setGameState("caught");
            }
        } else if (state.gameState === "winning") {
            updateVisualEffects(dt);
            state.winningTimer -= dt;
            if (state.winningTimer <= 0) {
                setGameState("won");
            }
        } else {
            updateVisualEffects(dt);
        }
        renderGame();
        window.requestAnimationFrame(tick);
    };

    window.requestAnimationFrame(tick);
}

// handles android hardware back button navigation cleanly across screens
function handleAndroidBack() {
    if (state.gameState === "playing") {
        setGameState("paused");
        return "handled";
    }
    if (state.gameState === "paused") {
        setGameState("playing");
        return "handled";
    }
    if (state.gameState === "caught" || state.gameState === "won") {
        setGameState((state.mode === "endless" || state.mode === "daily") ? "welcome" : "menu");
        return "handled";
    }
    if (state.gameState === "howto") {
        setGameState(state.howToReturnTo || "welcome");
        return "handled";
    }
    if (state.gameState === "settings") {
        setGameState("welcome");
        return "handled";
    }
    if (state.gameState === "armory") {
        setGameState(state.armoryReturnTo || "welcome");
        return "handled";
    }
    if (state.gameState === "menu") {
        setGameState("welcome");
        return "handled";
    }
    return "exit";
}

// persists unlocked progress, stars, s-ranks, coins, upgrades, skin, and scores
function saveProgress() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
            unlockedLevel: state.unlockedLevel,
            stars: state.stars,
            sRanks: state.sRanks,
            coins: state.coins,
            dailyCompletedDate: state.dailyCompletedDate,
            upgrades: state.upgrades,
            freePlay: state.freePlay,
            selectedSkin: state.selectedSkin,
            audioMode: state.audioMode,
            endlessBestFloor: state.endlessBestFloor,
            endlessHighScore: state.endlessHighScore
        }));
    } catch (err) {}
}

// spawns colorful 3d tumbling confetti ribbons from exit and top of screen
function spawnConfetti(originX, originY, count) {
    const colors = ["#fde047", "#38bdf8", "#34d399", "#fb7185", "#a78bfa", "#fb923c", "#f8fafc"];
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const sx = state.offsetX + originX * state.scale;
    const sy = state.offsetY + originY * state.scale;

    for (let i = 0; i < count; i += 1) {
        const fromPortal = i < count * 0.55;
        const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        const spd = 180 + Math.random() * 340;
        state.confetti.push({
            x: fromPortal ? sx + (Math.random() - 0.5) * 30 : Math.random() * vw,
            y: fromPortal ? sy : -12 - Math.random() * (vh * 0.35),
            vx: fromPortal ? Math.cos(ang) * spd : (Math.random() - 0.5) * 90,
            vy: fromPortal ? Math.sin(ang) * spd - 60 : 120 + Math.random() * 190,
            w: 6 + Math.random() * 6,
            h: 4 + Math.random() * 4,
            rot: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 11,
            spinPhase: Math.random() * Math.PI * 2,
            spinSpeed: 6 + Math.random() * 7,
            life: 2.6 + Math.random() * 1.4,
            color: colors[i % colors.length]
        });
    }
}

// computes shortest collision free corner turning path around wall bars
function computeSmartPath(startX, startY, goalX, goalY, walls, radius) {
    const rCheck = radius || 13.5;
    if (segmentClearOfWalls(startX, startY, goalX, goalY, rCheck, walls)) {
        return [{ x: goalX, y: goalY }];
    }

    const step = 16;
    const cols = 21;
    const rows = 36;
    const ox = 48;
    const oy = 108;

    const walkable = new Uint8Array(cols * rows);
    for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
            const wx = ox + c * step;
            const wy = oy + r * step;
            if (!circleHitsWalls(wx, wy, rCheck, walls)) {
                walkable[r * cols + c] = 1;
            }
        }
    }

    const findNearestWalkable = (px, py) => {
        let bestIdx = -1;
        let bestDist = Infinity;
        for (let r = 0; r < rows; r += 1) {
            for (let c = 0; c < cols; c += 1) {
                const idx = r * cols + c;
                if (!walkable[idx]) continue;
                const d = Math.hypot((ox + c * step) - px, (oy + r * step) - py);
                if (d < bestDist) {
                    bestDist = d;
                    bestIdx = idx;
                }
            }
        }
        return bestIdx;
    };

    const sIdx = findNearestWalkable(startX, startY);
    const gIdx = findNearestWalkable(goalX, goalY);
    if (sIdx < 0 || gIdx < 0) return [{ x: goalX, y: goalY }];

    const parent = new Int32Array(cols * rows);
    parent.fill(-1);
    const visited = new Uint8Array(cols * rows);
    const queue = [sIdx];
    visited[sIdx] = 1;

    const dirs = [
        [1, 0], [-1, 0], [0, 1], [0, -1],
        [1, 1], [1, -1], [-1, 1], [-1, -1]
    ];

    let found = false;
    let head = 0;
    while (head < queue.length) {
        const cur = queue[head];
        head += 1;
        if (cur === gIdx) {
            found = true;
            break;
        }
        const cc = cur % cols;
        const cr = Math.floor(cur / cols);
        for (let d = 0; d < dirs.length; d += 1) {
            const dc = dirs[d][0];
            const dr = dirs[d][1];
            const nc = cc + dc;
            const nr = cr + dr;
            if (nc < 0 || nc >= cols || nr < 0 || nr >= rows) continue;
            const nIdx = nr * cols + nc;
            if (!walkable[nIdx] || visited[nIdx]) continue;
            if (dc !== 0 && dr !== 0) {
                if (!walkable[cr * cols + nc] || !walkable[nr * cols + cc]) continue;
            }
            visited[nIdx] = 1;
            parent[nIdx] = cur;
            queue.push(nIdx);
        }
    }

    if (!found) {
        return [{ x: goalX, y: goalY }];
    }

    const raw = [];
    let trace = gIdx;
    while (trace !== -1 && trace !== sIdx) {
        const tc = trace % cols;
        const tr = Math.floor(trace / cols);
        raw.push({ x: ox + tc * step, y: oy + tr * step });
        trace = parent[trace];
    }
    raw.reverse();

    const endX = ox + (gIdx % cols) * step;
    const endY = oy + Math.floor(gIdx / cols) * step;
    if (segmentClearOfWalls(endX, endY, goalX, goalY, rCheck, walls)) {
        raw.push({ x: goalX, y: goalY });
    }
    if (raw.length === 0) {
        raw.push({ x: endX, y: endY });
    }

    const smoothed = [];
    let anchor = { x: startX, y: startY };
    let cursor = 0;
    while (cursor < raw.length) {
        let furthest = cursor;
        for (let j = raw.length - 1; j > cursor; j -= 1) {
            if (segmentClearOfWalls(anchor.x, anchor.y, raw[j].x, raw[j].y, rCheck, walls)) {
                furthest = j;
                break;
            }
        }
        smoothed.push(raw[furthest]);
        anchor = raw[furthest];
        cursor = furthest + 1;
    }
    return smoothed;
}

// spawns a helpful support item on an open reachable floor tile near nyx
function spawnSupportDrop(kindOverride) {
    const p = state.player;
    const kinds = ["cloak", "emp", "time"];
    const kind = kindOverride || kinds[(state.currentLevel + (state.levelFails[state.currentLevel] || 0)) % kinds.length];

    let best = null;
    let bestScore = Infinity;
    for (let gy = 140; gy <= 635; gy += 38) {
        for (let gx = 64; gx <= 356; gx += 42) {
            if (circleHitsWalls(gx, gy, 20, state.walls)) continue;
            const d = Math.hypot(gx - p.x, gy - p.y);
            if (d < 45 || d > 220) continue;
            const score = Math.abs(d - 95);
            if (score < bestScore && verifyLevelConnectivity(state.walls, p, [{ x: gx, y: gy }])) {
                bestScore = score;
                best = { x: gx, y: gy };
            }
        }
    }

    if (!best) {
        best = { x: p.x, y: Math.max(125, p.y - 52) };
    }

    state.supportItems.push({
        x: best.x,
        y: best.y,
        kind: kind,
        collected: false,
        bob: 0
    });
    state.supportSpawnedThisRun = true;
    state.popups.push({
        x: best.x,
        y: best.y - 12,
        text: "SUPPORT DROP!",
        color: "#c084fc",
        life: 1.3,
        maxLife: 1.3
    });
}

// tosses a sound decoy ping ahead of nyx to lure nearby wardens
function triggerDecoyPing() {
    if (state.gameState !== "playing" || state.player.pingCooldown > 0) return;
    const p = state.player;
    let dx = Math.cos(p.angle);
    let dy = Math.sin(p.angle);
    if (state.seekers.length > 0) {
        let bestS = state.seekers[0];
        let bestD = Infinity;
        for (let i = 0; i < state.seekers.length; i += 1) {
            const d = Math.hypot(state.seekers[i].x - p.x, state.seekers[i].y - p.y);
            if (d < bestD) {
                bestD = d;
                bestS = state.seekers[i];
            }
        }
        if (bestD > 10) {
            dx = (bestS.x - p.x) / bestD;
            dy = (bestS.y - p.y) / bestD;
        }
    }

    let tx = Math.max(52, Math.min(WORLD_W - 52, p.x + dx * 92));
    let ty = Math.max(112, Math.min(668, p.y + dy * 92));
    if (circleHitsWalls(tx, ty, 14, state.walls)) {
        tx = p.x;
        ty = p.y;
    }

    const pingLvl = state.upgrades.ping || 0;
    p.pingCooldown = pingLvl === 2 ? 2.8 : (pingLvl === 1 ? 4.0 : 5.5);
    state.decoys.push({ x: tx, y: ty, life: 4.0, maxLife: 4.0 });
    state.popups.push({ x: tx, y: ty - 12, text: "DECOY PING!", color: "#fde047", life: 0.95, maxLife: 0.95 });
    playSound("ping");
    triggerHaptic(22);

    // alert nearby wardens to walk toward the decoy sound
    for (let i = 0; i < state.seekers.length; i += 1) {
        const s = state.seekers[i];
        if (s.stunnedTimer <= 0 && Math.hypot(s.x - tx, s.y - ty) < 225) {
            s.investigate = { x: tx, y: ty, timer: 3.4 };
            s.investigatePath = computeSmartPath(s.x, s.y, tx, ty, state.walls, s.r);
            s.investigateRepath = 0.4;
        }
    }
}

// finds an enemy behind or flanking nyx within takedown range
function findStunnableTarget() {
    const p = state.player;
    if (state.empTimer > 0) return null;
    let best = null;
    let bestD = Infinity;
    for (let i = 0; i < state.seekers.length; i += 1) {
        const s = state.seekers[i];
        if (s.stunnedTimer > 0 || s.kind === "drone") continue;
        const dx = p.x - s.x;
        const dy = p.y - s.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 52) continue;
        if (!hasLineOfSight(s.x, s.y, p.x, p.y)) continue;
        if (p.cloakTimer > 0 || p.hidden) {
            if (dist < bestD) {
                bestD = dist;
                best = s;
            }
            continue;
        }
        const angToPlayer = Math.atan2(dy, dx);
        let diff = Math.abs(angToPlayer - s.angle);
        while (diff > Math.PI) diff = Math.abs(diff - Math.PI * 2);
        const blindThreshold = s.coneHalfAngle + (s.kind === "boss" ? 0.38 : 0.08);
        if (diff > blindThreshold && dist < bestD) {
            bestD = dist;
            best = s;
        }
    }
    return best;
}

// silently knocks out a flanked warden for several seconds
function triggerBackStun() {
    if (state.gameState !== "playing") return;
    const target = findStunnableTarget();
    if (!target) {
        playSound("tap");
        return;
    }
    const stunLvl = state.upgrades.stun || 0;
    const baseDur = stunLvl === 2 ? 10.5 : (stunLvl === 1 ? 8.0 : 6.0);
    const dur = target.kind === "boss" ? Math.max(4.5, baseDur * 0.68) : baseDur;
    target.stunnedTimer = dur;
    target.alert = 0;
    target.spotting = false;
    target.chaseTimer = 0;
    target.chaseTarget = null;
    target.chasePath = [];
    target.investigate = null;
    target.investigatePath = [];
    target.returnPath = [];

    state.popups.push({
        x: target.x,
        y: target.y - 18,
        text: (target.kind === "boss" ? "BOSS " : "") + "KO " + Math.round(dur) + "S!",
        color: "#a78bfa",
        life: 1.2,
        maxLife: 1.2
    });
    for (let i = 0; i < 14; i += 1) {
        const a = (Math.PI * 2 * i) / 14;
        state.particles.push({
            x: target.x,
            y: target.y,
            vx: Math.cos(a) * 85,
            vy: Math.sin(a) * 85,
            life: 0.45,
            maxLife: 0.45,
            size: 3,
            color: i % 2 === 0 ? "#a78bfa" : "#38bdf8"
        });
    }
    playSound("stun");
    triggerHaptic(36);
}

// deploys a temporary smoke cloud at nyx position to hide in open corridors
function triggerSmokeBomb() {
    if (state.gameState !== "playing" || state.player.smokeCharges <= 0) return;
    const p = state.player;
    p.smokeCharges -= 1;
    state.smokeClouds.push({ x: p.x, y: p.y, r: 48, life: 5.5, maxLife: 5.5 });
    state.popups.push({ x: p.x, y: p.y - 14, text: "SMOKE SCREEN!", color: "#94a3b8", life: 1.0, maxLife: 1.0 });
    playSound("hide");
    triggerHaptic(28);
    for (let i = 0; i < 16; i += 1) {
        const a = (Math.PI * 2 * i) / 16;
        state.particles.push({
            x: p.x,
            y: p.y,
            vx: Math.cos(a) * (35 + Math.random() * 35),
            vy: Math.sin(a) * (35 + Math.random() * 35),
            life: 0.65,
            maxLife: 0.65,
            size: 6,
            color: "rgba(148, 163, 184, 0.5)"
        });
    }
}

// populates runtime arena entities from a level definition object
function applyLevelDefinition(def, stageLabel, hudBadgeText, pauseTitle) {
    state.activeLevelDef = def;
    state.timeLeft = def.timeLimit;
    state.wasAlerted = false;
    state.caughtReason = "";
    state.supportSpawnedThisRun = false;
    state.empTimer = 0;
    state.securityHacked = false;
    state.runGemCoins = 0;
    state.lastCoinGain = 0;
    state.sRankEarnedThisRun = false;
    state.particles = [];
    state.confetti = [];
    state.popups = [];
    state.afterimages = [];
    state.supportItems = [];
    state.smokeClouds = [];
    state.decoys = [];
    state.noiseRipples = [];
    state.shotEffect = null;
    state.catchingTimer = 0;
    state.winningTimer = 0;
    state.shakeTime = 0;

    state.player.x = def.playerStart.x;
    state.player.y = def.playerStart.y;
    state.player.vx = 0;
    state.player.vy = 0;
    state.player.angle = -Math.PI / 2;
    state.player.stride = 0;
    state.player.moving = false;
    state.player.stepAccum = 0;
    state.player.boostTimer = 0;
    state.player.cloakTimer = 0;
    state.player.trailTimer = 0;
    state.player.tunnelCooldown = 0;
    state.player.hidden = false;
    state.player.hideSpotKind = "";
    state.player.pingCooldown = 0;
    state.player.smokeCharges = 2 + (state.upgrades.smoke || 0);
    state.player.moveTarget = null;
    state.player.path = [];

    state.walls = def.walls.map((w) => ({ ...w }));
    state.hideSpots = def.hideSpots.map((h) => ({ ...h }));
    state.keys = def.keys.map((k) => ({ x: k.x, y: k.y, collected: false, bob: Math.random() * 6.28 }));
    state.gems = (def.gems || []).map((g) => ({ x: g.x, y: g.y, collected: false, bob: Math.random() * 6.28 }));
    state.tunnels = (def.tunnels || []).map((tn, idx) => ({
        x: tn.x,
        y: tn.y,
        pairIndex: idx === 0 ? 1 : 0
    }));
    state.noiseTiles = (def.noiseTiles || []).map((nt) => ({
        x: nt.x,
        y: nt.y,
        r: nt.r || 21,
        kind: nt.kind || "glass",
        cooldown: 0
    }));
    state.boosts = (def.boosts || []).map((b) => ({ x: b.x, y: b.y, collected: false, bob: Math.random() * 6.28 }));
    state.terminals = (def.terminals || []).map((t) => ({ x: t.x, y: t.y, progress: 0, hacked: false }));
    state.cameras = (def.cameras || []).map((c) => ({ ...c, angle: c.baseAngle, alert: 0 }));
    state.lasers = (def.lasers || []).map((l) => ({ ...l, active: false, warning: false }));
    state.vents = (def.vents || []).map((v) => ({ ...v, nextPuff: Math.random() * 1.4 }));
    state.keysCollected = 0;
    state.gemsCollected = 0;
    state.exit = { ...def.exit };

    state.seekers = def.seekers.map((s, idx) => {
        const p0 = s.waypoints[0];
        const p1 = s.waypoints[1] || p0;
        const initAngle = Math.atan2(p1.y - p0.y, p1.x - p0.x);
        return {
            kind: s.kind || "warden",
            x: p0.x,
            y: p0.y,
            r: s.kind === "boss" ? 18 : (s.kind === "drone" ? 13 : 15),
            waypoints: s.waypoints.map((wp) => ({ ...wp })),
            wpIndex: 1 % s.waypoints.length,
            roamPath: [],
            chasePath: [],
            returnPath: [],
            investigatePath: [],
            returnRepath: 0,
            investigateRepath: 0,
            chaseTarget: null,
            chaseTimer: 0,
            chaseRepath: 0,
            pauseTimer: 0,
            stunnedTimer: 0,
            scanBaseAngle: initAngle,
            dirChangeTimer: 2.5 + (idx % 3) * 1.1 + Math.random() * 2.2,
            speed: s.speed,
            angle: initAngle,
            stride: Math.random() * 6.28,
            coneRange: s.coneRange,
            coneHalfAngle: s.coneHalfAngle,
            sonarRange: s.kind === "drone" ? 68 : 0,
            investigate: null,
            alert: 0,
            spotting: false
        };
    });

    // precompute open corridor roam nodes for unpredictable higher level enemy paths
    state.roamNodes = [];
    for (let ry = 135; ry <= 640; ry += 48) {
        for (let rx = 62; rx <= 358; rx += 48) {
            if (!circleHitsWalls(rx, ry, 17, state.walls)) {
                state.roamNodes.push({ x: rx, y: ry });
            }
        }
    }

    state.joy.active = false;
    state.joy.engaged = false;
    state.joy.dx = 0;
    state.joy.dy = 0;

    document.getElementById("hudLevel").textContent = stageLabel;
    const diffBadge = document.getElementById("hudDiff");
    diffBadge.textContent = hudBadgeText;
    diffBadge.className = "diff-tag diff-" + def.tier;
    document.getElementById("hudKeys").textContent = "0/" + state.keys.length;
    document.getElementById("pauseLevelLabel").textContent = pauseTitle;
}

// loads a campaign stage by index
function loadLevel(levelIndex) {
    state.mode = "campaign";
    const idx = Math.max(0, Math.min(LEVELS.length - 1, levelIndex));
    state.currentLevel = idx;
    const def = LEVELS[idx];
    const modTag = def.special === "boss" ? " [BOSS]" : (def.special === "blackout" ? " [BLACKOUT]" : "");
    applyLevelDefinition(
        def,
        "LVL " + (idx + 1),
        def.special === "boss" ? "BOSS" : (def.special === "blackout" ? "DARK" : TIER_THEMES[def.tier].label),
        "Stage " + (idx + 1) + " - " + def.name + modTag
    );
    if ((state.levelFails[idx] || 0) >= 2) {
        spawnSupportDrop();
    }
}

// loads a daily seeded vault heist based on current calendar date
function loadDailyHeist() {
    state.mode = "daily";
    const daily = getDailyInfo();
    const def = generateProceduralLevel(daily.seed, false, "daily");
    applyLevelDefinition(
        def,
        "DAILY",
        "DAILY",
        "Daily Vault " + daily.label + " - " + def.name
    );
    if ((state.levelFails["d_" + daily.key] || 0) >= 2) {
        spawnSupportDrop();
    }
}

// loads an endless vault floor procedurally
function loadEndlessFloor(floorNum) {
    state.mode = "endless";
    state.endlessFloor = floorNum;
    const def = generateProceduralLevel(floorNum, true);
    applyLevelDefinition(
        def,
        "FL " + floorNum,
        "ENDLESS",
        "Endless Vault - Floor " + floorNum + " (Score: " + state.endlessScore + ")"
    );
    if ((state.levelFails["e_" + floorNum] || 0) >= 2) {
        spawnSupportDrop();
    }
}

// builds crisp three star criteria rows for pause and victory screens
function renderStarCriteria(containerId, def, timeLeft, wasAlerted, isFinished) {
    const el = document.getElementById(containerId);
    if (!el) return;

    if (state.mode === "endless") {
        el.innerHTML = "";
        const row = document.createElement("div");
        row.className = "crit-row met";
        row.innerHTML = '<span class="crit-icon">FL</span><span>Floor ' + state.endlessFloor + " | Score: " + state.endlessScore + " | Best Floor: " + state.endlessBestFloor + "</span>";
        el.appendChild(row);
        return;
    }

    const t2 = Math.ceil(def.timeLimit * 0.35);
    const t3 = Math.ceil(def.timeLimit * 0.5);
    const ts = Math.ceil(def.timeLimit * 0.65);
    const star1Met = isFinished;
    const star2Met = timeLeft >= def.timeLimit * 0.35;
    const star3Met = timeLeft >= def.timeLimit * 0.5 && !wasAlerted;
    const sRankMet = timeLeft >= def.timeLimit * 0.65 && !wasAlerted;

    const rows = [
        {
            badge: "1S",
            met: star1Met,
            label: isFinished ? "1 Star - Reached the vault exit" : "1 Star - Escape before timer hits zero"
        },
        {
            badge: "2S",
            met: star2Met,
            label: "2 Stars - Finish with " + t2 + "s+ remaining (35% time)"
        },
        {
            badge: "3S",
            met: star3Met,
            label: "3 Stars - " + t3 + "s+ left and never spotted (" + (wasAlerted ? "spotted" : "ghost intact") + ")"
        },
        {
            badge: "S",
            met: sRankMet,
            label: "S-Rank - " + ts + "s+ left and never spotted (+bonus coins)"
        }
    ];

    el.innerHTML = "";
    for (let i = 0; i < rows.length; i += 1) {
        const r = rows[i];
        const div = document.createElement("div");
        div.className = "crit-row " + (r.met ? "met" : "missed");
        div.innerHTML = '<span class="crit-icon">' + r.badge + "</span><span>" + r.label + "</span>";
        el.appendChild(div);
    }
}

// transitions between welcome, armory, mission select, playing, catching, winning, and modals
function setGameState(nextState) {
    state.gameState = nextState;
    state.resetArmed = false;

    try {
        if (window.AndroidBridge && typeof window.AndroidBridge.setCanExitOnBack === "function") {
            window.AndroidBridge.setCanExitOnBack(nextState === "welcome");
        }
    } catch (e) {}

    const hud = document.getElementById("hud");
    const stealth = document.getElementById("stealthStatus");
    const welcomeOverlay = document.getElementById("welcomeOverlay");
    const menuOverlay = document.getElementById("menuOverlay");
    const armoryOverlay = document.getElementById("armoryOverlay");
    const pauseOverlay = document.getElementById("pauseOverlay");
    const howToOverlay = document.getElementById("howToOverlay");
    const settingsOverlay = document.getElementById("settingsOverlay");
    const caughtOverlay = document.getElementById("caughtOverlay");
    const winOverlay = document.getElementById("winOverlay");

    hud.classList.add("hidden");
    stealth.classList.add("hidden");
    welcomeOverlay.classList.add("hidden");
    menuOverlay.classList.add("hidden");
    armoryOverlay.classList.add("hidden");
    pauseOverlay.classList.add("hidden");
    howToOverlay.classList.add("hidden");
    settingsOverlay.classList.add("hidden");
    caughtOverlay.classList.add("hidden");
    winOverlay.classList.add("hidden");

    if (nextState === "welcome") {
        document.getElementById("btnWelcomeContinue").textContent = "QUICK PLAY STAGE " + (state.unlockedLevel + 1);
        document.getElementById("btnWelcomeEndless").textContent = "ENDLESS (BEST FL " + state.endlessBestFloor + ")";
        const daily = getDailyInfo();
        document.getElementById("btnWelcomeDaily").textContent =
            state.dailyCompletedDate === daily.key ? "DAILY CLEARED" : "DAILY HEIST";
        welcomeOverlay.classList.remove("hidden");
    } else if (nextState === "playing" || nextState === "catching" || nextState === "winning") {
        hud.classList.remove("hidden");
        stealth.classList.remove("hidden");
    } else if (nextState === "paused") {
        hud.classList.remove("hidden");
        renderStarCriteria("pauseCriteriaList", state.activeLevelDef, state.timeLeft, state.wasAlerted, false);
        pauseOverlay.classList.remove("hidden");
    } else if (nextState === "howto") {
        howToOverlay.classList.remove("hidden");
        renderFieldManualGuides();
    } else if (nextState === "settings") {
        const audioButtons = document.querySelectorAll(".seg-btn");
        for (let i = 0; i < audioButtons.length; i += 1) {
            const mode = audioButtons[i].getAttribute("data-audio");
            audioButtons[i].classList.toggle("active", mode === state.audioMode);
        }
        const hapBtn = document.getElementById("btnToggleHaptics");
        hapBtn.textContent = state.hapticsEnabled ? "ON" : "OFF";
        hapBtn.classList.toggle("on", state.hapticsEnabled);
        const resetBtn = document.getElementById("btnResetProgress");
        resetBtn.textContent = "RESET CAMPAIGN PROGRESS";
        resetBtn.classList.remove("confirming");
        settingsOverlay.classList.remove("hidden");
    } else if (nextState === "caught") {
        if (state.mode === "endless") {
            state.levelFails["e_" + state.endlessFloor] = (state.levelFails["e_" + state.endlessFloor] || 0) + 1;
            document.getElementById("btnRetry").textContent = "NEW ENDLESS RUN";
            document.getElementById("btnMenuCaught").textContent = "WELCOME";
        } else if (state.mode === "daily") {
            const daily = getDailyInfo();
            state.levelFails["d_" + daily.key] = (state.levelFails["d_" + daily.key] || 0) + 1;
            document.getElementById("btnRetry").textContent = "RETRY DAILY";
            document.getElementById("btnMenuCaught").textContent = "WELCOME";
        } else {
            state.levelFails[state.currentLevel] = (state.levelFails[state.currentLevel] || 0) + 1;
            document.getElementById("btnRetry").textContent = "TRY AGAIN";
            document.getElementById("btnMenuCaught").textContent = "MISSION SELECT";
        }
        document.getElementById("caughtReason").textContent = state.caughtReason || "A Warden spotted Nyx and fired a stun shot.";
        caughtOverlay.classList.remove("hidden");
    } else if (nextState === "won") {
        const def = state.activeLevelDef;
        const sRankEl = document.getElementById("winSRank");
        if (state.mode === "endless") {
            state.endlessScore += Math.round(100 + state.timeLeft * 3 + (state.wasAlerted ? 0 : 60) + state.gemsCollected * 75);
            state.coins += state.runGemCoins;
            if (state.endlessFloor + 1 > state.endlessBestFloor) {
                state.endlessBestFloor = state.endlessFloor + 1;
            }
            if (state.endlessScore > state.endlessHighScore) {
                state.endlessHighScore = state.endlessScore;
            }
            saveProgress();
            if (sRankEl) sRankEl.classList.add("hidden");
            document.getElementById("winStars").innerHTML = "";
            document.getElementById("winSummary").textContent =
                "Floor " + state.endlessFloor + " cleared - Score " + state.endlessScore +
                (state.runGemCoins > 0 ? " (+" + state.runGemCoins + " Coins)" : "");
            renderStarCriteria("winCriteriaList", def, state.timeLeft, state.wasAlerted, true);
            document.getElementById("btnNextLevel").textContent = "NEXT FLOOR (" + (state.endlessFloor + 1) + ")";
            document.getElementById("btnMenuWin").textContent = "WELCOME";
        } else if (state.mode === "daily") {
            const daily = getDailyInfo();
            const ratio = state.timeLeft / def.timeLimit;
            let earned = 1;
            if (ratio >= 0.35) earned = 2;
            if (ratio >= 0.5 && !state.wasAlerted) earned = 3;
            const sRank = ratio >= 0.65 && !state.wasAlerted;
            const firstClear = state.dailyCompletedDate !== daily.key;
            const coinGain = (firstClear ? 100 : 25) + state.runGemCoins + (sRank ? 20 : 0);
            state.coins += coinGain;
            state.dailyCompletedDate = daily.key;
            saveProgress();

            if (sRankEl) sRankEl.classList.toggle("hidden", !sRank);
            const starsRow = document.getElementById("winStars");
            starsRow.innerHTML = "";
            for (let i = 1; i <= 3; i += 1) {
                const el = document.createElement("div");
                el.className = "star-badge" + (i <= earned ? " lit" : "");
                el.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>';
                starsRow.appendChild(el);
            }
            document.getElementById("winSummary").textContent =
                (firstClear ? "Daily Vault bonus! " : "Daily cleared! ") + "+" + coinGain + " Coins";
            renderStarCriteria("winCriteriaList", def, state.timeLeft, state.wasAlerted, true);
            document.getElementById("btnNextLevel").textContent = "MISSION SELECT";
            document.getElementById("btnMenuWin").textContent = "WELCOME";
        } else {
            state.levelFails[state.currentLevel] = 0;
            const ratio = state.timeLeft / def.timeLimit;
            let earned = 1;
            if (ratio >= 0.35) earned = 2;
            if (ratio >= 0.5 && !state.wasAlerted) earned = 3;
            const sRank = ratio >= 0.65 && !state.wasAlerted;
            const prevStars = state.stars[state.currentLevel] || 0;
            const prevSRank = state.sRanks[state.currentLevel] || 0;

            const tierBase = def.tier === "veryhard" ? 50 : (def.tier === "hard" ? 35 : (def.tier === "moderate" ? 25 : 15));
            const firstClearBonus = prevStars === 0 ? 15 : 0;
            const sBonus = (sRank && !prevSRank) ? 25 : (sRank ? 10 : 0);
            const coinGain = tierBase + firstClearBonus + state.runGemCoins + sBonus;
            state.coins += coinGain;

            if (earned > prevStars) {
                state.stars[state.currentLevel] = earned;
            }
            if (sRank) {
                state.sRanks[state.currentLevel] = 1;
            }
            if (state.currentLevel + 1 > state.unlockedLevel && state.currentLevel + 1 < LEVELS.length) {
                state.unlockedLevel = state.currentLevel + 1;
            }
            saveProgress();

            if (sRankEl) sRankEl.classList.toggle("hidden", !sRank);
            const starsRow = document.getElementById("winStars");
            starsRow.innerHTML = "";
            for (let i = 1; i <= 3; i += 1) {
                const el = document.createElement("div");
                el.className = "star-badge" + (i <= earned ? " lit" : "");
                el.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>';
                starsRow.appendChild(el);
            }

            document.getElementById("winSummary").textContent =
                Math.ceil(state.timeLeft) + "s left" +
                (state.wasAlerted ? " - spotted briefly" : " - pure ghost") +
                " | +" + coinGain + " Coins";
            renderStarCriteria("winCriteriaList", def, state.timeLeft, state.wasAlerted, true);

            const nextBtn = document.getElementById("btnNextLevel");
            nextBtn.textContent = state.currentLevel === LEVELS.length - 1 ? "PLAY FROM STAGE 1" : "NEXT STAGE";
            document.getElementById("btnMenuWin").textContent = "MISSION SELECT";
        }

        spawnConfetti(state.exit.x, state.exit.y, 55);
        triggerHaptic(45);
        winOverlay.classList.remove("hidden");
    } else if (nextState === "armory") {
        const totalStars = getTotalStars();
        document.getElementById("armoryStars").textContent = totalStars + " S";
        document.getElementById("armoryCoins").textContent = state.coins + " C";

        const isSuits = state.armoryTab !== "upgrades";
        document.getElementById("tabSuits").classList.toggle("active", isSuits);
        document.getElementById("tabUpgrades").classList.toggle("active", !isSuits);
        const list = document.getElementById("skinList");
        const uList = document.getElementById("upgradeList");
        list.classList.toggle("hidden", !isSuits);
        uList.classList.toggle("hidden", isSuits);
        list.innerHTML = "";
        uList.innerHTML = "";

        if (isSuits) {
            for (let i = 0; i < SKINS.length; i += 1) {
                const sk = SKINS[i];
                const unlocked = state.freePlay || totalStars >= sk.starsRequired;
                const equipped = state.selectedSkin === sk.id;

                const card = document.createElement("div");
                card.className = "skin-card" + (equipped ? " equipped" : "") + (!unlocked ? " locked" : "");

                const swatch = document.createElement("div");
                swatch.className = "skin-swatch";
                swatch.style.background = "linear-gradient(135deg, " + sk.hood + ", " + sk.scarfA + ")";
                const visor = document.createElement("div");
                visor.className = "skin-visor";
                visor.style.background = sk.goggles;
                visor.style.boxShadow = "0 0 8px " + sk.glow;
                swatch.appendChild(visor);

                const info = document.createElement("div");
                info.className = "skin-info";
                info.innerHTML = '<div class="skin-name">' + sk.name + '</div><div class="skin-desc">' + sk.desc + "</div>";

                const btn = document.createElement("button");
                if (!unlocked) {
                    btn.className = "skin-btn locked";
                    btn.disabled = true;
                    btn.textContent = sk.starsRequired + " STARS";
                } else if (equipped) {
                    btn.className = "skin-btn active";
                    btn.textContent = "EQUIPPED";
                } else {
                    btn.className = "skin-btn equip";
                    btn.textContent = "EQUIP";
                    btn.addEventListener("click", () => {
                        playSound("tap");
                        triggerHaptic(18);
                        state.selectedSkin = sk.id;
                        saveProgress();
                        setGameState("armory");
                    });
                }

                card.appendChild(swatch);
                card.appendChild(info);
                card.appendChild(btn);
                list.appendChild(card);
            }
        } else {
            const tags = { smoke: "SMK", ping: "PNG", cloak: "BAT", stun: "KO" };
            for (let i = 0; i < UPGRADES.length; i += 1) {
                const up = UPGRADES[i];
                const lvl = state.upgrades[up.id] || 0;
                const maxed = lvl >= up.maxLevel;
                const nextCost = maxed ? 0 : up.costs[lvl];
                const affordable = !maxed && state.coins >= nextCost;

                const card = document.createElement("div");
                card.className = "skin-card" + (maxed ? " equipped" : "");

                const swatch = document.createElement("div");
                swatch.className = "skin-swatch";
                swatch.style.background = maxed ? "linear-gradient(135deg, #065f46, #10b981)" : "linear-gradient(135deg, #1e293b, #334155)";
                swatch.style.color = maxed ? "#ecfdf5" : "#fde047";
                swatch.style.fontSize = "11px";
                swatch.style.fontWeight = "900";
                swatch.textContent = tags[up.id] || "MOD";

                const info = document.createElement("div");
                info.className = "skin-info";
                const statText = maxed ? "MAXED (" + up.badges[up.maxLevel - 1] + ")" : ("LVL " + lvl + "/" + up.maxLevel + " - " + up.badges[lvl]);
                info.innerHTML = '<div class="skin-name">' + up.name + '</div><div class="skin-desc">' + up.desc + " (" + statText + ")</div>";

                const btn = document.createElement("button");
                if (maxed) {
                    btn.className = "skin-btn active";
                    btn.disabled = true;
                    btn.textContent = "MAXED";
                } else if (affordable) {
                    btn.className = "skin-btn equip";
                    btn.style.background = "#ca8a04";
                    btn.style.color = "#090d16";
                    btn.textContent = "BUY " + nextCost + "C";
                    btn.addEventListener("click", () => {
                        state.coins -= nextCost;
                        state.upgrades[up.id] = lvl + 1;
                        saveProgress();
                        playSound("pickup");
                        triggerHaptic(28);
                        setGameState("armory");
                    });
                } else {
                    btn.className = "skin-btn locked";
                    btn.disabled = true;
                    btn.textContent = nextCost + " C";
                }

                card.appendChild(swatch);
                card.appendChild(info);
                card.appendChild(btn);
                uList.appendChild(card);
            }
        }

        armoryOverlay.classList.remove("hidden");
    } else if (nextState === "menu") {
        const starSvg = '<svg class="star-svg" viewBox="0 0 24 24"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>';
        const starLitSvg = '<svg class="star-svg lit" viewBox="0 0 24 24"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>';
        const lockSvg = '<svg class="lock-svg" viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>';

        let totalStars = 0;
        let clearedCount = 0;
        for (let i = 0; i < LEVELS.length; i += 1) {
            const st = state.stars[i] || 0;
            totalStars += st;
            if (st > 0) clearedCount += 1;
        }

        const freeBtn = document.getElementById("btnFreePlay");
        freeBtn.textContent = state.freePlay ? "FREE: ON" : "FREE: OFF";
        freeBtn.classList.toggle("on", state.freePlay);

        const tierButtons = document.querySelectorAll(".tier-btn");
        for (let i = 0; i < tierButtons.length; i += 1) {
            const t = tierButtons[i].getAttribute("data-tier");
            tierButtons[i].classList.toggle("active", t === state.activeTier);
        }

        const grid = document.getElementById("levelGrid");
        grid.innerHTML = "";
        let firstTierIdx = -1;
        let currentVisible = false;

        for (let i = 0; i < LEVELS.length; i += 1) {
            if (LEVELS[i].tier !== state.activeTier) continue;
            if (firstTierIdx === -1) firstTierIdx = i;
            if (i === state.currentLevel) currentVisible = true;
        }
        let previewIdx = state.currentLevel;
        if (!currentVisible && firstTierIdx !== -1) {
            if (state.freePlay || firstTierIdx <= state.unlockedLevel) {
                state.currentLevel = firstTierIdx;
            }
            previewIdx = firstTierIdx;
        }
        const previewLocked = !state.freePlay && previewIdx > state.unlockedLevel;

        for (let i = 0; i < LEVELS.length; i += 1) {
            const lvl = LEVELS[i];
            if (lvl.tier !== state.activeTier) continue;

            const locked = !state.freePlay && i > state.unlockedLevel;
            const starCount = state.stars[i] || 0;

            const btn = document.createElement("button");
            btn.className = "lvl-btn" +
                (starCount > 0 ? " cleared" : "") +
                (!locked && i === state.currentLevel ? " selected" : "") +
                (locked ? " locked" : "");
            btn.disabled = locked;

            const hasS = Boolean(state.sRanks[i]);
            const mTag = lvl.special === "boss" ? "BOSS" : (lvl.special === "blackout" ? "DARK" : "");
            let inner = "";
            if (mTag && !locked) {
                inner += '<span class="milestone-tag">' + mTag + "</span>";
            }
            if (hasS && !locked) {
                inner += '<span class="s-badge-tile">S</span>';
            }
            inner += '<span class="lvl-num">' + (i + 1) + '</span><span class="lvl-stars-wrap">';
            if (locked) {
                inner += lockSvg;
            } else {
                for (let s = 1; s <= 3; s += 1) {
                    inner += s <= starCount ? starLitSvg : starSvg;
                }
            }
            inner += "</span>";
            btn.innerHTML = inner;

            btn.addEventListener("click", () => {
                if (locked) return;
                playSound("tap");
                state.currentLevel = i;
                setGameState("menu");
            });
            grid.appendChild(btn);
        }

        const selDef = LEVELS[previewIdx];
        const mLabel = selDef.special === "boss" ? " [BOSS]" : (selDef.special === "blackout" ? " [BLACKOUT]" : "");
        document.getElementById("previewTitle").textContent = "Stage " + (previewIdx + 1) + " - " + selDef.name + mLabel;
        const prevDiff = document.getElementById("previewDiff");
        prevDiff.textContent = TIER_THEMES[selDef.tier].label;
        prevDiff.className = "diff-tag diff-" + selDef.tier;

        let extraText = selDef.seekers.length + (selDef.seekers.length === 1 ? " Guard" : " Guards") +
            " - " + selDef.keys.length + (selDef.keys.length === 1 ? " Key" : " Keys");
        if (selDef.gems && selDef.gems.length > 0) extraText += " - " + selDef.gems.length + " Gems";
        if (selDef.cameras && selDef.cameras.length > 0) extraText += " - " + selDef.cameras.length + " Cam";
        if (selDef.lasers && selDef.lasers.length > 0) extraText += " - " + selDef.lasers.length + " Laser";
        extraText += " - " + selDef.timeLimit + "s";
        document.getElementById("previewStats").textContent = extraText;
        const sTime = Math.ceil(selDef.timeLimit * 0.65);
        document.getElementById("previewCriteria").textContent =
            "3-Star: " + Math.ceil(selDef.timeLimit * 0.5) + "s+ ghost | S-Rank: " + sTime + "s+ ghost";

        document.getElementById("menuCoins").textContent = state.coins;
        document.getElementById("menuBestLevel").textContent = clearedCount + " / " + LEVELS.length;
        document.getElementById("menuTotalStars").textContent = totalStars + " / " + (LEVELS.length * 3);
        document.getElementById("campaignProgressBar").style.width = Math.max(2, Math.round((clearedCount / LEVELS.length) * 100)) + "%";
        const playBtn = document.getElementById("btnPlay");
        if (previewLocked) {
            playBtn.disabled = true;
            playBtn.textContent = "LOCKED - CLEAR STAGE " + firstTierIdx;
        } else {
            playBtn.disabled = false;
            playBtn.textContent = "PLAY STAGE " + (previewIdx + 1);
        }
        menuOverlay.classList.remove("hidden");
    }
}

// processes touch and mouse input for dock gadgets, thumb steering, and corner turning taps
function handleTouchInput(event) {
    if (state.gameState !== "playing") {
        return;
    }

    const maxRadius = 38;

    const pointInCircle = (wx, wy, circle) => (
        Math.hypot(wx - circle.x, wy - circle.y) <= circle.r + 6
    );

    const handleActionTap = (x, y) => {
        const wx = (x - state.offsetX) / state.scale;
        const wy = (y - state.offsetY) / state.scale;

        if (pointInCircle(wx, wy, STUN_BTN_CIRCLE)) {
            triggerBackStun();
            return true;
        }
        if (pointInCircle(wx, wy, PING_BTN_CIRCLE)) {
            triggerDecoyPing();
            return true;
        }
        if (pointInCircle(wx, wy, SMOKE_BTN_CIRCLE)) {
            triggerSmokeBomb();
            return true;
        }
        return false;
    };

    const beginJoy = (x, y, id) => {
        state.joy.active = true;
        state.joy.engaged = false;
        state.joy.id = id;
        state.joy.startX = x;
        state.joy.startY = y;
        state.joy.curX = x;
        state.joy.curY = y;
        state.joy.dx = 0;
        state.joy.dy = 0;
        state.joy.startTime = performance.now();
        state.joy.maxMoved = 0;
    };

    const movePointer = (x, y) => {
        const vx = x - state.joy.startX;
        const vy = y - state.joy.startY;
        const dist = Math.hypot(vx, vy);
        state.joy.maxMoved = Math.max(state.joy.maxMoved, dist);

        if (state.joy.maxMoved > 8) {
            state.joy.engaged = true;
            state.player.moveTarget = null;
            state.player.path = [];
        }

        const angle = Math.atan2(vy, vx);
        if (dist > maxRadius) {
            state.joy.startX = x - Math.cos(angle) * maxRadius;
            state.joy.startY = y - Math.sin(angle) * maxRadius;
        }

        const clamped = Math.min(maxRadius, dist);
        state.joy.curX = x;
        state.joy.curY = y;
        if (state.joy.engaged && dist > 2) {
            const strength = Math.min(1, clamped / maxRadius);
            state.joy.dx = Math.cos(angle) * strength;
            state.joy.dy = Math.sin(angle) * strength;
        } else {
            state.joy.dx = 0;
            state.joy.dy = 0;
        }
    };

    const endPointer = (x, y) => {
        const elapsed = performance.now() - state.joy.startTime;
        const wyRaw = (y - state.offsetY) / state.scale;
        if (!state.joy.engaged && state.joy.maxMoved <= 12 && elapsed < 320 && wyRaw < ARENA_BOT + 12) {
            const wx = Math.max(48, Math.min(WORLD_W - 48, (x - state.offsetX) / state.scale));
            const wy = Math.max(108, Math.min(672, wyRaw));
            const computed = computeSmartPath(state.player.x, state.player.y, wx, wy, state.walls);
            state.player.path = computed;
            const finalPt = computed[computed.length - 1] || { x: wx, y: wy };
            state.player.moveTarget = { x: finalPt.x, y: finalPt.y, stuckTime: 0 };
        }
        state.joy.active = false;
        state.joy.engaged = false;
        state.joy.id = null;
        state.joy.dx = 0;
        state.joy.dy = 0;
    };

    if (event.type.startsWith("touch")) {
        event.preventDefault();
        if (event.type === "touchstart") {
            for (let i = 0; i < event.changedTouches.length; i += 1) {
                const touch = event.changedTouches[i];
                if (handleActionTap(touch.clientX, touch.clientY)) {
                    continue;
                }
                if (!state.joy.active) {
                    beginJoy(touch.clientX, touch.clientY, touch.identifier);
                }
            }
        } else if (event.type === "touchmove") {
            for (let i = 0; i < event.changedTouches.length; i += 1) {
                const t = event.changedTouches[i];
                if (state.joy.active && t.identifier === state.joy.id) {
                    movePointer(t.clientX, t.clientY);
                }
            }
        } else if (event.type === "touchend" || event.type === "touchcancel") {
            for (let i = 0; i < event.changedTouches.length; i += 1) {
                const t = event.changedTouches[i];
                if (state.joy.active && t.identifier === state.joy.id) {
                    endPointer(t.clientX, t.clientY);
                }
            }
        }
        return;
    }

    if (event.type === "mousedown") {
        if (!handleActionTap(event.clientX, event.clientY) && !state.joy.active) {
            beginJoy(event.clientX, event.clientY, "mouse");
        }
    } else if (event.type === "mousemove" && state.joy.active && state.joy.id === "mouse") {
        movePointer(event.clientX, event.clientY);
    } else if (event.type === "mouseup" && state.joy.active && state.joy.id === "mouse") {
        endPointer(event.clientX, event.clientY);
    }
}

// triggers the stun shot sequence when detected by a warden, drone, camera, or laser
function triggerCaughtShot(originX, originY, reason) {
    const p = state.player;
    state.shotEffect = {
        x1: originX,
        y1: originY,
        x2: p.x,
        y2: p.y,
        elapsed: 0,
        duration: 0.45,
        impactTriggered: false
    };
    state.catchingTimer = 0.45;
    state.shakeTime = 0.28;
    state.joy.active = false;
    state.joy.engaged = false;
    state.joy.dx = 0;
    state.joy.dy = 0;
    state.caughtReason = reason;
    playSound("shot");
    triggerHaptic(95);
    setGameState("catching");
}

// schedules subtle dynamic stealth synth bass and heartbeat tension pulses
function updateStealthAudio(dt) {
    if (state.audioMode !== "bgm" || state.gameState !== "playing") return;

    const alerted = state.seekers.some((s) => s.alert > 0.1) || state.cameras.some((c) => c.alert > 0.1);
    const urgent = state.timeLeft <= 10;

    state.musicAccum += dt;
    const beatInterval = urgent ? 0.38 : 0.52;
    if (state.musicAccum >= beatInterval) {
        state.musicAccum -= beatInterval;
        const notes = [65.41, 65.41, 77.78, 73.42, 65.41, 82.41, 77.78, 58.27];
        playMusicNote(notes[state.musicBeat % notes.length], 0.16, 0.032);
        state.musicBeat += 1;
    }

    if (alerted || urgent) {
        state.heartAccum += dt;
        const heartPeriod = alerted ? 0.34 : 0.58;
        if (state.heartAccum >= heartPeriod) {
            state.heartAccum -= heartPeriod;
            playMusicNote(52, 0.08, alerted ? 0.09 : 0.05);
        }
    }
}

// advances timer, player, seekers, terminals, hazards, support drops, and win checks
function updateGame(dt) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        state.caughtReason = "Time ran out before Nyx reached the exit.";
        playSound("caught");
        triggerHaptic(80);
        setGameState("caught");
        return;
    }

    const timerEl = document.getElementById("hudTimer");
    const secs = Math.ceil(state.timeLeft);
    const mm = String(Math.floor(secs / 60)).padStart(2, "0");
    const ss = String(secs % 60).padStart(2, "0");
    timerEl.textContent = mm + ":" + ss;
    timerEl.classList.toggle("urgent", secs <= 10);

    updatePlayer(dt);
    updateSeekers(dt);
    updateHazards(dt);
    updateVisualEffects(dt);
    updateStealthAudio(dt);

    if (state.gameState !== "playing") {
        return;
    }

    const lvlDef = state.activeLevelDef;
    if (!state.supportSpawnedThisRun && state.timeLeft <= Math.min(24, lvlDef.timeLimit * 0.45)) {
        spawnSupportDrop();
        playSound("boost");
    }

    for (let i = 0; i < state.terminals.length; i += 1) {
        const term = state.terminals[i];
        if (term.hacked) continue;
        if (Math.hypot(state.player.x - term.x, state.player.y - term.y) < 28) {
            term.progress = Math.min(1, term.progress + dt * 1.25);
            if (term.progress >= 1) {
                term.hacked = true;
                state.securityHacked = true;
                playSound("boost");
                triggerHaptic(38);
                state.popups.push({
                    x: term.x,
                    y: term.y - 14,
                    text: "SECURITY HACKED!",
                    color: "#34d399",
                    life: 1.35,
                    maxLife: 1.35
                });
            }
        } else {
            term.progress = Math.max(0, term.progress - dt * 0.7);
        }
    }

    for (let i = 0; i < state.supportItems.length; i += 1) {
        const sup = state.supportItems[i];
        if (!sup.collected && Math.hypot(state.player.x - sup.x, state.player.y - sup.y) < state.player.r + 15) {
            sup.collected = true;
            playSound("boost");
            triggerHaptic(28);
            let label = "SUPPORT ACTIVE!";
            let pColor = "#c084fc";
            const batBonus = (state.upgrades.cloak || 0) * 2.0;
            if (sup.kind === "cloak") {
                const dur = 6.0 + batBonus;
                state.player.cloakTimer = dur;
                label = "PHANTOM CLOAK " + Math.round(dur) + "S!";
                pColor = "#c084fc";
            } else if (sup.kind === "emp") {
                const dur = 5.0 + batBonus;
                state.empTimer = dur;
                label = "EMP JAMMER " + Math.round(dur) + "S!";
                pColor = "#fde047";
            } else {
                state.timeLeft += 18;
                state.player.boostTimer = Math.max(state.player.boostTimer, 3.5);
                label = "+18S + SPEED!";
                pColor = "#38bdf8";
            }
            state.popups.push({ x: sup.x, y: sup.y - 12, text: label, color: pColor, life: 1.25, maxLife: 1.25 });
            for (let p = 0; p < 16; p += 1) {
                const a = (Math.PI * 2 * p) / 16;
                state.particles.push({
                    x: sup.x,
                    y: sup.y,
                    vx: Math.cos(a) * 90,
                    vy: Math.sin(a) * 90,
                    life: 0.55,
                    maxLife: 0.55,
                    size: 3.2,
                    color: pColor
                });
            }
        }
    }

    for (let i = 0; i < state.keys.length; i += 1) {
        const k = state.keys[i];
        if (!k.collected && Math.hypot(state.player.x - k.x, state.player.y - k.y) < state.player.r + 14) {
            k.collected = true;
            state.keysCollected += 1;
            document.getElementById("hudKeys").textContent = state.keysCollected + "/" + state.keys.length;
            playSound("pickup");
            triggerHaptic(20);
            const unlockedExit = state.keysCollected >= state.keys.length;
            state.popups.push({
                x: k.x,
                y: k.y - 10,
                text: unlockedExit ? "EXIT UNLOCKED!" : "+1 KEY",
                color: unlockedExit ? "#6ee7b7" : "#fde047",
                life: 1.0,
                maxLife: 1.0
            });
            for (let p = 0; p < 14; p += 1) {
                const a = (Math.PI * 2 * p) / 14;
                state.particles.push({
                    x: k.x,
                    y: k.y,
                    vx: Math.cos(a) * (50 + Math.random() * 45),
                    vy: Math.sin(a) * (50 + Math.random() * 45),
                    life: 0.5,
                    maxLife: 0.5,
                    size: 3.2,
                    color: p % 2 === 0 ? "#fde047" : "#38bdf8"
                });
            }
        }
    }

    for (let i = 0; i < state.boosts.length; i += 1) {
        const b = state.boosts[i];
        if (!b.collected && Math.hypot(state.player.x - b.x, state.player.y - b.y) < state.player.r + 13) {
            b.collected = true;
            state.player.boostTimer = 4.5;
            playSound("boost");
            triggerHaptic(22);
            state.popups.push({ x: b.x, y: b.y - 10, text: "SPEED SURGE!", color: "#67e8f9", life: 1.0, maxLife: 1.0 });
            for (let p = 0; p < 12; p += 1) {
                const a = (Math.PI * 2 * p) / 12;
                state.particles.push({
                    x: b.x,
                    y: b.y,
                    vx: Math.cos(a) * 75,
                    vy: Math.sin(a) * 75,
                    life: 0.45,
                    maxLife: 0.45,
                    size: 2.8,
                    color: "#22d3ee"
                });
            }
        }
    }

    // optional vault gems grant coins and bonus score
    for (let i = 0; i < state.gems.length; i += 1) {
        const g = state.gems[i];
        if (!g.collected && Math.hypot(state.player.x - g.x, state.player.y - g.y) < state.player.r + 13) {
            g.collected = true;
            state.gemsCollected += 1;
            state.runGemCoins += 15;
            playSound("pickup");
            triggerHaptic(22);
            state.popups.push({ x: g.x, y: g.y - 10, text: "+15 COINS!", color: "#f472b6", life: 1.05, maxLife: 1.05 });
            for (let p = 0; p < 12; p += 1) {
                const a = (Math.PI * 2 * p) / 12;
                state.particles.push({
                    x: g.x,
                    y: g.y,
                    vx: Math.cos(a) * 65,
                    vy: Math.sin(a) * 65,
                    life: 0.45,
                    maxLife: 0.45,
                    size: 3.0,
                    color: p % 2 === 0 ? "#f472b6" : "#fde047"
                });
            }
        }
    }

    // paired secret duct tunnels teleport nyx across chambers
    if (state.tunnels.length === 2 && state.player.tunnelCooldown <= 0) {
        for (let i = 0; i < state.tunnels.length; i += 1) {
            const tn = state.tunnels[i];
            if (Math.hypot(state.player.x - tn.x, state.player.y - tn.y) < state.player.r + 12) {
                const dest = state.tunnels[tn.pairIndex];
                if (dest) {
                    state.player.x = dest.x;
                    state.player.y = dest.y;
                    state.player.vx = 0;
                    state.player.vy = 0;
                    state.player.moveTarget = null;
                    state.player.path = [];
                    state.player.tunnelCooldown = 2.6;
                    playSound("warp");
                    triggerHaptic(26);
                    state.popups.push({ x: dest.x, y: dest.y - 14, text: "DUCT WARP!", color: "#2dd4bf", life: 1.1, maxLife: 1.1 });
                    for (let p = 0; p < 14; p += 1) {
                        const a = (Math.PI * 2 * p) / 14;
                        state.particles.push({
                            x: dest.x,
                            y: dest.y,
                            vx: Math.cos(a) * 72,
                            vy: Math.sin(a) * 72,
                            life: 0.5,
                            maxLife: 0.5,
                            size: 3.2,
                            color: "#2dd4bf"
                        });
                    }
                }
                break;
            }
        }
    }

    // fast movement across broken glass or water puddles sends noise ripples that lure guards
    const curSpeed = Math.hypot(state.player.vx, state.player.vy);
    for (let i = 0; i < state.noiseTiles.length; i += 1) {
        const nt = state.noiseTiles[i];
        if (nt.cooldown > 0) nt.cooldown = Math.max(0, nt.cooldown - dt);
        if (nt.cooldown <= 0 && curSpeed > 95 && state.player.cloakTimer <= 0 &&
            Math.hypot(state.player.x - nt.x, state.player.y - nt.y) < nt.r + 5) {
            nt.cooldown = 1.65;
            state.noiseRipples.push({ x: nt.x, y: nt.y, r: 8, maxR: 150, life: 0.75, maxLife: 0.75, kind: nt.kind });
            playSound("noise");
            triggerHaptic(18);
            state.popups.push({ x: nt.x, y: nt.y - 12, text: "NOISE!", color: "#fb923c", life: 0.9, maxLife: 0.9 });
            for (let sIdx = 0; sIdx < state.seekers.length; sIdx += 1) {
                const s = state.seekers[sIdx];
                if (s.stunnedTimer <= 0 && Math.hypot(s.x - nt.x, s.y - nt.y) < 220) {
                    s.investigate = { x: nt.x, y: nt.y, timer: 3.2 };
                    s.investigatePath = computeSmartPath(s.x, s.y, nt.x, nt.y, state.walls, s.r);
                    s.investigateRepath = 0.4;
                }
            }
        }
    }

    const stealthEl = document.getElementById("stealthStatus");
    const anyAlert = state.seekers.some((s) => s.alert > 0.08) || state.cameras.some((c) => c.alert > 0.08);
    if (anyAlert) {
        stealthEl.textContent = "SPOTTED";
        stealthEl.className = "stealth-strip is-alert";
    } else if (state.empTimer > 0) {
        stealthEl.textContent = "EMP JAMMED " + Math.ceil(state.empTimer) + "S";
        stealthEl.className = "stealth-strip is-boost";
    } else if (state.player.cloakTimer > 0) {
        stealthEl.textContent = "PHANTOM CLOAK " + Math.ceil(state.player.cloakTimer) + "S";
        stealthEl.className = "stealth-strip is-hidden";
    } else if (state.player.hidden) {
        stealthEl.textContent = "HIDDEN IN " + state.player.hideSpotKind.toUpperCase();
        stealthEl.className = "stealth-strip is-hidden";
    } else if (state.player.boostTimer > 0) {
        stealthEl.textContent = "SHADOW SURGE " + Math.ceil(state.player.boostTimer) + "S";
        stealthEl.className = "stealth-strip is-boost";
    } else {
        stealthEl.textContent = "IN SHADOW";
        stealthEl.className = "stealth-strip";
    }

    if (state.keysCollected >= state.keys.length) {
        const distExit = Math.hypot(state.player.x - state.exit.x, state.player.y - state.exit.y);
        if (distExit < state.player.r + state.exit.r - 4) {
            state.winningTimer = 1.25;
            state.joy.active = false;
            state.joy.engaged = false;
            state.player.moveTarget = null;
            state.player.path = [];
            spawnConfetti(state.exit.x, state.exit.y, 110);
            playSound("confetti");
            triggerHaptic(35);
            setGameState("winning");
        }
    }
}

// updates sweeping security cameras and timed pulsing laser gates
function updateHazards(dt) {
    if (state.gameState !== "playing") return;
    if (state.empTimer > 0 || state.securityHacked) {
        for (let i = 0; i < state.cameras.length; i += 1) {
            state.cameras[i].alert = 0;
        }
        for (let i = 0; i < state.lasers.length; i += 1) {
            state.lasers[i].active = false;
            state.lasers[i].warning = false;
        }
        return;
    }

    const p = state.player;
    const invisible = p.hidden || p.cloakTimer > 0;
    const alertRate = state.activeLevelDef.alertRate || 2.8;

    for (let i = 0; i < state.cameras.length; i += 1) {
        const cam = state.cameras[i];
        cam.angle = cam.baseAngle + Math.sin(state.animTime * cam.sweepSpeed + cam.phase) * cam.sweepArc;

        const dx = p.x - cam.x;
        const dy = p.y - cam.y;
        const dist = Math.hypot(dx, dy);
        let seen = false;
        if (!invisible && dist <= cam.range) {
            const ang = Math.atan2(dy, dx);
            let diff = ang - cam.angle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            if (Math.abs(diff) <= cam.halfCone && hasLineOfSight(cam.x, cam.y, p.x, p.y)) {
                seen = true;
            }
        }

        if (seen) {
            if (cam.alert === 0) playSound("alert");
            state.wasAlerted = true;
            cam.alert = Math.min(1, cam.alert + dt * (alertRate * 0.9));
            if (cam.alert >= 1) {
                triggerCaughtShot(cam.x, cam.y, "A security camera locked onto Nyx and fired.");
                return;
            }
        } else {
            cam.alert = Math.max(0, cam.alert - dt * 1.5);
        }
    }

    for (let i = 0; i < state.lasers.length; i += 1) {
        const l = state.lasers[i];
        const t = (state.animTime + l.phase) % l.period;
        l.active = t < 2.2;
        l.warning = t >= l.period - 0.55;

        if (l.active && !invisible) {
            const segX = l.x2 - l.x1;
            const segY = l.y2 - l.y1;
            const lenSq = segX * segX + segY * segY;
            const proj = lenSq > 0 ? Math.max(0, Math.min(1, ((p.x - l.x1) * segX + (p.y - l.y1) * segY) / lenSq)) : 0;
            const cx = l.x1 + proj * segX;
            const cy = l.y1 + proj * segY;
            if (Math.hypot(p.x - cx, p.y - cy) < p.r - 2) {
                state.wasAlerted = true;
                triggerCaughtShot(cx, cy, "Nyx tripped an active laser security barrier.");
                return;
            }
        }
    }
}

// advances animations, smoke, decoys, vents, afterimages, dust, popups, and confetti
function updateVisualEffects(dt) {
    state.animTime += dt;

    for (let i = 0; i < state.keys.length; i += 1) {
        state.keys[i].bob += dt * 3.5;
    }
    for (let i = 0; i < state.boosts.length; i += 1) {
        state.boosts[i].bob += dt * 4.2;
    }
    for (let i = 0; i < state.gems.length; i += 1) {
        state.gems[i].bob += dt * 4.0;
    }
    for (let i = 0; i < state.supportItems.length; i += 1) {
        state.supportItems[i].bob += dt * 4.5;
    }

    for (let i = state.noiseRipples.length - 1; i >= 0; i -= 1) {
        state.noiseRipples[i].life -= dt;
        if (state.noiseRipples[i].life <= 0) state.noiseRipples.splice(i, 1);
    }

    for (let i = state.smokeClouds.length - 1; i >= 0; i -= 1) {
        state.smokeClouds[i].life -= dt;
        if (state.smokeClouds[i].life <= 0) state.smokeClouds.splice(i, 1);
    }

    for (let i = state.decoys.length - 1; i >= 0; i -= 1) {
        state.decoys[i].life -= dt;
        if (state.decoys[i].life <= 0) state.decoys.splice(i, 1);
    }

    if (state.gameState === "playing") {
        if (state.empTimer > 0) state.empTimer = Math.max(0, state.empTimer - dt);
        if (state.player.cloakTimer > 0) state.player.cloakTimer = Math.max(0, state.player.cloakTimer - dt);
        if (state.player.pingCooldown > 0) state.player.pingCooldown = Math.max(0, state.player.pingCooldown - dt);
        if (state.player.tunnelCooldown > 0) state.player.tunnelCooldown = Math.max(0, state.player.tunnelCooldown - dt);

        if (state.player.boostTimer > 0) {
            state.player.boostTimer = Math.max(0, state.player.boostTimer - dt);
            state.player.trailTimer += dt;
            if (state.player.trailTimer > 0.06 && state.player.moving) {
                state.player.trailTimer = 0;
                state.afterimages.push({
                    x: state.player.x,
                    y: state.player.y,
                    angle: state.player.angle,
                    life: 0.25,
                    maxLife: 0.25
                });
            }
        }

        if (state.player.moving && !state.player.hidden) {
            state.player.stepAccum += dt;
            if (state.player.stepAccum > 0.14) {
                state.player.stepAccum = 0;
                const skin = getActiveSkin();
                state.particles.push({
                    x: state.player.x - Math.cos(state.player.angle) * 8 + (Math.random() - 0.5) * 6,
                    y: state.player.y - Math.sin(state.player.angle) * 8 + (Math.random() - 0.5) * 6,
                    vx: (Math.random() - 0.5) * 14,
                    vy: (Math.random() - 0.5) * 14,
                    life: 0.36,
                    maxLife: 0.36,
                    size: state.player.boostTimer > 0 ? 3.4 : 2.5,
                    color: state.player.boostTimer > 0 ? skin.glow : skin.trail
                });
            }
        }

        for (let i = 0; i < state.vents.length; i += 1) {
            const v = state.vents[i];
            v.nextPuff -= dt;
            if (v.nextPuff <= 0) {
                v.nextPuff = 0.7 + Math.random() * 0.9;
                state.particles.push({
                    x: v.x + (Math.random() - 0.5) * 8,
                    y: v.y + (Math.random() - 0.5) * 8,
                    vx: (Math.random() - 0.5) * 8,
                    vy: -12 - Math.random() * 12,
                    life: 0.9,
                    maxLife: 0.9,
                    size: 4.5,
                    color: "rgba(148, 163, 184, 0.16)"
                });
            }
        }
    }

    for (let i = state.afterimages.length - 1; i >= 0; i -= 1) {
        state.afterimages[i].life -= dt;
        if (state.afterimages[i].life <= 0) state.afterimages.splice(i, 1);
    }

    for (let i = state.popups.length - 1; i >= 0; i -= 1) {
        const pop = state.popups[i];
        pop.y -= 26 * dt;
        pop.life -= dt;
        if (pop.life <= 0) state.popups.splice(i, 1);
    }

    for (let i = state.particles.length - 1; i >= 0; i -= 1) {
        const pt = state.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.life -= dt;
        if (pt.life <= 0) state.particles.splice(i, 1);
    }

    for (let i = state.confetti.length - 1; i >= 0; i -= 1) {
        const cf = state.confetti[i];
        cf.vy += 380 * dt;
        cf.vx *= Math.pow(0.45, dt);
        cf.x += cf.vx * dt + Math.sin(state.animTime * 4 + cf.spinPhase) * 32 * dt;
        cf.y += cf.vy * dt;
        cf.rot += cf.rotSpeed * dt;
        cf.spinPhase += cf.spinSpeed * dt;
        cf.life -= dt;
        if (cf.life <= 0 || cf.y > window.innerHeight + 30) {
            state.confetti.splice(i, 1);
        }
    }

    for (let i = 0; i < state.dustMotes.length; i += 1) {
        const m = state.dustMotes[i];
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.phase += dt * 2;
        if (m.x < WALL_PAD + 16) m.x = WORLD_W - WALL_PAD - 16;
        if (m.x > WORLD_W - WALL_PAD - 16) m.x = WALL_PAD + 16;
        if (m.y < TOP_SAFE + 16) m.y = ARENA_BOT - 34;
        if (m.y > ARENA_BOT - 34) m.y = TOP_SAFE + 16;
    }

    if (state.gameState === "welcome") {
        state.radarPulse = (state.radarPulse + dt * 0.45) % 1;
        for (let i = 0; i < state.welcomeEmbers.length; i += 1) {
            const e = state.welcomeEmbers[i];
            e.y -= e.vy * dt;
            e.x += e.vx * dt + Math.sin(state.animTime * 2 + e.phase) * 0.004 * dt;
            if (e.y < -0.05) {
                e.y = 1.05;
                e.x = Math.random();
            }
        }
    }
}

// moves nyx with velocity smoothing, corner turning pathing, wall sliding, and cover detection
function updatePlayer(dt) {
    let wishX = state.joy.dx;
    let wishY = state.joy.dy;

    if (state.keyboard.left) wishX -= 1;
    if (state.keyboard.right) wishX += 1;
    if (state.keyboard.up) wishY -= 1;
    if (state.keyboard.down) wishY += 1;

    const p = state.player;
    const manualMag = Math.hypot(wishX, wishY);

    if (manualMag > 0.05) {
        p.moveTarget = null;
        p.path = [];
        if (manualMag > 1) {
            wishX /= manualMag;
            wishY /= manualMag;
        }
    } else if (p.path && p.path.length > 0) {
        const wp = p.path[0];
        const tx = wp.x - p.x;
        const ty = wp.y - p.y;
        const tDist = Math.hypot(tx, ty);
        if (tDist < (p.path.length > 1 ? 10 : 6)) {
            p.path.shift();
            if (p.path.length === 0) {
                p.moveTarget = null;
                wishX = 0;
                wishY = 0;
            } else {
                const nextWp = p.path[0];
                const nDist = Math.hypot(nextWp.x - p.x, nextWp.y - p.y);
                wishX = nDist > 0 ? (nextWp.x - p.x) / nDist : 0;
                wishY = nDist > 0 ? (nextWp.y - p.y) / nDist : 0;
            }
        } else {
            const ramp = p.path.length === 1 ? Math.min(1, tDist / 20) : 1;
            wishX = (tx / tDist) * ramp;
            wishY = (ty / tDist) * ramp;
        }
    } else if (p.moveTarget) {
        const tx = p.moveTarget.x - p.x;
        const ty = p.moveTarget.y - p.y;
        const tDist = Math.hypot(tx, ty);
        if (tDist < 6) {
            p.moveTarget = null;
            wishX = 0;
            wishY = 0;
        } else {
            const ramp = Math.min(1, tDist / 22);
            wishX = (tx / tDist) * ramp;
            wishY = (ty / tDist) * ramp;
        }
    }

    const boostMult = p.boostTimer > 0 ? 1.42 : 1;
    const maxSpeed = (p.hidden ? p.speed * 0.76 : p.speed) * boostMult;
    const targetVx = wishX * maxSpeed;
    const targetVy = wishY * maxSpeed;
    const accelRate = Math.hypot(wishX, wishY) > 0.05 ? 16 : 18;
    const blend = Math.min(1, dt * accelRate);

    p.vx += (targetVx - p.vx) * blend;
    p.vy += (targetVy - p.vy) * blend;

    const actualSpeed = Math.hypot(p.vx, p.vy);
    p.moving = actualSpeed > 12;
    if (p.moving) {
        const targetAngle = Math.atan2(p.vy, p.vx);
        let diff = targetAngle - p.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        p.angle += diff * Math.min(1, dt * 15);
        p.stride += dt * 11 * Math.min(1.4, actualSpeed / p.speed);
    }

    const prevX = p.x;
    const prevY = p.y;

    const nextX = p.x + p.vx * dt;
    if (!circleHitsWalls(nextX, p.y, p.r, state.walls)) {
        p.x = nextX;
    } else {
        p.vx = 0;
    }

    const nextY = p.y + p.vy * dt;
    if (!circleHitsWalls(p.x, nextY, p.r, state.walls)) {
        p.y = nextY;
    } else {
        p.vy = 0;
    }

    if (p.moveTarget && (!p.path || p.path.length <= 1)) {
        const moved = Math.hypot(p.x - prevX, p.y - prevY);
        const rem = Math.hypot(p.moveTarget.x - p.x, p.moveTarget.y - p.y);
        if (moved < 0.25 && rem > 10) {
            p.moveTarget.stuckTime += dt;
            if (p.moveTarget.stuckTime > 0.28) {
                p.moveTarget = null;
                p.path = [];
            }
        } else {
            p.moveTarget.stuckTime = 0;
        }
    }

    const wasHidden = p.hidden;
    p.hidden = false;
    p.hideSpotKind = "";

    for (let i = 0; i < state.hideSpots.length; i += 1) {
        const h = state.hideSpots[i];
        if (p.x >= h.x + 4 && p.x <= h.x + h.w - 4 && p.y >= h.y + 4 && p.y <= h.y + h.h - 4) {
            p.hidden = true;
            p.hideSpotKind = h.kind;
            break;
        }
    }

    if (!p.hidden) {
        for (let i = 0; i < state.smokeClouds.length; i += 1) {
            const sm = state.smokeClouds[i];
            if (Math.hypot(p.x - sm.x, p.y - sm.y) <= sm.r) {
                p.hidden = true;
                p.hideSpotKind = "smoke";
                break;
            }
        }
    }

    if (p.hidden && !wasHidden) {
        playSound("hide");
        triggerHaptic(15);
    }
}

// moves wardens, elite guards, and drones with predictable easy routes or random higher level roaming
function updateSeekers(dt) {
    const p = state.player;
    const def = state.activeLevelDef;
    const alertRate = def.alertRate || 2.8;
    const empDisabled = state.empTimer > 0;
    const invisible = p.hidden || p.cloakTimer > 0;

    let roamChance = 0;
    if (def.tier === "easy") {
        roamChance = state.currentLevel >= 12 ? 0.15 : 0;
    } else if (def.tier === "moderate") {
        roamChance = 0.52;
    } else if (def.tier === "hard") {
        roamChance = 0.85;
    } else {
        roamChance = 1.0;
    }

    const turnSeekerToward = (seeker, dx, dy, rate, stepDt) => {
        const dAng = Math.atan2(dy, dx);
        let df = dAng - seeker.angle;
        while (df > Math.PI) df -= Math.PI * 2;
        while (df < -Math.PI) df += Math.PI * 2;
        seeker.angle += df * Math.min(1, stepDt * rate);
    };

    const moveSeekerToward = (seeker, tx, ty, spd, stepDt) => {
        const dx = tx - seeker.x;
        const dy = ty - seeker.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 0.001) return true;
        const step = Math.min(dist, spd * stepDt);
        const nx = seeker.x + (dx / dist) * step;
        const ny = seeker.y + (dy / dist) * step;
        if (!circleHitsWalls(nx, ny, seeker.r, state.walls)) {
            seeker.x = nx;
            seeker.y = ny;
            return true;
        }
        if (Math.abs(nx - seeker.x) > 0.05 && !circleHitsWalls(nx, seeker.y, seeker.r, state.walls)) {
            seeker.x = nx;
            return true;
        }
        if (Math.abs(ny - seeker.y) > 0.05 && !circleHitsWalls(seeker.x, ny, seeker.r, state.walls)) {
            seeker.y = ny;
            return true;
        }
        return false;
    };

    const assignReturnPath = (seeker) => {
        const wp = seeker.waypoints[seeker.wpIndex];
        if (!wp) {
            seeker.returnPath = [];
            return;
        }
        if (!segmentClearOfWalls(seeker.x, seeker.y, wp.x, wp.y, seeker.r, state.walls)) {
            seeker.returnPath = computeSmartPath(seeker.x, seeker.y, wp.x, wp.y, state.walls, seeker.r);
        } else {
            seeker.returnPath = [];
        }
        seeker.returnRepath = 0.4;
    };

    const assignRandomRoamPath = (seeker) => {
        if (state.roamNodes.length === 0) return false;
        for (let attempt = 0; attempt < 6; attempt += 1) {
            const node = state.roamNodes[Math.floor(Math.random() * state.roamNodes.length)];
            const d = Math.hypot(node.x - seeker.x, node.y - seeker.y);
            if (d < 85) continue;
            const path = computeSmartPath(seeker.x, seeker.y, node.x, node.y, state.walls, seeker.r);
            if (path && path.length > 0) {
                seeker.roamPath = path;
                seeker.returnPath = [];
                return true;
            }
        }
        return false;
    };

    for (let i = 0; i < state.seekers.length; i += 1) {
        const s = state.seekers[i];
        if (s.stunnedTimer > 0) {
            s.stunnedTimer = Math.max(0, s.stunnedTimer - dt);
            s.spotting = false;
            s.alert = 0;
            continue;
        }
        if (empDisabled) {
            s.spotting = false;
            s.alert = 0;
            continue;
        }

        if (s.returnRepath > 0) s.returnRepath = Math.max(0, s.returnRepath - dt);
        if (s.investigateRepath > 0) s.investigateRepath = Math.max(0, s.investigateRepath - dt);

        if (s.investigate) {
            s.investigate.timer -= dt;
            if (!s.investigatePath) {
                s.investigatePath = computeSmartPath(s.x, s.y, s.investigate.x, s.investigate.y, state.walls, s.r);
            }
            if (s.investigatePath.length > 0) {
                const iTarget = s.investigatePath[0];
                const idx = iTarget.x - s.x;
                const idy = iTarget.y - s.y;
                const idist = Math.hypot(idx, idy);
                if (idist < 8) {
                    s.investigatePath.shift();
                } else {
                    if (moveSeekerToward(s, iTarget.x, iTarget.y, s.speed * 0.85, dt)) {
                        s.stride += dt * 8;
                        turnSeekerToward(s, idx, idy, 8, dt);
                    } else if (s.investigateRepath <= 0) {
                        s.investigateRepath = 0.4;
                        s.investigatePath = computeSmartPath(s.x, s.y, s.investigate.x, s.investigate.y, state.walls, s.r);
                    }
                }
            } else {
                const idx = s.investigate.x - s.x;
                const idy = s.investigate.y - s.y;
                if (Math.hypot(idx, idy) > 6) {
                    turnSeekerToward(s, idx, idy, 6, dt);
                }
            }
            if (s.investigate.timer <= 0) {
                s.investigate = null;
                s.investigatePath = [];
                assignReturnPath(s);
            }
        } else if (s.chaseTimer > 0 && s.chaseTarget) {
            // actively chase nyx or last seen location around corners before giving up
            s.chaseTimer -= dt;
            s.chaseRepath -= dt;
            if (s.chaseRepath <= 0 || !s.chasePath || s.chasePath.length === 0) {
                s.chaseRepath = 0.35;
                s.chasePath = computeSmartPath(s.x, s.y, s.chaseTarget.x, s.chaseTarget.y, state.walls, s.r);
            }

            const cTarget = (s.chasePath && s.chasePath.length > 0) ? s.chasePath[0] : s.chaseTarget;
            const cdx = cTarget.x - s.x;
            const cdy = cTarget.y - s.y;
            const cdist = Math.hypot(cdx, cdy);
            const chaseSpeed = s.speed * (s.spotting ? 1.18 : 1.08);

            if (cdist < 8) {
                if (s.chasePath && s.chasePath.length > 0) {
                    s.chasePath.shift();
                }
                if (!s.chasePath || s.chasePath.length === 0) {
                    // reached last seen spot, sweep briefly then end chase
                    s.chaseTarget = null;
                    s.chaseTimer = 0;
                    s.pauseTimer = 0.75;
                    s.scanBaseAngle = s.angle;
                    assignReturnPath(s);
                }
            } else {
                if (moveSeekerToward(s, cTarget.x, cTarget.y, chaseSpeed, dt)) {
                    s.stride += dt * 10.5;
                    turnSeekerToward(s, cdx, cdy, 11, dt);
                } else {
                    s.chasePath = [];
                }
            }

            if (s.chaseTimer <= 0) {
                s.chaseTarget = null;
                s.chasePath = [];
                s.pauseTimer = 0.65;
                s.scanBaseAngle = s.angle;
                assignReturnPath(s);
            }
        } else if (s.pauseTimer > 0) {
            s.pauseTimer -= dt;
            const scanOffset = Math.sin(state.animTime * 4.5 + i) * 1.1;
            const desiredAngle = s.scanBaseAngle + scanOffset;
            let diff = desiredAngle - s.angle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            s.angle += diff * Math.min(1, dt * 6);
        } else {
            if (roamChance > 0) {
                s.dirChangeTimer -= dt;
                if (s.dirChangeTimer <= 0) {
                    s.dirChangeTimer = (def.tier === "veryhard" || def.tier === "endless")
                        ? (1.8 + Math.random() * 2.4)
                        : (2.6 + Math.random() * 3.4);
                    if (Math.random() < roamChance) {
                        if (Math.random() < 0.35) {
                            s.pauseTimer = 0.55 + Math.random() * 0.55;
                            s.scanBaseAngle = s.angle + (Math.random() > 0.5 ? Math.PI * 0.65 : -Math.PI * 0.65);
                        } else {
                            assignRandomRoamPath(s);
                        }
                    }
                }
            }

            const wp = s.waypoints[s.wpIndex];
            let target = wp;
            let pathMode = "patrol";
            if (s.roamPath && s.roamPath.length > 0) {
                target = s.roamPath[0];
                pathMode = "roam";
            } else if (s.returnPath && s.returnPath.length > 0) {
                target = s.returnPath[0];
                pathMode = "return";
            } else if (!segmentClearOfWalls(s.x, s.y, wp.x, wp.y, s.r, state.walls) && s.returnRepath <= 0) {
                assignReturnPath(s);
                if (s.returnPath && s.returnPath.length > 0) {
                    target = s.returnPath[0];
                    pathMode = "return";
                }
            }

            const dx = target.x - s.x;
            const dy = target.y - s.y;
            const dist = Math.hypot(dx, dy);

            if (dist < (pathMode === "patrol" ? 6 : 8)) {
                if (pathMode === "roam") {
                    s.roamPath.shift();
                    if (s.roamPath.length === 0) {
                        if (Math.random() < 0.45 && roamChance > 0.3) {
                            s.pauseTimer = 0.45 + Math.random() * 0.5;
                            s.scanBaseAngle = s.angle;
                        }
                        if (Math.random() >= roamChance || !assignRandomRoamPath(s)) {
                            assignReturnPath(s);
                        }
                    }
                } else if (pathMode === "return") {
                    s.returnPath.shift();
                } else {
                    s.wpIndex = (s.wpIndex + 1) % s.waypoints.length;
                    if (roamChance > 0 && Math.random() < roamChance) {
                        if (Math.random() < 0.3) {
                            s.pauseTimer = 0.5 + Math.random() * 0.5;
                            s.scanBaseAngle = s.angle + Math.PI;
                        } else {
                            assignRandomRoamPath(s);
                        }
                    }
                }
            } else {
                if (moveSeekerToward(s, target.x, target.y, s.speed, dt)) {
                    s.stride += dt * 8.5;
                } else {
                    if (pathMode === "roam") {
                        s.roamPath = [];
                        assignReturnPath(s);
                    } else if (pathMode === "return") {
                        s.returnPath = [];
                        if (s.returnRepath <= 0) {
                            s.wpIndex = (s.wpIndex + 1) % s.waypoints.length;
                            assignReturnPath(s);
                        }
                    } else {
                        assignReturnPath(s);
                        if (!s.returnPath || s.returnPath.length === 0) {
                            s.wpIndex = (s.wpIndex + 1) % s.waypoints.length;
                        }
                    }
                }

                let desiredAngle = Math.atan2(dy, dx);
                if (s.kind === "elite") {
                    desiredAngle += Math.sin(state.animTime * 2.2 + i) * 0.34;
                }
                let diff = desiredAngle - s.angle;
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                s.angle += diff * Math.min(1, dt * 7);
            }
        }

        const toPlayerX = p.x - s.x;
        const toPlayerY = p.y - s.y;
        const pDist = Math.hypot(toPlayerX, toPlayerY);

        let spottedNow = false;
        if (!invisible) {
            if (s.kind === "drone" && pDist <= s.sonarRange && hasLineOfSight(s.x, s.y, p.x, p.y)) {
                spottedNow = true;
            } else if (pDist <= s.coneRange && hasLineOfSight(s.x, s.y, p.x, p.y)) {
                const pAngle = Math.atan2(toPlayerY, toPlayerX);
                const beamAngles = s.kind === "boss" ? [s.angle - 0.34, s.angle + 0.34] : [s.angle];
                for (let b = 0; b < beamAngles.length; b += 1) {
                    let angleDiff = pAngle - beamAngles[b];
                    while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
                    while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
                    if (Math.abs(angleDiff) <= s.coneHalfAngle) {
                        spottedNow = true;
                        break;
                    }
                }
            }
        }

        if (spottedNow) {
            if (!s.spotting) {
                playSound("alert");
            }
            s.spotting = true;
            s.investigate = null;
            s.pauseTimer = 0;
            s.chaseTarget = { x: p.x, y: p.y };
            s.chaseTimer = 2.6;
            state.wasAlerted = true;
            s.alert = Math.min(1, s.alert + dt * (alertRate * 0.78));
            if (s.alert >= 1) {
                s.angle = Math.atan2(p.y - s.y, p.x - s.x);
                const muzzleX = s.x + Math.cos(s.angle) * 20 - Math.sin(s.angle) * 6;
                const muzzleY = s.y + Math.sin(s.angle) * 20 + Math.cos(s.angle) * 6;
                const reason = s.kind === "drone"
                    ? "A Security Drone locked onto Nyx."
                    : (s.kind === "boss"
                        ? "The Chief Warden locked dual beams onto Nyx."
                        : "A Warden spotted Nyx and fired a stun shot.");
                triggerCaughtShot(muzzleX, muzzleY, reason);
                return;
            }
        } else {
            s.spotting = false;
            s.alert = Math.max(0, s.alert - dt * 1.15);
        }
    }
}

// checks whether any solid wall blocks a straight line between two points
function hasLineOfSight(x1, y1, x2, y2) {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(2, Math.ceil(dist / 8));
    for (let step = 1; step < steps; step += 1) {
        const t = step / steps;
        const px = x1 + (x2 - x1) * t;
        const py = y1 + (y2 - y1) * t;
        for (let i = 0; i < state.walls.length; i += 1) {
            const w = state.walls[i];
            if (px >= w.x && px <= w.x + w.w && py >= w.y && py <= w.y + w.h) {
                return false;
            }
        }
    }
    return true;
}

// draws themed floor tiles, floor vents, and ambient edge shadows
function drawFloorAndLighting(ctx) {
    const fx = WALL_PAD;
    const fy = TOP_SAFE;
    const fw = WORLD_W - WALL_PAD * 2;
    const fh = ARENA_BOT - TOP_SAFE - 16;
    const theme = TIER_THEMES[state.activeLevelDef.tier];

    ctx.fillStyle = theme.floorB;
    ctx.fillRect(fx, fy, fw, fh);

    const tile = 44;
    for (let y = fy + 16; y < fy + fh - 16; y += tile) {
        for (let x = fx + 16; x < fx + fw - 16; x += tile) {
            const row = Math.floor((y - fy) / tile);
            const col = Math.floor((x - fx) / tile);
            const alt = (row + col) % 2 === 0;
            const tw = Math.min(tile - 2, fx + fw - 16 - x);
            const th = Math.min(tile - 2, fy + fh - 16 - y);
            if (tw <= 0 || th <= 0) continue;

            ctx.fillStyle = alt ? theme.floorA : theme.floorB;
            ctx.fillRect(x + 1, y + 1, tw, th);

            ctx.strokeStyle = "rgba(148, 163, 184, 0.05)";
            ctx.lineWidth = 1;
            ctx.strokeRect(x + 1.5, y + 1.5, Math.max(0, tw - 1), Math.max(0, th - 1));

            if (alt && tw > 16 && th > 16) {
                ctx.fillStyle = "rgba(148, 163, 184, 0.14)";
                ctx.fillRect(x + 4, y + 4, 2, 2);
                ctx.fillRect(x + tw - 5, y + th - 5, 2, 2);
            }
        }
    }

    for (let i = 0; i < state.vents.length; i += 1) {
        const v = state.vents[i];
        ctx.fillStyle = "rgba(9, 13, 22, 0.72)";
        ctx.fillRect(v.x - 12, v.y - 10, 24, 20);
        ctx.strokeStyle = "rgba(100, 116, 139, 0.35)";
        ctx.lineWidth = 1.2;
        ctx.strokeRect(v.x - 12, v.y - 10, 24, 20);
        ctx.fillStyle = "rgba(2, 6, 15, 0.9)";
        for (let ly = v.y - 6; ly <= v.y + 6; ly += 4) {
            ctx.fillRect(v.x - 8, ly, 16, 2);
        }
    }

    const vig = ctx.createRadialGradient(
        WORLD_W * 0.5,
        ARENA_BOT * 0.52,
        110,
        WORLD_W * 0.5,
        ARENA_BOT * 0.52,
        380
    );
    vig.addColorStop(0, "rgba(0, 0, 0, 0)");
    vig.addColorStop(1, "rgba(2, 6, 14, 0.54)");
    ctx.fillStyle = vig;
    ctx.fillRect(fx, fy, fw, fh);
}

// draws elevated 3d beveled walls with themed cap gradients and wall sconces
function drawWalls(ctx) {
    const theme = TIER_THEMES[state.activeLevelDef.tier];

    ctx.fillStyle = "rgba(2, 5, 12, 0.58)";
    for (let i = 0; i < state.walls.length; i += 1) {
        const w = state.walls[i];
        ctx.fillRect(w.x + 5, w.y + 7, w.w, w.h);
    }

    for (let i = 0; i < state.walls.length; i += 1) {
        const w = state.walls[i];

        ctx.fillStyle = "#0b111e";
        ctx.fillRect(w.x, w.y, w.w, w.h);

        const capH = Math.max(4, w.h - 4);
        const grad = ctx.createLinearGradient(w.x, w.y, w.x, w.y + capH);
        grad.addColorStop(0, theme.wallTop);
        grad.addColorStop(1, theme.wallBot);
        ctx.fillStyle = grad;
        ctx.fillRect(w.x + 1, w.y + 1, Math.max(0, w.w - 2), capH);

        ctx.fillStyle = "rgba(226, 232, 240, 0.22)";
        ctx.fillRect(w.x + 2, w.y + 1, Math.max(0, w.w - 4), 2);

        ctx.strokeStyle = "rgba(15, 23, 42, 0.55)";
        ctx.lineWidth = 1.5;
        if (w.w > w.h * 1.8) {
            for (let sx = w.x + 44; sx < w.x + w.w - 14; sx += 44) {
                ctx.beginPath();
                ctx.moveTo(sx, w.y + 2);
                ctx.lineTo(sx, w.y + capH);
                ctx.stroke();
            }
        } else if (w.h > w.w * 1.8) {
            for (let sy = w.y + 44; sy < w.y + w.h - 14; sy += 44) {
                ctx.beginPath();
                ctx.moveTo(w.x + 2, sy);
                ctx.lineTo(w.x + w.w - 2, sy);
                ctx.stroke();
            }
        }

        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(w.x, w.y, w.w, w.h);
    }

    for (let sy = 160; sy <= 610; sy += 150) {
        const pulse = 0.7 + Math.sin(state.animTime * 2.5 + sy) * 0.25;
        ctx.fillStyle = theme.sconce;
        ctx.globalAlpha = pulse;
        ctx.fillRect(32, sy - 4, 3, 8);
        ctx.fillRect(385, sy - 4, 3, 8);
        ctx.globalAlpha = 1;
    }
}

// draws detailed crates, layered bushes, and steel security lockers
function drawHideSpots(ctx) {
    for (let i = 0; i < state.hideSpots.length; i += 1) {
        const h = state.hideSpots[i];
        const active = state.player.hidden &&
            state.player.x >= h.x && state.player.x <= h.x + h.w &&
            state.player.y >= h.y && state.player.y <= h.y + h.h;

        ctx.fillStyle = "rgba(2, 6, 15, 0.52)";
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") {
            ctx.roundRect(h.x + 4, h.y + 5, h.w, h.h, 10);
        } else {
            ctx.rect(h.x + 4, h.y + 5, h.w, h.h);
        }
        ctx.fill();

        if (h.kind === "crate") {
            const woodGrad = ctx.createLinearGradient(h.x, h.y, h.x + h.w, h.y + h.h);
            woodGrad.addColorStop(0, "#9a4a18");
            woodGrad.addColorStop(1, "#6b2f0b");
            ctx.fillStyle = woodGrad;
            ctx.beginPath();
            if (typeof ctx.roundRect === "function") {
                ctx.roundRect(h.x, h.y, h.w, h.h, 7);
            } else {
                ctx.rect(h.x, h.y, h.w, h.h);
            }
            ctx.fill();

            ctx.fillStyle = "#7c3710";
            ctx.fillRect(h.x + 7, h.y + 7, h.w - 14, h.h - 14);

            ctx.strokeStyle = "#451a03";
            ctx.lineWidth = 1.5;
            for (let py = h.y + 17; py < h.y + h.h - 10; py += 11) {
                ctx.beginPath();
                ctx.moveTo(h.x + 7, py);
                ctx.lineTo(h.x + h.w - 7, py);
                ctx.stroke();
            }

            ctx.strokeStyle = "#b45309";
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(h.x + 9, h.y + h.h - 9);
            ctx.lineTo(h.x + h.w - 9, h.y + 9);
            ctx.stroke();

            ctx.strokeStyle = active ? "#34d399" : "#d97706";
            ctx.lineWidth = active ? 2.5 : 2;
            ctx.strokeRect(h.x + 1, h.y + 1, h.w - 2, h.h - 2);

            ctx.fillStyle = "#cbd5e1";
            const corners = [
                [h.x + 5, h.y + 5],
                [h.x + h.w - 5, h.y + 5],
                [h.x + 5, h.y + h.h - 5],
                [h.x + h.w - 5, h.y + h.h - 5]
            ];
            for (let c = 0; c < corners.length; c += 1) {
                ctx.beginPath();
                ctx.arc(corners[c][0], corners[c][1], 1.8, 0, Math.PI * 2);
                ctx.fill();
            }
        } else if (h.kind === "bush") {
            const cx = h.x + h.w * 0.5;
            const cy = h.y + h.h * 0.5;
            const sway = active ? Math.sin(state.animTime * 8) * 1.4 : 0;

            const outerPuffs = [
                [-12, -8, 15], [12, -9, 14], [-13, 10, 14], [12, 10, 15], [0, -14, 14], [0, 13, 14]
            ];
            ctx.fillStyle = "#14532d";
            for (let k = 0; k < outerPuffs.length; k += 1) {
                ctx.beginPath();
                ctx.arc(cx + outerPuffs[k][0] + sway, cy + outerPuffs[k][1], outerPuffs[k][2], 0, Math.PI * 2);
                ctx.fill();
            }

            const midPuffs = [
                [-8, -6, 12], [9, -5, 11], [-7, 7, 11], [8, 7, 12], [0, 0, 15]
            ];
            ctx.fillStyle = active ? "#10b981" : "#15803d";
            for (let k = 0; k < midPuffs.length; k += 1) {
                ctx.beginPath();
                ctx.arc(cx + midPuffs[k][0] + sway, cy + midPuffs[k][1], midPuffs[k][2], 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.fillStyle = active ? "#6ee7b7" : "#22c55e";
            ctx.beginPath();
            ctx.arc(cx - 5 + sway, cy - 6, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cx + 6 + sway, cy - 2, 5.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#fb7185";
            ctx.beginPath();
            ctx.arc(cx - 10 + sway, cy + 5, 2.3, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cx + 9 + sway, cy - 9, 2.1, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cx + 4 + sway, cy + 10, 2.2, 0, Math.PI * 2);
            ctx.fill();

            if (active) {
                ctx.strokeStyle = "#6ee7b7";
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(cx, cy, h.w * 0.52, 0, Math.PI * 2);
                ctx.stroke();
            }
        } else {
            const steelGrad = ctx.createLinearGradient(h.x, h.y, h.x + h.w, h.y + h.h);
            steelGrad.addColorStop(0, "#334155");
            steelGrad.addColorStop(1, "#1e293b");
            ctx.fillStyle = steelGrad;
            ctx.beginPath();
            if (typeof ctx.roundRect === "function") {
                ctx.roundRect(h.x, h.y, h.w, h.h, 8);
            } else {
                ctx.rect(h.x, h.y, h.w, h.h);
            }
            ctx.fill();

            ctx.fillStyle = "#0f172a";
            ctx.fillRect(h.x + 6, h.y + 6, h.w - 12, h.h - 12);

            ctx.fillStyle = "#273549";
            ctx.fillRect(h.x + 8, h.y + 8, h.w - 16, h.h - 16);

            ctx.fillStyle = "#090d16";
            for (let vy = h.y + 14; vy <= h.y + 24; vy += 5) {
                ctx.fillRect(h.x + 13, vy, h.w - 26, 2.4);
            }

            ctx.fillStyle = "#94a3b8";
            ctx.fillRect(h.x + h.w - 14, h.y + h.h * 0.5 - 5, 3, 10);

            ctx.fillStyle = active ? "#34d399" : "#38bdf8";
            ctx.beginPath();
            ctx.arc(h.x + 15, h.y + h.h - 14, 3, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = active ? "#34d399" : "#38bdf8";
            ctx.lineWidth = active ? 2.5 : 1.6;
            ctx.strokeRect(h.x + 1, h.y + 1, h.w - 2, h.h - 2);
        }
    }
}

// draws keys, boosts, support drops, terminals, smoke clouds, decoys, and vault exit
function drawCollectiblesAndExit(ctx) {
    const exitUnlocked = state.keysCollected >= state.keys.length;
    const ex = state.exit.x;
    const ey = state.exit.y;
    const er = state.exit.r;

    ctx.fillStyle = "rgba(2, 6, 15, 0.65)";
    ctx.beginPath();
    ctx.arc(ex + 2, ey + 4, er + 5, 0, Math.PI * 2);
    ctx.fill();

    if (exitUnlocked) {
        const auraR = er + 10 + Math.sin(state.animTime * 4) * 3;
        const aura = ctx.createRadialGradient(ex, ey, er * 0.4, ex, ey, auraR);
        aura.addColorStop(0, "rgba(52, 211, 153, 0.42)");
        aura.addColorStop(1, "rgba(16, 185, 129, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(ex, ey, auraR, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(ex, ey, er + 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = exitUnlocked ? "#34d399" : "#475569";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = "#94a3b8";
    for (let b = 0; b < 8; b += 1) {
        const ba = (Math.PI * 2 * b) / 8;
        ctx.beginPath();
        ctx.arc(ex + Math.cos(ba) * (er + 0.5), ey + Math.sin(ba) * (er + 0.5), 1.6, 0, Math.PI * 2);
        ctx.fill();
    }

    if (exitUnlocked) {
        const portalGrad = ctx.createRadialGradient(ex, ey, 2, ex, ey, er - 3);
        portalGrad.addColorStop(0, "#a7f3d0");
        portalGrad.addColorStop(0.55, "#10b981");
        portalGrad.addColorStop(1, "#064e3b");
        ctx.fillStyle = portalGrad;
        ctx.beginPath();
        ctx.arc(ex, ey, er - 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(state.animTime * 2.5);
        ctx.strokeStyle = "#ecfdf5";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, er - 8, 0, Math.PI * 0.7);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, er - 8, Math.PI, Math.PI * 1.7);
        ctx.stroke();
        ctx.restore();
    } else {
        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.arc(ex, ey, er - 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(ex - 9, ey - 9);
        ctx.lineTo(ex + 9, ey + 9);
        ctx.moveTo(ex + 9, ey - 9);
        ctx.lineTo(ex - 9, ey + 9);
        ctx.stroke();
    }

    // hackable security terminals
    for (let i = 0; i < state.terminals.length; i += 1) {
        const term = state.terminals[i];
        ctx.fillStyle = "#0f172a";
        ctx.strokeStyle = term.hacked ? "#34d399" : "#38bdf8";
        ctx.lineWidth = 2;
        ctx.fillRect(term.x - 14, term.y - 14, 28, 28);
        ctx.strokeRect(term.x - 14, term.y - 14, 28, 28);

        ctx.fillStyle = term.hacked ? "#10b981" : "#0284c7";
        ctx.fillRect(term.x - 9, term.y - 9, 18, 12);

        ctx.fillStyle = term.hacked ? "#6ee7b7" : "#fde047";
        ctx.font = "900 7px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(term.hacked ? "OFF" : "HACK", term.x, term.y + 11);

        if (term.progress > 0 && !term.hacked) {
            ctx.strokeStyle = "#34d399";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(term.x, term.y, 20, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * term.progress);
            ctx.stroke();
        }
    }

    // smoke clouds
    for (let i = 0; i < state.smokeClouds.length; i += 1) {
        const sm = state.smokeClouds[i];
        const fade = Math.min(1, sm.life);
        ctx.save();
        ctx.globalAlpha = 0.68 * fade;
        const grad = ctx.createRadialGradient(sm.x, sm.y, 8, sm.x, sm.y, sm.r);
        grad.addColorStop(0, "rgba(148, 163, 184, 0.85)");
        grad.addColorStop(0.65, "rgba(71, 85, 105, 0.55)");
        grad.addColorStop(1, "rgba(30, 41, 59, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sm.x, sm.y, sm.r + Math.sin(state.animTime * 4 + i) * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    // decoy sound rings
    for (let i = 0; i < state.decoys.length; i += 1) {
        const d = state.decoys[i];
        const pulse = ((state.animTime * 2.2) % 1) * 44;
        ctx.strokeStyle = "rgba(250, 204, 21, " + (0.75 * (1 - pulse / 44)) + ")";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 6 + pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#fde047";
        ctx.beginPath();
        ctx.arc(d.x, d.y, 4, 0, Math.PI * 2);
        ctx.fill();
    }

    // golden keys
    for (let i = 0; i < state.keys.length; i += 1) {
        const k = state.keys[i];
        if (k.collected) continue;
        const ky = k.y + Math.sin(k.bob) * 3.5;

        ctx.fillStyle = "rgba(2, 6, 15, 0.5)";
        ctx.beginPath();
        ctx.ellipse(k.x, k.y + 10, 8, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        const pulse = 14 + Math.sin(k.bob * 1.5) * 2.5;
        const glow = ctx.createRadialGradient(k.x, ky, 2, k.x, ky, pulse);
        glow.addColorStop(0, "rgba(253, 224, 71, 0.5)");
        glow.addColorStop(1, "rgba(250, 204, 21, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(k.x, ky, pulse, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(k.x, ky);
        ctx.rotate(-0.4 + Math.sin(k.bob * 0.5) * 0.14);

        ctx.strokeStyle = "#713f12";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(-5, 0, 5.5, 0, Math.PI * 2);
        ctx.moveTo(0.5, 0);
        ctx.lineTo(12, 0);
        ctx.moveTo(8, 0);
        ctx.lineTo(8, 4.5);
        ctx.moveTo(11.5, 0);
        ctx.lineTo(11.5, 4.5);
        ctx.stroke();

        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(-5, 0, 5.5, 0, Math.PI * 2);
        ctx.moveTo(0.5, 0);
        ctx.lineTo(12, 0);
        ctx.moveTo(8, 0);
        ctx.lineTo(8, 4.5);
        ctx.moveTo(11.5, 0);
        ctx.lineTo(11.5, 4.5);
        ctx.stroke();
        ctx.restore();
    }

    // speed surge orbs
    for (let i = 0; i < state.boosts.length; i += 1) {
        const b = state.boosts[i];
        if (b.collected) continue;
        const by = b.y + Math.sin(b.bob) * 3.5;

        const glow = ctx.createRadialGradient(b.x, by, 2, b.x, by, 16);
        glow.addColorStop(0, "rgba(34, 211, 238, 0.65)");
        glow.addColorStop(1, "rgba(34, 211, 238, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(b.x, by, 16, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(b.x, by);
        ctx.rotate(state.animTime * 2);
        ctx.fillStyle = "#67e8f9";
        ctx.strokeStyle = "#083344";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, -9);
        ctx.lineTo(8, 0);
        ctx.lineTo(0, 9);
        ctx.lineTo(-8, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }

    // adaptive support items
    for (let i = 0; i < state.supportItems.length; i += 1) {
        const sup = state.supportItems[i];
        if (sup.collected) continue;
        const sy = sup.y + Math.sin(sup.bob) * 3.5;
        const color = sup.kind === "cloak" ? "#c084fc" : (sup.kind === "emp" ? "#fde047" : "#38bdf8");
        const glowRgba = sup.kind === "cloak" ? "rgba(192, 132, 252, 0.65)" : (sup.kind === "emp" ? "rgba(250, 204, 21, 0.65)" : "rgba(56, 189, 248, 0.65)");
        const zeroRgba = sup.kind === "cloak" ? "rgba(192, 132, 252, 0)" : (sup.kind === "emp" ? "rgba(250, 204, 21, 0)" : "rgba(56, 189, 248, 0)");

        const glow = ctx.createRadialGradient(sup.x, sy, 2, sup.x, sy, 20);
        glow.addColorStop(0, glowRgba);
        glow.addColorStop(1, zeroRgba);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sup.x, sy, 20, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(sup.x, sy);
        ctx.fillStyle = "#0f172a";
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = color;
        ctx.font = "900 8px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(sup.kind === "cloak" ? "CLK" : (sup.kind === "emp" ? "EMP" : "+18"), 0, 3);
        ctx.restore();
    }

    // optional vault gems
    for (let i = 0; i < state.gems.length; i += 1) {
        const g = state.gems[i];
        if (g.collected) continue;
        const gy = g.y + Math.sin(g.bob) * 3.5;

        const glow = ctx.createRadialGradient(g.x, gy, 2, g.x, gy, 15);
        glow.addColorStop(0, "rgba(244, 114, 182, 0.55)");
        glow.addColorStop(1, "rgba(244, 114, 182, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(g.x, gy, 15, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(g.x, gy);
        ctx.fillStyle = "#f472b6";
        ctx.strokeStyle = "#831843";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, -9);
        ctx.lineTo(7, -3);
        ctx.lineTo(5, 8);
        ctx.lineTo(-5, 8);
        ctx.lineTo(-7, -3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#fbcfe8";
        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.lineTo(3, -2);
        ctx.lineTo(0, 4);
        ctx.lineTo(-3, -2);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    // paired secret duct tunnels
    const ductReady = state.player.tunnelCooldown <= 0;
    for (let i = 0; i < state.tunnels.length; i += 1) {
        const tn = state.tunnels[i];
        ctx.save();
        ctx.translate(tn.x, tn.y);
        ctx.fillStyle = "#090d16";
        ctx.strokeStyle = ductReady ? "#2dd4bf" : "#475569";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = ductReady ? "rgba(45, 212, 191, 0.55)" : "rgba(100, 116, 139, 0.35)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 0, 8, state.animTime * 2.5, state.animTime * 2.5 + Math.PI * 1.4);
        ctx.stroke();

        ctx.fillStyle = ductReady ? "#5eead4" : "#64748b";
        ctx.font = "900 7px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("DUCT", 0, 23);
        ctx.restore();
    }

    // broken glass and water puddle noise hazards
    for (let i = 0; i < state.noiseTiles.length; i += 1) {
        const nt = state.noiseTiles[i];
        ctx.save();
        ctx.translate(nt.x, nt.y);
        if (nt.kind === "puddle") {
            ctx.fillStyle = "rgba(56, 189, 248, 0.22)";
            ctx.strokeStyle = "rgba(125, 211, 252, 0.48)";
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.ellipse(0, 0, nt.r, nt.r * 0.72, 0.25, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        } else {
            ctx.fillStyle = "rgba(226, 232, 240, 0.28)";
            ctx.strokeStyle = "rgba(248, 250, 252, 0.55)";
            ctx.lineWidth = 1.2;
            const shards = [[-9, -6, -3, -10, -1, -2], [3, -8, 11, -3, 2, 1], [-8, 4, 1, 9, -2, 1], [4, 3, 10, 8, 2, 10]];
            for (let s = 0; s < shards.length; s += 1) {
                const sh = shards[s];
                ctx.beginPath();
                ctx.moveTo(sh[0], sh[1]);
                ctx.lineTo(sh[2], sh[3]);
                ctx.lineTo(sh[4], sh[5]);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            }
        }
        ctx.restore();
    }

    // expanding acoustic ripples when stepping fast over noise hazard
    for (let i = 0; i < state.noiseRipples.length; i += 1) {
        const nr = state.noiseRipples[i];
        const prog = 1 - Math.max(0, nr.life / nr.maxLife);
        const rad = nr.r + prog * nr.maxR;
        ctx.strokeStyle = "rgba(251, 146, 60, " + (0.85 * (1 - prog)) + ")";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(nr.x, nr.y, rad, 0, Math.PI * 2);
        ctx.stroke();
    }
}

// draws wall mounted security camera beams and timed crimson laser barriers
function drawCamerasAndLasers(ctx) {
    for (let i = 0; i < state.lasers.length; i += 1) {
        const l = state.lasers[i];
        ctx.fillStyle = "#334155";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(l.x1, l.y1, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(l.x2, l.y2, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = state.securityHacked ? "#34d399" : (l.active ? "#ef4444" : (l.warning ? "#facc15" : "#475569"));
        ctx.beginPath();
        ctx.arc(l.x1, l.y1, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(l.x2, l.y2, 2.3, 0, Math.PI * 2);
        ctx.fill();

        if (l.active && !state.securityHacked && state.empTimer <= 0) {
            ctx.strokeStyle = "rgba(239, 68, 68, 0.45)";
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.moveTo(l.x1, l.y1);
            ctx.lineTo(l.x2, l.y2);
            ctx.stroke();

            ctx.strokeStyle = "#fecaca";
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(l.x1, l.y1);
            ctx.lineTo(l.x2, l.y2);
            ctx.stroke();
        } else if (l.warning && !state.securityHacked && state.empTimer <= 0 && Math.floor(state.animTime * 16) % 2 === 0) {
            ctx.strokeStyle = "rgba(250, 204, 21, 0.55)";
            ctx.setLineDash([5, 5]);
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(l.x1, l.y1);
            ctx.lineTo(l.x2, l.y2);
            ctx.stroke();
            ctx.setLineDash([]);
        }
    }

    for (let i = 0; i < state.cameras.length; i += 1) {
        const cam = state.cameras[i];
        if (state.empTimer <= 0 && !state.securityHacked) {
            const rays = 24;
            ctx.beginPath();
            ctx.moveTo(cam.x, cam.y);
            for (let r = 0; r <= rays; r += 1) {
                const rayAng = cam.angle - cam.halfCone + (cam.halfCone * 2 * r) / rays;
                let hitX = cam.x + Math.cos(rayAng) * cam.range;
                let hitY = cam.y + Math.sin(rayAng) * cam.range;
                for (let d = 14; d <= cam.range; d += 7) {
                    const tx = cam.x + Math.cos(rayAng) * d;
                    const ty = cam.y + Math.sin(rayAng) * d;
                    let blocked = false;
                    for (let wIdx = 0; wIdx < state.walls.length; wIdx += 1) {
                        const w = state.walls[wIdx];
                        if (tx >= w.x && tx <= w.x + w.w && ty >= w.y && ty <= w.y + w.h) {
                            hitX = tx;
                            hitY = ty;
                            blocked = true;
                            break;
                        }
                    }
                    if (blocked) break;
                }
                ctx.lineTo(hitX, hitY);
            }
            ctx.closePath();
            const grad = ctx.createRadialGradient(cam.x, cam.y, 4, cam.x, cam.y, cam.range);
            if (cam.alert > 0.05) {
                grad.addColorStop(0, "rgba(248, 113, 113, 0.52)");
                grad.addColorStop(1, "rgba(239, 68, 68, 0.03)");
            } else {
                grad.addColorStop(0, "rgba(56, 189, 248, 0.34)");
                grad.addColorStop(1, "rgba(56, 189, 248, 0.02)");
            }
            ctx.fillStyle = grad;
            ctx.fill();
        }

        ctx.save();
        ctx.translate(cam.x, cam.y);
        ctx.rotate(cam.angle);
        ctx.fillStyle = "#334155";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1.5;
        ctx.fillRect(-5, -5, 13, 10);
        ctx.strokeRect(-5, -5, 13, 10);
        ctx.fillStyle = state.securityHacked ? "#34d399" : (cam.alert > 0.05 ? "#ef4444" : "#38bdf8");
        ctx.beginPath();
        ctx.arc(8, 0, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

// draws wall occluded volumetric flashlight beams and drone sonar rings
function drawFlashlightCones(ctx) {
    if (state.empTimer > 0) return;

    for (let i = 0; i < state.seekers.length; i += 1) {
        const s = state.seekers[i];
        if (s.stunnedTimer > 0) continue;

        if (s.kind === "drone") {
            const pulse = ((state.animTime * 1.4 + i) % 1) * s.sonarRange;
            ctx.strokeStyle = s.alert > 0.05 ? "rgba(248, 113, 113, 0.45)" : "rgba(56, 189, 248, " + (0.38 * (1 - pulse / s.sonarRange)) + ")";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(s.x, s.y, 12 + pulse, 0, Math.PI * 2);
            ctx.stroke();

            ctx.fillStyle = s.alert > 0.05 ? "rgba(248, 113, 113, 0.14)" : "rgba(56, 189, 248, 0.08)";
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.sonarRange, 0, Math.PI * 2);
            ctx.fill();
        }

        const beamOffsets = s.kind === "boss" ? [-0.34, 0.34] : [0];
        for (let b = 0; b < beamOffsets.length; b += 1) {
            const beamAngle = s.angle + beamOffsets[b];
            const muzzleX = s.kind === "drone" ? s.x : (s.x + Math.cos(beamAngle) * 14 - Math.sin(beamAngle) * (b === 0 ? 8 : -8));
            const muzzleY = s.kind === "drone" ? s.y : (s.y + Math.sin(beamAngle) * 14 + Math.cos(beamAngle) * (b === 0 ? 8 : -8));
            const rays = 38;

            ctx.beginPath();
            ctx.moveTo(muzzleX, muzzleY);

            for (let r = 0; r <= rays; r += 1) {
                const rayAngle = beamAngle - s.coneHalfAngle + (s.coneHalfAngle * 2 * r) / rays;
                let hitX = s.x + Math.cos(rayAngle) * s.coneRange;
                let hitY = s.y + Math.sin(rayAngle) * s.coneRange;

                for (let d = 14; d <= s.coneRange; d += 6) {
                    const tx = s.x + Math.cos(rayAngle) * d;
                    const ty = s.y + Math.sin(rayAngle) * d;
                    let blocked = false;
                    for (let wIdx = 0; wIdx < state.walls.length; wIdx += 1) {
                        const w = state.walls[wIdx];
                        if (tx >= w.x && tx <= w.x + w.w && ty >= w.y && ty <= w.y + w.h) {
                            hitX = tx;
                            hitY = ty;
                            blocked = true;
                            break;
                        }
                    }
                    if (blocked) break;
                }
                ctx.lineTo(hitX, hitY);
            }

            ctx.closePath();
            const grad = ctx.createRadialGradient(muzzleX, muzzleY, 4, s.x, s.y, s.coneRange);
            if (s.alert > 0.05 || s.kind === "boss") {
                grad.addColorStop(0, s.kind === "boss" && s.alert <= 0.05 ? "rgba(253, 224, 71, 0.72)" : "rgba(254, 202, 202, 0.72)");
                grad.addColorStop(0.38, s.kind === "boss" && s.alert <= 0.05 ? "rgba(244, 63, 94, 0.34)" : "rgba(248, 113, 113, 0.38)");
                grad.addColorStop(1, "rgba(239, 68, 68, 0.04)");
            } else if (s.kind === "drone") {
                grad.addColorStop(0, "rgba(165, 243, 252, 0.45)");
                grad.addColorStop(1, "rgba(34, 211, 238, 0.02)");
            } else if (s.kind === "elite") {
                grad.addColorStop(0, "rgba(254, 215, 170, 0.6)");
                grad.addColorStop(0.45, "rgba(251, 146, 60, 0.25)");
                grad.addColorStop(1, "rgba(249, 115, 22, 0.02)");
            } else {
                grad.addColorStop(0, "rgba(254, 249, 195, 0.58)");
                grad.addColorStop(0.45, "rgba(253, 224, 71, 0.24)");
                grad.addColorStop(1, "rgba(250, 204, 21, 0.02)");
            }
            ctx.fillStyle = grad;
            ctx.fill();
        }

        if (s.alert > 0.08) {
            ctx.strokeStyle = "rgba(248, 113, 113, " + (0.45 * s.alert) + ")";
            ctx.setLineDash([4, 4]);
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(state.player.x, state.player.y);
            ctx.stroke();
            ctx.setLineDash([]);
        }

        for (let m = 0; m < state.dustMotes.length; m += 1) {
            const mote = state.dustMotes[m];
            const dist = Math.hypot(mote.x - s.x, mote.y - s.y);
            if (dist < s.coneRange * 0.9) {
                const ang = Math.atan2(mote.y - s.y, mote.x - s.x);
                let diff = ang - s.angle;
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                if (Math.abs(diff) < s.coneHalfAngle * 0.85 && hasLineOfSight(s.x, s.y, mote.x, mote.y)) {
                    ctx.fillStyle = s.alert > 0.05 ? "rgba(254, 202, 202, 0.45)" : "rgba(254, 249, 195, 0.45)";
                    ctx.beginPath();
                    ctx.arc(mote.x, mote.y, mote.size, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        }
    }
}

// draws nyx with active skin palette, cloak, scarf, hood, and cyan or themed goggles
function drawHiderCharacter(ctx, player) {
    const skin = getActiveSkin();

    for (let i = 0; i < state.afterimages.length; i += 1) {
        const af = state.afterimages[i];
        ctx.save();
        ctx.translate(af.x, af.y);
        ctx.rotate(af.angle);
        ctx.globalAlpha = 0.28 * (af.life / af.maxLife);
        ctx.fillStyle = skin.glow;
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    ctx.save();
    ctx.translate(player.x, player.y);

    ctx.fillStyle = player.hidden ? "rgba(2, 6, 15, 0.25)" : "rgba(2, 6, 15, 0.55)";
    ctx.beginPath();
    ctx.ellipse(0, 5, 14, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    if (player.boostTimer > 0 && !player.hidden) {
        ctx.strokeStyle = skin.glow;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 18 + Math.sin(state.animTime * 10) * 1.5, 0, Math.PI * 2);
        ctx.stroke();
    }

    if (player.cloakTimer > 0) {
        const ringPulse = 20 + Math.sin(state.animTime * 9) * 2;
        ctx.strokeStyle = "rgba(192, 132, 252, 0.85)";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        ctx.arc(0, 0, ringPulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
    }

    if (player.hidden) {
        const ringPulse = 19 + Math.sin(state.animTime * 6) * 1.5;
        ctx.strokeStyle = "rgba(52, 211, 153, 0.78)";
        ctx.lineWidth = 1.8;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(0, 0, ringPulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
    }

    if (state.joy.active && state.joy.engaged) {
        ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 29 + Math.sin(state.animTime * 10) * 2, 0, Math.PI * 2);
        ctx.stroke();
    }

    ctx.globalAlpha = player.hidden ? 0.55 : (player.cloakTimer > 0 ? 0.62 : 1);
    ctx.rotate(player.angle);
    if (player.hidden) {
        ctx.scale(0.95, 0.95);
    } else {
        ctx.scale(1.16, 1.16);
    }

    const stride = player.moving ? Math.sin(player.stride) * 4.5 : 0;
    const sway = Math.sin(state.animTime * 6 + player.stride) * (player.moving ? 3.2 : 1.1);

    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = "#020617";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(4 + stride, -7, 4.5, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(4 - stride, 7, 4.5, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = skin.cloak;
    ctx.strokeStyle = "#020617";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(4, -12);
    ctx.quadraticCurveTo(-13, -15, -17, -6 + sway * 0.4);
    ctx.quadraticCurveTo(-14, 0, -18, 6 + sway * 0.4);
    ctx.quadraticCurveTo(-12, 15, 4, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = skin.cloakHighlight;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-4, -8);
    ctx.quadraticCurveTo(-11, -3, -14, 0);
    ctx.moveTo(-4, 8);
    ctx.quadraticCurveTo(-11, 3, -14, 0);
    ctx.stroke();

    ctx.fillStyle = skin.scarfA;
    ctx.strokeStyle = "#020617";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-4, -5);
    ctx.quadraticCurveTo(-14, -10 + sway, -21, -7 + sway * 1.4);
    ctx.lineTo(-18, -3 + sway * 1.2);
    ctx.quadraticCurveTo(-11, -5 + sway * 0.6, -3, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = skin.scarfB;
    ctx.beginPath();
    ctx.moveTo(-4, 4);
    ctx.quadraticCurveTo(-13, 9 + sway * 0.8, -20, 6 + sway * 1.3);
    ctx.lineTo(-17, 2 + sway);
    ctx.quadraticCurveTo(-10, 4 + sway * 0.5, -3, 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = skin.cloakHighlight;
    ctx.strokeStyle = "#020617";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(8 + stride * 0.4, -8.5, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(8 - stride * 0.4, 8.5, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "#92400e";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-5, -9);
    ctx.lineTo(5, -6);
    ctx.moveTo(-5, 9);
    ctx.lineTo(5, 6);
    ctx.stroke();

    ctx.fillStyle = "#cbd5e1";
    ctx.fillRect(0, -8.5, 2.2, 2.2);
    ctx.fillRect(0, 6.5, 2.2, 2.2);

    ctx.fillStyle = skin.collar;
    ctx.strokeStyle = "#020617";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 8.5, 9.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = skin.hood;
    ctx.strokeStyle = "#020617";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(11, 0);
    ctx.quadraticCurveTo(8, -9, -4, -8.5);
    ctx.quadraticCurveTo(-10, 0, -4, 8.5);
    ctx.quadraticCurveTo(8, 9, 11, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = skin.cloakHighlight;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-5, 0);
    ctx.lineTo(8, 0);
    ctx.stroke();

    ctx.fillStyle = "#090d16";
    ctx.beginPath();
    ctx.ellipse(6.5, 0, 3.2, 5.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowColor = skin.glow;
    ctx.shadowBlur = 8;
    ctx.fillStyle = skin.goggles;
    ctx.beginPath();
    ctx.ellipse(7.2, -2.5, 2.1, 1.5, 0.25, 0, Math.PI * 2);
    ctx.ellipse(7.2, 2.5, 2.1, 1.5, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.restore();
}

// draws warden, elite guard, or hover security drone character
function drawSeekerCharacter(ctx, seeker, isStunTarget) {
    if (isStunTarget && seeker.stunnedTimer <= 0) {
        const pulse = 0.5 + 0.5 * Math.sin(state.animTime * 9);
        const ringR = (seeker.r || 15) + 8 + pulse * 3;
        ctx.save();
        ctx.strokeStyle = "rgba(167, 139, 250, " + (0.65 + pulse * 0.35) + ")";
        ctx.lineWidth = 2.2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.arc(seeker.x, seeker.y, ringR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
    }

    ctx.save();
    ctx.translate(seeker.x, seeker.y);

    ctx.fillStyle = "rgba(2, 6, 15, 0.6)";
    ctx.beginPath();
    ctx.ellipse(1, 5, 16, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    if (seeker.kind === "drone") {
        ctx.rotate(seeker.angle);
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-11, -11);
        ctx.lineTo(11, 11);
        ctx.moveTo(11, -11);
        ctx.lineTo(-11, 11);
        ctx.stroke();

        // spinning quad rotors
        const rotors = [[-11, -11], [11, -11], [-11, 11], [11, 11]];
        ctx.strokeStyle = "rgba(56, 189, 248, 0.6)";
        ctx.lineWidth = 1.4;
        for (let r = 0; r < rotors.length; r += 1) {
            ctx.beginPath();
            ctx.arc(rotors[r][0], rotors[r][1], 5, state.animTime * 18, state.animTime * 18 + Math.PI * 1.4);
            ctx.stroke();
        }

        ctx.fillStyle = seeker.alert > 0.05 ? "#991b1b" : "#1e293b";
        ctx.strokeStyle = seeker.alert > 0.05 ? "#f87171" : "#38bdf8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = seeker.alert > 0.05 ? "#fca5a5" : "#67e8f9";
        ctx.beginPath();
        ctx.arc(4, 0, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    } else {
        ctx.rotate(seeker.angle);
        const isBoss = seeker.kind === "boss";
        const isElite = seeker.kind === "elite" || isBoss;
        const sc = isBoss ? 1.32 : 1.14;
        ctx.scale(sc, sc);
        if (seeker.stunnedTimer > 0) {
            ctx.globalAlpha = 0.65;
        }
        const stride = seeker.stunnedTimer > 0 ? 0 : Math.sin(seeker.stride) * 3.5;

        ctx.fillStyle = "#27272a";
        ctx.strokeStyle = "#09090b";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(4 + stride, -8, 5, 3.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(4 - stride, 8, 5, 3.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#334155";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(2, 7);
        ctx.lineTo(13, 9);
        ctx.lineTo(13, 13);
        ctx.lineTo(0, 12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#64748b";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1.4;
        ctx.fillRect(9, 7, 11, 5);
        ctx.strokeRect(9, 7, 11, 5);

        ctx.fillStyle = seeker.alert > 0.05 ? "#fca5a5" : "#fef08a";
        ctx.fillRect(19, 6.5, 2.5, 6);

        ctx.fillStyle = "#334155";
        ctx.beginPath();
        ctx.ellipse(3, -12, 5.5, 3.5, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#3f3f46";
        ctx.beginPath();
        ctx.ellipse(0, -10.5, 7, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, 10.5, 7, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isElite ? "#facc15" : "#f97316";
        ctx.fillRect(-3, -12.5, 5, 2.6);
        ctx.fillRect(-3, 9.8, 5, 2.6);

        ctx.fillStyle = seeker.alert > 0.05 ? "#dc2626" : (isElite ? "#b91c1c" : "#ea580c");
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(0, 0, 10.5, 11.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isElite ? "#facc15" : "#fb923c";
        ctx.fillRect(5, -7, 3.5, 5);
        ctx.fillRect(5, 2, 3.5, 5);

        ctx.fillStyle = "#18181b";
        ctx.fillRect(-5, -10, 5, 4);
        ctx.strokeStyle = "#71717a";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-4, -10);
        ctx.lineTo(-9, -14);
        ctx.stroke();

        ctx.fillStyle = isElite ? "#18181b" : "#27272a";
        ctx.strokeStyle = isElite ? "#facc15" : "#09090b";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(1, 0, 9.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = "#52525b";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, 6.2, -2.4, -0.8);
        ctx.stroke();

        ctx.shadowColor = seeker.alert > 0.05 ? "#ef4444" : "#f59e0b";
        ctx.shadowBlur = 7;
        ctx.fillStyle = seeker.alert > 0.05 ? "#f87171" : "#fbbf24";
        ctx.beginPath();
        ctx.arc(2.5, 0, 7.6, -0.78, 0.78);
        ctx.lineTo(6.2, 2.2);
        ctx.arc(2.5, 0, 5.2, 0.55, -0.55, true);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.restore();
    }

    if (state.empTimer > 0) {
        ctx.strokeStyle = "rgba(250, 204, 21, 0.9)";
        ctx.lineWidth = 1.6;
        const sparkOff = Math.sin(state.animTime * 20) * 4;
        ctx.beginPath();
        ctx.moveTo(seeker.x - 10, seeker.y - 24 + sparkOff);
        ctx.lineTo(seeker.x - 2, seeker.y - 28 - sparkOff);
        ctx.lineTo(seeker.x + 6, seeker.y - 22 + sparkOff);
        ctx.stroke();
    }

    if (seeker.stunnedTimer > 0) {
        ctx.fillStyle = "#c084fc";
        ctx.font = "900 10px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("KO " + Math.ceil(seeker.stunnedTimer) + "S", seeker.x, seeker.y - 25);
        for (let k = 0; k < 3; k += 1) {
            const ang = state.animTime * 4.5 + (k * Math.PI * 2) / 3;
            ctx.fillStyle = "#fde047";
            ctx.beginPath();
            ctx.arc(seeker.x + Math.cos(ang) * 14, seeker.y - 16 + Math.sin(ang) * 4, 2.2, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    if (seeker.alert > 0.02) {
        ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
        ctx.fillRect(seeker.x - 17, seeker.y - 31, 34, 7);
        ctx.strokeStyle = "#fca5a5";
        ctx.lineWidth = 1;
        ctx.strokeRect(seeker.x - 17, seeker.y - 31, 34, 7);
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(seeker.x - 15.5, seeker.y - 29.5, 31 * seeker.alert, 4);

        ctx.fillStyle = "#fde047";
        ctx.font = "900 13px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("!", seeker.x, seeker.y - 35);
    } else if (seeker.chaseTimer > 0) {
        ctx.fillStyle = "#fb923c";
        ctx.font = "900 13px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("?", seeker.x, seeker.y - 24);
    }

    if (isStunTarget && seeker.stunnedTimer <= 0) {
        const koY = seeker.alert > 0.02 ? seeker.y - 48 : (seeker.chaseTimer > 0 ? seeker.y - 38 : seeker.y - 28);
        ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
        ctx.fillRect(seeker.x - 13, koY - 10, 26, 13);
        ctx.strokeStyle = "#a78bfa";
        ctx.lineWidth = 1.2;
        ctx.strokeRect(seeker.x - 13, koY - 10, 26, 13);
        ctx.fillStyle = "#ddd6fe";
        ctx.font = "900 9px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("KO", seeker.x, koY);
    }
}

// draws stage 1 quick tutorial callouts guiding new players
function drawOnboardingHints(ctx) {
    if (state.mode !== "campaign" || state.currentLevel !== 0 || state.gameState !== "playing") return;
    const bounce = Math.sin(state.animTime * 5) * 3;
    ctx.font = "800 9px sans-serif";
    ctx.textAlign = "center";

    if (state.keysCollected === 0) {
        const k = state.keys[0];
        if (k) {
            ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
            ctx.fillRect(k.x - 38, k.y - 30 + bounce, 76, 16);
            ctx.fillStyle = "#fde047";
            ctx.fillText("1. GRAB KEY", k.x, k.y - 19 + bounce);
        }
        const h = state.hideSpots[0];
        if (h) {
            ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
            ctx.fillRect(h.x - 16, h.y - 22 + bounce, 86, 15);
            ctx.fillStyle = "#6ee7b7";
            ctx.fillText("2. HIDE IN COVER", h.x + 27, h.y - 11 + bounce);
        }
    } else {
        ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
        ctx.fillRect(state.exit.x - 42, state.exit.y + 30 + bounce, 84, 16);
        ctx.fillStyle = "#34d399";
        ctx.fillText("3. REACH EXIT!", state.exit.x, state.exit.y + 41 + bounce);
    }
}

// draws muzzle flash, high speed tracer bolt, and impact shockwave when caught
function drawShotEffect(ctx) {
    const shot = state.shotEffect;
    if (!shot) return;

    const travelEnd = 0.12;
    const t = Math.min(1, shot.elapsed / travelEnd);
    const fade = Math.max(0, 1 - shot.elapsed / shot.duration);

    const curX = shot.x1 + (shot.x2 - shot.x1) * t;
    const curY = shot.y1 + (shot.y2 - shot.y1) * t;
    const angle = Math.atan2(shot.y2 - shot.y1, shot.x2 - shot.x1);

    if (t >= 1 && !shot.impactTriggered) {
        shot.impactTriggered = true;
        for (let i = 0; i < 18; i += 1) {
            const a = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.25;
            const spd = 65 + Math.random() * 95;
            state.particles.push({
                x: shot.x2,
                y: shot.y2,
                vx: Math.cos(a) * spd,
                vy: Math.sin(a) * spd,
                life: 0.34,
                maxLife: 0.34,
                size: 2.8,
                color: i % 2 === 0 ? "#fde047" : "#f87171"
            });
        }
    }

    if (shot.elapsed < 0.16) {
        const flashScale = 1 - shot.elapsed / 0.16;
        ctx.save();
        ctx.translate(shot.x1, shot.y1);
        ctx.rotate(angle);

        ctx.fillStyle = "rgba(251, 146, 60, " + (0.75 * flashScale) + ")";
        ctx.beginPath();
        ctx.moveTo(16 * flashScale, 0);
        ctx.lineTo(2, -7 * flashScale);
        ctx.lineTo(7 * flashScale, -13 * flashScale);
        ctx.lineTo(-4 * flashScale, -4 * flashScale);
        ctx.lineTo(-4 * flashScale, 4 * flashScale);
        ctx.lineTo(7 * flashScale, 13 * flashScale);
        ctx.lineTo(2, 7 * flashScale);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "rgba(254, 249, 195, " + (0.95 * flashScale) + ")";
        ctx.beginPath();
        ctx.arc(4 * flashScale, 0, 5.5 * flashScale, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(239, 68, 68, " + (0.55 * fade) + ")";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(shot.x1, shot.y1);
    ctx.lineTo(curX, curY);
    ctx.stroke();

    ctx.strokeStyle = "rgba(254, 240, 138, " + (0.95 * fade) + ")";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(shot.x1, shot.y1);
    ctx.lineTo(curX, curY);
    ctx.stroke();

    if (t < 1) {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(curX, curY, 4.5, 0, Math.PI * 2);
        ctx.fill();
    }

    if (shot.elapsed >= travelEnd) {
        const hitProg = Math.min(1, (shot.elapsed - travelEnd) / (shot.duration - travelEnd));
        const ringR = 8 + hitProg * 34;
        ctx.strokeStyle = "rgba(248, 113, 113, " + ((1 - hitProg) * 0.9) + ")";
        ctx.lineWidth = 3.5 * (1 - hitProg) + 1;
        ctx.beginPath();
        ctx.arc(shot.x2, shot.y2, ringR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "rgba(254, 226, 226, " + ((1 - hitProg) * 0.5) + ")";
        ctx.beginPath();
        ctx.arc(shot.x2, shot.y2, 16 * (1 - hitProg), 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();
}

// draws welcome screen artwork with sweeping spotlights, security laser sweep, radar ring, and floating dust
function renderWelcomeScene(ctx, viewW, viewH) {
    ctx.fillStyle = "#060911";
    ctx.fillRect(0, 0, viewW, viewH);

    if (state.welcomeImg && state.welcomeImg.complete && state.welcomeImg.naturalWidth > 0) {
        const iw = state.welcomeImg.naturalWidth;
        const ih = state.welcomeImg.naturalHeight;
        const scale = Math.max(viewW / iw, viewH / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        const dx = (viewW - dw) * 0.5;
        const dy = (viewH - dh) * 0.5;
        ctx.drawImage(state.welcomeImg, dx, dy, dw, dh);
    }

    // dual overhead sweeping security spotlights
    const sweepA = Math.sin(state.animTime * 0.75) * 0.18;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(viewW * 0.2, 0);
    ctx.lineTo(viewW * (0.02 + sweepA), viewH * 0.78);
    ctx.lineTo(viewW * (0.36 + sweepA), viewH * 0.78);
    ctx.closePath();
    const beamA = ctx.createLinearGradient(viewW * 0.2, 0, viewW * 0.2, viewH * 0.78);
    beamA.addColorStop(0, "rgba(56, 189, 248, 0.22)");
    beamA.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = beamA;
    ctx.fill();

    const sweepB = Math.cos(state.animTime * 0.6) * 0.16;
    ctx.beginPath();
    ctx.moveTo(viewW * 0.82, 0);
    ctx.lineTo(viewW * (0.52 + sweepB), viewH * 0.82);
    ctx.lineTo(viewW * (0.9 + sweepB), viewH * 0.82);
    ctx.closePath();
    const beamB = ctx.createLinearGradient(viewW * 0.82, 0, viewW * 0.7, viewH * 0.82);
    beamB.addColorStop(0, "rgba(251, 146, 60, 0.18)");
    beamB.addColorStop(1, "rgba(251, 146, 60, 0)");
    ctx.fillStyle = beamB;
    ctx.fill();

    // warden flashlight gentle breathing sweep toward right crate
    const torchPulse = 0.16 + Math.sin(state.animTime * 2.2) * 0.06;
    ctx.beginPath();
    ctx.moveTo(viewW * 0.24, viewH * 0.43);
    ctx.lineTo(viewW, viewH * (0.4 + Math.sin(state.animTime * 0.9) * 0.04));
    ctx.lineTo(viewW, viewH * (0.68 + Math.sin(state.animTime * 0.9) * 0.04));
    ctx.closePath();
    const torchGrad = ctx.createRadialGradient(viewW * 0.24, viewH * 0.43, 8, viewW * 0.65, viewH * 0.54, viewW * 0.75);
    torchGrad.addColorStop(0, "rgba(253, 224, 71, " + torchPulse + ")");
    torchGrad.addColorStop(1, "rgba(250, 204, 21, 0)");
    ctx.fillStyle = torchGrad;
    ctx.fill();

    // subtle stealth sonar ring pulsing around nyx cover crate
    const rx = viewW * 0.74;
    const ry = viewH * 0.57;
    const rad = 18 + state.radarPulse * (viewW * 0.26);
    ctx.strokeStyle = "rgba(56, 189, 248, " + (0.36 * (1 - state.radarPulse)) + ")";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(rx, ry, rad, 0, Math.PI * 2);
    ctx.stroke();

    // sweeping horizontal security scan line
    const scanY = ((state.animTime * 0.16) % 1) * viewH * 0.82;
    const scanGrad = ctx.createLinearGradient(0, scanY - 12, 0, scanY + 2);
    scanGrad.addColorStop(0, "rgba(56, 189, 248, 0)");
    scanGrad.addColorStop(1, "rgba(56, 189, 248, 0.14)");
    ctx.fillStyle = scanGrad;
    ctx.fillRect(0, scanY - 12, viewW, 14);
    ctx.restore();

    // drifting light dust motes and sparks
    for (let i = 0; i < state.welcomeEmbers.length; i += 1) {
        const e = state.welcomeEmbers[i];
        ctx.fillStyle = e.color;
        ctx.globalAlpha = 0.5 + Math.sin(state.animTime * 3.5 + e.phase) * 0.3;
        ctx.beginPath();
        ctx.arc(e.x * viewW, e.y * viewH, e.size, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.globalAlpha = 1;
}

// draws bottom thumb steer zone and ping and smoke gadget buttons
// draws night blackout shadow mask pierced by goggles, objective halos, and searchlights
function renderBlackoutMask(ctx) {
    if (state.activeLevelDef.special !== "blackout") return;
    if (!state.darkCanvas && typeof document !== "undefined") {
        const off = document.createElement("canvas");
        off.width = WORLD_W;
        off.height = ARENA_BOT;
        state.darkCanvas = off;
    }
    if (!state.darkCanvas || typeof state.darkCanvas.getContext !== "function") return;
    const dCtx = state.darkCanvas.getContext("2d");
    if (!dCtx) return;

    dCtx.globalCompositeOperation = "source-over";
    dCtx.clearRect(0, 0, WORLD_W, ARENA_BOT);
    dCtx.fillStyle = "rgba(2, 5, 14, 0.90)";
    dCtx.fillRect(0, 0, WORLD_W, ARENA_BOT);

    dCtx.globalCompositeOperation = "destination-out";
    const punchHole = (x, y, rad, alpha) => {
        const g = dCtx.createRadialGradient(x, y, rad * 0.15, x, y, rad);
        g.addColorStop(0, "rgba(0, 0, 0, " + alpha + ")");
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        dCtx.fillStyle = g;
        dCtx.beginPath();
        dCtx.arc(x, y, rad, 0, Math.PI * 2);
        dCtx.fill();
    };

    punchHole(state.player.x, state.player.y, 108, 1);
    punchHole(state.exit.x, state.exit.y, 54, 0.9);
    for (let i = 0; i < state.keys.length; i += 1) {
        if (!state.keys[i].collected) punchHole(state.keys[i].x, state.keys[i].y, 38, 0.85);
    }
    for (let i = 0; i < state.gems.length; i += 1) {
        if (!state.gems[i].collected) punchHole(state.gems[i].x, state.gems[i].y, 32, 0.8);
    }
    for (let i = 0; i < state.terminals.length; i += 1) {
        punchHole(state.terminals[i].x, state.terminals[i].y, 38, 0.8);
    }
    for (let i = 0; i < state.tunnels.length; i += 1) {
        punchHole(state.tunnels[i].x, state.tunnels[i].y, 32, 0.78);
    }
    for (let i = 0; i < state.smokeClouds.length; i += 1) {
        punchHole(state.smokeClouds[i].x, state.smokeClouds[i].y, 52, 0.8);
    }
    for (let i = 0; i < state.seekers.length; i += 1) {
        const s = state.seekers[i];
        punchHole(s.x, s.y, s.kind === "boss" ? 72 : 56, 0.92);
        if (s.stunnedTimer <= 0 && state.empTimer <= 0) {
            const beamDist = Math.min(95, s.coneRange * 0.55);
            punchHole(s.x + Math.cos(s.angle) * beamDist, s.y + Math.sin(s.angle) * beamDist, 72, 0.75);
        }
    }

    ctx.drawImage(state.darkCanvas, 0, 0);
}

// draws bottom thumb steer pad and three circular tactical action buttons side by side
function drawControlDock(ctx, stunTargetArg) {
    if (state.gameState !== "playing" && state.gameState !== "paused" && state.gameState !== "catching") {
        return;
    }

    const rSteer = STEER_PAD_RECT;
    ctx.fillStyle = "rgba(11, 16, 28, 0.92)";
    ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") {
        ctx.roundRect(rSteer.x, rSteer.y, rSteer.w, rSteer.h, 6);
    } else {
        ctx.rect(rSteer.x, rSteer.y, rSteer.w, rSteer.h);
    }
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "rgba(148, 163, 184, 0.85)";
    ctx.font = "800 9px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("THUMB STEER PAD", rSteer.x + rSteer.w * 0.5, rSteer.y + rSteer.h * 0.44);
    ctx.fillStyle = "rgba(100, 116, 139, 0.9)";
    ctx.font = "700 8px sans-serif";
    ctx.fillText("OR TAP ARENA TO MOVE", rSteer.x + rSteer.w * 0.5, rSteer.y + rSteer.h * 0.68);

    // circular side by side back stun takedown button
    const cStun = STUN_BTN_CIRCLE;
    const stunTarget = stunTargetArg !== undefined ? stunTargetArg : findStunnableTarget();
    const stunReady = Boolean(stunTarget);
    ctx.save();
    ctx.fillStyle = stunReady ? "rgba(109, 40, 217, 0.42)" : "rgba(11, 16, 28, 0.92)";
    ctx.strokeStyle = stunReady ? "#a78bfa" : "rgba(148, 163, 184, 0.25)";
    ctx.lineWidth = stunReady ? 2.4 : 1.8;
    ctx.beginPath();
    ctx.arc(cStun.x, cStun.y, cStun.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = stunReady ? "#e9d5ff" : "#64748b";
    ctx.fillStyle = stunReady ? "#c4b5fd" : "#64748b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cStun.x + 2, cStun.y - 14);
    ctx.lineTo(cStun.x - 6, cStun.y - 2);
    ctx.lineTo(cStun.x + 1, cStun.y - 2);
    ctx.lineTo(cStun.x - 3, cStun.y + 8);
    ctx.lineTo(cStun.x + 7, cStun.y - 5);
    ctx.lineTo(cStun.x, cStun.y - 5);
    ctx.closePath();
    ctx.fill();

    ctx.font = "900 8px sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = stunReady ? "#ddd6fe" : "#64748b";
    ctx.fillText(stunReady ? "KO!" : "STUN", cStun.x, cStun.y + 18);
    ctx.restore();

    // circular side by side ping decoy icon button
    const cPing = PING_BTN_CIRCLE;
    const pingLvl = state.upgrades.ping || 0;
    const maxPingCd = pingLvl === 2 ? 2.8 : (pingLvl === 1 ? 4.0 : 5.5);
    const pingReady = state.player.pingCooldown <= 0;
    ctx.save();
    ctx.fillStyle = pingReady ? "rgba(161, 98, 7, 0.32)" : "rgba(11, 16, 28, 0.92)";
    ctx.strokeStyle = pingReady ? "#facc15" : "rgba(148, 163, 184, 0.28)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cPing.x, cPing.y, cPing.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (!pingReady) {
        const prog = 1 - Math.min(1, state.player.pingCooldown / maxPingCd);
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(cPing.x, cPing.y, cPing.r - 1, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog);
        ctx.stroke();
    }

    // concentric soundwave ping icon inside circle
    ctx.strokeStyle = pingReady ? "#fde047" : "#64748b";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cPing.x, cPing.y - 5, 5.5, -Math.PI * 0.85, -Math.PI * 0.15);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cPing.x, cPing.y - 5, 10, -Math.PI * 0.85, -Math.PI * 0.15);
    ctx.stroke();
    ctx.fillStyle = pingReady ? "#fde047" : "#64748b";
    ctx.beginPath();
    ctx.arc(cPing.x, cPing.y - 3, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = "900 8px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(pingReady ? "PING" : Math.ceil(state.player.pingCooldown) + "S", cPing.x, cPing.y + 18);
    ctx.restore();

    // circular side by side smoke bomb icon button
    const cSmoke = SMOKE_BTN_CIRCLE;
    const smokeReady = state.player.smokeCharges > 0;
    ctx.save();
    ctx.fillStyle = smokeReady ? "rgba(14, 116, 144, 0.34)" : "rgba(11, 16, 28, 0.92)";
    ctx.strokeStyle = smokeReady ? "#38bdf8" : "rgba(148, 163, 184, 0.28)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cSmoke.x, cSmoke.y, cSmoke.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // layered smoke puff cloud icon inside circle
    ctx.fillStyle = smokeReady ? "#bae6fd" : "#64748b";
    ctx.beginPath();
    ctx.arc(cSmoke.x - 5.5, cSmoke.y - 4, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cSmoke.x + 4.5, cSmoke.y - 3, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cSmoke.x, cSmoke.y - 8, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = smokeReady ? "#7dd3fc" : "#64748b";
    ctx.font = "900 8px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SMOKE", cSmoke.x, cSmoke.y + 18);

    // small circular charge counter badge on top right of smoke icon
    ctx.fillStyle = smokeReady ? "#0284c7" : "#1e293b";
    ctx.strokeStyle = "#060911";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cSmoke.x + 20, cSmoke.y - 20, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f8fafc";
    ctx.font = "900 9px sans-serif";
    ctx.fillText(String(state.player.smokeCharges), cSmoke.x + 20, cSmoke.y - 17);
    ctx.restore();
}

// draws mini tiled arena floor for visual guide cards
function drawGuideFloor(ctx, w, h) {
    ctx.fillStyle = "#0b1220";
    ctx.fillRect(0, 0, w, h);
    const step = 22;
    ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
    ctx.lineWidth = 1;
    for (let x = step; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
    }
    for (let y = step; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
    }
}

// draws a mini flashlight beam for guide illustrations
function drawGuideCone(ctx, x, y, ang, range, halfAng, colorA, colorB) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, range, ang - halfAng, ang + halfAng);
    ctx.closePath();
    const grad = ctx.createRadialGradient(x, y, 4, x, y, range);
    grad.addColorStop(0, colorA);
    grad.addColorStop(1, colorB);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
}

// draws a mini cover icon or full crate for guide illustrations
function drawGuideCrate(ctx, x, y, size, active) {
    ctx.fillStyle = "#853d12";
    ctx.fillRect(x, y, size, size);
    ctx.strokeStyle = active ? "#34d399" : "#d97706";
    ctx.lineWidth = 1.8;
    ctx.strokeRect(x, y, size, size);
    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 5, y + size - 5);
    ctx.lineTo(x + size - 5, y + 5);
    ctx.stroke();
}

// draws a single visual diagram card inside the field manual
function drawGuideCard(ctx, w, h, id, t) {
    drawGuideFloor(ctx, w, h);
    ctx.save();

    if (id === 0) {
        // left side shows thumb pad steering and right side shows tap pathing
        const mid = w * 0.5;
        ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(mid, 8);
        ctx.lineTo(mid, h - 8);
        ctx.stroke();
        ctx.setLineDash([]);

        const padX = 14;
        const padY = h - 38;
        const padW = 72;
        const padH = 28;
        ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
        ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
        ctx.lineWidth = 1.4;
        ctx.fillRect(padX, padY, padW, padH);
        ctx.strokeRect(padX, padY, padW, padH);

        const jx = padX + padW * 0.5 + Math.cos(t * 2.2) * 14;
        const jy = padY + padH * 0.5 + Math.sin(t * 2.2) * 5;
        ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
        ctx.beginPath();
        ctx.arc(padX + padW * 0.5, padY + padH * 0.5, 11, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(jx, jy, 5.5, 0, Math.PI * 2);
        ctx.fill();

        const moveOff = Math.sin(t * 2.2) * 12;
        drawHiderCharacter(ctx, {
            x: mid * 0.65 + moveOff,
            y: h * 0.34,
            angle: 0,
            stride: t * 8,
            moving: true,
            hidden: false,
            boostTimer: 0,
            cloakTimer: 0
        });
        ctx.fillStyle = "#7dd3fc";
        ctx.font = "900 8px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("DRAG PAD", padX + padW * 0.5, 16);

        // right half tap-to-glide around wall corner
        const wx = mid + 34;
        const wy = h * 0.44;
        ctx.fillStyle = "#334155";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1.4;
        ctx.fillRect(wx, wy, 48, 12);
        ctx.strokeRect(wx, wy, 48, 12);

        const sx = mid + 24;
        const sy = h - 22;
        const cx = mid + 96;
        const cy = h - 22;
        const gx = w - 24;
        const gy = 24;

        ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
        ctx.lineWidth = 1.8;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(cx, cy);
        ctx.lineTo(gx, gy);
        ctx.stroke();
        ctx.setLineDash([]);

        const tapR = 6 + ((t * 1.4) % 1) * 7;
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(gx, gy, tapR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#67e8f9";
        ctx.beginPath();
        ctx.arc(gx, gy, 3, 0, Math.PI * 2);
        ctx.fill();

        const prog = (t * 0.5) % 1;
        const px = prog < 0.5 ? sx + (cx - sx) * (prog * 2) : cx + (gx - cx) * ((prog - 0.5) * 2);
        const py = prog < 0.5 ? sy : cy + (gy - cy) * ((prog - 0.5) * 2);
        const pAng = prog < 0.5 ? 0 : Math.atan2(gy - cy, gx - cx);
        drawHiderCharacter(ctx, {
            x: px,
            y: py,
            angle: pAng,
            stride: t * 9,
            moving: true,
            hidden: false,
            boostTimer: 0,
            cloakTimer: 0
        });
        ctx.fillStyle = "#7dd3fc";
        ctx.fillText("TAP FLOOR", mid + (w - mid) * 0.32, 16);
    } else if (id === 1) {
        // crate cover hiding nyx from warden spotlight
        const cx = 16;
        const cy = h * 0.5 - 18;
        drawGuideCrate(ctx, cx, cy, 36, true);
        ctx.save();
        ctx.translate(cx + 18, cy + 18);
        ctx.scale(0.85, 0.85);
        drawHiderCharacter(ctx, {
            x: 0,
            y: 0,
            angle: 0,
            stride: 0,
            moving: false,
            hidden: true,
            boostTimer: 0,
            cloakTimer: 0
        });
        ctx.restore();

        // small bush and locker badges at bottom left
        ctx.fillStyle = "#15803d";
        ctx.beginPath();
        ctx.arc(24, h - 13, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#334155";
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 1.2;
        ctx.fillRect(38, h - 20, 14, 14);
        ctx.strokeRect(38, h - 20, 14, 14);

        const wx = w - 26;
        const wy = h * 0.45;
        drawGuideCone(ctx, wx - 10, wy, Math.PI, 82, 0.36, "rgba(254, 249, 195, 0.52)", "rgba(250, 204, 21, 0.03)");
        ctx.save();
        ctx.translate(wx, wy);
        ctx.scale(0.8, 0.8);
        drawSeekerCharacter(ctx, {
            kind: "warden",
            x: 0,
            y: 0,
            r: 15,
            angle: Math.PI,
            stride: t * 5,
            stunnedTimer: 0,
            alert: 0,
            chaseTimer: 0
        }, false);
        ctx.restore();

        ctx.fillStyle = "#34d399";
        ctx.font = "900 8.5px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("SAFE", cx + 18, cy - 5);
    } else if (id === 2) {
        // sneak behind warden for violet ko stun takedown
        const sx = w * 0.58;
        const sy = h * 0.5;
        drawGuideCone(ctx, sx + 10, sy, 0, 52, 0.35, "rgba(254, 249, 195, 0.48)", "rgba(250, 204, 21, 0.03)");
        ctx.save();
        ctx.translate(sx, sy);
        ctx.scale(0.84, 0.84);
        drawSeekerCharacter(ctx, {
            kind: "warden",
            x: 0,
            y: 0,
            r: 15,
            angle: 0,
            stride: 0,
            stunnedTimer: 0,
            alert: 0,
            chaseTimer: 0
        }, true);
        ctx.restore();

        const nx = w * 0.24 + Math.sin(t * 2) * 5;
        ctx.save();
        ctx.translate(nx, sy);
        ctx.scale(0.84, 0.84);
        drawHiderCharacter(ctx, {
            x: 0,
            y: 0,
            angle: 0,
            stride: t * 6,
            moving: true,
            hidden: false,
            boostTimer: 0,
            cloakTimer: 0
        });
        ctx.restore();

        // violet ko stun button indicator on top right
        const bx = w - 22;
        const by = 22;
        ctx.fillStyle = "rgba(109, 40, 217, 0.55)";
        ctx.strokeStyle = "#a78bfa";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(bx, by, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#ede9fe";
        ctx.font = "900 8px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("KO!", bx, by + 3);
    } else if (id === 3) {
        // decoy ping pulse attracting guard away from key
        const px = w * 0.74;
        const py = 26;
        const pulse = ((t * 1.3) % 1) * 24;
        ctx.strokeStyle = "rgba(250, 204, 21, " + (0.9 * (1 - pulse / 24)) + ")";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, py, 4 + pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#fde047";
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = "900 8px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("PING", px, py + 15);

        // key left unguarded
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(22, h - 18, 4.5, 0, Math.PI * 2);
        ctx.moveTo(26.5, h - 18);
        ctx.lineTo(35, h - 18);
        ctx.stroke();

        // warden walking toward ping
        const wx = w * 0.36;
        const wy = h * 0.58;
        const ang = Math.atan2(py - wy, px - wx);
        drawGuideCone(ctx, wx, wy, ang, 54, 0.32, "rgba(254, 249, 195, 0.42)", "rgba(250, 204, 21, 0.02)");
        ctx.save();
        ctx.translate(wx, wy);
        ctx.scale(0.8, 0.8);
        drawSeekerCharacter(ctx, {
            kind: "warden",
            x: 0,
            y: 0,
            r: 15,
            angle: ang,
            stride: t * 6,
            stunnedTimer: 0,
            alert: 0,
            chaseTimer: 1
        }, false);
        ctx.restore();
    } else if (id === 4) {
        // smoke cloud hiding nyx in open corridor
        const sx = w * 0.34;
        const sy = h * 0.54;
        const rad = 26 + Math.sin(t * 3) * 2;
        const grad = ctx.createRadialGradient(sx, sy, 4, sx, sy, rad);
        grad.addColorStop(0, "rgba(148, 163, 184, 0.8)");
        grad.addColorStop(0.7, "rgba(71, 85, 105, 0.55)");
        grad.addColorStop(1, "rgba(30, 41, 59, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sx, sy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(sx, sy);
        ctx.scale(0.85, 0.85);
        drawHiderCharacter(ctx, {
            x: 0,
            y: 0,
            angle: 0,
            stride: 0,
            moving: false,
            hidden: true,
            boostTimer: 0,
            cloakTimer: 0
        });
        ctx.restore();

        const wx = w - 24;
        const wy = h * 0.5;
        drawGuideCone(ctx, wx - 8, wy, Math.PI, 72, 0.34, "rgba(254, 249, 195, 0.46)", "rgba(250, 204, 21, 0.03)");
        ctx.save();
        ctx.translate(wx, wy);
        ctx.scale(0.78, 0.78);
        drawSeekerCharacter(ctx, {
            kind: "warden",
            x: 0,
            y: 0,
            r: 15,
            angle: Math.PI,
            stride: 0,
            stunnedTimer: 0,
            alert: 0,
            chaseTimer: 0
        }, false);
        ctx.restore();

        ctx.fillStyle = "#7dd3fc";
        ctx.font = "900 8px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("HIDDEN", sx, 16);
    } else if (id === 5) {
        // left glass noise ripple vs right puddle slow creep
        const lx = w * 0.27;
        const rx = w * 0.74;
        const cy = h * 0.56;

        ctx.strokeStyle = "rgba(248, 250, 252, 0.65)";
        ctx.fillStyle = "rgba(226, 232, 240, 0.3)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(lx - 8, cy - 4);
        ctx.lineTo(lx + 4, cy - 9);
        ctx.lineTo(lx + 7, cy + 5);
        ctx.lineTo(lx - 5, cy + 7);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        const nr = 10 + ((t * 1.4) % 1) * 18;
        ctx.strokeStyle = "rgba(251, 146, 60, " + (1 - ((t * 1.4) % 1)) + ")";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(lx, cy, nr, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "#fb923c";
        ctx.font = "900 8px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("FAST = NOISE!", lx, 16);

        ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
        ctx.strokeStyle = "rgba(125, 211, 252, 0.6)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(rx, cy + 4, 18, 11, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.save();
        ctx.translate(rx, cy - 2);
        ctx.scale(0.78, 0.78);
        drawHiderCharacter(ctx, {
            x: 0,
            y: 0,
            angle: 0,
            stride: t * 3.5,
            moving: true,
            hidden: false,
            boostTimer: 0,
            cloakTimer: 0
        });
        ctx.restore();
        ctx.fillStyle = "#34d399";
        ctx.fillText("SLOW = SAFE", rx, 16);
    } else if (id === 6) {
        // top hack terminal shutting laser off and bottom paired duct warp
        ctx.fillStyle = "#0f172a";
        ctx.strokeStyle = "#34d399";
        ctx.lineWidth = 1.8;
        ctx.fillRect(16, 14, 24, 24);
        ctx.strokeRect(16, 14, 24, 24);
        ctx.fillStyle = "#10b981";
        ctx.fillRect(20, 18, 16, 10);
        ctx.fillStyle = "#6ee7b7";
        ctx.font = "900 6.5px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("HACK", 28, 35);

        ctx.strokeStyle = "rgba(52, 211, 153, 0.55)";
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(42, 26);
        ctx.lineTo(w - 64, 26);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = "rgba(52, 211, 153, 0.45)";
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w - 58, 26);
        ctx.lineTo(w - 18, 26);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = "#34d399";
        ctx.beginPath();
        ctx.arc(w - 58, 26, 4, 0, Math.PI * 2);
        ctx.arc(w - 18, 26, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#6ee7b7";
        ctx.font = "900 8px sans-serif";
        ctx.fillText("OFF", w - 38, 19);

        // paired ducts at bottom
        const d1x = 34;
        const d2x = w - 34;
        const dy = h - 22;
        for (let d = 0; d < 2; d += 1) {
            const dx = d === 0 ? d1x : d2x;
            ctx.fillStyle = "#090d16";
            ctx.strokeStyle = "#2dd4bf";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(dx, dy, 11, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(dx, dy, 6, t * 3, t * 3 + Math.PI * 1.4);
            ctx.stroke();
        }
        ctx.strokeStyle = "rgba(45, 212, 191, 0.7)";
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(d1x + 12, dy - 4);
        ctx.quadraticCurveTo(w * 0.5, dy - 22, d2x - 12, dy - 4);
        ctx.stroke();
        ctx.setLineDash([]);

        const wt = (t * 0.65) % 1;
        const mt = 1 - wt;
        const bx = mt * mt * (d1x + 12) + 2 * mt * wt * (w * 0.5) + wt * wt * (d2x - 12);
        const by = mt * mt * (dy - 4) + 2 * mt * wt * (dy - 22) + wt * wt * (dy - 4);
        ctx.fillStyle = "#5eead4";
        ctx.beginPath();
        ctx.arc(bx, by, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillText("WARP", w * 0.5, dy + 4);
    } else if (id === 7) {
        // left hover drone with 360 sonar and right chief boss with dual beams
        const dx = w * 0.27;
        const dy = h * 0.52;
        const sr = 12 + ((t * 1.3) % 1) * 20;
        ctx.fillStyle = "rgba(56, 189, 248, 0.12)";
        ctx.beginPath();
        ctx.arc(dx, dy, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(56, 189, 248, " + (0.85 * (1 - ((t * 1.3) % 1))) + ")";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(dx, dy, sr, 0, Math.PI * 2);
        ctx.stroke();

        ctx.save();
        ctx.translate(dx, dy);
        ctx.scale(0.85, 0.85);
        drawSeekerCharacter(ctx, {
            kind: "drone",
            x: 0,
            y: 0,
            r: 13,
            angle: t * 1.2,
            stride: 0,
            stunnedTimer: 0,
            alert: 0,
            chaseTimer: 0
        }, false);
        ctx.restore();

        const bx = w * 0.74;
        const by = h * 0.52;
        drawGuideCone(ctx, bx, by, Math.PI - 0.34, 52, 0.24, "rgba(253, 224, 71, 0.55)", "rgba(244, 63, 94, 0.04)");
        drawGuideCone(ctx, bx, by, Math.PI + 0.34, 52, 0.24, "rgba(253, 224, 71, 0.55)", "rgba(244, 63, 94, 0.04)");
        ctx.save();
        ctx.translate(bx, by);
        ctx.scale(0.75, 0.75);
        drawSeekerCharacter(ctx, {
            kind: "boss",
            x: 0,
            y: 0,
            r: 18,
            angle: Math.PI,
            stride: 0,
            stunnedTimer: 0,
            alert: 0,
            chaseTimer: 0
        }, false);
        ctx.restore();
    } else {
        // golden key to glowing exit portal plus 3 stars and s rank badge
        const kx = 28;
        const ky = h * 0.58 + Math.sin(t * 3.5) * 2.5;
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(kx - 4, ky, 5, 0, Math.PI * 2);
        ctx.moveTo(kx + 1, ky);
        ctx.lineTo(kx + 12, ky);
        ctx.moveTo(kx + 8, ky);
        ctx.lineTo(kx + 8, ky + 4);
        ctx.moveTo(kx + 11.5, ky);
        ctx.lineTo(kx + 11.5, ky + 4);
        ctx.stroke();

        ctx.strokeStyle = "rgba(52, 211, 153, 0.85)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(kx + 20, h * 0.58);
        ctx.lineTo(w - 58, h * 0.58);
        ctx.lineTo(w - 64, h * 0.58 - 4);
        ctx.moveTo(w - 58, h * 0.58);
        ctx.lineTo(w - 64, h * 0.58 + 4);
        ctx.stroke();

        const ex = w - 34;
        const ey = h * 0.58;
        const pg = ctx.createRadialGradient(ex, ey, 2, ex, ey, 16);
        pg.addColorStop(0, "#a7f3d0");
        pg.addColorStop(0.6, "#10b981");
        pg.addColorStop(1, "#064e3b");
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(ex, ey, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#34d399";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(t * 2.5);
        ctx.strokeStyle = "#ecfdf5";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, Math.PI * 0.8);
        ctx.stroke();
        ctx.restore();

        // top rank badge row with three five point stars
        for (let sIdx = 0; sIdx < 3; sIdx += 1) {
            const sx = w * 0.24 + sIdx * 16;
            const sy = 14;
            ctx.fillStyle = "#facc15";
            ctx.beginPath();
            for (let pIdx = 0; pIdx < 10; pIdx += 1) {
                const rad = pIdx % 2 === 0 ? 5.5 : 2.5;
                const a = -Math.PI / 2 + (pIdx * Math.PI) / 5;
                const px = sx + Math.cos(a) * rad;
                const py = sy + Math.sin(a) * rad;
                if (pIdx === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = "rgba(250, 204, 21, 0.2)";
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 1.2;
        ctx.fillRect(w * 0.62, 6, 36, 14);
        ctx.strokeRect(w * 0.62, 6, 36, 14);
        ctx.fillStyle = "#fde047";
        ctx.font = "900 8px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("S-RANK", w * 0.62 + 18, 16);
    }

    ctx.restore();
}

// renders visual diagram canvases inside the field manual overlay
function renderFieldManualGuides() {
    if (typeof document === "undefined") return;
    const canvases = document.querySelectorAll(".guide-canvas");
    if (!canvases || canvases.length === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const savedAfterimages = state.afterimages;
    const savedJoyActive = state.joy.active;
    state.afterimages = [];
    state.joy.active = false;

    try {
        for (let i = 0; i < canvases.length; i += 1) {
            const canvas = canvases[i];
            if (!canvas || typeof canvas.getContext !== "function") continue;
            const id = parseInt(canvas.getAttribute("data-guide") || String(i), 10) || 0;
            const cssW = canvas.clientWidth || (id === 0 ? 320 : 155);
            const cssH = canvas.clientHeight || (id === 0 ? 98 : 86);
            const targetW = Math.round(cssW * dpr);
            const targetH = Math.round(cssH * dpr);
            if (canvas.width !== targetW || canvas.height !== targetH) {
                canvas.width = targetW;
                canvas.height = targetH;
            }
            const gCtx = canvas.getContext("2d");
            if (!gCtx) continue;
            gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
            drawGuideCard(gCtx, cssW, cssH, id, state.animTime);
        }
    } finally {
        state.afterimages = savedAfterimages;
        state.joy.active = savedJoyActive;
    }
}

// draws the full scene, floating popups, virtual thumbstick, and victory confetti
function renderGame() {
    const ctx = state.ctx;
    const viewW = window.innerWidth;
    const viewH = window.innerHeight;

    if (state.gameState === "welcome") {
        renderWelcomeScene(ctx, viewW, viewH);
        return;
    }

    ctx.fillStyle = "#060911";
    ctx.fillRect(0, 0, viewW, viewH);

    if (state.gameState === "howto") {
        renderFieldManualGuides();
        return;
    }

    if (state.gameState === "menu" || state.gameState === "armory" || state.gameState === "settings") {
        return;
    }

    const shakeMag = state.shakeTime > 0 ? (state.shakeTime / 0.28) * 6 : 0;
    const shakeX = shakeMag > 0 ? (Math.random() - 0.5) * 2 * shakeMag : 0;
    const shakeY = shakeMag > 0 ? (Math.random() - 0.5) * 2 * shakeMag : 0;

    ctx.save();
    ctx.translate(state.offsetX + shakeX, state.offsetY + shakeY);
    ctx.scale(state.scale, state.scale);

    drawFloorAndLighting(ctx);
    drawCollectiblesAndExit(ctx);
    drawHideSpots(ctx);

    if (state.gameState === "playing" && state.player.moveTarget) {
        if (state.player.path && state.player.path.length > 0) {
            ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 5]);
            ctx.beginPath();
            ctx.moveTo(state.player.x, state.player.y);
            for (let pi = 0; pi < state.player.path.length; pi += 1) {
                ctx.lineTo(state.player.path[pi].x, state.player.path[pi].y);
            }
            ctx.stroke();
            ctx.setLineDash([]);
        }
        const mt = state.player.moveTarget;
        const pulse = 9 + Math.sin(state.animTime * 8) * 2.5;
        ctx.strokeStyle = "rgba(56, 189, 248, 0.85)";
        ctx.lineWidth = 1.8;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(mt.x, mt.y, pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "rgba(103, 232, 249, 0.95)";
        ctx.beginPath();
        ctx.arc(mt.x, mt.y, 2.8, 0, Math.PI * 2);
        ctx.fill();
    }

    drawCamerasAndLasers(ctx);
    drawFlashlightCones(ctx);
    drawWalls(ctx);
    drawHiderCharacter(ctx, state.player);

    const stunTarget = state.gameState === "playing" ? findStunnableTarget() : null;
    for (let i = 0; i < state.seekers.length; i += 1) {
        drawSeekerCharacter(ctx, state.seekers[i], state.seekers[i] === stunTarget);
    }

    drawOnboardingHints(ctx);
    renderBlackoutMask(ctx);
    drawShotEffect(ctx);

    for (let i = 0; i < state.particles.length; i += 1) {
        const pt = state.particles[i];
        ctx.globalAlpha = Math.max(0, pt.life / (pt.maxLife || 0.45));
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size || 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    if (state.gameState === "winning") {
        const wp = 1 - Math.max(0, state.winningTimer / 1.25);
        ctx.strokeStyle = "rgba(52, 211, 153, " + (1 - wp) + ")";
        ctx.lineWidth = 4 * (1 - wp) + 1;
        ctx.beginPath();
        ctx.arc(state.exit.x, state.exit.y, state.exit.r + wp * 95, 0, Math.PI * 2);
        ctx.stroke();
    }

    for (let i = 0; i < state.popups.length; i += 1) {
        const pop = state.popups[i];
        ctx.globalAlpha = Math.max(0, pop.life / pop.maxLife);
        ctx.font = "900 11px sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "#020617";
        ctx.fillText(pop.text, pop.x + 1, pop.y + 1);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
        ctx.globalAlpha = 1;
    }

    drawControlDock(ctx, stunTarget);
    ctx.restore();

    if (state.gameState === "catching" && state.shotEffect) {
        const flashAlpha = Math.max(0, 0.26 * (1 - state.shotEffect.elapsed / state.shotEffect.duration));
        ctx.fillStyle = "rgba(239, 68, 68, " + flashAlpha + ")";
        ctx.fillRect(0, 0, viewW, viewH);
    }

    for (let i = 0; i < state.confetti.length; i += 1) {
        const cf = state.confetti[i];
        ctx.save();
        ctx.translate(cf.x, cf.y);
        ctx.rotate(cf.rot);
        ctx.scale(1, Math.cos(cf.spinPhase));
        ctx.globalAlpha = Math.min(1, cf.life);
        ctx.fillStyle = cf.color;
        ctx.fillRect(-cf.w * 0.5, -cf.h * 0.5, cf.w, cf.h);
        ctx.restore();
    }

    if (state.gameState === "playing" && state.joy.active && state.joy.engaged) {
        ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
        ctx.fillStyle = "rgba(15, 23, 42, 0.42)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(state.joy.startX, state.joy.startY, 38, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "rgba(34, 211, 238, 0.88)";
        ctx.beginPath();
        ctx.arc(state.joy.curX, state.joy.curY, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#e0f2fe";
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }
}

// plays a soft low frequency stealth synth or heartbeat note
function playMusicNote(freq, dur, vol) {
    if (state.audioMode !== "bgm") return;
    try {
        if (!state.audioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return;
            state.audioCtx = new Ctx();
        }
        if (state.audioCtx.state !== "running") return;
        const now = state.audioCtx.currentTime;
        const osc = state.audioCtx.createOscillator();
        const gain = state.audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + dur);
        osc.connect(gain);
        gain.connect(state.audioCtx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.02);
    } catch (err) {}
}

// synthesizes lightweight sound effects including ping, gunshot, and victory confetti fanfare
function playSound(type) {
    if (state.audioMode === "off") return;
    try {
        if (!state.audioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return;
            state.audioCtx = new Ctx();
        }
        if (state.audioCtx.state === "suspended") {
            state.audioCtx.resume();
        }

        const now = state.audioCtx.currentTime;
        const osc = state.audioCtx.createOscillator();
        const gain = state.audioCtx.createGain();
        osc.connect(gain);
        gain.connect(state.audioCtx.destination);

        if (type === "pickup") {
            osc.type = "triangle";
            osc.frequency.setValueAtTime(520, now);
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);
            gain.gain.setValueAtTime(0.14, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
            osc.start(now);
            osc.stop(now + 0.16);
        } else if (type === "boost") {
            osc.type = "sine";
            osc.frequency.setValueAtTime(420, now);
            osc.frequency.exponentialRampToValueAtTime(1120, now + 0.22);
            gain.gain.setValueAtTime(0.16, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
            osc.start(now);
            osc.stop(now + 0.24);
        } else if (type === "ping") {
            osc.type = "sine";
            osc.frequency.setValueAtTime(980, now);
            osc.frequency.exponentialRampToValueAtTime(540, now + 0.18);
            gain.gain.setValueAtTime(0.13, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
            osc.start(now);
            osc.stop(now + 0.2);
        } else if (type === "hide") {
            osc.type = "sine";
            osc.frequency.setValueAtTime(320, now);
            osc.frequency.exponentialRampToValueAtTime(200, now + 0.08);
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
            osc.start(now);
            osc.stop(now + 0.09);
        } else if (type === "stun") {
            osc.type = "triangle";
            osc.frequency.setValueAtTime(220, now);
            osc.frequency.exponentialRampToValueAtTime(65, now + 0.14);
            gain.gain.setValueAtTime(0.22, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
            osc.start(now);
            osc.stop(now + 0.16);
        } else if (type === "warp") {
            osc.type = "sine";
            osc.frequency.setValueAtTime(280, now);
            osc.frequency.exponentialRampToValueAtTime(920, now + 0.18);
            gain.gain.setValueAtTime(0.14, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
            osc.start(now);
            osc.stop(now + 0.19);
        } else if (type === "noise") {
            osc.type = "square";
            osc.frequency.setValueAtTime(840, now);
            osc.frequency.exponentialRampToValueAtTime(190, now + 0.09);
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
            osc.start(now);
            osc.stop(now + 0.1);
        } else if (type === "alert") {
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(620, now);
            osc.frequency.setValueAtTime(760, now + 0.06);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
            osc.start(now);
            osc.stop(now + 0.14);
        } else if (type === "shot") {
            const sampleRate = state.audioCtx.sampleRate;
            const bufLen = Math.floor(sampleRate * 0.16);
            const noiseBuf = state.audioCtx.createBuffer(1, bufLen, sampleRate);
            const data = noiseBuf.getChannelData(0);
            for (let i = 0; i < bufLen; i += 1) {
                data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufLen, 2.2);
            }
            const noise = state.audioCtx.createBufferSource();
            noise.buffer = noiseBuf;

            const filter = state.audioCtx.createBiquadFilter();
            filter.type = "bandpass";
            filter.frequency.setValueAtTime(1400, now);
            filter.frequency.exponentialRampToValueAtTime(280, now + 0.15);

            const nGain = state.audioCtx.createGain();
            nGain.gain.setValueAtTime(0.32, now);
            nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

            noise.connect(filter);
            filter.connect(nGain);
            nGain.connect(state.audioCtx.destination);
            noise.start(now);

            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(780, now);
            osc.frequency.exponentialRampToValueAtTime(75, now + 0.18);
            gain.gain.setValueAtTime(0.24, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
            osc.start(now);
            osc.stop(now + 0.19);
        } else if (type === "caught") {
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(260, now);
            osc.frequency.exponentialRampToValueAtTime(90, now + 0.32);
            gain.gain.setValueAtTime(0.15, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
            osc.start(now);
            osc.stop(now + 0.34);
        } else if (type === "confetti" || type === "win") {
            const sampleRate = state.audioCtx.sampleRate;
            const popLen = Math.floor(sampleRate * 0.08);
            const popBuf = state.audioCtx.createBuffer(1, popLen, sampleRate);
            const pData = popBuf.getChannelData(0);
            for (let i = 0; i < popLen; i += 1) {
                pData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / popLen, 3);
            }
            const popSrc = state.audioCtx.createBufferSource();
            popSrc.buffer = popBuf;
            const popGain = state.audioCtx.createGain();
            popGain.gain.setValueAtTime(0.22, now);
            popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
            popSrc.connect(popGain);
            popGain.connect(state.audioCtx.destination);
            popSrc.start(now);

            const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
            for (let i = 0; i < notes.length; i += 1) {
                const nOsc = state.audioCtx.createOscillator();
                const nGain = state.audioCtx.createGain();
                const t0 = now + i * 0.075;
                nOsc.type = i === notes.length - 1 ? "sine" : "triangle";
                nOsc.frequency.setValueAtTime(notes[i], t0);
                nGain.gain.setValueAtTime(0.14, t0);
                nGain.gain.exponentialRampToValueAtTime(0.001, t0 + (i === notes.length - 1 ? 0.45 : 0.22));
                nOsc.connect(nGain);
                nGain.connect(state.audioCtx.destination);
                nOsc.start(t0);
                nOsc.stop(t0 + 0.48);
            }
            osc.disconnect();
            gain.disconnect();
        } else {
            osc.type = "sine";
            osc.frequency.setValueAtTime(420, now);
            gain.gain.setValueAtTime(0.05, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
            osc.start(now);
            osc.stop(now + 0.05);
        }
    } catch (err) {}
}

window.addEventListener("DOMContentLoaded", initGame);
