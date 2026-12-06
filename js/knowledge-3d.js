/**
 * 精题研习 · Neural Flow 级 WebGL 3D 考研数学知识星图引擎
 *
 * 技术架构（基于本机离线 vendor/three + CloudAI-X/threejs-skills 规范）：
 *   1. WebGLRenderer (ACESFilmicToneMapping) + EffectComposer + UnrealBloomPass + OutputPass
 *   2. 物理光影几何体（MeshPhysicalMaterial 清漆球体 + 自定义 GLSL 菲涅耳发光壳 + 倾斜旋转星环）
 *   3. 3D 弯曲神经轴突导管（CatmullRomCurve3 + TubeGeometry）+ 180+ 持续流动神经脉冲光子 + 点击触发信号波
 *   4. 4 套 Neural Flow 风格视觉主题（神经流动 / 引力黑洞吸积盘 / 赛博霓虹网格 / 极光琉璃）
 *   5. 可实时调节 3D 光照方向角度 + OrbitControls 阻尼漫游 + CSS2DRenderer 超清玻璃标签 + 3D/2D 空间形态平滑变形 + 全屏沉浸
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

const NB_KEY = 'jtyx_notebook_v1';
const STATS_KEY = 'jtyx_study_stats_v1';

/* ── 4 套 Neural Flow 风格 3D 视觉主题配置 ── */
const THEMES = {
  neural: {
    name: '神经流动',
    bgHex: 0x050c1d,
    fogHex: 0x050c1d,
    fogDensity: 0.00085,
    bloomStrength: 0.72,
    bloomRadius: 0.55,
    bloomThreshold: 0.28,
    ambientIntensity: 0.7,
    keyLightColor: 0xdbeafe,
    keyLightIntensity: 2.3,
    rimLightColor: 0x38bdf8,
    rimLightIntensity: 1.6,
    edgeColors: { hierarchy: 0x3b82f6, prereq: 0x38bdf8, cross: 0xff9f1c },
    pulseColor: 0x7dd3fc,
    crossPulseColor: 0xfdba74,
    lightUi: false,
    showBlackHole: false,
    showNeonGrid: false,
  },
  blackhole: {
    name: '引力黑洞',
    bgHex: 0x030308,
    fogHex: 0x030308,
    fogDensity: 0.00095,
    bloomStrength: 0.92,
    bloomRadius: 0.65,
    bloomThreshold: 0.22,
    ambientIntensity: 0.45,
    keyLightColor: 0xffedd5,
    keyLightIntensity: 2.5,
    rimLightColor: 0xff6b00,
    rimLightIntensity: 2.2,
    edgeColors: { hierarchy: 0xd97706, prereq: 0xf59e0b, cross: 0xfef08a },
    pulseColor: 0xfdba74,
    crossPulseColor: 0xffffff,
    lightUi: false,
    showBlackHole: true,
    showNeonGrid: false,
  },
  neon: {
    name: '赛博霓虹',
    bgHex: 0x0a0418,
    fogHex: 0x0a0418,
    fogDensity: 0.0008,
    bloomStrength: 0.96,
    bloomRadius: 0.62,
    bloomThreshold: 0.20,
    ambientIntensity: 0.6,
    keyLightColor: 0xf0abfc,
    keyLightIntensity: 2.2,
    rimLightColor: 0x22d3ee,
    rimLightIntensity: 2.1,
    edgeColors: { hierarchy: 0xa855f7, prereq: 0x22d3ee, cross: 0xf43f5e },
    pulseColor: 0x22d3ee,
    crossPulseColor: 0xf472b6,
    lightUi: false,
    showBlackHole: false,
    showNeonGrid: true,
  },
  crystal: {
    name: '极光琉璃',
    bgHex: 0xeaf2fc,
    fogHex: 0xeaf2fc,
    fogDensity: 0.00045,
    bloomStrength: 0.16,
    bloomRadius: 0.35,
    bloomThreshold: 0.85,
    ambientIntensity: 1.35,
    keyLightColor: 0xffffff,
    keyLightIntensity: 2.1,
    rimLightColor: 0x60a5fa,
    rimLightIntensity: 1.1,
    edgeColors: { hierarchy: 0x94a3b8, prereq: 0x2563eb, cross: 0xea580c },
    pulseColor: 0x2563eb,
    crossPulseColor: 0xff6b00,
    lightUi: true,
    showBlackHole: false,
    showNeonGrid: false,
  },
};

/* ── 运行态 ── */
let mounted = false;
let webglOk = false;
let rafId = null;
let resizeObserver = null;

let scene = null;
let camera = null;
let renderer = null;
let composer = null;
let bloomPass = null;
let labelRenderer = null;
let controls = null;
let keyLight = null;
let rimLight = null;
let ambientLight = null;

let starField = null;
let blackHoleGroup = null;
let neonGrid = null;

const nodeMap = new Map(); // id -> { data, group, coreMesh, fresnelMesh, ringMeshes, labelObj, labelEl, pos3d, pos2d, curPos, mastery }
const edgeList = [];       // { data, curve, mesh, material, baseOpacity }
const clickables = [];     // raycaster targets
const pulses = [];         // { edgeIdx, t, speed, burst }
let pulsePoints = null;
let pulseGeo = null;
let pulsePositions = null;
let pulseColors = null;

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const clock = new THREE.Clock();

let currentTheme = 'neural';
let viewMode = '3d'; // '3d' | '2d'
let autoOrbit = true;
let lightAngleDeg = 42;
let filterMode = 'all';
let searchQuery = '';
let selectedId = 'sop-calc-lim-taylor';
let hoveredId = null;

// 平滑相机飞跃目标
let flyAnim = null; // { startPos, endPos, startTarget, endTarget, t, dur }

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderMath(s) {
  if (typeof window.md === 'function') return window.md(s);
  return esc(s);
}

function getGraph() {
  return window.KNOWLEDGE_GRAPH || { subjects: {}, nodes: [], edges: [] };
}

function readStudyMaps() {
  let nb = [], stats = {};
  try { nb = JSON.parse(localStorage.getItem(NB_KEY) || '[]') || []; } catch (_) {}
  try { stats = JSON.parse(localStorage.getItem(STATS_KEY) || '{}') || {}; } catch (_) {}
  return { nb: Array.isArray(nb) ? nb : [], stats };
}

function getNodeMastery(node, study) {
  if (!node.sopId) return node.tier;
  const hasPendingErr = study.nb.some(x => x.sopId === node.sopId && x.status !== 'mastered');
  const st = study.stats[node.sopId];
  if (hasPendingErr) return 'weak';
  if (st && st.wrong > st.right && st.wrong > 0) return 'weak';
  if (st && st.right >= 1 && !hasPendingErr) return 'mastered';
  return 'ready';
}

function nodeMatchesQuery(node, q) {
  if (!q) return true;
  const tokens = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!tokens.length) return true;
  const blob = [
    node.label,
    node.summary,
    node.pitfall,
    (node.formulas || []).map(f => f.name + ' ' + f.latex + ' ' + (f.tip || '')).join(' '),
  ].join(' ').toLowerCase();
  return tokens.every(t => blob.includes(t));
}

