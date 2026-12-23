import * as THREE from 'three';
import { projects, categories, profile } from './data.js';

// Use Vite's configured base so the deployed GitHub Pages site can find public assets.
const resumeUrl = new URL(`${import.meta.env.BASE_URL}resume.pdf`, window.location.origin);
const resumeFrame = document.querySelector('#resume-pdf-frame');
const resumeActions = document.querySelector('#resume-pdf-actions');
const resumeStatus = document.querySelector('#resume-pdf-status');

// Check that the PDF is actually present instead of embedding a 404 or HTML page.
async function loadResume() {
  try {
    const response = await fetch(resumeUrl, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';
    if (!response.ok || !contentType.toLowerCase().includes('application/pdf')) {
      throw new Error('Resume PDF is missing');
    }
    resumeFrame.src = `${resumeUrl.href}#view=FitH`;
    resumeFrame.hidden = false;
    resumeActions.hidden = false;
    resumeStatus.hidden = true;
  } catch {
    resumeStatus.textContent = 'The résumé PDF is not available at the moment.';
  }
}
loadResume();

// Portfolio interface: contact links
const grid = document.querySelector('#project-grid');
// Keep unconfirmed public contact information out of the rendered page.
const contactLinks = document.querySelector('#contact-links');
for (const [label, href] of [
  ['Email', profile.email ? 'mailto:' + profile.email : ''],
  ['LinkedIn', profile.linkedin],
]) {
  if (!href) continue;
  const link = document.createElement('a');
  link.className = 'secondary';
  link.textContent = label;
  link.href = href;
  if (label === 'LinkedIn') {
    link.target = '_blank';
    link.rel = 'noopener';
  }
  contactLinks.appendChild(link);
}

// Shared dialog state and lookup table for category and project views.
const dialog = document.querySelector('#project-dialog');
const categoryView = document.querySelector('#category-view');
const projectView = document.querySelector('#project-view');
const backButton = document.querySelector('#dialog-back');
const categoryList = document.querySelector('#category-project-list');
const projectsById = new Map(projects.map((project) => [project.id, project]));

let opener;
let activeCategory = null;
let lastProjectButton = null;

// Open external links only when a real URL has been provided.
function createProjectLink(label, href, variant = 'secondary') {
  const link = document.createElement('a');
  link.className = variant;
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = label;
  return link;
}

function openDialog() {
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.querySelector('#dialog-title').focus({ preventScroll: true });
}

// Category shortcuts provide an alternative to the interactive 3D map.
const shortcuts = document.querySelector('#category-shortcuts');
for (const category of categories) {
  const button = document.createElement('button');
  button.className = 'category-shortcut';
  button.type = 'button';
  button.style.setProperty('--category-color', category.color);
  button.textContent = category.title;
  button.addEventListener('click', () => showCategory(category, button));
  shortcuts.appendChild(button);
}

// Open a category and display all projects referenced by its projectIds array.
function showCategory(category, source) {
  if (!dialog.open) opener = source;
  activeCategory = category;
  lastProjectButton = null;

  categoryView.hidden = false;
  projectView.hidden = true;
  backButton.hidden = true;
  dialog.classList.add('category-dialog');
  document.querySelector('#dialog-category').textContent = 'Technical discipline';
  document.querySelector('#dialog-category').style.color = category.color;
  document.querySelector('#dialog-title').textContent = category.title;
  document.querySelector('#dialog-description').textContent = category.description;
  categoryList.replaceChildren();

  for (const id of category.projectIds) {
    const project = projectsById.get(id);
    if (!project) continue;

    // Each related project has its own description, technology tags and actions.
    const card = document.createElement('article');
    card.className = 'category-project-card';
    card.style.setProperty('--category-color', category.color);

    const title = document.createElement('h3');
    title.textContent = project.title;
    const role = document.createElement('p');
    role.className = 'category-project-role';
    role.textContent = project.role;
    const summary = document.createElement('p');
    summary.textContent = project.description;
    const technologies = document.createElement('div');
    technologies.className = 'tags';
    technologies.innerHTML = tags(project.tags);

    const actions = document.createElement('div');
    actions.className = 'category-project-actions';
    const details = document.createElement('button');
    details.type = 'button';
    details.className = 'secondary';
    details.textContent = 'View details';
    details.setAttribute('aria-label', 'View details for ' + project.title);
    details.addEventListener('click', () => {
      lastProjectButton = details;
      showProject(project, details, true);
    });
    actions.appendChild(details);

    if (project.url) actions.appendChild(createProjectLink('GitHub', project.url));
    if (project.demo) actions.appendChild(createProjectLink('Watch demo', project.demo));

    card.append(title, role, summary, technologies, actions);
    categoryList.appendChild(card);
  }

  openDialog();
}

// Navigate back from an individual project to its category without closing the dialog.
backButton.addEventListener('click', () => {
  if (!activeCategory) return;
  const projectName = lastProjectButton?.getAttribute('aria-label');
  showCategory(activeCategory);
  if (projectName) {
    const previous = [...categoryList.querySelectorAll('button')].find(
      (button) => button.getAttribute('aria-label') === projectName
    );
    previous?.focus({ preventScroll: true });
  }
});
function tags(items) {
  return items.map((tag) => '<span class="tag">' + tag + '</span>').join('');
}
// The projects section still has individual keyboard-accessible cards.
for (const project of projects) {
  const card = document.createElement('button');
  card.className = 'project-card';
  card.style.setProperty('--project-color', project.color);
  card.innerHTML =
    '<span class="card-icon">' +
    project.icon +
    '</span><span class="project-category">' +
    project.category +
    '</span><h3>' +
    project.title +
    '</h3><span class="card-role">' +
    project.role +
    '</span><p>' +
    project.description +
    '</p><div class="tags">' +
    tags(project.tags.slice(0, 3)) +
    '</div>';
  card.addEventListener('click', () => showProject(project, card));
  grid.appendChild(card);
}

// Populate and open the project details dialog
function showProject(project, source, fromCategory = false) {
  if (!fromCategory) {
    opener = source;
    activeCategory = null;
  }
  categoryView.hidden = true;
  projectView.hidden = false;
  backButton.hidden = !fromCategory;
  dialog.classList.remove('category-dialog');
  document.querySelector('#dialog-category').textContent = project.category;
  document.querySelector('#dialog-category').style.color = project.color;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-description').textContent = project.details;
  document.querySelector('#dialog-role').textContent = 'Role: ' + project.role;
  const design = document.querySelector('#dialog-design');
  design.replaceChildren();
  if (project.design?.length) {
    const heading = document.createElement('h3');
    heading.textContent = 'System design';
    const flow = document.createElement('ol');
    flow.className = 'design-flow';
    for (const step of project.design) {
      const item = document.createElement('li');
      item.textContent = step;
      flow.appendChild(item);
    }
    design.append(heading, flow);
  }
  // Real project screenshots can be entered into data.js without changing layout.
  const media = document.querySelector('#dialog-media');
  media.replaceChildren();
  if (project.screenshot) {
    const heading = document.createElement('h3');
    heading.textContent = 'Project preview';
    const image = document.createElement('img');
    image.src = project.screenshot;
    image.alt = project.screenshotAlt || project.title + ' project screenshot';
    image.className = 'project-screenshot';
    media.append(heading, image);
  }
  document.querySelector('#dialog-tags').innerHTML = tags(project.tags);
  document.querySelector('#dialog-highlights').replaceChildren(
    ...project.highlights.map((text) => {
      const item = document.createElement('li');
      item.textContent = text;
      return item;
    })
  );
  const actions = document.querySelector('#dialog-actions');
  actions.replaceChildren();
  // The demo is the main action, visible immediately beneath the project role.
  // Leave demo blank in data.js until a real video is available.
  if (project.demo) {
    actions.appendChild(createProjectLink('▶ Watch demo', project.demo, 'primary'));
  }
  if (project.url) {
    actions.appendChild(createProjectLink('View on GitHub', project.url));
  }
  actions.hidden = !actions.childElementCount;
  openDialog();
}
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  activeCategory = null;
  lastProjectButton = null;
  opener?.focus();
  opener = null;
});

