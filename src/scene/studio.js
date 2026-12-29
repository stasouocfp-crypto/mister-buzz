import * as THREE from 'three';
import { createLedBackdropTexture, createFloorTexture } from './textures.js';
import { createCharacter, animateCharacter, setCharacterState } from './characters.js';

export class QuizStudio {
  constructor(canvas) {
    this.canvas = canvas;
    this.active = false;
    this.disposed = false;
    this.rafId = 0;
    this.lastTime = 0;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#160b36');
    this.scene.fog = new THREE.Fog('#160b36', 14, 28);

    this.camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 60);
    this.camPos = new THREE.Vector3(0, 2.2, 8.8);
    this.camTarget = new THREE.Vector3(0, 1.35, 0);
    this.camGoalPos = this.camPos.clone();
    this.camGoalTarget = this.camTarget.clone();
    this.cameraMode = 'wide';
    this.activePlayerIndex = 0;

    this.playerEntries = [];
    this.audienceMembers = [];
    this.spotlights = [];
    this.audienceExcitement = 0;
    this.hostRig = null;
    this.hostVisible = true;
    this.podiumMode = false;

    this.initRenderer();
    if (!this.active) return;

    this.buildLights();
    this.buildEnvironment();
    this.buildHost();
    this.resize();

    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);

    this.lastTime = performance.now();
    this.loop(this.lastTime);
  }

  initRenderer() {
    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.05;
      this.active = true;
    } catch (err) {
      console.warn('WebGL unavailable, using 2D fallback stage:', err);
      this.active = false;
    }
  }

  buildLights() {
    // Soft warm hemisphere & ambient fill so skin stays cute & never harsh/dark
    const hemi = new THREE.HemisphereLight('#ffeef7', '#2f1a63', 1.15);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight('#fff5eb', 1.25);
    key.position.set(2.5, 6.2, 6.5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 22;
    key.shadow.camera.left = -8;
    key.shadow.camera.right = 8;
    key.shadow.camera.top = 6;
    key.shadow.camera.bottom = -4;
    this.scene.add(key);

    // Subtle colored studio rim lights
    const rimLeft = new THREE.PointLight('#2ee8ff', 16, 16);
    rimLeft.position.set(-5.8, 3.6, -1.8);
    this.scene.add(rimLeft);

    const rimRight = new THREE.PointLight('#ff4ec2', 16, 16);
    rimRight.position.set(5.8, 3.6, -1.8);
    this.scene.add(rimRight);

    // Gentle front face fill that follows camera gently
    this.faceFill = new THREE.PointLight('#fff0e2', 5.2, 12);
    this.faceFill.position.set(0, 2.2, 4.5);
    this.scene.add(this.faceFill);
  }

  buildEnvironment() {
    // Glossy circular stage floor
    const floorTex = createFloorTexture();
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(10.5, 64),
      new THREE.MeshStandardMaterial({
        map: floorTex,
        roughness: 0.22,
        metalness: 0.35
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Stage raised circular platform
    const stage = new THREE.Mesh(
      new THREE.CylinderGeometry(5.8, 6.1, 0.22, 48),
      new THREE.MeshStandardMaterial({
        color: '#23134a',
        roughness: 0.25,
        metalness: 0.45
      })
    );
    stage.position.set(0, -0.11, -0.4);
    stage.receiveShadow = true;
    this.scene.add(stage);

    // Glowing neon rim around stage
    const stageRim = new THREE.Mesh(
      new THREE.TorusGeometry(5.82, 0.055, 10, 64),
      new THREE.MeshBasicMaterial({ color: '#38ecff' })
    );
    stageRim.rotation.x = Math.PI / 2;
    stageRim.position.set(0, 0.02, -0.4);
    this.scene.add(stageRim);

    const innerRim = new THREE.Mesh(
      new THREE.TorusGeometry(4.45, 0.032, 8, 64),
      new THREE.MeshBasicMaterial({ color: '#ff52c2' })
    );
    innerRim.rotation.x = Math.PI / 2;
    innerRim.position.set(0, 0.015, -0.4);
    this.scene.add(innerRim);

    // Curved panoramic LED wall behind audience
    this.led = createLedBackdropTexture();
    const ledWall = new THREE.Mesh(
      new THREE.CylinderGeometry(11.6, 11.6, 6.8, 48, 1, true, Math.PI * 0.58, Math.PI * 0.84),
      new THREE.MeshBasicMaterial({ map: this.led.texture, side: THREE.BackSide })
    );
    ledWall.position.set(0, 3.3, 0.2);
    this.scene.add(ledWall);

    // Multi-tier bleachers & cute silhouette audience (matching reference!)
    const bleacherColors = ['#4d228f', '#5c2aa6', '#6b34ba'];
    const audMat = new THREE.MeshStandardMaterial({ color: '#352e5c', roughness: 0.72, metalness: 0.08 });
    const headGeo = new THREE.SphereGeometry(0.18, 10, 8);
    const bodyGeo = new THREE.CapsuleGeometry(0.16, 0.26, 6, 10);

    for (let tier = 0; tier < 3; tier++) {
      const r = 6.9 + tier * 1.15;
      const y = 0.55 + tier * 0.78;
      const arc = new THREE.Mesh(
        new THREE.CylinderGeometry(r + 0.5, r + 0.5, 0.36, 42, 1, true, Math.PI * 0.62, Math.PI * 0.76),
        new THREE.MeshStandardMaterial({ color: bleacherColors[tier], roughness: 0.6, side: THREE.DoubleSide })
      );
      arc.position.set(0, y, 0.2);
      this.scene.add(arc);

      const count = 11 + tier * 3;
      for (let i = 0; i < count; i++) {
        const t = i / (count - 1);
        const angle = Math.PI * 0.66 + t * Math.PI * 0.68;
        const ax = Math.cos(angle) * r;
        const az = -Math.sin(angle) * r + 0.2;

        const member = new THREE.Group();
        const body = new THREE.Mesh(bodyGeo, audMat);
        body.position.y = 0.3;
        member.add(body);
        const head = new THREE.Mesh(headGeo, audMat);
        head.position.y = 0.66;
        member.add(head);
        member.position.set(ax, y + 0.05, az);
        member.userData = { baseY: y + 0.05, phase: Math.random() * Math.PI * 2 };
        this.scene.add(member);
        this.audienceMembers.push(member);
      }
    }

    // Soft sweeping volumetric-style spotlight cones
    const coneMatCyan = new THREE.MeshBasicMaterial({
      color: '#2ee8ff', transparent: true, opacity: 0.06, depthWrite: false, side: THREE.DoubleSide
    });
    const coneMatPink = new THREE.MeshBasicMaterial({
      color: '#ff52c2', transparent: true, opacity: 0.06, depthWrite: false, side: THREE.DoubleSide
    });
    [-4.8, -1.8, 1.8, 4.8].forEach((sx, i) => {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(1.5, 7.5, 20, 1, true),
        i % 2 === 0 ? coneMatCyan : coneMatPink
      );
      cone.position.set(sx, 5.2, -1.5);
      cone.userData = { baseX: sx, phase: i * 1.4 };
      this.scene.add(cone);
      this.spotlights.push(cone);
    });
  }

  buildHost() {
    this.hostRig = createCharacter('host');
    this.hostRig.root.position.set(-2.35, 0, 2.35);
    this.hostRig.root.rotation.y = 0.38;
    setCharacterState(this.hostRig, 'hostTalk');
    this.scene.add(this.hostRig.root);
  }

  setPlayers(players) {
    // Clear existing player stands
    for (const entry of this.playerEntries) {
      this.scene.remove(entry.group);
    }
    this.playerEntries = [];

    const count = players.length;
    const spread = count === 2 ? 2.6 : count === 3 ? 4.1 : count === 4 ? 5.2 : count === 5 ? 6.0 : 6.7;

    players.forEach((p, idx) => {
      const t = count === 1 ? 0.5 : idx / (count - 1);
      const x = (t - 0.5) * spread;
      const z = -Math.abs(t - 0.5) * 1.0 - 0.65;
      const rotY = -x * 0.09;

      const group = new THREE.Group();
      group.position.set(x, 0, z);
      group.rotation.y = rotY;

      // Glowing player stand/podium!
      const standBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.46, 0.54, 0.92, 24),
        new THREE.MeshStandardMaterial({
          color: '#251a54',
          roughness: 0.35,
          metalness: 0.35
        })
      );
      standBase.position.set(0, 0.46, 0.46);
      standBase.castShadow = true;
      standBase.receiveShadow = true;
      group.add(standBase);

      const standTopMat = new THREE.MeshStandardMaterial({
        color: p.color,
        emissive: p.color,
        emissiveIntensity: 0.45,
        roughness: 0.25
      });
      const standTop = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.48, 0.07, 24), standTopMat);
      standTop.position.set(0, 0.93, 0.46);
      group.add(standTop);

      // Front glowing status panel
      const panelMat = new THREE.MeshStandardMaterial({
        color: p.color,
        emissive: p.color,
        emissiveIntensity: 0.35,
        roughness: 0.3
      });
      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.52, 0.06), panelMat);
      panel.position.set(0, 0.50, 0.94);
      group.add(panel);

      // Big cute buzz button on stand top
      const buzzBtn = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.12, 0.05, 16),
        new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: p.color, emissiveIntensity: 0.6 })
      );
      buzzBtn.position.set(0, 0.985, 0.56);
      group.add(buzzBtn);

      // Character standing RIGHT behind the stand in the same 3D space!
      const rig = createCharacter(p.characterId);
      rig.root.position.set(0, 0, -0.05);
      rig.root.rotation.y = 0;
      group.add(rig.root);

      this.scene.add(group);
      this.playerEntries.push({
        id: p.id,
        color: p.color,
        group,
        rig,
        standTopMat,
        panelMat,
        baseX: x,
        baseZ: z,
        baseY: 0,
        targetY: 0
      });
    });

    this.setCameraMode(this.cameraMode, this.activePlayerIndex);
  }

  setRoundBanner(title, subtitle = '') {
    if (this.led) this.led.setBanner(title, subtitle);
  }

  setHostVisible(visible, mode = 'hostTalk') {
    this.hostVisible = visible;
    if (this.hostRig) {
      this.hostRig.root.visible = visible;
      if (visible) setCharacterState(this.hostRig, mode);
    }
  }

  setPlayerMood(index, mood) {
    const entry = this.playerEntries[index];
    if (entry) setCharacterState(entry.rig, mood);
  }

  setAllMood(mood) {
    for (const entry of this.playerEntries) {
      setCharacterState(entry.rig, mood);
    }
  }

  setStandStatus(index, status) {
    const entry = this.playerEntries[index];
    if (!entry) return;
    let color = entry.color;
    let intensity = 0.45;
    if (status === 'active') { color = '#ffe066'; intensity = 0.72; }
    else if (status === 'correct') { color = '#2ef27b'; intensity = 0.95; }
    else if (status === 'wrong') { color = '#ff4b66'; intensity = 0.95; }
    else if (status === 'dim') { color = '#4c3e73'; intensity = 0.14; }
    entry.standTopMat.color.set(color);
    entry.standTopMat.emissive.set(color);
    entry.standTopMat.emissiveIntensity = intensity;
    entry.panelMat.color.set(color);
    entry.panelMat.emissive.set(color);
    entry.panelMat.emissiveIntensity = intensity * 0.85;
  }

  resetStands(activeIndex = -1) {
    this.playerEntries.forEach((_, idx) => {
      if (activeIndex === -1) this.setStandStatus(idx, 'normal');
      else this.setStandStatus(idx, idx === activeIndex ? 'active' : 'dim');
    });
  }

  triggerApplause(level = 1.0) {
    this.audienceExcitement = Math.max(this.audienceExcitement, level);
  }

  setPodiumRanking(orderedIndices) {
    this.podiumMode = true;
    const heights = [0.72, 0.40, 0.18, 0, 0, 0];
    orderedIndices.forEach((playerIdx, rank) => {
      const entry = this.playerEntries[playerIdx];
      if (!entry) return;
      entry.targetY = heights[rank] ?? 0;
      setCharacterState(entry.rig, rank === 0 ? 'celebrate' : 'idle');
      this.setStandStatus(playerIdx, rank === 0 ? 'active' : 'normal');
    });
  }

  clearPodium() {
    this.podiumMode = false;
    this.playerEntries.forEach(entry => { entry.targetY = 0; });
  }

  setCameraMode(mode, playerIndex = 0) {
    this.cameraMode = mode;
    this.activePlayerIndex = playerIndex;
    const isPortrait = this.isPortrait();

    if (mode === 'hostIntro' && this.hostRig) {
      this.setHostVisible(true, 'hostTalk');
      this.hostRig.root.position.set(0, 0, 1.9);
      this.hostRig.root.rotation.y = 0;
      this.camGoalPos.set(0, isPortrait ? 1.88 : 1.78, isPortrait ? 6.2 : 5.35);
      this.camGoalTarget.set(0, isPortrait ? 1.38 : 1.35, 1.7);
      this.triggerApplause(0.95);
    } else if (mode === 'question') {
      // Hide host completely during question so attention goes 100% to active player!
      this.setHostVisible(false);
      const entry = this.playerEntries[playerIndex];
      if (entry) {
        const px = entry.baseX;
        const pz = entry.baseZ;
        // Eye-level close-up without distorting proportions or hiding behind HUD
        this.camGoalPos.set(px * 0.92, isPortrait ? 1.56 : 1.50, pz + (isPortrait ? 3.85 : 3.25));
        this.camGoalTarget.set(px, isPortrait ? 1.38 : 1.28, pz);
      }
      this.resetStands(playerIndex);
    } else if (mode === 'reveal') {
      this.setHostVisible(true, 'hostTalk');
      if (this.hostRig) {
        this.hostRig.root.position.set(isPortrait ? -1.45 : -2.35, 0, isPortrait ? 1.8 : 2.05);
        this.hostRig.root.rotation.y = isPortrait ? 0.34 : 0.42;
      }
      this.camGoalPos.set(0, isPortrait ? 2.25 : 1.88, isPortrait ? 11.4 : 8.1);
      this.camGoalTarget.set(0, isPortrait ? 1.22 : 1.15, -0.2);
      this.triggerApplause(0.8);
    } else if (mode === 'podium') {
      this.setHostVisible(true, 'celebrate');
      if (this.hostRig) {
        this.hostRig.root.position.set(isPortrait ? -1.55 : -2.6, 0, 2.0);
        this.hostRig.root.rotation.y = 0.42;
      }
      this.camGoalPos.set(0, isPortrait ? 2.3 : 1.95, isPortrait ? 11.2 : 7.8);
      this.camGoalTarget.set(0, 1.42, -0.45);
      this.triggerApplause(1.2);
    } else {
      // wide / lobby
      this.setHostVisible(true, 'hostTalk');
      if (this.hostRig) {
        this.hostRig.root.position.set(isPortrait ? -1.45 : -2.35, 0, 2.05);
        this.hostRig.root.rotation.y = 0.38;
      }
      this.camGoalPos.set(0, isPortrait ? 2.35 : 1.92, isPortrait ? 11.2 : 8.1);
      this.camGoalTarget.set(0, 1.2, -0.35);
    }
  }

  isPortrait() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    return h > w * 1.02;
  }

  resize() {
    if (!this.active) return;
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.camera.aspect = Math.max(0.45, w / Math.max(1, h));
    this.camera.fov = this.isPortrait() ? 48 : 38;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.setCameraMode(this.cameraMode, this.activePlayerIndex);
  }

  loop(now) {
    if (this.disposed || !this.active) return;
    this.rafId = requestAnimationFrame(t => this.loop(t));

    const dt = Math.min(0.05, (now - this.lastTime) * 0.001);
    this.lastTime = now;
    const time = now * 0.001;

    // Update animated LED backdrop
    if (this.led) this.led.update(time);

    // Smooth TV camera easing
    const camLerp = Math.min(1, dt * 3.8);
    this.camPos.lerp(this.camGoalPos, camLerp);
    this.camTarget.lerp(this.camGoalTarget, camLerp);
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camTarget);
    this.faceFill.position.lerp(new THREE.Vector3(this.camPos.x * 0.5, 2.0, this.camPos.z - 1.2), camLerp);

    // Animate spotlights gently
    for (const cone of this.spotlights) {
      cone.rotation.z = Math.sin(time * 0.45 + cone.userData.phase) * 0.24;
      cone.rotation.x = Math.cos(time * 0.35 + cone.userData.phase) * 0.14;
    }

    // Audience excitement & clapping bounce
    this.audienceExcitement = Math.max(0, this.audienceExcitement - dt * 0.35);
    const bounceAmp = 0.025 + this.audienceExcitement * 0.11;
    const bounceSpeed = 2.6 + this.audienceExcitement * 6.5;
    for (const m of this.audienceMembers) {
      m.position.y = m.userData.baseY + Math.abs(Math.sin(time * bounceSpeed + m.userData.phase)) * bounceAmp;
    }

    // Animate host & players
    if (this.hostRig && this.hostRig.root.visible) {
      animateCharacter(this.hostRig, dt, time);
    }
    for (const entry of this.playerEntries) {
      entry.group.position.y += (entry.targetY - entry.group.position.y) * Math.min(1, dt * 4.5);
      animateCharacter(entry.rig, dt, time);
    }

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this._onResize);
    if (this.renderer) this.renderer.dispose();
  }
}

// Render matching 3D portraits of all 11 characters directly from the real clay models!
export function renderCharacterPortraits(characterIds) {
  const portraits = {};
  try {
    const size = 220;
    const offCanvas = document.createElement('canvas');
    offCanvas.width = size;
    offCanvas.height = size;
    const renderer = new THREE.WebGLRenderer({ canvas: offCanvas, antialias: true, alpha: true });
    renderer.setSize(size, size, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
    camera.position.set(0, 1.32, 2.55);
    camera.lookAt(0, 1.15, 0);

    scene.add(new THREE.HemisphereLight('#fff6fc', '#4a2b82', 1.35));
    const key = new THREE.DirectionalLight('#fff5eb', 1.15);
    key.position.set(1.8, 3.0, 3.2);
    scene.add(key);

    for (const id of characterIds) {
      const rig = createCharacter(id);
      rig.root.position.set(0, 0.05, 0);
      rig.root.rotation.y = 0.12;
      scene.add(rig.root);
      renderer.render(scene, camera);
      portraits[id] = offCanvas.toDataURL('image/png');
      scene.remove(rig.root);
    }
    renderer.dispose();
  } catch (err) {
    console.warn('Portrait snapshot fallback:', err);
  }
  return portraits;
}