function nodeVisibleInFilter(node, study) {
  if (filterMode === 'all') return true;
  if (filterMode === 'calc' || filterMode === 'linalg' || filterMode === 'prob') {
    return node.subject === filterMode;
  }
  if (filterMode === 'sop') return node.tier === 'sop' || node.tier === 'subject';
  if (filterMode === 'weak') {
    return getNodeMastery(node, study) === 'weak' || node.tier === 'subject';
  }
  return true;
}

function getNeighbors(nodeId) {
  const g = getGraph();
  const prereqs = [], nexts = [], crosses = [], parents = [], children = [];
  const byId = new Map(g.nodes.map(n => [n.id, n]));
  g.edges.forEach(e => {
    if (e.kind === 'prereq') {
      if (e.to === nodeId && byId.has(e.from)) prereqs.push({ node: byId.get(e.from), note: e.note });
      if (e.from === nodeId && byId.has(e.to)) nexts.push({ node: byId.get(e.to), note: e.note });
    } else if (e.kind === 'cross') {
      if (e.from === nodeId && byId.has(e.to)) crosses.push({ node: byId.get(e.to), note: e.note });
      else if (e.to === nodeId && byId.has(e.from)) crosses.push({ node: byId.get(e.from), note: e.note });
    } else if (e.kind === 'hierarchy') {
      if (e.to === nodeId && byId.has(e.from)) parents.push(byId.get(e.from));
      if (e.from === nodeId && byId.has(e.to)) children.push(byId.get(e.to));
    }
  });
  return { prereqs, nexts, crosses, parents, children };
}