// Three.js initialization and WebGL fallback
const stage = document.querySelector('#network-stage');
const network = document.querySelector('#network');
const labels = document.querySelector('#node-labels');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
try {
  initializeNetwork();
} catch (error) {
  console.error('3D rendering unavailable:', error);
  network.replaceChildren();
  labels.replaceChildren();
  document.querySelector('#fallback').hidden = false;
  document.querySelector('.control-actions').hidden = true;
}
// Seeded generation creates the same brain geometry on every visit.
function random(seed) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

// Construct and animate the 3D neural network
function initializeNetwork() {
  const rand = random(118);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 100);
  camera.position.set(0, 0, 6.7);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  network.appendChild(renderer.domElement);
  const graph = new THREE.Group();
  scene.add(graph);
  const brain = new THREE.Group();
  graph.add(brain);
  const coordinates = [];
  const separation = 0.065;

  // Sample two slightly folded ellipsoids, then add a smaller central base.
  // The grooves distort the particle surface, approximating the cerebral hemispheres.
  for (let side of [-1, 1]) {
    for (let i = 0; i < 500; i++) {
      const theta = Math.acos(2 * rand() - 1);
      const phi = rand() * Math.PI * 2;
      const fold =
        1 + 0.075 * Math.sin(12 * phi + 4 * theta) + 0.055 * Math.cos(17 * theta - 3 * phi);
      const depth = rand() < 0.8 ? 0.88 + 0.12 * rand() : 0.35 + 0.5 * rand();
      const r = fold * depth;
      const x = side * (0.91 + Math.sin(theta) * Math.cos(phi) * 1.02 * r);
      const y = Math.cos(theta) * 1.41 * r + 0.11 * Math.sin(phi) * Math.sin(theta);
      const z = Math.sin(theta) * Math.sin(phi) * 1.18 * r;
      coordinates.push(new THREE.Vector3(side * Math.max(separation, Math.abs(x)), y, z));
    }
  }
  for (let i = 0; i < 58; i++) {
    const a = rand() * Math.PI * 2,
      radius = Math.sqrt(rand());
    coordinates.push(
      new THREE.Vector3(
        Math.cos(a) * 0.49 * radius,
        -1.25 - rand() * 0.43,
        Math.sin(a) * 0.52 * radius
      )
    );
  }

  // A shader draws the particle core and halo without external textures.
  const pointGeometry = new THREE.BufferGeometry();
  const positions = [],
    colors = [],
    sizes = [];
  for (const p of coordinates) {
    positions.push(p.x, p.y, p.z);
    const col = new THREE.Color().lerpColors(
      new THREE.Color('#5c92ff'),
      new THREE.Color('#c4efff'),
      rand()
    );
    colors.push(col.r, col.g, col.b);
    sizes.push(1.7 + rand() * 3.2);
  }
  pointGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  pointGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  pointGeometry.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1));
  const pointMaterial = new THREE.ShaderMaterial({
    uniforms: { uPixelRatio: { value: renderer.getPixelRatio() } },
    vertexShader:
      'attribute float aSize; attribute vec3 color; varying vec3 vColor; uniform float uPixelRatio; void main(){ vColor=color; vec4 p=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*p; gl_PointSize=aSize*uPixelRatio*7.0/-p.z;}',
    fragmentShader:
      'varying vec3 vColor; void main(){float d=length(gl_PointCoord-0.5); float fade=exp(-d*d*15.0); if(d>0.5) discard; gl_FragColor=vec4(vColor,fade*0.94);}',
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  brain.add(new THREE.Points(pointGeometry, pointMaterial));

  // Connect nearest neighboring particles. Bound each node's degree to keep the structure legible.
  const linePositions = [],
    lineColors = [],
    pairs = [];
  const edgeColorA = new THREE.Color('#426ca2'),
    edgeColorB = new THREE.Color('#71b3ee');
  for (let i = 0; i < coordinates.length; i++) {
    const nearby = [];
    for (let j = i + 1; j < coordinates.length; j++) {
      const distance = coordinates[i].distanceToSquared(coordinates[j]);
      if (distance < 0.34 * 0.34) nearby.push([j, distance]);
    }
    nearby.sort((a, b) => a[1] - b[1]);
    for (const [j, d] of nearby.slice(0, 4)) {
      const a = coordinates[i],
        b = coordinates[j];
      linePositions.push(a.x, a.y, a.z, b.x, b.y, b.z);
      const color = edgeColorA.clone().lerp(edgeColorB, Math.max(0, 1 - Math.sqrt(d) / 0.34) * 0.8);
      lineColors.push(color.r, color.g, color.b, color.r, color.g, color.b);
      pairs.push([a, b]);
    }
  }
  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
  lineGeometry.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3));
  brain.add(
    new THREE.LineSegments(
      lineGeometry,
      new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    )
  );

  // Highlight the category neurons with glowing centers and local connections.
  const majorNodes = [];
  const outerRadius = 0.075;
  const pulseGeometry = new THREE.BufferGeometry();
  const pulsePositions = new Float32Array(24 * 3);
  pulseGeometry.setAttribute('position', new THREE.BufferAttribute(pulsePositions, 3));
  const pulses = new THREE.Points(
    pulseGeometry,
    new THREE.PointsMaterial({
      color: '#acebff',
      size: 0.043,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  brain.add(pulses);
  for (const category of categories) {
    const position = new THREE.Vector3(...category.position);
    const color = new THREE.Color(category.color);
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(outerRadius, 18, 18),
      new THREE.MeshBasicMaterial({ color })
    );
    node.position.copy(position);
    graph.add(node);
    const ring = new THREE.Mesh(
      new THREE.SphereGeometry(0.115, 16, 16),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.24,
        wireframe: true,
        depthWrite: false,
      })
    );
    ring.position.copy(position);
    graph.add(ring);
    const neighbors = coordinates
      .map((point) => [point, point.distanceToSquared(position)])
      .sort((a, b) => a[1] - b[1])
      .slice(0, 12);
    const lines = neighbors.flatMap(([p]) => [position.x, position.y, position.z, p.x, p.y, p.z]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(lines, 3));
    graph.add(
      new THREE.LineSegments(
        geo,
        new THREE.LineBasicMaterial({ color, opacity: 0.48, transparent: true, depthWrite: false })
      )
    );
    const button = document.createElement('button');
    button.className = 'node-label';
    button.type = 'button';
    button.textContent = category.label;
    button.style.setProperty('--node', category.color);
    button.setAttribute('aria-label', 'Explore ' + category.title);
    button.addEventListener('click', () => showCategory(category, button));
    labels.appendChild(button);
    majorNodes.push({ id: category.id, node, ring, button, position });
  }
  const signalPaths = Array.from({ length: 24 }, () => ({
    pair: pairs[Math.floor(rand() * pairs.length)],
    offset: rand(),
    speed: 0.25 + rand() * 0.8,
  }));

  // Resize the renderer and camera to fit the screen
  let width = 1,
    height = 1;
  function resize() {
    const rect = stage.getBoundingClientRect();
    width = Math.max(rect.width, 1);
    height = Math.max(rect.height, 1);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Fit the graph on a tall or narrow mobile stage.
    camera.fov = width / height < 1.14 ? 46 : 37;
    camera.updateProjectionMatrix();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);
  resize();

  // Mouse and touch controls for camera rotation
  let rotating = !reducedMotion,
    drag = null,
    orbitPhase = 0,
    orbitCenter = -0.04;
  let targetX = 0.04,
    targetY = -0.04,
    targetZoom = 6.7;
  const rotateButton = document.querySelector('#rotate');
  function updateRotate() {
    rotateButton.textContent = rotating ? 'Pause' : 'Play';
    rotateButton.setAttribute('aria-pressed', String(rotating));
  }
  function pause() {
    rotating = false;
    updateRotate();
  }
  updateRotate();
  rotateButton.addEventListener('click', () => {
    rotating = !rotating;
    if (rotating) {
      orbitCenter = targetY;
      orbitPhase = 0;
    }
    updateRotate();
  });
  document.querySelector('#reset').addEventListener('click', () => {
    targetX = 0.04;
    targetY = -0.04;
    targetZoom = 6.7;
    pause();
  });

  // Pointer and scroll interactions
  const canvas = renderer.domElement;
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY };
    canvas.setPointerCapture(e.pointerId);
    pause();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    targetY += (e.clientX - drag.x) * 0.009;
    targetX = Math.max(-1.24, Math.min(1.24, targetX + (e.clientY - drag.y) * 0.009));
    drag = { x: e.clientX, y: e.clientY };
  });
  const endDrag = () => {
    drag = null;
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('lostpointercapture', endDrag);
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      targetZoom = Math.max(5.2, Math.min(13, targetZoom + e.deltaY * 0.005));
    },
    { passive: false }
  );
  // Projection keeps real, accessible HTML buttons synced with 3D nodes.
  const projection = new THREE.Vector3(),
    world = new THREE.Vector3();
  let previous = performance.now(),
    time = 0;

  // Animation loop: update controls, propagate signals, and render
  function tick(now) {
    const dt = Math.min((now - previous) * 0.001, 0.05);
    previous = now;
    if (!reducedMotion) time += dt;
    if (rotating && !dialog.open) {
      orbitPhase += dt * 0.35;
      targetY = orbitCenter + Math.sin(orbitPhase) * 0.25;
    }
    const smoothing = reducedMotion ? 1 : 1 - Math.exp(-dt * 9);
    graph.rotation.x += (targetX - graph.rotation.x) * smoothing;
    graph.rotation.y += (targetY - graph.rotation.y) * smoothing;
    camera.position.z += (targetZoom - camera.position.z) * smoothing;
    for (let i = 0; i < signalPaths.length; i++) {
      const signal = signalPaths[i];
      const t = (time * signal.speed + signal.offset) % 1;
      const a = signal.pair[0],
        b = signal.pair[1];
      pulsePositions[i * 3] = a.x + (b.x - a.x) * t;
      pulsePositions[i * 3 + 1] = a.y + (b.y - a.y) * t;
      pulsePositions[i * 3 + 2] = a.z + (b.z - a.z) * t;
    }
    pulseGeometry.attributes.position.needsUpdate = true;
    graph.updateMatrixWorld(true);
    camera.updateMatrixWorld(true);
    for (let i = 0; i < majorNodes.length; i++) {
      const v = majorNodes[i];
      // Highlight the selected category while its projects are open.
      const selected = activeCategory?.id === v.id;
      v.ring.scale.setScalar((selected ? 1.5 : 1) + 0.17 * Math.sin(time * 2 + i));
      v.ring.material.opacity = selected ? 0.9 : 0.24;
      v.button.classList.toggle('selected', selected);
      world.copy(v.position).applyMatrix4(graph.matrixWorld);
      projection.copy(world).project(camera);
      const x = (projection.x * 0.5 + 0.5) * width,
        y = (-projection.y * 0.5 + 0.5) * height;
      // Put labels slightly away from the center so they don't obscure category nodes.
      const dx = x - width / 2;
      const preferredX = x + (dx < 0 ? -22 : 22);
      const border = v.button.offsetWidth / 2 + 4;
      v.button.style.left = Math.max(border, Math.min(width - border, preferredX)) + 'px';
      v.button.style.top = Math.max(15, Math.min(height - 15, y + 9)) + 'px';
      v.button.style.zIndex = String(Math.max(1, Math.round((world.z + 4) * 10)));
      v.button.style.opacity = String(
        0.66 + 0.34 * Math.max(0, Math.min(1, (world.z + 1.5) / 2.5))
      );
    }
    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

