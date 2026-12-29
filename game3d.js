// Real-time 3D Vice City Open World using Three.js r170 + Aadesh Banode 3D avatar
import * as THREE from "./vendor/three.module.min.js";
import { MISSION_BEACONS, HIDDEN_PACKAGES } from "./data.js";
import { audio } from "./audio.js";

const WORLD3D = {
  MIN_X: -86,
  MAX_X: 112,
  MIN_Z: -86,
  MAX_Z: 86,
  SAND_X: 54,
  OCEAN_X: 70,
  ROAD_W: 14,
  V_ROADS: [-58, -10, 38], // x coords (38 = Ocean Drive!)
  H_ROADS: [-52, 0, 52],   // z coords
  ROUNDABOUT: { x: 14, z: 0, rInner: 5.5, rOuter: 12.5 },
};

const BEACON_POS_3D = {
  brief:    { x: 38, z: 26 },  // Ocean View Hotel (Ocean Drive)
  empire:   { x: -10, z: -26 }, // Masycoda Tower
  missions: { x: -10, z: 26 },  // Vice Film Studios
  arsenal:  { x: -50, z: 0 },   // Ammu-Dev Armory
  stats:    { x: 38, z: -26 },  // Starfish Academy
  payphone: { x: 52, z: 0 },    // Malibu Payphone (beach plaza)
};

const PKG_POS_3D = {
  pkg1: { x: 96, z: 34 },   // End of wooden Ocean Pier!
  pkg2: { x: 63, z: -36 },  // Lifeguard Tower
  pkg3: { x: -72, z: -64 }, // North Alley
  pkg4: { x: -72, z: 66 },  // South Garage
  pkg5: { x: 14, z: 9.2 },  // Roundabout lane
  pkg6: { x: 14, z: -52 },  // Midtown overpass
  pkg7: { x: 14, z: 52 },   // Harbor strip
  pkg8: { x: 62, z: -62 },  // North Cove
};

const BUILDINGS_3D = [
  // West North Block
  { x: -42, z: -36, w: 14, d: 14, h: 15, color: "#ff729f", trim: "#ffd8e8", neon: "#ff3fa4", sign: "DAX CLUB" },
  { x: -26, z: -36, w: 13, d: 15, h: 22, color: "#34a8cc", trim: "#ccf6ff", neon: "#22e5ff", sign: "REACT LOUNGE" },
  { x: -34, z: -18, w: 28, d: 13, h: 13, color: "#9c56b8", trim: "#f2d6ff", neon: "#e879f9", sign: "AMMU-DEV" },

  // West South Block
  { x: -42, z: 18, w: 15, d: 14, h: 14, color: "#f69970", trim: "#ffe5d6", neon: "#ffd166", sign: "POWER BI" },
  { x: -26, z: 26, w: 13, d: 30, h: 24, color: "#ff5c97", trim: "#ffd1e2", neon: "#22e5ff", sign: "PCF LABS" },
  { x: -42, z: 34, w: 15, d: 14, h: 12, color: "#44c2b2", trim: "#d2fff8", neon: "#59f08a", sign: "SQL GARAGE" },

  // Central North Block
  { x: 5, z: -36, w: 15, d: 14, h: 30, color: "#2d6ea8", trim: "#bfe8ff", neon: "#22e5ff", sign: "MASYCODA" },
  { x: 23, z: -36, w: 14, d: 14, h: 22, color: "#8c52b8", trim: "#f0d6ff", neon: "#ff3fa4", sign: "STARFISH" },
  { x: 14, z: -20, w: 30, d: 11, h: 14, color: "#ef7e7e", trim: "#ffe0e0", neon: "#ffd166", sign: "ENTRA ID" },

  // Central South Block
  { x: 5, z: 20, w: 15, d: 14, h: 20, color: "#e65c9c", trim: "#ffd6e9", neon: "#ffd166", sign: "VICE STUDIO" },
  { x: 23, z: 20, w: 14, d: 14, h: 26, color: "#ff7e67", trim: "#ffe8dc", neon: "#ff3fa4", sign: "POWER APPS" },
  { x: 14, z: 35, w: 32, d: 11, h: 15, color: "#34b3a0", trim: "#ccfff6", neon: "#22e5ff", sign: "COLONY HOTEL" },

  // Ocean Drive Beachfront Strip
  { x: 49, z: -28, w: 10, d: 16, h: 21, color: "#f9739c", trim: "#ffe0eb", neon: "#22e5ff", sign: "ACADEMY" },
  { x: 49, z: -14, w: 10, d: 10, h: 14, color: "#36b8c4", trim: "#cffaff", neon: "#59f08a", sign: "MALIBU" },
  { x: 49, z: 22, w: 10, d: 16, h: 24, color: "#ff8c66", trim: "#ffe7d9", neon: "#ff3fa4", sign: "OCEAN VIEW" },
  { x: 49, z: 38, w: 10, d: 12, h: 16, color: "#f468a9", trim: "#ffdeed", neon: "#ffd166", sign: "CAVALIER" },

  // Far North Strip
  { x: -34, z: -72, w: 28, d: 14, h: 18, color: "#ff6ea9", trim: "#ffe0ee", neon: "#22e5ff", sign: "COPILOT HQ" },
  { x: 14, z: -72, w: 30, d: 14, h: 22, color: "#4e7ac7", trim: "#dceaff", neon: "#ffd166", sign: "AZURE FABRIC" },
  { x: 48, z: -72, w: 12, d: 14, h: 16, color: "#a460b6", trim: "#f5dcff", neon: "#ff3fa4", sign: "VICE NORTH" },

  // West Edge Strip
  { x: -74, z: -28, w: 12, d: 24, h: 17, color: "#4a78a8", trim: "#cfe8ff", neon: "#22e5ff", sign: "DATAVERSE" },
  { x: -74, z: 24, w: 12, d: 24, h: 19, color: "#b664a8", trim: "#f7d6f1", neon: "#ff3fa4", sign: "SHAREPOINT" },

  // South Marina Strip
  { x: -34, z: 72, w: 26, d: 12, h: 12, color: "#45a6b8", trim: "#d6f9ff", neon: "#22e5ff", sign: "DOCKS" },
  { x: 14, z: 72, w: 30, d: 12, h: 15, color: "#ef7b9c", trim: "#ffe1ea", neon: "#ffd166", sign: "SUNSET MARINA" },
  { x: 48, z: 72, w: 12, d: 12, h: 14, color: "#ff9068", trim: "#ffe6dc", neon: "#59f08a", sign: "BOAT CLUB" },
];

const SKY_THEMES = {
  sunset: {
    name: "ELECTRIC SUNSET",
    fog: 0x3b1a5a,
    fogNear: 58,
    fogFar: 230,
    ambient: 0xffe4f0,
    ambientInt: 1.25,
    sunColor: 0xffa67a,
    sunInt: 2.0,
    rimColor: 0x22e5ff,
    ground: 0x24193c,
    road: 0x2d2445,
    sand: 0xe3a87c,
    ocean: 0x107f9e,
    skyTop: "#1a0a38",
    skyMid: "#7d2678",
    skyHorizon: "#ff6b81",
  },
  midnight: {
    name: "NEON MIDNIGHT",
    fog: 0x090d22,
    fogNear: 40,
    fogFar: 185,
    ambient: 0x6ea8ff,
    ambientInt: 0.65,
    sunColor: 0xa855f7,
    sunInt: 0.9,
    rimColor: 0x22e5ff,
    ground: 0x0b0e1f,
    road: 0x0f1221,
    sand: 0x3c344f,
    ocean: 0x072b4d,
    skyTop: "#040614",
    skyMid: "#131b40",
    skyHorizon: "#381c5c",
  },
  day: {
    name: "MIAMI MORNING",
    fog: 0x89d6e8,
    fogNear: 68,
    fogFar: 250,
    ambient: 0xffffff,
    ambientInt: 1.25,
    sunColor: 0xfff5db,
    sunInt: 2.1,
    rimColor: 0x5ed3d8,
    ground: 0x2c6f65,
    road: 0x2d3240,
    sand: 0xf2c997,
    ocean: 0x149dbb,
    skyTop: "#0ea5c6",
    skyMid: "#5cd1e0",
    skyHorizon: "#ffddb3",
  },
};