/* ── 生成柔和发光圆点纹理（用于神经脉冲光子与背景星尘） ── */
function createGlowSpriteTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.28, 'rgba(255,255,255,0.85)');
  grad.addColorStop(0.6, 'rgba(255,255,255,0.22)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/* ── 自定义 GLSL 菲涅耳边缘发光壳材质（遵循 threejs-shaders 规范） ── */
function createFresnelMaterial(hexColor, power = 2.4, intensity = 1.35) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(hexColor) },
      uPower: { value: power },
      uIntensity: { value: intensity },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uPower;
      uniform float uIntensity;
      uniform float uTime;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        float ndv = clamp(abs(dot(vNormalView, vViewDir)), 0.0, 1.0);
        float rim = pow(1.0 - ndv, uPower);
        float shimmer = 0.9 + 0.1 * sin(uTime * 2.8);
        gl_FragColor = vec4(uColor * (uIntensity * shimmer), rim * 0.92);
      }
    `,
  });
}

/* ── 初始化 WebGL Three.js 神经网络场景 ── */
function initThreeScene(stageEl) {
  const rect = stageEl.getBoundingClientRect();
  const W = Math.max(320, Math.floor(rect.width));
  const H = Math.max(460, Math.floor(rect.height || 620));

  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', alpha: false });
  } catch (e) {
    webglOk = false;
    stageEl.innerHTML = '<div style="color:#E2E8F0;padding:48px;text-align:center;">当前浏览器未开启 WebGL，无法加载 3D 星图。</div>';
    return false;
  }

  webglOk = true;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(W, H);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.className = 'kg-webgl-canvas';
  stageEl.appendChild(renderer.domElement);

  // CSS2D 超清玻璃标签层
  labelRenderer = new CSS2DRenderer();
  labelRenderer.setSize(W, H);
  labelRenderer.domElement.className = 'kg-label-layer';
  stageEl.appendChild(labelRenderer.domElement);

  scene = new THREE.Scene();
  const theme = THEMES[currentTheme];
  scene.background = new THREE.Color(theme.bgHex);
  scene.fog = new THREE.FogExp2(theme.fogHex, theme.fogDensity);

  camera = new THREE.PerspectiveCamera(45, W / H, 1, 2800);
  camera.position.set(185, 85, 690);

  // 阻尼 OrbitControls（拖拽旋转 + 右键平移 + 滚轮缩放）
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.rotateSpeed = 0.68;
  controls.zoomSpeed = 0.9;
  controls.minDistance = 130;
  controls.maxDistance = 1050;
  controls.autoRotate = autoOrbit;
  controls.autoRotateSpeed = 0.55;

  controls.addEventListener('start', () => {
    flyAnim = null;
  });

  // 灯光系统（支持 HUD 滑块实时旋转光照方向）
  ambientLight = new THREE.AmbientLight(0xffffff, theme.ambientIntensity);
  keyLight = new THREE.DirectionalLight(theme.keyLightColor, theme.keyLightIntensity);
  rimLight = new THREE.PointLight(theme.rimLightColor, theme.rimLightIntensity, 1400, 1.2);
  scene.add(ambientLight, keyLight, rimLight);
  updateLightDirection(lightAngleDeg);

  // Post-processing：MSAA RenderTarget + RenderPass + UnrealBloomPass + OutputPass
  const rt = new THREE.WebGLRenderTarget(W, H, {
    type: THREE.HalfFloatType,
    samples: 4,
  });
  composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  composer.setSize(W, H);
  composer.addPass(new RenderPass(scene, camera));
  bloomPass = new UnrealBloomPass(
    new THREE.Vector2(W, H),
    theme.bloomStrength,
    theme.bloomRadius,
    theme.bloomThreshold
  );
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  buildBackgroundDecor();
  buildNodesAndEdges();
  bindPointerInteraction();

  // 响应式尺寸监听
  resizeObserver = new ResizeObserver(() => handleResize());
  resizeObserver.observe(stageEl);

  return true;
}

function updateLightDirection(deg) {
  lightAngleDeg = Number(deg);
  const rad = (lightAngleDeg * Math.PI) / 180;
  if (keyLight) {
    keyLight.position.set(Math.cos(rad) * 380, 240, Math.sin(rad) * 380);
  }
  if (rimLight) {
    rimLight.position.set(-Math.cos(rad) * 320, -140, -Math.sin(rad) * 320);
  }
}

/* ── 背景粒子星尘 + 引力黑洞吸积盘 + 赛博霓虹网格 ── */
function buildBackgroundDecor() {
  const glowTex = createGlowSpriteTexture();

  // 1. 900 颗深空三维微粒子星尘
  const count = 900;
  const pos = new Float32Array(count * 3);
  const cols = new Float32Array(count * 3);
  const cA = new THREE.Color(0x93c5fd);
  const cB = new THREE.Color(0xfdba74);
  for (let i = 0; i < count; i++) {
    const r = 340 + Math.random() * 640;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = r * Math.cos(phi);
    pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const c = i % 7 === 0 ? cB : cA;
    cols[i * 3] = c.r;
    cols[i * 3 + 1] = c.g;
    cols[i * 3 + 2] = c.b;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  starField = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({
      size: 4.2,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  scene.add(starField);

  // 2. 引力黑洞主题专属：中心暗核 + 金琥珀粒子吸积盘
  blackHoleGroup = new THREE.Group();
  const coreMesh = new THREE.Mesh(
    new THREE.SphereGeometry(28, 32, 32),
    new THREE.MeshBasicMaterial({ color: 0x000000 })
  );
  const horizonRing = new THREE.Mesh(
    new THREE.TorusGeometry(35, 1.4, 16, 80),
    new THREE.MeshBasicMaterial({ color: 0xff8c24 })
  );
  horizonRing.rotation.x = Math.PI * 0.42;

  const diskCount = 720;
  const dPos = new Float32Array(diskCount * 3);
  const dCol = new Float32Array(diskCount * 3);
  const cHot = new THREE.Color(0xfef08a);
  const cMid = new THREE.Color(0xff6b00);
  const cEdge = new THREE.Color(0x9a3412);
  for (let i = 0; i < diskCount; i++) {
    const rad = 42 + Math.pow(Math.random(), 1.35) * 230;
    const ang = Math.random() * Math.PI * 2;
    const spreadY = (Math.random() - 0.5) * (10 + rad * 0.05);
    dPos[i * 3] = Math.cos(ang) * rad;
    dPos[i * 3 + 1] = spreadY;
    dPos[i * 3 + 2] = Math.sin(ang) * rad;
    const t = Math.min(1, (rad - 42) / 210);
    const col = t < 0.35 ? cHot.clone().lerp(cMid, t / 0.35) : cMid.clone().lerp(cEdge, (t - 0.35) / 0.65);
    dCol[i * 3] = col.r;
    dCol[i * 3 + 1] = col.g;
    dCol[i * 3 + 2] = col.b;
  }
  const diskGeo = new THREE.BufferGeometry();
  diskGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
  diskGeo.setAttribute('color', new THREE.BufferAttribute(dCol, 3));
  const diskPts = new THREE.Points(
    diskGeo,
    new THREE.PointsMaterial({
      size: 5.5,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  diskPts.rotation.x = 0.25;
  blackHoleGroup.add(coreMesh, horizonRing, diskPts);
  blackHoleGroup.visible = THEMES[currentTheme].showBlackHole;
  scene.add(blackHoleGroup);

  // 3. 赛博霓虹主题专属：底部荧光透视网格
  neonGrid = new THREE.GridHelper(900, 34, 0x22d3ee, 0x7e22ce);
  neonGrid.position.y = -245;
  neonGrid.material.transparent = true;
  neonGrid.material.opacity = 0.35;
  neonGrid.visible = THEMES[currentTheme].showNeonGrid;
  scene.add(neonGrid);
}

/* ── 构建 39 个 3D 物理节点 + 56 条 3D 弯曲神经导管 + 脉冲光子群 ── */
function buildNodesAndEdges() {
  const g = getGraph();
  const study = readStudyMaps();
  const theme = THEMES[currentTheme];

  const sphereGeoHi = new THREE.SphereGeometry(1, 32, 24);
  const icoGeo = new THREE.IcosahedronGeometry(1, 1);
  const octGeo = new THREE.OctahedronGeometry(1, 1);

  for (const n of g.nodes) {
    const subj = g.subjects[n.subject] || g.subjects.calc;
    const mastery = getNodeMastery(n, study);
    const pos3d = new THREE.Vector3(n.pos[0], n.pos[1], n.pos[2]);
    // 2D 平面坐标映射到世界坐标系
    const pos2d = new THREE.Vector3((n.pos2d[0] - 0.5) * 520, (0.5 - n.pos2d[1]) * 380, 0);

    const group = new THREE.Group();
    group.position.copy(pos3d);

    const baseColorHex = mastery === 'weak'
      ? 0xff6b00
      : (mastery === 'mastered' ? 0x10b981 : new THREE.Color(subj.color).getHex());

    let radius = 6.2;
    let geo = sphereGeoHi;
    if (n.tier === 'subject') { radius = 17.5; geo = sphereGeoHi; }
    else if (n.tier === 'module') { radius = 10.2; geo = icoGeo; }
    else if (n.tier === 'sop') { radius = 9.4; geo = sphereGeoHi; }
    else { radius = 6.2; geo = octGeo; }

    const coreMat = new THREE.MeshPhysicalMaterial({
      color: baseColorHex,
      emissive: baseColorHex,
      emissiveIntensity: n.tier === 'subject' ? 1.15 : (n.tier === 'sop' ? 0.95 : (n.tier === 'module' ? 0.55 : 0.35)),
      roughness: n.tier === 'topic' ? 0.28 : 0.14,
      metalness: n.tier === 'module' ? 0.45 : 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.96,
    });

    const coreMesh = new THREE.Mesh(geo, coreMat);
    coreMesh.scale.setScalar(radius);
    coreMesh.userData = { nodeId: n.id };
    group.add(coreMesh);
    clickables.push(coreMesh);

    // 菲涅耳发光外壳（学科核心 & 11 条审校母题）
    let fresnelMesh = null;
    if (n.tier === 'subject' || n.tier === 'sop') {
      const fMat = createFresnelMaterial(baseColorHex, n.tier === 'subject' ? 2.1 : 2.5, n.tier === 'subject' ? 1.65 : 1.35);
      fresnelMesh = new THREE.Mesh(sphereGeoHi, fMat);
      fresnelMesh.scale.setScalar(radius * 1.28);
      group.add(fresnelMesh);
    }

    // 倾斜轨道星环
    const ringMeshes = [];
    if (n.tier === 'subject') {
      const r1 = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 1.55, 0.55, 12, 64),
        new THREE.MeshBasicMaterial({ color: baseColorHex, transparent: true, opacity: 0.72 })
      );
      r1.rotation.set(Math.PI * 0.38, 0.2, 0);
      const r2 = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 1.92, 0.32, 10, 64),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.38 })
      );
      r2.rotation.set(-Math.PI * 0.28, 0.6, 0.3);
      group.add(r1, r2);
      ringMeshes.push(r1, r2);
    } else if (n.tier === 'sop') {
      const haloColor = mastery === 'weak' ? 0xff6b00 : (mastery === 'mastered' ? 0x10b981 : 0x93c5fd);
      const r1 = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 1.48, mastery === 'weak' ? 0.58 : 0.42, 10, 48),
        new THREE.MeshBasicMaterial({ color: haloColor, transparent: true, opacity: mastery === 'weak' ? 0.92 : 0.68 })
      );
      r1.rotation.x = Math.PI * 0.42;
      group.add(r1);
      ringMeshes.push(r1);
    }

    // 超清 CSS2D 玻璃浮标标签（点标签也能直接选中节点！）
    const labelEl = document.createElement('button');
    labelEl.type = 'button';
    labelEl.className = `kg3d-label tier-${n.tier} ${mastery === 'weak' ? 'is-weak' : ''} ${mastery === 'mastered' ? 'is-mastered' : ''}`;
    labelEl.innerHTML = `${n.tier === 'sop' ? '<span class="kg3d-star">✦</span>' : ''}${esc(n.label)}`;
    labelEl.addEventListener('click', ev => {
      ev.stopPropagation();
      focusGraphNode(n.id, true);
    });
    labelEl.addEventListener('mouseenter', () => { hoveredId = n.id; refreshHighlightStyles(); });
    labelEl.addEventListener('mouseleave', () => { hoveredId = null; refreshHighlightStyles(); });

    const labelObj = new CSS2DObject(labelEl);
    labelObj.position.set(0, -(radius + 6), 0);
    group.add(labelObj);

    scene.add(group);
    nodeMap.set(n.id, {
      data: n,
      group,
      coreMesh,
      coreMat,
      fresnelMesh,
      ringMeshes,
      labelObj,
      labelEl,
      baseRadius: radius,
      pos3d,
      pos2d,
      curPos: pos3d.clone(),
      mastery,
    });
  }

  // 构建 3D 弯曲神经导管（TubeGeometry + CatmullRomCurve3）
  g.edges.forEach((e, idx) => {
    const a = nodeMap.get(e.from);
    const b = nodeMap.get(e.to);
    if (!a || !b) return;
    const curve = makeNeuralCurve(a.curPos, b.curPos, e.kind, idx);
    const tubeRadius = e.kind === 'cross' ? 0.72 : (e.kind === 'prereq' ? 0.56 : 0.36);
    const tubeGeo = new THREE.TubeGeometry(curve, 22, tubeRadius, 6, false);
    const baseColor = theme.edgeColors[e.kind] || 0x38bdf8;
    const baseOpacity = e.kind === 'cross' ? 0.58 : (e.kind === 'prereq' ? 0.45 : 0.24);
    const mat = new THREE.MeshBasicMaterial({
      color: baseColor,
      transparent: true,
      opacity: baseOpacity,
      depthWrite: false,
      blending: theme.lightUi ? THREE.NormalBlending : THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(tubeGeo, mat);
    scene.add(mesh);
    edgeList.push({ data: e, curve, mesh, material: mat, baseOpacity, tubeRadius, idx });
  });

  // 构建流动神经脉冲光子系统（每条边 3 颗持续流动脉冲 + 24 个点击突发脉冲槽）
  const basePulseCount = edgeList.length * 3;
  const totalSlots = basePulseCount + 24;
  pulsePositions = new Float32Array(totalSlots * 3);
  pulseColors = new Float32Array(totalSlots * 3);

  for (let i = 0; i < edgeList.length; i++) {
    for (let k = 0; k < 3; k++) {
      pulses.push({
        edgeIdx: i,
        t: (k / 3 + Math.random() * 0.2) % 1,
        speed: edgeList[i].data.kind === 'cross' ? (0.19 + Math.random() * 0.08) : (0.14 + Math.random() * 0.09),
        burst: false,
        active: true,
      });
    }
  }
  for (let b = 0; b < 24; b++) {
    pulses.push({ edgeIdx: 0, t: 0, speed: 0.65, burst: true, active: false });
  }

  pulseGeo = new THREE.BufferGeometry();
  pulseGeo.setAttribute('position', new THREE.BufferAttribute(pulsePositions, 3));
  pulseGeo.setAttribute('color', new THREE.BufferAttribute(pulseColors, 3));
  pulsePoints = new THREE.Points(
    pulseGeo,
    new THREE.PointsMaterial({
      size: 11.5,
      map: createGlowSpriteTexture(),
      vertexColors: true,
      transparent: true,
      opacity: 0.96,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  scene.add(pulsePoints);

  refreshHighlightStyles();
}

function makeNeuralCurve(pA, pB, kind, seedIdx) {
  const mid = new THREE.Vector3().addVectors(pA, pB).multiplyScalar(0.5);
  const dist = pA.distanceTo(pB);
  const bend = kind === 'cross' ? dist * 0.26 : dist * 0.12;
  // 在 3D 空间沿柔和法向弯曲，形成神经树突质感
  const dir = new THREE.Vector3().subVectors(pB, pA).normalize();
  const up = new THREE.Vector3(0, 1, 0);
  const perp = new THREE.Vector3().crossVectors(dir, up);
  if (perp.lengthSq() < 0.01) perp.set(1, 0, 0);
  perp.normalize();
  const sign = seedIdx % 2 === 0 ? 1 : -1;
  mid.addScaledVector(perp, bend * 0.55 * sign);
  mid.y += kind === 'cross' ? bend * 0.72 : bend * 0.22;
  return new THREE.CatmullRomCurve3([pA.clone(), mid, pB.clone()]);
}

/* ── 点击节点时触发神经脉冲爆发波 ── */
function triggerNeuralBurst(nodeId) {
  const connectedIndices = [];
  edgeList.forEach((e, idx) => {
    if (e.data.from === nodeId || e.data.to === nodeId) {
      connectedIndices.push({ idx, reverse: e.data.to === nodeId });
    }
  });
  if (!connectedIndices.length) return;
  let assigned = 0;
  for (const p of pulses) {
    if (!p.burst) continue;
    const pick = connectedIndices[assigned % connectedIndices.length];
    p.edgeIdx = pick.idx;
    p.t = pick.reverse ? 0.99 : 0.01;
    p.speed = (pick.reverse ? -1 : 1) * (0.72 + Math.random() * 0.22);
    p.active = true;
    assigned++;
    if (assigned >= Math.min(24, connectedIndices.length * 3)) break;
  }
}

/* ── Raycaster 悬停与点击交互 ── */
function bindPointerInteraction() {
  let downX = 0, downY = 0;
  const dom = renderer.domElement;

  const setPointerFromEvent = e => {
    const rect = dom.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  };

  dom.addEventListener('pointerdown', e => {
    downX = e.clientX;
    downY = e.clientY;
  });

  dom.addEventListener('pointermove', e => {
    setPointerFromEvent(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(clickables, false);
    const nextHover = hits.length ? hits[0].object.userData.nodeId : null;
    if (nextHover !== hoveredId) {
      hoveredId = nextHover;
      dom.style.cursor = hoveredId ? 'pointer' : 'grab';
      refreshHighlightStyles();
    }
  });

  dom.addEventListener('pointerup', e => {
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
    setPointerFromEvent(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(clickables, false);
    if (hits.length) {
      focusGraphNode(hits[0].object.userData.nodeId, true);
    }
  });
}

/* ── 刷新节点/连线高亮、过滤与标签可见性 ── */
function refreshHighlightStyles() {
  const g = getGraph();
  const study = readStudyMaps();
  const theme = THEMES[currentTheme];
  const focusId = hoveredId || selectedId;
  const q = searchQuery.trim();

  const linkedSet = new Set();
  if (focusId) {
    linkedSet.add(focusId);
    g.edges.forEach(e => {
      if (e.from === focusId) linkedSet.add(e.to);
      if (e.to === focusId) linkedSet.add(e.from);
    });
  }

  for (const [id, item] of nodeMap.entries()) {
    const mastery = getNodeMastery(item.data, study);
    item.mastery = mastery;
    const vis = nodeVisibleInFilter(item.data, study);
    const qHit = nodeMatchesQuery(item.data, q);
    const isSel = id === selectedId;
    const isHov = id === hoveredId;
    const isLinked = linkedSet.has(id);
    const dimmed = !vis || (q && !qHit) || (hoveredId && !isLinked);

    item.coreMat.opacity = dimmed ? 0.16 : 0.96;
    const baseEmit = item.data.tier === 'subject' ? 1.15 : (item.data.tier === 'sop' ? 0.95 : 0.5);
    item.coreMat.emissiveIntensity = dimmed
      ? 0.08
      : (isSel || isHov ? baseEmit * 1.9 : (isLinked ? baseEmit * 1.25 : baseEmit));

    item.labelEl.classList.toggle('is-selected', isSel);
    item.labelEl.classList.toggle('is-hovered', isHov);
    item.labelEl.classList.toggle('is-dimmed', dimmed);
    item.labelEl.classList.toggle('is-light-theme', !!theme.lightUi);

    // 清晰分层防拥挤：必须控制 CSS2DObject.visible（CSS2DRenderer 每帧会覆写 style.display）
    // 默认只显示三大星核 + 当前选中/悬停节点及其直接关联节点（或搜索命中/筛选为 11 母题/2D 模式）
    const showLabel = isSel || isHov || isLinked || (q && qHit)
      || item.data.tier === 'subject'
      || (filterMode === 'sop' && item.data.tier === 'sop')
      || (filterMode === 'weak' && mastery === 'weak')
      || viewMode === '2d';
    item.labelObj.visible = Boolean(vis && showLabel);
  }

  edgeList.forEach(e => {
    const a = nodeMap.get(e.data.from);
    const b = nodeMap.get(e.data.to);
    const visA = a && nodeVisibleInFilter(a.data, study);
    const visB = b && nodeVisibleInFilter(b.data, study);
    const isFocus = focusId && (e.data.from === focusId || e.data.to === focusId);
    e.material.color.setHex(theme.edgeColors[e.data.kind] || 0x38bdf8);
    e.material.blending = theme.lightUi ? THREE.NormalBlending : THREE.AdditiveBlending;
    e.material.opacity = isFocus
      ? Math.min(0.95, e.baseOpacity * 2.1)
      : (visA && visB ? e.baseOpacity : 0.04);
  });
}

/* ── 主渲染循环（支持 3D ⇄ 2D 形态平滑插值 + 相机飞跃 + 脉冲动画） ── */
function animateLoop() {
  const viewEl = document.getElementById('view-graph');
  if (!viewEl || !viewEl.classList.contains('active')) {
    stopLoop();
    return;
  }
  rafId = requestAnimationFrame(animateLoop);

  const dt = Math.min(0.05, clock.getDelta());
  const elapsed = clock.elapsedTime;
  const theme = THEMES[currentTheme];

  // 1. 平滑相机飞跃
  if (flyAnim) {
    flyAnim.t = Math.min(1, flyAnim.t + dt / flyAnim.dur);
    const ease = 1 - Math.pow(1 - flyAnim.t, 3);
    camera.position.lerpVectors(flyAnim.startPos, flyAnim.endPos, ease);
    controls.target.lerpVectors(flyAnim.startTarget, flyAnim.endTarget, ease);
    if (flyAnim.t >= 1) flyAnim = null;
  }

  // 2. 节点 3D ⇄ 2D 平滑空间变形 & 轨道星环自转 & 菲涅耳呼吸
  let posChanged = false;
  for (const item of nodeMap.values()) {
    const targetP = viewMode === '2d' ? item.pos2d : item.pos3d;
    if (item.curPos.distanceToSquared(targetP) > 0.08) {
      item.curPos.lerp(targetP, 0.11);
      item.group.position.copy(item.curPos);
      posChanged = true;
    }
    if (item.fresnelMesh) {
      item.fresnelMesh.material.uniforms.uTime.value = elapsed;
    }
    item.ringMeshes.forEach((rm, idx) => {
      rm.rotation.z += dt * (idx === 0 ? 0.55 : -0.38);
      if (item.mastery === 'weak') {
        const s = 1 + 0.14 * Math.sin(elapsed * 4.2);
        rm.scale.setScalar(s);
      }
    });
    if (item.data.tier === 'module') {
      item.coreMesh.rotation.y += dt * 0.32;
      item.coreMesh.rotation.x += dt * 0.18;
    }
  }

  // 若正在 3D/2D 形态过渡中，重建导管几何体让连线紧跟星体变形
  if (posChanged) {
    edgeList.forEach(e => {
      const a = nodeMap.get(e.data.from);
      const b = nodeMap.get(e.data.to);
      if (!a || !b) return;
      e.curve = makeNeuralCurve(a.curPos, b.curPos, e.data.kind, e.idx);
      const nextGeo = new THREE.TubeGeometry(e.curve, 18, e.tubeRadius, 6, false);
      e.mesh.geometry.dispose();
      e.mesh.geometry = nextGeo;
    });
  }

  // 3. 更新神经脉冲光子沿 3D 曲线流动
  const cMain = new THREE.Color(theme.pulseColor);
  const cCross = new THREE.Color(theme.crossPulseColor);
  const cBurst = new THREE.Color(0xffffff);
  const tmpPt = new THREE.Vector3();

  for (let i = 0; i < pulses.length; i++) {
    const p = pulses[i];
    const edge = edgeList[p.edgeIdx];
    if (!edge || !p.active) {
      pulsePositions[i * 3] = 99999;
      pulsePositions[i * 3 + 1] = 99999;
      pulsePositions[i * 3 + 2] = 99999;
      continue;
    }
    p.t += p.speed * dt;
    if (p.burst) {
      if (p.t >= 1 || p.t <= 0) { p.active = false; continue; }
    } else {
      if (p.t >= 1) p.t -= 1;
      if (p.t < 0) p.t += 1;
    }
    edge.curve.getPointAt(Math.max(0, Math.min(1, p.t)), tmpPt);
    pulsePositions[i * 3] = tmpPt.x;
    pulsePositions[i * 3 + 1] = tmpPt.y;
    pulsePositions[i * 3 + 2] = tmpPt.z;

    const col = p.burst ? cBurst : (edge.data.kind === 'cross' ? cCross : cMain);
    pulseColors[i * 3] = col.r;
    pulseColors[i * 3 + 1] = col.g;
    pulseColors[i * 3 + 2] = col.b;
  }
  pulseGeo.attributes.position.needsUpdate = true;
  pulseGeo.attributes.color.needsUpdate = true;

  // 4. 背景装饰缓慢流转
  if (starField) starField.rotation.y += dt * 0.015;
  if (blackHoleGroup && blackHoleGroup.visible) {
    blackHoleGroup.rotation.y += dt * 0.24;
  }

  controls.autoRotate = autoOrbit && viewMode === '3d' && !flyAnim;
  controls.update();

  composer.render();
  labelRenderer.render(scene, camera);
}

function startLoop() {
  if (!webglOk || rafId) return;
  clock.getDelta();
  rafId = requestAnimationFrame(animateLoop);
}

function stopLoop() {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

function handleResize() {
  const stageEl = document.getElementById('kgWebglStage');
  if (!stageEl || !renderer || !camera || !composer || !labelRenderer) return;
  const rect = stageEl.getBoundingClientRect();
  const W = Math.max(300, Math.floor(rect.width));
  const H = Math.max(420, Math.floor(rect.height || 600));
  camera.aspect = W / H;
  camera.updateProjectionMatrix();
  renderer.setSize(W, H);
  composer.setSize(W, H);
  labelRenderer.setSize(W, H);
}

/* ── 聚焦指定节点（镜头平滑飞跃 + 神经脉冲爆发 + 更新右侧高清公式抽屉） ── */
function focusGraphNode(nodeId, flyCamera = true) {
  const item = nodeMap.get(nodeId);
  if (!item) return;
  selectedId = nodeId;
  triggerNeuralBurst(nodeId);
  refreshHighlightStyles();
  renderDrawer(nodeId);

  if (flyCamera && camera && controls) {
    const target = item.curPos.clone();
    const offset = viewMode === '2d'
      ? new THREE.Vector3(0, 0, 390)
      : target.clone().normalize().multiplyScalar(215).add(new THREE.Vector3(40, 38, 120));
    if (offset.length() < 160) offset.set(95, 55, 195);
    flyAnim = {
      startPos: camera.position.clone(),
      endPos: target.clone().add(offset),
      startTarget: controls.target.clone(),
      endTarget: target,
      t: 0,
      dur: 0.72,
    };
  }
}

/* ── 切换 4 套 Neural Flow 视觉主题 ── */
function setGraphTheme(themeKey, btnEl) {
  if (!THEMES[themeKey]) return;
  currentTheme = themeKey;
  const th = THEMES[themeKey];
  document.querySelectorAll('.kg-theme-btn').forEach(b => b.classList.remove('on'));
  if (btnEl) btnEl.classList.add('on');

  const wrap = document.getElementById('kgStageWrap');
  if (wrap) {
    wrap.dataset.theme = themeKey;
    if (th.lightUi) wrap.classList.add('is-light-stage');
    else wrap.classList.remove('is-light-stage');
  }

  if (scene) {
    scene.background = new THREE.Color(th.bgHex);
    scene.fog = new THREE.FogExp2(th.fogHex, th.fogDensity);
  }
  if (bloomPass) {
    bloomPass.strength = th.bloomStrength;
    bloomPass.radius = th.bloomRadius;
    bloomPass.threshold = th.bloomThreshold;
  }
  if (ambientLight) ambientLight.intensity = th.ambientIntensity;
  if (keyLight) { keyLight.color.setHex(th.keyLightColor); keyLight.intensity = th.keyLightIntensity; }
  if (rimLight) { rimLight.color.setHex(th.rimLightColor); rimLight.intensity = th.rimLightIntensity; }
  if (blackHoleGroup) blackHoleGroup.visible = !!th.showBlackHole;
  if (neonGrid) neonGrid.visible = !!th.showNeonGrid;
  if (starField) starField.visible = !th.lightUi;

  refreshHighlightStyles();
}

function setGraphFilter(next, btnEl) {
  filterMode = next;
  document.querySelectorAll('.kg-pill').forEach(b => b.classList.remove('on'));
  if (btnEl) btnEl.classList.add('on');
  refreshHighlightStyles();
  const focusMap = { calc: 'subj-calc', linalg: 'subj-linalg', prob: 'subj-prob' };
  if (focusMap[next]) focusGraphNode(focusMap[next], true);
}

function setGraphMode(next) {
  viewMode = next === '2d' ? '2d' : '3d';
  const b3 = document.getElementById('kgMode3d');
  const b2 = document.getElementById('kgMode2d');
  if (b3) b3.classList.toggle('on', viewMode === '3d');
  if (b2) b2.classList.toggle('on', viewMode === '2d');
  refreshHighlightStyles();
  if (camera && controls) {
    flyAnim = {
      startPos: camera.position.clone(),
      endPos: viewMode === '2d' ? new THREE.Vector3(0, 0, 680) : new THREE.Vector3(185, 85, 690),
      startTarget: controls.target.clone(),
      endTarget: new THREE.Vector3(0, 0, 0),
      t: 0,
      dur: 0.75,
    };
  }
}

function onGraphSearch(val) {
  searchQuery = String(val || '');
  refreshHighlightStyles();
  const q = searchQuery.trim();
  if (!q) return;
  const g = getGraph();
  const hit = g.nodes.find(n => nodeMatchesQuery(n, q));
  if (hit) focusGraphNode(hit.id, true);
}

function toggleGraphOrbit() {
  autoOrbit = !autoOrbit;
  const btn = document.getElementById('kgOrbitBtn');
  if (btn) btn.textContent = autoOrbit ? '⏸ 暂停巡航' : '▶ 自动巡航';
}

function zoomGraph(factor) {
  if (!camera || !controls) return;
  const dir = new THREE.Vector3().subVectors(camera.position, controls.target);
  const nextLen = Math.max(135, Math.min(980, dir.length() / factor));
  dir.setLength(nextLen);
  flyAnim = {
    startPos: camera.position.clone(),
    endPos: controls.target.clone().add(dir),
    startTarget: controls.target.clone(),
    endTarget: controls.target.clone(),
    t: 0,
    dur: 0.35,
  };
}

function resetGraphCamera() {
  autoOrbit = true;
  const btn = document.getElementById('kgOrbitBtn');
  if (btn) btn.textContent = '⏸ 暂停巡航';
  if (camera && controls) {
    flyAnim = {
      startPos: camera.position.clone(),
      endPos: viewMode === '2d' ? new THREE.Vector3(0, 0, 680) : new THREE.Vector3(185, 85, 690),
      startTarget: controls.target.clone(),
      endTarget: new THREE.Vector3(0, 0, 0),
      t: 0,
      dur: 0.65,
    };
  }
}

function toggleGraphFullscreen() {
  const wrap = document.getElementById('kgStageWrap');
  const btn = document.getElementById('kgFsBtn');
  if (!wrap) return;
  const on = wrap.classList.toggle('is-fullscreen');
  if (btn) btn.textContent = on ? '✕ 退出全屏' : '⛶ 全屏沉浸';
  setTimeout(handleResize, 40);
}

function solveGraphSample(encodedQ) {
  const q = decodeURIComponent(encodedQ || '');
  if (!q) { window.go('solver'); return; }
  window.go('solver');
  const inp = document.getElementById('problemInput');
  if (inp) {
    inp.value = q;
    if (typeof window.renderPreview === 'function') window.renderPreview(q);
  }
  if (typeof window.solve === 'function') window.solve();
}

/* ── 渲染右侧 2D 超清 KaTeX 公式与学习抽屉 ── */
function renderDrawer(nodeId) {
  const drawer = document.getElementById('kgDrawer');
  const g = getGraph();
  const node = g.nodes.find(n => n.id === nodeId) || g.nodes[0];
  if (!drawer || !node) return;

  const study = readStudyMaps();
  const subj = g.subjects[node.subject] || g.subjects.calc;
  const mastery = getNodeMastery(node, study);
  const nb = getNeighbors(node.id);

  const statusBadge = mastery === 'weak'
    ? '<span class="kg-st-badge is-weak">🟠 错题本薄弱预警 · 建议重刷</span>'
    : (mastery === 'mastered'
      ? '<span class="kg-st-badge is-ok">🟢 变式检测已攻克</span>'
      : (node.tier === 'sop'
        ? '<span class="kg-st-badge is-ready">🔵 教授审校母题 · 可双师精讲</span>'
        : `<span class="kg-st-badge is-topic">${node.tier === 'subject' ? '学科星核' : (node.tier === 'module' ? '核心模块枢纽' : '考纲高频考点')}</span>`));

  const formulasHtml = (node.formulas || []).map(f => `
    <div class="kg-f-card">
      <div class="kg-f-name">${esc(f.name)}</div>
      <div class="kg-f-math">${renderMath('$$' + f.latex + '$$')}</div>
      ${f.tip ? `<div class="kg-f-tip">${renderMath(f.tip)}</div>` : ''}
    </div>`).join('');

  const linkChip = (target, prefix) => `
    <button type="button" class="kg-rel-chip" onclick="focusGraphNode('${esc(target.id)}', true)">
      ${prefix ? `<span class="kg-rel-pre">${esc(prefix)}</span>` : ''}${esc(target.label)}
    </button>`;

  const relSections = [];
  if (nb.prereqs.length) relSections.push(`<div class="kg-rel-row"><span class="kg-rel-k">前置基础</span><div class="kg-rel-chips">${nb.prereqs.map(x => linkChip(x.node, '←')).join('')}</div></div>`);
  if (nb.nexts.length) relSections.push(`<div class="kg-rel-row"><span class="kg-rel-k">进阶延伸</span><div class="kg-rel-chips">${nb.nexts.map(x => linkChip(x.node, '→')).join('')}</div></div>`);
  if (nb.crosses.length) relSections.push(`<div class="kg-rel-row"><span class="kg-rel-k">跨科 / 互换桥</span><div class="kg-rel-chips">${nb.crosses.map(x => linkChip(x.node, '⇄')).join('')}</div></div>`);
  if (nb.children.length) relSections.push(`<div class="kg-rel-row"><span class="kg-rel-k">下辖子节点</span><div class="kg-rel-chips">${nb.children.map(c => linkChip(c, '•')).join('')}</div></div>`);

  const ctaHtml = node.sopId
    ? `
      <div class="kg-cta-row">
        <button type="button" class="kg-cta-primary" onclick="solveFromSop('${esc(node.sopId)}')">▶ 进双师工作台听精讲</button>
        <button type="button" class="kg-cta-ghost" onclick="openSop('${esc(node.sopId)}')">完整 SOP 档案</button>
      </div>`
    : (node.sampleSolve
      ? `
        <div class="kg-cta-row">
          <button type="button" class="kg-cta-primary" onclick="solveGraphSample('${encodeURIComponent(node.sampleSolve)}')">⚡ 带典型题进 SymPy 试算</button>
          <button type="button" class="kg-cta-ghost" onclick="go('solver')">去自由输题</button>
        </div>`
      : `<div class="kg-cta-row"><button type="button" class="kg-cta-primary" onclick="go('solver')">去拍照 / 输题精讲 →</button></div>`);

  drawer.innerHTML = `
    <div class="kg-drawer-head">
      <div class="kg-drawer-tags">
        <span class="kg-subj-tag" style="background:${subj.soft};color:${subj.color}">${esc(subj.name)}</span>
        ${statusBadge}
      </div>
      <h2 class="kg-drawer-title">${esc(node.label)}</h2>
      <p class="kg-drawer-summary">${renderMath(node.summary || '')}</p>
    </div>

    ${ctaHtml}

    <div class="kg-sec-title">考研必背高频公式（KaTeX 高清速查）</div>
    <div class="kg-f-list">${formulasHtml}</div>

    ${node.pitfall ? `
      <div class="kg-pit-box">
        <div class="kg-pit-k">⚠ 考场高频防坑提醒</div>
        <div class="kg-pit-v">${renderMath(node.pitfall)}</div>
      </div>` : ''}

    ${relSections.length ? `
      <div class="kg-sec-title" style="margin-top:14px;">知识星图关联跳转（点击镜头飞跃）</div>
      <div class="kg-rel-box">${relSections.join('')}</div>` : ''}`;

  if (typeof window.fitFormulasSoon === 'function') window.fitFormulasSoon(drawer);
}

/* ── 主入口：挂载并渲染 #view-graph ── */
function renderGraphView() {
  const root = document.getElementById('graphRoot');
  if (!root) return;
  const g = getGraph();
  const study = readStudyMaps();
  const weakCount = g.nodes.filter(n => getNodeMastery(n, study) === 'weak').length;
  const masteredCount = g.nodes.filter(n => getNodeMastery(n, study) === 'mastered').length;
  const formulaCount = g.nodes.reduce((sum, n) => sum + ((n.formulas && n.formulas.length) || 0), 0);

  if (!mounted || !document.getElementById('kgWebglStage')) {
    root.innerHTML = `
      <div class="kg-shell">
        <div class="kg-top">
          <div>
            <div class="kg-kicker">WEBGL 3D NEURAL FLOW · 神经脉冲突触 × 全套必背公式</div>
            <h1 class="kg-h1">考研数学三维知识星图</h1>
          </div>
          <div class="kg-kpi-row">
            <span class="kg-kpi"><b>${g.nodes.length}</b> 核心节点</span>
            <span class="kg-kpi"><b>${formulaCount}+</b> 高频公式</span>
            <span class="kg-kpi is-ok"><b>${masteredCount}</b> 已攻克</span>
            <span class="kg-kpi is-warn"><b>${weakCount}</b> 薄弱预警</span>
          </div>
        </div>

        <div class="kg-controls">
          <div class="kg-filter-pills" role="group" aria-label="按学科或学情筛选星图">
            <button type="button" class="kg-pill ${filterMode === 'all' ? 'on' : ''}" onclick="setGraphFilter('all', this)">全部星系</button>
            <button type="button" class="kg-pill ${filterMode === 'calc' ? 'on' : ''}" onclick="setGraphFilter('calc', this)">高等数学</button>
            <button type="button" class="kg-pill ${filterMode === 'linalg' ? 'on' : ''}" onclick="setGraphFilter('linalg', this)">线性代数</button>
            <button type="button" class="kg-pill ${filterMode === 'prob' ? 'on' : ''}" onclick="setGraphFilter('prob', this)">概率论</button>
            <button type="button" class="kg-pill ${filterMode === 'sop' ? 'on' : ''}" onclick="setGraphFilter('sop', this)">11 条审校母题</button>
            <button type="button" class="kg-pill ${filterMode === 'weak' ? 'on' : ''}" onclick="setGraphFilter('weak', this)">薄弱预警 (${weakCount})</button>
          </div>
          <div class="kg-tools-right">
            <input type="search" id="kgSearchInput" class="kg-search" value="${esc(searchQuery)}"
                   placeholder="搜考点或公式（如：泰勒、二次型、极坐标）…"
                   oninput="onGraphSearch(this.value)" />
            <div class="kg-mode-seg" role="group" aria-label="切换 3D 或 2D 视图">
              <button type="button" class="kg-seg-btn ${viewMode === '3d' ? 'on' : ''}" id="kgMode3d" onclick="setGraphMode('3d')">3D 星图</button>
              <button type="button" class="kg-seg-btn ${viewMode === '2d' ? 'on' : ''}" id="kgMode2d" onclick="setGraphMode('2d')">2D 平面</button>
            </div>
          </div>
        </div>

        <div class="kg-main">
          <div class="kg-stage-wrap ${THEMES[currentTheme].lightUi ? 'is-light-stage' : ''}" id="kgStageWrap">
            <div id="kgWebglStage" class="kg-webgl-stage" aria-label="Three.js WebGL 3D 考研数学神经网络"></div>

            <div class="kg-canvas-hud">
              <div class="kg-theme-bar" role="group" aria-label="切换 3D 视觉主题">
                ${Object.entries(THEMES).map(([k, th]) => `
                  <button type="button" class="kg-theme-btn ${k === currentTheme ? 'on' : ''}" onclick="setGraphTheme('${k}', this)">${esc(th.name)}</button>
                `).join('')}
              </div>
              <div class="kg-hud-btns">
                <label class="kg-light-ctrl" title="调节 3D 空间光照方向">
                  <span>☀ 光照</span>
                  <input type="range" min="0" max="360" value="${lightAngleDeg}" oninput="setGraphLightAngle(this.value)" />
                </label>
                <button type="button" class="kg-hud-btn" id="kgOrbitBtn" onclick="toggleGraphOrbit()">${autoOrbit ? '⏸ 巡航' : '▶ 巡航'}</button>
                <button type="button" class="kg-hud-btn" onclick="zoomGraph(1.2)" aria-label="放大">＋</button>
                <button type="button" class="kg-hud-btn" onclick="zoomGraph(0.82)" aria-label="缩小">－</button>
                <button type="button" class="kg-hud-btn" onclick="resetGraphCamera()">重置</button>
                <button type="button" class="kg-hud-btn" id="kgFsBtn" onclick="toggleGraphFullscreen()">⛶ 全屏沉浸</button>
              </div>
            </div>

            <div class="kg-legend">
              <span><i class="kg-lg-dot" style="background:#3B82F6"></i>高数</span>
              <span><i class="kg-lg-dot" style="background:#FF6B00"></i>线代</span>
              <span><i class="kg-lg-dot" style="background:#10B981"></i>概率</span>
              <span><i class="kg-lg-ring is-weak"></i>错题薄弱</span>
              <span><i class="kg-lg-ring is-ok"></i>已攻克</span>
              <span><i class="kg-lg-line is-cross"></i>跨科能量桥</span>
              <span class="kg-lg-hint">左键旋转 · 右键平移 · 滚轮缩放 · 点击发脉冲</span>
            </div>
          </div>

          <aside class="kg-drawer" id="kgDrawer" aria-label="节点高清公式与学习抽屉"></aside>
        </div>
      </div>`;

    const stageEl = document.getElementById('kgWebglStage');
    initThreeScene(stageEl);
    mounted = true;
  } else {
    const weakBtn = root.querySelector('.kg-pill:last-child');
    if (weakBtn) weakBtn.textContent = `薄弱预警 (${weakCount})`;
    refreshHighlightStyles();
  }

  setTimeout(handleResize, 20);
  renderDrawer(selectedId);
  startLoop();
}

/* ── 首页轻量化流光缩略 3D 预览（保留轻盈性能，增加神经脉冲流光感） ── */
function initHomeGraphMini(canvasId) {
  const c = document.getElementById(canvasId);
  if (!c) return;
  const gCtx = c.getContext('2d');
  if (!gCtx) return;
  const g = getGraph();
  let ang = 0.4;
  let tick = 0;

  function paintMini() {
    const homeView = document.getElementById('view-home');
    if (homeView && homeView.classList.contains('active')) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = c.clientWidth || 320;
      const H = c.clientHeight || 190;
      if (c.width !== Math.floor(W * dpr) || c.height !== Math.floor(H * dpr)) {
        c.width = Math.floor(W * dpr);
        c.height = Math.floor(H * dpr);
      }
      gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gCtx.clearRect(0, 0, W, H);
      ang += 0.0065;
      tick += 0.016;
      const cosY = Math.cos(ang), sinY = Math.sin(ang);
      const map = new Map();
      const pts = g.nodes.map(n => {
        const [px, py, pz] = n.pos;
        const x1 = px * cosY - pz * sinY;
        const z1 = px * sinY + pz * cosY;
        const s = 235 / Math.max(150, 560 - z1);
        const o = { n, x: W / 2 + x1 * s, y: H / 2 - py * s * 0.65, z: z1, s };
        map.set(n.id, o);
        return o;
      });

      g.edges.forEach((e, idx) => {
        const a = map.get(e.from), b = map.get(e.to);
        if (!a || !b) return;
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 - (e.kind === 'cross' ? 18 : 6);
        gCtx.lineWidth = e.kind === 'cross' ? 1.3 : 0.85;
        gCtx.strokeStyle = e.kind === 'cross' ? 'rgba(253,186,116,0.55)' : 'rgba(56,189,248,0.28)';
        gCtx.beginPath();
        gCtx.moveTo(a.x, a.y);
        gCtx.quadraticCurveTo(mx, my, b.x, b.y);
        gCtx.stroke();

        // 沿贝塞尔曲线流动的光脉冲小点
        const t = (tick * (e.kind === 'cross' ? 0.42 : 0.28) + idx * 0.17) % 1;
        const px = (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * mx + t * t * b.x;
        const py = (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * my + t * t * b.y;
        gCtx.fillStyle = e.kind === 'cross' ? 'rgba(255,210,130,0.95)' : 'rgba(125,211,252,0.85)';
        gCtx.beginPath();
        gCtx.arc(px, py, e.kind === 'cross' ? 2.1 : 1.5, 0, Math.PI * 2);
        gCtx.fill();
      });

      pts.sort((a, b) => a.z - b.z);
      for (const p of pts) {
        const subj = g.subjects[p.n.subject] || g.subjects.calc;
        const r = (p.n.tier === 'subject' ? 6.8 : (p.n.tier === 'sop' ? 4.2 : 2.5)) * Math.max(0.7, p.s * 1.4);
        const halo = gCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 2.8);
        halo.addColorStop(0, subj.glow || 'rgba(59,130,246,0.5)');
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        gCtx.fillStyle = halo;
        gCtx.beginPath();
        gCtx.arc(p.x, p.y, r * 2.8, 0, Math.PI * 2);
        gCtx.fill();

        gCtx.fillStyle = p.n.tier === 'topic' ? '#E2E8F0' : subj.color;
        gCtx.beginPath();
        gCtx.arc(p.x, p.y, r, 0, Math.PI * 2);
        gCtx.fill();
      }
    }
    requestAnimationFrame(paintMini);
  }
  requestAnimationFrame(paintMini);
}

/* ── 暴露全局接口供 HTML onclick 调用 ── */
window.renderGraphView = renderGraphView;
window.focusGraphNode = focusGraphNode;
window.setGraphTheme = setGraphTheme;
window.setGraphLightAngle = updateLightDirection;
window.setGraphFilter = setGraphFilter;
window.setGraphMode = setGraphMode;
window.onGraphSearch = onGraphSearch;
window.toggleGraphOrbit = toggleGraphOrbit;
window.zoomGraph = zoomGraph;
window.resetGraphCamera = resetGraphCamera;
window.toggleGraphFullscreen = toggleGraphFullscreen;
window.solveGraphSample = solveGraphSample;
window.initHomeGraphMini = initHomeGraphMini;

// 若页面已打开在 #graph 且脚本作为 ES module 稍晚就绪，则自动初始化
if (document.getElementById('view-graph')?.classList.contains('active')) {
  renderGraphView();
}
if (document.getElementById('homeGraphMini')) {
  initHomeGraphMini('homeGraphMini');
}