function makeBuildingTexture(baseColor, neonColor, signText) {
  const cv = document.createElement("canvas");
  cv.width = 256;
  cv.height = 256;
  const ctx = cv.getContext("2d");

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle vertical Art Deco ribs
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  for (let x = 0; x < 256; x += 32) ctx.fillRect(x, 0, 6, 256);

  // Neon trim band near top
  ctx.fillStyle = neonColor;
  ctx.fillRect(0, 14, 256, 7);
  ctx.fillRect(0, 232, 256, 5);

  // Glowing pastel-night windows
  for (let y = 42; y < 220; y += 28) {
    for (let x = 18; x < 240; x += 28) {
      const lit = ((x * 13 + y * 7) % 10) > 2;
      ctx.fillStyle = lit ? "rgba(255, 240, 200, 0.78)" : "rgba(18, 12, 34, 0.65)";
      ctx.fillRect(x, y, 16, 16);
      if (lit) {
        ctx.fillStyle = "rgba(255,255,255,0.35)";
        ctx.fillRect(x, y, 16, 4);
      }
    }
  }

  // Facade neon sign
  if (signText) {
    ctx.fillStyle = "rgba(12, 6, 26, 0.75)";
    ctx.fillRect(28, 22, 200, 22);
    ctx.fillStyle = "#fff";
    ctx.shadowColor = neonColor;
    ctx.shadowBlur = 8;
    ctx.font = "800 13px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(signText, 128, 33);
    ctx.shadowBlur = 0;
  }

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSignSprite(text, color) {
  const cv = document.createElement("canvas");
  cv.width = 256;
  cv.height = 64;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "rgba(12, 6, 26, 0.85)";
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(6, 8, 244, 48, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.shadowColor = color;
  ctx.shadowBlur = 10;
  ctx.font = "800 26px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 128, 33);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(9.5, 2.4, 1);
  return sp;
}

function makeLetterSprite(letter, color) {
  const cv = document.createElement("canvas");
  cv.width = 128;
  cv.height = 128;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(64, 64, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = "#ffffff";
  ctx.stroke();
  ctx.fillStyle = "#0b0618";
  ctx.font = "900 66px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(letter, 64, 68);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(3.4, 3.4, 1);
  return sp;
}

function makeSkyTexture(theme) {
  const cv = document.createElement("canvas");
  cv.width = 1024;
  cv.height = 512;
  const ctx = cv.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, theme.skyTop);
  g.addColorStop(0.45, theme.skyMid);
  g.addColorStop(0.75, theme.skyHorizon);
  g.addColorStop(1, theme.skyTop);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 512);

  // Twinkling stars in upper sky for sunset/midnight
  if (theme !== SKY_THEMES.day) {
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    for (let i = 0; i < 160; i++) {
      const sx = (i * 197) % 1024;
      const sy = (i * 73) % 210;
      const r = (i % 3) === 0 ? 1.8 : 1;
      ctx.fillRect(sx, sy, r, r);
    }
  }

  // Iconic giant striped retro Vice City sun on east horizon
  const sunX = 768;
  const sunY = 278;
  const sg = ctx.createLinearGradient(sunX, sunY - 72, sunX, sunY + 72);
  sg.addColorStop(0, "#ffe46b");
  sg.addColorStop(0.55, "#ff7a59");
  sg.addColorStop(1, "#ff3fa4");
  ctx.save();
  ctx.beginPath();
  ctx.arc(sunX, sunY, 72, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = sg;
  ctx.fillRect(sunX - 75, sunY - 75, 150, 150);
  // Horizontal synthwave cutouts
  ctx.fillStyle = theme.skyHorizon;
  [18, 30, 42, 54, 65].forEach((off, idx) => {
    ctx.fillRect(sunX - 80, sunY + off, 160, 2.5 + idx * 1.3);
  });
  ctx.restore();

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Creates a cropped, softly-feathered face texture from Aadesh's uploaded 1024x1024 photo.jpg
function makeFaceCanvasTexture(img) {
  const cv = document.createElement("canvas");
  cv.width = 512;
  cv.height = 512;
  const ctx = cv.getContext("2d");

  ctx.clearRect(0, 0, 512, 512);

  // Tight crop centered cleanly on Aadesh's face (1024x1024 source)
  const iw = img.naturalWidth || 1024;
  const ih = img.naturalHeight || 1024;
  const sx = iw * 0.365;
  const sy = ih * 0.19;
  const sw = iw * 0.315;
  const sh = ih * 0.335;

  // Draw with gentle stylized Vice City warmth/contrast pop
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(256, 256, 214, 232, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.filter = "contrast(1.06) saturate(1.12) brightness(1.02)";
  ctx.drawImage(img, sx, sy, sw, sh, 18, 12, 476, 488);
  ctx.filter = "none";
  ctx.restore();

  // Smooth alpha feather so cheeks & jaw melt seamlessly into the 3D head
  ctx.globalCompositeOperation = "destination-in";
  const mask = ctx.createRadialGradient(256, 258, 138, 256, 258, 232);
  mask.addColorStop(0, "rgba(0,0,0,1)");
  mask.addColorStop(0.76, "rgba(0,0,0,0.94)");
  mask.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, 512, 512);
  ctx.globalCompositeOperation = "source-over";

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class ViceCity3DGame {
  constructor(canvas, radarCanvas, callbacks) {
    this.canvas = canvas;
    this.radarCanvas = radarCanvas;
    this.rctx = radarCanvas ? radarCanvas.getContext("2d") : null;
    this.cb = callbacks || {};

    this.mode = "title"; // title | play | paused
    this.timeOfDay = "sunset";
    this.timeOrder = ["sunset", "midnight", "day"];
    this.camModes = ["third", "face", "overhead"];
    this.camModeIdx = 0; // default third-person (starts showing Aadesh clearly!)
    this.shadesOn = true; // iconic Vice City gold-rimmed aviator shades ON by default (press G to toggle!)
    this.inCar = false; // start ON FOOT beside his 3D Infernus so you immediately see 3D Aadesh!
    this.orbitYaw = 0;
    this.orbitZoom = 1;
    this.isDragging = false;
    this.lastDragX = 0;

    this.player = {
      x: 36.2,
      y: 0,
      z: 36,
      angle: Math.PI, // facing North down Ocean Drive initially!
      speed: 0,
      vx: 0,
      vz: 0,
      health: 100,
      armor: 100,
      boost: 100,
      boosting: false,
      wanted: 0,
      wantedTimer: 0,
      seaways: false,
      walkPhase: 0,
    };

    this.car = {
      x: 40.6,
      z: 36,
      angle: 0, // facing North (-Z)
      speed: 0,
      vx: 0,
      vz: 0,
      type: "infernus", // infernus | panzer | fastlane
    };

    this.keys = new Set();
    this.touchInput = { up: false, down: false, left: false, right: false, boost: false };

    this.visitedBeacons = new Set();
    this.packages = HIDDEN_PACKAGES.map((p) => ({
      ...p,
      ...PKG_POS_3D[p.id],
      collected: false,
    }));
    this.activeBeacon = null;
    this.lastDistrict = "Ocean Drive";
    this.cash = 10000;
    this.time = 0;
    this.lastTs = 0;
    this.raf = null;
    this.allPassedShown = false;

    this.particles = [];
    this.palmCrowns = [];
    this.beaconMeshes = [];
    this.packageMeshes = [];
    this.trafficMeshes = [];
    this.skyMat = null;

    this.initScene();
    this.bindEvents();
    this.handleResize();
  }

  initScene() {
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;

    this.scene = new THREE.Scene();
    const th = SKY_THEMES[this.timeOfDay];
    this.scene.fog = new THREE.Fog(th.fog, th.fogNear, th.fogFar);

    this.camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.2, 420);
    // Start camera RIGHT on open Ocean Drive facing Aadesh & his parked Infernus!
    this.camera.position.set(36.2, 2.7, 30.8);
    this.camera.lookAt(36.2, 2.25, 36);

    // Lighting
    this.ambientLight = new THREE.AmbientLight(th.ambient, th.ambientInt);
    this.scene.add(this.ambientLight);

    this.sunLight = new THREE.DirectionalLight(th.sunColor, th.sunInt);
    this.sunLight.position.set(70, 58, -42);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 220;
    const d = 80;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.scene.add(this.sunLight);

    this.rimLight = new THREE.DirectionalLight(th.rimColor, 0.75);
    this.rimLight.position.set(-50, 30, 60);
    this.scene.add(this.rimLight);

    // Sky Dome
    this.skyMat = new THREE.MeshBasicMaterial({ map: makeSkyTexture(th), side: THREE.BackSide, fog: false });
    this.scene.add(new THREE.Mesh(new THREE.SphereGeometry(240, 32, 20), this.skyMat));

    this.buildWorld(th);
    this.buildBuildings();
    this.buildPalms();
    this.buildBeacons();
    this.buildPackages();
    this.buildTraffic();
    this.buildPlayerAvatar();
    this.buildPlayerCar();
  }

  buildWorld(th) {
    // Base city ground
    this.groundMat = new THREE.MeshStandardMaterial({ color: th.ground, roughness: 0.9 });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), this.groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(-15, -0.05, 0);
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Golden Beach Sand
    this.sandMat = new THREE.MeshStandardMaterial({ color: th.sand, roughness: 0.95 });
    const sand = new THREE.Mesh(new THREE.PlaneGeometry(28, 220), this.sandMat);
    sand.rotation.x = -Math.PI / 2;
    sand.position.set(WORLD3D.SAND_X + 12, -0.02, 0);
    sand.receiveShadow = true;
    this.scene.add(sand);

    // Animated Turquoise Ocean
    const oceanGeo = new THREE.PlaneGeometry(140, 280, 24, 36);
    oceanGeo.rotateX(-Math.PI / 2);
    this.oceanGeo = oceanGeo;
    this.oceanMat = new THREE.MeshStandardMaterial({
      color: th.ocean,
      roughness: 0.22,
      metalness: 0.35,
      emissive: 0x05283a,
      emissiveIntensity: 0.35,
    });
    const ocean = new THREE.Mesh(oceanGeo, this.oceanMat);
    ocean.position.set(WORLD3D.OCEAN_X + 68, -0.22, 0);
    ocean.receiveShadow = true;
    this.scene.add(ocean);

    // Wooden Ocean Pier (z = 31..37, x = 60..102)
    const pier = new THREE.Mesh(
      new THREE.BoxGeometry(44, 0.5, 6.2),
      new THREE.MeshStandardMaterial({ color: 0x7c4e3b, roughness: 0.85 })
    );
    pier.position.set(82, 0.15, 34);
    pier.receiveShadow = true;
    this.scene.add(pier);
    // Glowing pier bollards
    const bollardGeo = new THREE.CylinderGeometry(0.18, 0.2, 0.9, 8);
    const bollardMat = new THREE.MeshBasicMaterial({ color: 0x22e5ff });
    for (let x = 66; x <= 102; x += 9) {
      [-2.8, 2.8].forEach((dz) => {
        const b = new THREE.Mesh(bollardGeo, bollardMat);
        b.position.set(x, 0.7, 34 + dz);
        this.scene.add(b);
      });
    }

    // Offshore bobbing speedboat
    this.boat = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.9, 6.4), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 }));
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.4, 3.0), new THREE.MeshStandardMaterial({ color: 0xff3fa4 }));
    deck.position.set(0, 0.55, 0.4);
    this.boat.add(hull, deck);
    this.boat.position.set(86, 0.2, -10);
    this.scene.add(this.boat);

    // Roads with subtle wet-asphalt neon reflection sheen
    this.roadMat = new THREE.MeshStandardMaterial({ color: th.road, roughness: 0.42, metalness: 0.28 });
    const curbMat = new THREE.MeshStandardMaterial({ color: 0x62456e, roughness: 0.85 });
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xffd166 });

    for (const x of WORLD3D.V_ROADS) {
      const curb = new THREE.Mesh(new THREE.PlaneGeometry(WORLD3D.ROAD_W + 4, 190), curbMat);
      curb.rotation.x = -Math.PI / 2;
      curb.position.set(x, 0.0, 0);
      curb.receiveShadow = true;
      this.scene.add(curb);

      const road = new THREE.Mesh(new THREE.PlaneGeometry(WORLD3D.ROAD_W, 190), this.roadMat);
      road.rotation.x = -Math.PI / 2;
      road.position.set(x, 0.02, 0);
      road.receiveShadow = true;
      this.scene.add(road);

      for (let z = -88; z <= 88; z += 6) {
        const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 3), lineMat);
        dash.rotation.x = -Math.PI / 2;
        dash.position.set(x, 0.04, z);
        this.scene.add(dash);
      }
    }

    for (const z of WORLD3D.H_ROADS) {
      const curb = new THREE.Mesh(new THREE.PlaneGeometry(144, WORLD3D.ROAD_W + 4), curbMat);
      curb.rotation.x = -Math.PI / 2;
      curb.position.set(-14, 0.0, z);
      curb.receiveShadow = true;
      this.scene.add(curb);

      const road = new THREE.Mesh(new THREE.PlaneGeometry(144, WORLD3D.ROAD_W), this.roadMat);
      road.rotation.x = -Math.PI / 2;
      road.position.set(-14, 0.025, z);
      road.receiveShadow = true;
      this.scene.add(road);

      for (let x = -80; x <= 50; x += 6) {
        const dash = new THREE.Mesh(new THREE.PlaneGeometry(3, 0.28), lineMat);
        dash.rotation.x = -Math.PI / 2;
        dash.position.set(x, 0.045, z);
        this.scene.add(dash);
      }
    }

    // Neon pink curb strip along Ocean Drive
    const neonCurb = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.24, 180),
      new THREE.MeshBasicMaterial({ color: 0xff3fa4 })
    );
    neonCurb.position.set(38 + WORLD3D.ROAD_W / 2 + 0.5, 0.12, 0);
    this.scene.add(neonCurb);

    // Opposite cyan neon curb along Ocean Drive
    const neonCurbW = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.24, 180),
      new THREE.MeshBasicMaterial({ color: 0x22e5ff })
    );
    neonCurbW.position.set(38 - WORLD3D.ROAD_W / 2 - 0.5, 0.12, 0);
    this.scene.add(neonCurbW);

    // Tall retro 3D neon streetlamps lining Ocean Drive with warm ground pools
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x26203a, metalness: 0.7, roughness: 0.35 });
    for (let z = -64; z <= 64; z += 16) {
      [
        { x: 38 + 8.1, col: 0xff3fa4, arm: -1 },
        { x: 38 - 8.1, col: 0x22e5ff, arm: 1 },
      ].forEach(({ x, col, arm }) => {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 7.6, 8), poleMat);
        pole.position.set(x, 3.8, z);
        const top = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.16, 0.16), poleMat);
        top.position.set(x + arm * 0.6, 7.55, z);
        const bulb = new THREE.Mesh(
          new THREE.SphereGeometry(0.28, 10, 10),
          new THREE.MeshBasicMaterial({ color: col })
        );
        bulb.position.set(x + arm * 1.15, 7.45, z);
        const pool = new THREE.Mesh(
          new THREE.CircleGeometry(3.8, 18),
          new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.16, depthWrite: false })
        );
        pool.rotation.x = -Math.PI / 2;
        pool.position.set(x + arm * 1.15, 0.055, z);
        this.scene.add(pole, top, bulb, pool);
      });
    }

    // Iconic glowing neon Ocean Drive archway spanning above the boulevard ahead of spawn!
    const archGroup = new THREE.Group();
    archGroup.position.set(38, 0, 16);
    const pillarGeo = new THREE.BoxGeometry(0.85, 11.5, 0.85);
    const pLeft = new THREE.Mesh(pillarGeo, poleMat); pLeft.position.set(-8.6, 5.75, 0);
    const pRight = new THREE.Mesh(pillarGeo, poleMat); pRight.position.set(8.6, 5.75, 0);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(18.2, 1.35, 0.9), new THREE.MeshBasicMaterial({ color: 0x160d2e }));
    beam.position.set(0, 11.2, 0);
    const beamPink = new THREE.Mesh(new THREE.BoxGeometry(18.4, 0.22, 1.0), new THREE.MeshBasicMaterial({ color: 0xff3fa4 }));
    beamPink.position.set(0, 11.95, 0);
    const beamCyan = new THREE.Mesh(new THREE.BoxGeometry(18.4, 0.22, 1.0), new THREE.MeshBasicMaterial({ color: 0x22e5ff }));
    beamCyan.position.set(0, 10.45, 0);
    const archSign = makeSignSprite("VICE PORTFOLIO", "#ff3fa4");
    archSign.scale.set(11.5, 2.9, 1);
    archSign.position.set(0, 11.2, 0.6);
    const archSignBack = makeSignSprite("VICE PORTFOLIO", "#22e5ff");
    archSignBack.scale.set(11.5, 2.9, 1);
    archSignBack.position.set(0, 11.2, -0.6);
    archGroup.add(pLeft, pRight, beam, beamPink, beamCyan, archSign, archSignBack);
    this.scene.add(archGroup);

    // Roundabout fountain plaza at (14, 0)
    const rbRing = new THREE.Mesh(
      new THREE.CylinderGeometry(WORLD3D.ROUNDABOUT.rOuter, WORLD3D.ROUNDABOUT.rOuter, 0.08, 32),
      this.roadMat
    );
    rbRing.position.set(14, 0.01, 0);
    rbRing.receiveShadow = true;
    this.scene.add(rbRing);

    const fountainBase = new THREE.Mesh(
      new THREE.CylinderGeometry(WORLD3D.ROUNDABOUT.rInner, WORLD3D.ROUNDABOUT.rInner + 0.6, 0.7, 24),
      new THREE.MeshStandardMaterial({ color: 0xf1e8f7, roughness: 0.5 })
    );
    fountainBase.position.set(14, 0.35, 0);
    this.scene.add(fountainBase);

    const waterDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(WORLD3D.ROUNDABOUT.rInner - 0.6, WORLD3D.ROUNDABOUT.rInner - 0.6, 0.2, 24),
      new THREE.MeshBasicMaterial({ color: 0x22e5ff })
    );
    waterDisc.position.set(14, 0.65, 0);
    this.scene.add(waterDisc);
  }

  buildBuildings() {
    for (const b of BUILDINGS_3D) {
      const tex = makeBuildingTexture(b.color, b.neon, b.sign);
      const sideMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.08 });
      const roofMat = new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.65 });
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(b.w, b.h, b.d),
        [sideMat, sideMat, roofMat, roofMat, sideMat, sideMat]
      );
      mesh.position.set(b.x, b.h / 2, b.z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.scene.add(mesh);

      // Art Deco neon parapet cap
      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(b.w + 0.5, 0.6, b.d + 0.5),
        new THREE.MeshBasicMaterial({ color: b.neon })
      );
      cap.position.set(b.x, b.h + 0.2, b.z);
      this.scene.add(cap);

      // Floating glowing rooftop sign
      const sign = makeSignSprite(b.sign, b.neon);
      sign.position.set(b.x, b.h + 2.4, b.z);
      this.scene.add(sign);
    }
  }

  buildPalms() {
    const spots = [];
    for (let z = -70; z <= 70; z += 14) {
      if (Math.abs(z) < 9) continue;
      spots.push([46.5, z]);
      spots.push([57.5, z + 5]);
    }
    [
      [14, 0], // centerpiece fountain palm
      [63, -18], [62, 14], [64, 54], [-22, -46], [2, -46], [-22, 46], [2, 46],
    ].forEach((s) => spots.push(s));

    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6f4b38, roughness: 0.9 });
    const leafMat1 = new THREE.MeshStandardMaterial({ color: 0x1ea37c, roughness: 0.7, side: THREE.DoubleSide });
    const leafMat2 = new THREE.MeshStandardMaterial({ color: 0x2ec492, roughness: 0.7, side: THREE.DoubleSide });

    spots.forEach(([x, z], i) => {
      const h = i === spots.length - 8 ? 10.5 : 8.5 + (i % 4) * 1.1;
      const g = new THREE.Group();
      g.position.set(x, 0, z);

      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.42, h, 7), trunkMat);
      trunk.position.y = h / 2;
      trunk.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.06;
      trunk.castShadow = true;
      g.add(trunk);

      const crown = new THREE.Group();
      crown.position.set((i % 2 === 0 ? -0.3 : 0.3), h, 0);
      for (let f = 0; f < 7; f++) {
        const frond = new THREE.Mesh(new THREE.ConeGeometry(0.95, 4.4, 4), f % 2 === 0 ? leafMat1 : leafMat2);
        frond.scale.set(0.9, 1, 0.22);
        const angle = (f * Math.PI * 2) / 7;
        frond.rotation.z = Math.PI * 0.62;
        frond.rotation.y = angle;
        frond.position.set(Math.cos(angle) * 1.7, -0.3, Math.sin(angle) * 1.7);
        crown.add(frond);
      }
      g.add(crown);
      this.scene.add(g);
      this.palmCrowns.push({ mesh: crown, phase: i * 0.85 });
    });
  }

  buildBeacons() {
    for (const b of MISSION_BEACONS) {
      const pos = BEACON_POS_3D[b.id];
      const col = new THREE.Color(b.color);
      const group = new THREE.Group();
      group.position.set(pos.x, 0, pos.z);

      // Ground neon ring
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(3.2, 0.18, 12, 40),
        new THREE.MeshBasicMaterial({ color: col })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.2;
      group.add(ring);

      // Tall translucent sky beam
      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(2.8, 3.2, 22, 20, 1, true),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })
      );
      beam.position.y = 11;
      group.add(beam);

      // Floating letter badge
      const sprite = makeLetterSprite(b.letter, b.color);
      sprite.position.y = 5.4;
      group.add(sprite);

      this.scene.add(group);
      this.beaconMeshes.push({ beacon: b, pos, group, ring, sprite });
    }
  }

  buildPackages() {
    const mat = new THREE.MeshStandardMaterial({
      color: 0x59f08a,
      emissive: 0x1ee86b,
      emissiveIntensity: 0.65,
      roughness: 0.25,
      metalness: 0.35,
    });
    for (const p of this.packages) {
      const g = new THREE.Group();
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.1, 0.5), mat);
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.28, 0.2), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      handle.position.y = 0.68;
      g.add(box, handle);
      g.position.set(p.x, 1.4, p.z);
      this.scene.add(g);
      this.packageMeshes.push({ pkg: p, mesh: g });
    }
  }

  buildTraffic() {
    const specs = [
      { x: -10 - 3, z: -40, dir: "s", speed: 12, color: 0xffd166 },
      { x: -10 + 3, z: 40, dir: "n", speed: 13, color: 0x22e5ff },
      { x: 38 - 3, z: -20, dir: "s", speed: 11, color: 0xff5c97 },
      { x: -58 + 3, z: 18, dir: "n", speed: 12.5, color: 0x59f08a },
      { x: -30, z: -52 + 3, dir: "e", speed: 14, color: 0xc084fc },
      { x: 18, z: 52 - 3, dir: "w", speed: 13.5, color: 0x1e293b, police: true },
    ];
    for (const s of specs) {
      const g = this.createCarModel(s.color, s.police ? 0xffffff : 0x181c2e, s.police);
      g.position.set(s.x, 0, s.z);
      g.rotation.y =
        s.dir === "n" ? 0 : s.dir === "s" ? Math.PI : s.dir === "e" ? -Math.PI / 2 : Math.PI / 2;
      this.scene.add(g);
      this.trafficMeshes.push({ ...s, mesh: g });
    }
  }

  createCarModel(bodyColor, accentColor, isPolice = false, isConvertible = false) {
    const g = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.25, metalness: 0.55 });
    const accentMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.3, metalness: 0.4 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x14182b, roughness: 0.1, metalness: 0.85, transparent: true, opacity: 0.82 });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x14141c, roughness: 0.85 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });

    // Lower chassis (oriented facing -Z as forward)
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.72, 4.9), bodyMat);
    chassis.position.y = 0.72;
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    g.add(chassis);

    // Racing stripe
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.05, 4.92), accentMat);
    stripe.position.y = 1.09;
    g.add(stripe);

    if (isConvertible) {
      // Sleek open-top cockpit so 3D Aadesh is clearly visible driving!
      const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.58, 0.14), glassMat);
      windshield.position.set(0, 1.32, -0.82);
      windshield.rotation.x = 0.58;
      g.add(windshield);

      const interior = new THREE.Mesh(
        new THREE.BoxGeometry(1.85, 0.16, 1.65),
        new THREE.MeshStandardMaterial({ color: 0x241633, roughness: 0.85 })
      );
      interior.position.set(0, 0.99, 0.25);
      g.add(interior);

      const wing = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.12, 0.48), accentMat);
      wing.position.set(0, 1.36, 2.25);
      g.add(wing);
    } else {
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.62, 2.25), bodyMat);
      cabin.position.set(0, 1.36, 0.2);
      cabin.castShadow = true;
      g.add(cabin);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.42, 1.75), glassMat);
      glass.position.set(0, 1.34, 0.18);
      g.add(glass);
    }

    // Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.32, 14);
    wheelGeo.rotateZ(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.34, 10);
    rimGeo.rotateZ(Math.PI / 2);
    [[-1.16, 0.4, -1.45], [1.16, 0.4, -1.45], [-1.16, 0.4, 1.45], [1.16, 0.4, 1.45]].forEach(([wx, wy, wz]) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.position.set(wx, wy, wz);
      const r = new THREE.Mesh(rimGeo, rimMat);
      r.position.set(wx, wy, wz);
      g.add(w, r);
    });

    // Headlights & Taillights + real ground light cones!
    const hlMat = new THREE.MeshBasicMaterial({ color: 0xfff5d6 });
    const tlMat = new THREE.MeshBasicMaterial({ color: 0xff2a6d });
    [-0.78, 0.78].forEach((lx) => {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.08), hlMat);
      hl.position.set(lx, 0.78, -2.46);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.18, 0.08), tlMat);
      tl.position.set(lx, 0.82, 2.46);
      g.add(hl, tl);
    });
    if (isConvertible) {
      // Sculpted wedge front nose & dual exhaust pipes
      const nose = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.36, 1.35), bodyMat);
      nose.position.set(0, 0.78, -2.42);
      nose.rotation.x = 0.22;
      g.add(nose);
      const exhaustMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.9, roughness: 0.2 });
      [-0.58, 0.58].forEach((ex) => {
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.35, 10), exhaustMat);
        pipe.rotation.x = Math.PI / 2;
        pipe.position.set(ex, 0.45, 2.52);
        g.add(pipe);
      });
      // Continuous glowing neon tail bar
      const tailBar = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.09, 0.06), tlMat);
      tailBar.position.set(0, 0.9, 2.47);
      g.add(tailBar);
      // Translucent headlight beam cones projecting onto wet asphalt!
      const beamMat = new THREE.MeshBasicMaterial({
        color: 0xfff0c8,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      [-0.78, 0.78].forEach((lx) => {
        const cone = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 7.2), beamMat);
        cone.rotation.x = -Math.PI / 2;
        cone.position.set(lx, 0.07, -6.0);
        g.add(cone);
      });
    }

    // Police lightbar
    if (isPolice) {
      const red = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.2, 0.32), new THREE.MeshBasicMaterial({ color: 0xff2a55 }));
      red.position.set(-0.34, 1.75, 0.15);
      const blue = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.2, 0.32), new THREE.MeshBasicMaterial({ color: 0x22aaff }));
      blue.position.set(0.34, 1.75, 0.15);
      g.add(red, blue);
      g.userData.sirenRed = red;
      g.userData.sirenBlue = blue;
    }

    return g;
  }

  buildPlayerAvatar() {
    // Sleek, studio-clean stylized 3D Vice City Hero — zero photo-sticker seams!
    // (Aadesh's crisp 1024x1024 real portrait is displayed distortion-free in the HUD card!)
    const root = new THREE.Group();
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xd0936d,
      roughness: 0.52,
      metalness: 0.02,
      emissive: 0x1a0b05,
      emissiveIntensity: 0.12,
    });
    const noseSkinMat = new THREE.MeshStandardMaterial({ color: 0xc0815b, roughness: 0.56 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x17100e, roughness: 0.78, metalness: 0.06 });
    const beardMat = new THREE.MeshStandardMaterial({ color: 0x241914, roughness: 0.88 });
    const jacketMat = new THREE.MeshStandardMaterial({ color: 0xf8f6fc, roughness: 0.42, metalness: 0.04 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0xff3fa4, roughness: 0.48, emissive: 0x3b0622, emissiveIntensity: 0.25 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x161b2f, roughness: 0.65 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.32 });
    const cyanSole = new THREE.MeshBasicMaterial({ color: 0x22e5ff });

    // Rounded tapered legs + retro Miami sneakers
    this.leftLeg = new THREE.Group();
    this.leftLeg.position.set(-0.21, 0.94, 0);
    const lLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.56, 8, 12), pantsMat);
    lLeg.position.y = -0.38; lLeg.castShadow = true;
    const lShoe = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.16, 0.46), shoeMat);
    lShoe.position.set(0, -0.82, 0.08);
    const lSole = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.04, 0.48), cyanSole);
    lSole.position.set(0, -0.9, 0.08);
    this.leftLeg.add(lLeg, lShoe, lSole);

    this.rightLeg = new THREE.Group();
    this.rightLeg.position.set(0.21, 0.94, 0);
    const rLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.56, 8, 12), pantsMat);
    rLeg.position.y = -0.38; rLeg.castShadow = true;
    const rShoe = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.16, 0.46), shoeMat);
    rShoe.position.set(0, -0.82, 0.08);
    const rSole = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.04, 0.48), cyanSole);
    rSole.position.set(0, -0.9, 0.08);
    this.rightLeg.add(rLeg, rShoe, rSole);
    root.add(this.leftLeg, this.rightLeg);

    // Tailored sculpted Miami Vice white blazer with broad rounded shoulders!
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.38, 0.42, 10, 18), jacketMat);
    torso.scale.set(1.18, 1.0, 0.66);
    torso.position.y = 1.44;
    torso.castShadow = true;
    root.add(torso);

    // Crisp hot-pink front tee + blazer V-lapels + gold chain
    const tee = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.72, 0.12), shirtMat);
    tee.position.set(0, 1.45, 0.22);
    root.add(tee);

    [-0.17, 0.17].forEach((lx) => {
      const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.52, 0.08), jacketMat);
      lapel.position.set(lx, 1.56, 0.26);
      lapel.rotation.z = lx < 0 ? 0.22 : -0.22;
      root.add(lapel);
    });

    const chain = new THREE.Mesh(
      new THREE.TorusGeometry(0.12, 0.02, 8, 18, Math.PI),
      new THREE.MeshBasicMaterial({ color: 0xffd166 })
    );
    chain.position.set(0, 1.72, 0.295);
    chain.rotation.z = Math.PI;
    root.add(chain);

    // Smooth rounded arms + hands
    this.leftArm = new THREE.Group();
    this.leftArm.position.set(-0.54, 1.76, 0);
    const la = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.5, 8, 12), jacketMat);
    la.position.y = -0.3; la.castShadow = true;
    const lh = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), skinMat);
    lh.position.y = -0.68;
    this.leftArm.add(la, lh);

    this.rightArm = new THREE.Group();
    this.rightArm.position.set(0.54, 1.76, 0);
    const ra = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.5, 8, 12), jacketMat);
    ra.position.y = -0.3; ra.castShadow = true;
    const rh = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), skinMat);
    rh.position.y = -0.68;
    this.rightArm.add(ra, rh);
    root.add(this.leftArm, this.rightArm);

    // Neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.17, 0.24, 14), skinMat);
    neck.position.y = 1.98;
    root.add(neck);

    // Sculpted Stylized 3D Head (cohesive indie-game character aesthetic!)
    this.blinkTimer = 2.6;
    this.blinkPhase = 0;
    this.faceHype = 0;
    this.eyePupils = [];
    this.eyeLids = [];
    this.eyebrows = [];

    this.headGroup = new THREE.Group();
    this.headGroup.position.y = 2.4;

    const headMain = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.18, 12, 22), skinMat);
    headMain.scale.set(1.06, 1.0, 1.02);
    headMain.castShadow = true;
    this.headGroup.add(headMain);

    [-0.36, 0.36].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 12), skinMat);
      ear.scale.set(0.52, 1.15, 0.72);
      ear.position.set(ex, 0.0, -0.01);
      this.headGroup.add(ear);
    });

    // Calm, confident almond-shaped eyes + larger warm brown irises + arched lash lines!
    const eyeWhite = new THREE.MeshStandardMaterial({ color: 0xf6f2ed, roughness: 0.25 });
    const irisMat = new THREE.MeshStandardMaterial({ color: 0x2c160c, roughness: 0.15 });
    const pupilMat = new THREE.MeshBasicMaterial({ color: 0x090605 });
    const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    [-0.118, 0.118].forEach((ex) => {
      const eg = new THREE.Group();
      eg.position.set(ex, 0.048, 0.304);

      const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.064, 16, 12), eyeWhite);
      sclera.scale.set(1.16, 0.62, 0.56);

      // Slightly larger relaxed dark-brown iris filling the almond opening naturally
      const pupil = new THREE.Group();
      pupil.position.set(0, 0.0, 0.036);
      const ir = new THREE.Mesh(new THREE.CircleGeometry(0.039, 16), irisMat);
      const pu = new THREE.Mesh(new THREE.CircleGeometry(0.02, 14), pupilMat);
      pu.position.z = 0.002;
      const gl = new THREE.Mesh(new THREE.CircleGeometry(0.01, 10), glintMat);
      gl.position.set(0.013, 0.014, 0.005);
      pupil.add(ir, pu, gl);

      // Clean dark curved upper eyelid / lash arch
      const lash = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.01, 8, 16, Math.PI * 0.88), hairMat);
      lash.position.set(0, 0.005, 0.032);
      lash.rotation.set(0, 0, Math.PI * 0.06);
      lash.scale.set(1.16, 0.66, 0.5);

      eg.add(sclera, pupil, lash);
      this.eyePupils.push(pupil);

      // Blinking skin lid positioned right over the eye
      const lid = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.09), skinMat);
      lid.position.set(0, 0.004, 0.045);
      lid.scale.y = 0.001;
      eg.add(lid);
      this.eyeLids.push(lid);

      this.headGroup.add(eg);

      // Softly arched natural sculpted eyebrow (tapered capsule, no flat rectangle!)
      const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.015, 0.115, 6, 10), hairMat);
      brow.position.set(ex, 0.135, 0.322);
      brow.rotation.set(0, 0, Math.PI / 2 + (ex < 0 ? -0.1 : 0.1));
      brow.scale.set(0.85, 1.0, 0.72);
      this.headGroup.add(brow);
      this.eyebrows.push({ mesh: brow, baseY: 0.135 });
    });

    // Subtle balanced sculpted nose
    const nose = new THREE.Mesh(new THREE.CapsuleGeometry(0.033, 0.075, 6, 10), noseSkinMat);
    nose.position.set(0, -0.022, 0.352);
    nose.rotation.x = -0.18;
    const noseTip = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), noseSkinMat);
    noseTip.scale.set(1.15, 0.78, 0.9);
    noseTip.position.set(0, -0.055, 0.372);
    this.headGroup.add(nose, noseTip);

    // Balanced neat mustache tucked right above the upper lip (matching Aadesh's photo!)
    const stache = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.013, 8, 18, Math.PI * 0.88), beardMat);
    stache.position.set(0, -0.125, 0.312);
    stache.rotation.set(0.16, 0, Math.PI * 0.06);
    stache.scale.set(1.26, 0.52, 0.65);
    this.headGroup.add(stache);

    // Centered confident warm closed smile (no crooked lip, clean symmetry!)
    this.mouthGroup = new THREE.Group();
    this.mouthGroup.position.set(0, -0.155, 0.305);
    const smile = new THREE.Mesh(
      new THREE.TorusGeometry(0.062, 0.014, 8, 18, Math.PI * 0.86),
      new THREE.MeshStandardMaterial({ color: 0xa45850, roughness: 0.48 })
    );
    smile.rotation.set(-0.08, 0, Math.PI * 1.07);
    smile.scale.set(1.18, 0.5, 0.65);
    this.mouthGroup.add(smile);
    this.headGroup.add(this.mouthGroup);

    // Snug, fitted sculpted wavy espresso hair hugging the head cleanly (NO mushroom bowl rim!)
    const hCap = new THREE.Mesh(new THREE.SphereGeometry(0.342, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.48), hairMat);
    hCap.scale.set(1.03, 1.04, 1.01);
    hCap.position.set(0, 0.145, -0.02);
    this.headGroup.add(hCap);

    // Smooth back fade curving cleanly down behind ears
    const hBack = new THREE.Mesh(new THREE.SphereGeometry(0.326, 20, 14), hairMat);
    hBack.scale.set(0.98, 1.04, 0.84);
    hBack.position.set(0, 0.06, -0.1);
    this.headGroup.add(hBack);

    // Fitted tapered temples / sideburns curving cleanly in front of ears
    [-0.315, 0.315].forEach((sx) => {
      const temple = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.16, 6, 10), hairMat);
      temple.position.set(sx, 0.075, 0.07);
      temple.scale.set(0.85, 1.0, 1.15);
      this.headGroup.add(temple);
    });

    // Natural wavy textured hair tufts swept slightly up & forward (matching Aadesh's hairstyle!)
    [
      [-0.2, 0.34, 0.09, 0.145, 0.105, 0.15],
      [-0.08, 0.40, 0.12, 0.165, 0.115, 0.17],
      [0.06, 0.41, 0.12, 0.165, 0.115, 0.17],
      [0.19, 0.34, 0.09, 0.14, 0.105, 0.15],
      [-0.12, 0.38, -0.04, 0.18, 0.12, 0.18],
      [0.11, 0.38, -0.04, 0.18, 0.12, 0.18],
      [0.0, 0.35, -0.12, 0.21, 0.12, 0.16],
    ].forEach(([hx, hy, hz, rx, ry, rz]) => {
      const c = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), hairMat);
      c.scale.set(rx, ry, rz);
      c.position.set(hx, hy, hz);
      this.headGroup.add(c);
    });

    // Iconic Gold-Rimmed Neon Aviator Shades (ON by default! Press G to toggle)
    this.shadesGroup = new THREE.Group();
    const lensMat = new THREE.MeshStandardMaterial({ color: 0x090d1f, metalness: 0.96, roughness: 0.08, emissive: 0x1a082f, emissiveIntensity: 0.5 });
    const frameMat = new THREE.MeshStandardMaterial({ color: 0xffd166, metalness: 0.95, roughness: 0.18 });
    [-0.125, 0.125].forEach((sx) => {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.014, 8, 18), frameMat);
      rim.position.set(sx, 0.055, 0.365);
      rim.scale.set(1.12, 0.84, 0.6);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.092, 18), lensMat);
      lens.position.set(sx, 0.055, 0.372);
      lens.scale.set(1.1, 0.82, 1);
      const sheen = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.1, 0.01), new THREE.MeshBasicMaterial({ color: 0x22e5ff, transparent: true, opacity: 0.52 }));
      sheen.position.set(sx - 0.025, 0.055, 0.378);
      sheen.rotation.z = -0.52;
      this.shadesGroup.add(rim, lens, sheen);
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.02), frameMat);
    bridge.position.set(0, 0.075, 0.368);
    const browBar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.016, 0.02), frameMat);
    browBar.position.set(0, 0.125, 0.364);
    this.shadesGroup.add(bridge, browBar);
    this.shadesGroup.visible = this.shadesOn;
    this.headGroup.add(this.shadesGroup);

    root.add(this.headGroup);

    // Floating name badge above Aadesh's head
    const nameBadge = makeSignSprite("AADESH BANODE", "#ff3fa4");
    nameBadge.scale.set(3.2, 0.8, 1);
    nameBadge.position.y = 3.45;
    root.add(nameBadge);
    this.avatarBadge = nameBadge;

    // Ground cyan player halo ring
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.65, 0.82, 24),
      new THREE.MeshBasicMaterial({ color: 0x22e5ff, side: THREE.DoubleSide })
    );
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 0.05;
    root.add(halo);

    this.avatar = root;
    this.avatar.position.set(this.player.x, 0, this.player.z);
    this.avatar.rotation.y = this.player.angle;
    this.scene.add(this.avatar);
  }

  buildPlayerCar() {
    this.carMesh = this.createCarModel(0xfff5fa, 0xff3fa4, false, true);
    this.carMesh.position.set(this.car.x, 0, this.car.z);
    // Underglow plane
    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 5.8),
      new THREE.MeshBasicMaterial({ color: 0xff3fa4, transparent: true, opacity: 0.32 })
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.y = 0.06;
    this.carMesh.add(glow);
    this.carUnderglow = glow;
    this.scene.add(this.carMesh);
  }

  bindEvents() {
    window.addEventListener("resize", this.handleResize);
    window.addEventListener("keydown", (e) => {
      const k = e.key.toLowerCase();
      if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k) && this.mode === "play") {
        e.preventDefault();
      }
      this.keys.add(k);
    });
    window.addEventListener("keyup", (e) => this.keys.delete(e.key.toLowerCase()));

    // Smooth showroom mouse-drag orbit & wheel zoom around the 3D avatar/car!
    this.canvas.addEventListener("pointerdown", (e) => {
      if (this.mode !== "play") return;
      this.isDragging = true;
      this.lastDragX = e.clientX;
    });
    window.addEventListener("pointermove", (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.lastDragX;
      this.lastDragX = e.clientX;
      this.orbitYaw -= dx * 0.008;
    });
    window.addEventListener("pointerup", () => { this.isDragging = false; });
    this.canvas.addEventListener("wheel", (e) => {
      if (this.mode !== "play") return;
      this.orbitZoom = Math.max(0.65, Math.min(1.65, this.orbitZoom + e.deltaY * 0.0008));
    }, { passive: true });

    if (this.radarCanvas) {
      this.radarCanvas.addEventListener("click", (e) => {
        const rect = this.radarCanvas.getBoundingClientRect();
        const mx = e.clientX - rect.left - rect.width / 2;
        const my = e.clientY - rect.top - rect.height / 2;
        const scale = 1.05;
        const wx = this.player.x + mx / scale;
        const wz = this.player.z + my / scale;
        let closest = null;
        let best = 24;
        for (const b of MISSION_BEACONS) {
          const p = BEACON_POS_3D[b.id];
          const d = Math.hypot(p.x - wx, p.z - wz);
          if (d < best) { best = d; closest = b; }
        }
        if (closest && this.cb.onBeaconSelect) this.cb.onBeaconSelect(closest);
      });
    }
  }

  handleResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  };

  start() {
    if (!this.raf) {
      this.lastTs = performance.now();
      this.raf = requestAnimationFrame(this.loop);
    }
  }

  setMode(m) {
    this.mode = m;
    if (m !== "play") {
      this.keys.clear();
      audio.updateEngine(0, false);
    }
  }

  cycleCameraMode() {
    this.camModeIdx = (this.camModeIdx + 1) % this.camModes.length;
    const m = this.camModes[this.camModeIdx];
    if (this.avatarBadge && !this.inCar) {
      this.avatarBadge.visible = m !== "face";
    }
    const labels = { third: "3RD PERSON", face: "FACE CLOSE-UP", overhead: "OVERHEAD" };
    return labels[m];
  }

  toggleShades() {
    this.shadesOn = !this.shadesOn;
    if (this.shadesGroup) this.shadesGroup.visible = this.shadesOn;
    return this.shadesOn;
  }

  toggleVehicle() {
    if (this.inCar) {
      // Hop out beside driver door
      this.inCar = false;
      this.player.x = this.car.x - Math.cos(this.car.angle) * 2.6;
      this.player.z = this.car.z + Math.sin(this.car.angle) * 2.6;
      this.player.angle = this.car.angle + Math.PI;
      this.player.speed = 0;
      this.scene.add(this.avatar);
      this.avatar.scale.set(1, 1, 1);
      this.avatarBadge.visible = true;
      audio.updateEngine(0, false);
      return "ON FOOT — AADESH 3D";
    } else {
      const dist = Math.hypot(this.player.x - this.car.x, this.player.z - this.car.z);
      if (dist > 8.5) {
        // Summon convertible right next to player
        this.car.x = this.player.x;
        this.car.z = this.player.z;
      }
      this.inCar = true;
      // Seat 3D Aadesh inside the convertible so his face is visible while driving!
      this.carMesh.add(this.avatar);
      this.avatar.position.set(-0.35, 0.35, 0.3);
      this.avatar.rotation.set(0, Math.PI, 0);
      this.avatar.scale.set(0.76, 0.76, 0.76);
      this.avatarBadge.visible = false;
      this.leftLeg.rotation.x = -1.2;
      this.rightLeg.rotation.x = -1.2;
      this.leftArm.rotation.x = -0.85;
      this.rightArm.rotation.x = -0.85;
      return "DRIVING INFERNUS GT";
    }
  }

  cycleTimeOfDay() {
    const idx = (this.timeOrder.indexOf(this.timeOfDay) + 1) % this.timeOrder.length;
    this.timeOfDay = this.timeOrder[idx];
    const th = SKY_THEMES[this.timeOfDay];
    this.scene.fog.color.setHex(th.fog);
    this.scene.fog.near = th.fogNear;
    this.scene.fog.far = th.fogFar;
    this.ambientLight.color.setHex(th.ambient);
    this.ambientLight.intensity = th.ambientInt;
    this.sunLight.color.setHex(th.sunColor);
    this.sunLight.intensity = th.sunInt;
    this.rimLight.color.setHex(th.rimColor);
    this.groundMat.color.setHex(th.ground);
    this.roadMat.color.setHex(th.road);
    this.sandMat.color.setHex(th.sand);
    this.oceanMat.color.setHex(th.ocean);
    this.skyMat.map = makeSkyTexture(th);
    this.skyMat.needsUpdate = true;
    return th.name;
  }

  resetCar() {
    this.car.x = 39.2;
    this.car.z = 33.5;
    this.car.angle = 0;
    this.car.speed = 0;
    this.player.x = 35.5;
    this.player.z = 33.5;
    this.player.speed = 0;
    this.player.health = 100;
    this.player.boost = 100;
    this.spawnBurst(this.player.x, 1.5, this.player.z, 0x22e5ff, 18);
  }

  teleportToBeacon(id) {
    const pos = BEACON_POS_3D[id];
    if (!pos) return;
    if (this.inCar) {
      this.car.x = pos.x;
      this.car.z = pos.z + 5;
      this.car.speed = 0;
    } else {
      this.player.x = pos.x;
      this.player.z = pos.z + 4.5;
      this.player.speed = 0;
    }
    this.spawnBurst(pos.x, 2, pos.z, 0xff3fa4, 22);
  }

  markBeaconVisited(id) {
    const b = MISSION_BEACONS.find((m) => m.id === id);
    if (!b) return false;
    const isNew = !this.visitedBeacons.has(id);
    if (isNew) {
      this.visitedBeacons.add(id);
      this.addCash(b.reward);
      if (this.visitedBeacons.size === MISSION_BEACONS.length && !this.allPassedShown) {
        this.allPassedShown = true;
        this.addCash(50000);
        if (this.cb.onAllCleared) this.cb.onAllCleared();
      }
    }
    return isNew;
  }

  addCash(amount) {
    this.cash += amount;
    if (this.cb.onHudUpdate) this.cb.onHudUpdate(this.getHudState());
  }

  applyCheat(code) {
    if (code === "SEAWAYS") {
      this.player.seaways = !this.player.seaways;
    } else if (code === "PANZER") {
      this.car.type = "panzer";
      this.carUnderglow.material.color.setHex(0x22e5ff);
      this.spawnBurst(this.car.x, 2, this.car.z, 0x22e5ff, 26);
    } else if (code === "FASTLANE") {
      this.car.type = "fastlane";
      this.carUnderglow.material.color.setHex(0xff3fa4);
      this.spawnBurst(this.car.x, 2, this.car.z, 0xff3fa4, 26);
    } else if (code === "ASPIRINE") {
      this.player.health = 100;
      this.player.armor = 100;
      this.player.boost = 100;
      this.addCash(10000);
      this.spawnBurst(this.player.x, 2, this.player.z, 0x59f08a, 24);
    } else if (code === "BIGBANG") {
      this.player.wanted = 0;
      for (let i = 0; i < 42; i++) {
        this.spawnBurst(this.player.x + (Math.random() - 0.5) * 14, 5 + Math.random() * 8, this.player.z + (Math.random() - 0.5) * 14, [0xff3fa4, 0x22e5ff, 0xffd166, 0x59f08a][i % 4], 1);
      }
    }
    audio.playSfx("cheat");
  }

  spawnBurst(x, y, z, hex, count = 14) {
    const geo = new THREE.SphereGeometry(0.22, 6, 6);
    const mat = new THREE.MeshBasicMaterial({ color: hex });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      this.scene.add(m);
      this.particles.push({
        mesh: m,
        vx: (Math.random() - 0.5) * 12,
        vy: 2 + Math.random() * 8,
        vz: (Math.random() - 0.5) * 12,
        life: 0.7 + Math.random() * 0.4,
      });
    }
  }

  getHudState() {
    return {
      cash: this.cash,
      health: Math.round(this.player.health),
      armor: Math.round(this.player.armor),
      wanted: this.player.wanted,
      speedKmh: Math.round(Math.abs(this.inCar ? this.car.speed : this.player.speed) * 4.5),
      visitedCount: this.visitedBeacons.size,
      totalBeacons: MISSION_BEACONS.length,
      packagesFound: this.packages.filter((p) => p.collected).length,
      totalPackages: this.packages.length,
      activeBeacon: this.activeBeacon,
      district: this.lastDistrict,
      weaponSlot: this.activeBeacon ? this.activeBeacon.weaponSlot : this.inCar ? (this.car.type === "panzer" ? "PANZER" : "INFERNUS") : "AADESH 3D",
      inCar: this.inCar,
      camMode: this.camModes[this.camModeIdx],
      shadesOn: this.shadesOn,
    };
  }

  loop = (ts) => {
    const dt = Math.min(0.05, Math.max(0.001, (ts - this.lastTs) / 1000));
    this.lastTs = ts;
    this.time += dt;

    this.updateAmbient(dt);
    if (this.mode === "play") this.updatePlay(dt);
    this.updateCamera(dt);
    this.renderer.render(this.scene, this.camera);
    if (this.mode !== "title") this.renderRadar();

    this.raf = requestAnimationFrame(this.loop);
  };

  updateAmbient(dt) {
    // Live animated blinking eyelids over Aadesh's real photo eyes + subtle idle head breathing!
    if (this.eyeLids && this.eyeLids.length) {
      this.blinkTimer -= dt;
      if (this.blinkTimer <= 0) {
        this.blinkPhase += dt * 11;
        const closedAmt = Math.sin(Math.min(Math.PI, this.blinkPhase));
        this.eyeLids.forEach((lid) => (lid.scale.y = Math.max(0.001, closedAmt)));
        if (this.blinkPhase >= Math.PI) {
          this.blinkPhase = 0;
          this.blinkTimer = 2.6 + Math.random() * 2.8;
          this.eyeLids.forEach((lid) => (lid.scale.y = 0.001));
        }
      }
      this.faceHype = Math.max(0, this.faceHype - dt * 0.8);
      if (this.headGroup) {
        const excitementBounce = this.faceHype * 0.06;
        this.headGroup.position.y = 2.42 + Math.sin(this.time * 1.9) * 0.012 + excitementBounce;
        if (this.mode !== "play") {
          this.headGroup.rotation.y = Math.sin(this.time * 0.9) * 0.14;
          this.headGroup.rotation.x = Math.sin(this.time * 1.3) * 0.04;
        }
      }
    }

    // Gentle swaying palm crowns
    for (const p of this.palmCrowns) {
      p.mesh.rotation.z = Math.sin(this.time * 1.4 + p.phase) * 0.06;
      p.mesh.rotation.x = Math.cos(this.time * 1.1 + p.phase) * 0.04;
    }

    // Subtle ocean wave undulation
    const pos = this.oceanGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vz = pos.getZ(i);
      pos.setY(i, Math.sin(vx * 0.16 + this.time * 1.8) * 0.18 + Math.cos(vz * 0.1 + this.time * 1.4) * 0.14);
    }
    pos.needsUpdate = true;

    // Bobbing boat
    if (this.boat) {
      this.boat.position.y = 0.2 + Math.sin(this.time * 1.5) * 0.14;
      this.boat.rotation.z = Math.sin(this.time * 1.2) * 0.05;
    }

    // Spinning mission rings & briefcases
    for (const bm of this.beaconMeshes) {
      bm.ring.scale.setScalar(1 + Math.sin(this.time * 4 + bm.pos.x) * 0.07);
      bm.sprite.position.y = 5.4 + Math.sin(this.time * 3 + bm.pos.z) * 0.35;
    }
    for (const pm of this.packageMeshes) {
      if (pm.pkg.collected) { pm.mesh.visible = false; continue; }
      pm.mesh.rotation.y += dt * 2.1;
      pm.mesh.position.y = 1.45 + Math.sin(this.time * 3.5 + pm.pkg.x) * 0.25;
    }

    // Traffic cruising
    for (const t of this.trafficMeshes) {
      if (t.dir === "s") { t.z += t.speed * dt; if (t.z > 88) t.z = -88; }
      if (t.dir === "n") { t.z -= t.speed * dt; if (t.z < -88) t.z = 88; }
      if (t.dir === "e") { t.x += t.speed * dt; if (t.x > 52) t.x = -82; }
      if (t.dir === "w") { t.x -= t.speed * dt; if (t.x < -82) t.x = 52; }
      t.mesh.position.set(t.x, 0, t.z);
      if (t.police) {
        const flip = Math.floor(this.time * 8) % 2 === 0;
        t.mesh.userData.sirenRed.visible = flip;
        t.mesh.userData.sirenBlue.visible = !flip;
      }
    }

    // Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= dt;
      pt.vy -= 14 * dt;
      pt.mesh.position.x += pt.vx * dt;
      pt.mesh.position.y += pt.vy * dt;
      pt.mesh.position.z += pt.vz * dt;
      pt.mesh.scale.setScalar(Math.max(0.01, pt.life));
      if (pt.life <= 0) {
        this.scene.remove(pt.mesh);
        this.particles.splice(i, 1);
      }
    }
  }

  resolveCollisions(x, z, r) {
    let rx = x, rz = z;
    // Pier guardrails
    const onPier = rz >= 31.2 && rz <= 36.8 && rx >= 60;
    if (!this.player.seaways && rx > WORLD3D.OCEAN_X && !onPier) rx = WORLD3D.OCEAN_X;
    if (!this.player.seaways && rx > WORLD3D.OCEAN_X && onPier) {
      rz = Math.max(31.8, Math.min(36.2, rz));
    }
    rx = Math.max(WORLD3D.MIN_X, Math.min(this.player.seaways ? WORLD3D.MAX_X : 101, rx));
    rz = Math.max(WORLD3D.MIN_Z, Math.min(WORLD3D.MAX_Z, rz));

    for (const b of BUILDINGS_3D) {
      const hx = b.w / 2, hz = b.d / 2;
      const cx = Math.max(b.x - hx, Math.min(rx, b.x + hx));
      const cz = Math.max(b.z - hz, Math.min(rz, b.z + hz));
      const dx = rx - cx, dz = rz - cz;
      const d = Math.hypot(dx, dz);
      if (d < r) {
        if (d > 0.001) {
          rx = cx + (dx / d) * r;
          rz = cz + (dz / d) * r;
        } else rx += r;
      }
    }
    // Roundabout fountain collision
    const fx = rx - WORLD3D.ROUNDABOUT.x, fz = rz - WORLD3D.ROUNDABOUT.z;
    const fd = Math.hypot(fx, fz);
    if (fd < WORLD3D.ROUNDABOUT.rInner + r && fd > 0.01) {
      rx = WORLD3D.ROUNDABOUT.x + (fx / fd) * (WORLD3D.ROUNDABOUT.rInner + r);
      rz = WORLD3D.ROUNDABOUT.z + (fz / fd) * (WORLD3D.ROUNDABOUT.rInner + r);
    }
    return [rx, rz];
  }

  updatePlay(dt) {
    const accel = (this.keys.has("w") || this.keys.has("arrowup") || this.touchInput.up ? 1 : 0) -
                  (this.keys.has("s") || this.keys.has("arrowdown") || this.touchInput.down ? 1 : 0);
    const turn = (this.keys.has("a") || this.keys.has("arrowleft") || this.touchInput.left ? 1 : 0) -
                 (this.keys.has("d") || this.keys.has("arrowright") || this.touchInput.right ? 1 : 0);
    const boost = this.keys.has("shift") || this.touchInput.boost;

    if (this.inCar) {
      const maxSpd = (this.car.type === "fastlane" ? 36 : this.car.type === "panzer" ? 22 : 28) * (boost ? 1.38 : 1);
      if (accel !== 0) this.car.speed += accel * 28 * (boost ? 1.35 : 1) * dt;
      else this.car.speed *= Math.pow(0.18, dt);
      this.car.speed = Math.max(-10, Math.min(maxSpd, this.car.speed));

      const steerFactor = Math.min(1, Math.abs(this.car.speed) / 4);
      this.car.angle += turn * 2.4 * steerFactor * (this.car.speed >= 0 ? 1 : -1) * dt;

      const nx = this.car.x - Math.sin(this.car.angle) * this.car.speed * dt;
      const nz = this.car.z - Math.cos(this.car.angle) * this.car.speed * dt;
      [this.car.x, this.car.z] = this.resolveCollisions(nx, nz, 2.1);
      this.carMesh.position.set(this.car.x, 0, this.car.z);
      this.carMesh.rotation.y = this.car.angle;

      // Keep player coords synced to car
      this.player.x = this.car.x;
      this.player.z = this.car.z;
      this.player.angle = this.car.angle;
      audio.updateEngine(Math.min(1, Math.abs(this.car.speed) / 28), boost);

      if (boost && accel > 0 && Math.random() < 0.45) {
        this.faceHype = 0.85;
        this.spawnBurst(this.car.x + Math.sin(this.car.angle) * 2.5, 0.7, this.car.z + Math.cos(this.car.angle) * 2.5, Math.random() > 0.5 ? 0xff3fa4 : 0x22e5ff, 1);
      }
    } else {
      // ON-FOOT 3D Aadesh movement!
      const walkMax = boost ? 13.5 : 8.5;
      this.player.angle += turn * 2.7 * dt;
      if (accel !== 0) {
        this.player.speed += (accel * walkMax - this.player.speed) * Math.min(1, 10 * dt);
      } else {
        this.player.speed *= Math.pow(0.01, dt);
      }
      if (Math.abs(this.player.speed) < 0.1) this.player.speed = 0;

      const nx = this.player.x + Math.sin(this.player.angle) * this.player.speed * dt;
      const nz = this.player.z + Math.cos(this.player.angle) * this.player.speed * dt;
      [this.player.x, this.player.z] = this.resolveCollisions(nx, nz, 0.85);

      this.avatar.position.set(this.player.x, 0, this.player.z);
      this.avatar.rotation.y = this.player.angle;

      // Articulated walk / run limb swing!
      const moveRatio = Math.min(1, Math.abs(this.player.speed) / 8.5);
      if (moveRatio > 0.05) {
        this.player.walkPhase += dt * (boost ? 14 : 9.5);
        const swing = Math.sin(this.player.walkPhase) * 0.65 * moveRatio;
        this.leftLeg.rotation.x = swing;
        this.rightLeg.rotation.x = -swing;
        this.leftArm.rotation.x = -swing * 0.7;
        this.rightArm.rotation.x = swing * 0.7;
        this.avatar.position.y = Math.abs(Math.sin(this.player.walkPhase)) * 0.08 * moveRatio;
      } else {
        this.leftLeg.rotation.x *= 0.8;
        this.rightLeg.rotation.x *= 0.8;
        this.leftArm.rotation.x *= 0.8;
        this.rightArm.rotation.x *= 0.8;
        this.headGroup.rotation.y = Math.sin(this.time * 0.8) * 0.08;
      }
      audio.updateEngine(0, false);
    }

    // Collect hidden packages
    for (const p of this.packages) {
      if (!p.collected && Math.hypot(this.player.x - p.x, this.player.z - p.z) < 3.4) {
        p.collected = true;
        this.faceHype = 1.0;
        this.addCash(p.value);
        this.player.wanted = Math.min(6, this.player.wanted + 1);
        this.spawnBurst(p.x, 1.8, p.z, 0x59f08a, 20);
        audio.playSfx("package");
        if (this.cb.onPackageFound) this.cb.onPackageFound(p);
      }
    }

    // Check mission beacons
    let found = null;
    for (const bm of this.beaconMeshes) {
      if (Math.hypot(this.player.x - bm.pos.x, this.player.z - bm.pos.z) < 4.6) {
        found = bm.beacon;
        break;
      }
    }
    this.activeBeacon = found;

    const district =
      found ? found.district :
      this.player.x > WORLD3D.OCEAN_X ? "Vice Bay Waters" :
      this.player.x > WORLD3D.SAND_X ? "Vice Beach Shore" :
      this.player.x > 26 ? "Ocean Drive" :
      this.player.x > -24 && this.player.z < -8 ? "Downtown Financial" :
      this.player.x > -24 && this.player.z > 8 ? "Little Havana Tech" :
      this.player.x < -30 ? "Washington Strip" : "Starfish Plaza";
    if (district !== this.lastDistrict) {
      this.lastDistrict = district;
      if (this.cb.onDistrictChange) this.cb.onDistrictChange(district);
    }

    if (this.cb.onHudUpdate) this.cb.onHudUpdate(this.getHudState());
  }

  updateCamera(dt) {
    if (this.mode === "title") {
      // Hero Vice City poster shot: wide Ocean Drive framing character, Infernus, glowing archway & streetlamps!
      const orbitA = Math.sin(this.time * 0.35) * 0.35;
      const targetPos = new THREE.Vector3(38.0, 4.2, 22);
      const camPos = new THREE.Vector3(
        38.2 + Math.sin(orbitA) * 5.2,
        4.4 + Math.sin(this.time * 0.5) * 0.25,
        46.5
      );
      this.camera.position.lerp(camPos, Math.min(1, 3.5 * dt));
      this.camera.lookAt(targetPos);
      return;
    }

    const mode = this.camModes[this.camModeIdx];
    const target = new THREE.Vector3(this.player.x, this.inCar ? 1.8 : 2.1, this.player.z);
    let desired;

    if (mode === "face") {
      // Close-up showroom orbit camera — drag mouse to spin 360° around the 3D character!
      const baseAngle = (this.inCar ? this.car.angle + Math.PI : this.player.angle) + this.orbitYaw;
      const dist = (this.inCar ? 3.5 : 2.95) * this.orbitZoom;
      desired = new THREE.Vector3(
        this.player.x + Math.sin(baseAngle) * dist,
        this.inCar ? 2.45 : 2.65,
        this.player.z + Math.cos(baseAngle) * dist
      );
      target.y = this.inCar ? 1.9 : 2.3;
    } else if (mode === "overhead") {
      desired = new THREE.Vector3(this.player.x, 42 * this.orbitZoom, this.player.z + 22 * this.orbitZoom);
    } else {
      // Smooth third-person follow (drag mouse to peek around!)
      const backDist = (this.inCar ? 12.2 : 8.2) * this.orbitZoom;
      const height = this.inCar ? 5.5 : 4.2;
      const yaw = (this.inCar ? this.car.angle : this.player.angle + Math.PI) + this.orbitYaw;
      desired = new THREE.Vector3(this.player.x + Math.sin(yaw) * backDist, height, this.player.z + Math.cos(yaw) * backDist);
    }

    this.camera.position.lerp(desired, Math.min(1, 6.2 * dt));
    this.camera.lookAt(target);
  }

  renderRadar() {
    if (!this.rctx || !this.radarCanvas) return;
    const ctx = this.rctx;
    const w = this.radarCanvas.width;
    const h = this.radarCanvas.height;
    const cx = w / 2, cy = h / 2, scale = 1.05;

    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, cx - 3, 0, Math.PI * 2);
    ctx.clip();

    ctx.fillStyle = "#141029";
    ctx.fillRect(0, 0, w, h);
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.translate(-this.player.x, -this.player.z);

    // Sand & ocean
    ctx.fillStyle = "#946854";
    ctx.fillRect(WORLD3D.SAND_X, -100, 18, 200);
    ctx.fillStyle = "#0e6485";
    ctx.fillRect(WORLD3D.OCEAN_X, -100, 80, 200);

    // Roads
    ctx.fillStyle = "#4f486e";
    for (const x of WORLD3D.V_ROADS) ctx.fillRect(x - 7, -100, 14, 200);
    for (const z of WORLD3D.H_ROADS) ctx.fillRect(-100, z - 7, 170, 14);

    // Briefcases
    for (const p of this.packages) {
      if (p.collected) continue;
      ctx.fillStyle = "#59f08a";
      ctx.beginPath(); ctx.arc(p.x, p.z, 2.5, 0, Math.PI * 2); ctx.fill();
    }

    // Beacons
    for (const b of MISSION_BEACONS) {
      const p = BEACON_POS_3D[b.id];
      ctx.fillStyle = b.color;
      ctx.beginPath(); ctx.arc(p.x, p.z, 6.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#0b071c";
      ctx.font = "900 8px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(b.letter, p.x, p.z + 0.5);
    }

    ctx.restore();

    // Player chevron
    ctx.save();
    ctx.translate(cx, cy);
    const heading = this.inCar ? -this.car.angle : Math.PI - this.player.angle;
    ctx.rotate(heading);
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = "#ff3fa4";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -8); ctx.lineTo(6, 7); ctx.lineTo(0, 4); ctx.lineTo(-6, 7); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }
}
