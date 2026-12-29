import * as THREE from 'three';
import {
  createFloralDressTexture,
  createPlaidTexture,
  createGlitterJacketTexture,
  createPizzaTexture,
  createSoccerBallTexture,
  createRulerTexture
} from './textures.js';

// Shared textures cache so characters load fast on Android
let texCache = null;
function getTex() {
  if (!texCache) {
    texCache = {
      floral: createFloralDressTexture(),
      plaid: createPlaidTexture(),
      glitter: createGlitterJacketTexture(),
      pizza: createPizzaTexture(),
      soccer: createSoccerBallTexture(),
      ruler: createRulerTexture()
    };
  }
  return texCache;
}

function clayMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.78,
    metalness: opts.metalness ?? 0.02,
    map: opts.map || null,
    emissive: opts.emissive || 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1
  });
}

function metalMat(color, roughness = 0.25, metalness = 0.78) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function buildHead({
  skinColor = '#f1cbb0',
  cheekColor = '#e99890',
  hairColor = '#5a3b2a',
  browColor = null,
  eyeSize = 0.056,
  smileType = 'happy', // happy, ironic, stern, smirk
  lashes = false,
  blushOpacity = 0.55,
  headScale = 1.0,
  glasses = null, // null, 'round', 'cat'
  mustache = null // null, 'brown', 'italian', 'host'
}) {
  const headGroup = new THREE.Group();
  const skin = clayMat(skinColor, { roughness: 0.76 });

  // Slightly soft rounded head
  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.245, 24, 20), skin);
  cranium.scale.set(1.0, 1.03, 0.96);
  cranium.position.y = 0.24;
  cranium.castShadow = true;
  headGroup.add(cranium);

  // Ears
  const earGeo = new THREE.SphereGeometry(0.048, 12, 10);
  [-1, 1].forEach(side => {
    const ear = new THREE.Mesh(earGeo, skin);
    ear.scale.set(0.65, 1.0, 0.85);
    ear.position.set(side * 0.24, 0.22, -0.01);
    headGroup.add(ear);
  });

  // Cute nose
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), skin);
  nose.scale.set(0.95, 0.82, 1.05);
  nose.position.set(0, 0.205, 0.238);
  headGroup.add(nose);

  // Rosy cheeks
  const cheekMat = new THREE.MeshStandardMaterial({
    color: cheekColor,
    roughness: 0.9,
    transparent: true,
    opacity: blushOpacity
  });
  [-1, 1].forEach(side => {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.044, 10, 8), cheekMat);
    cheek.scale.set(1.15, 0.7, 0.35);
    cheek.position.set(side * 0.125, 0.175, 0.20);
    cheek.rotation.y = side * 0.4;
    headGroup.add(cheek);
  });

  // Expressive eyes
  const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.35 });
  const irisMat = new THREE.MeshStandardMaterial({ color: '#2b1d17', roughness: 0.2 });
  const glintMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const eyelidMat = clayMat(skinColor, { roughness: 0.76 });
  const lashMat = clayMat('#1f1614', { roughness: 0.8 });

  const eyes = [];
  [-1, 1].forEach(side => {
    const eyePivot = new THREE.Group();
    eyePivot.position.set(side * 0.088, 0.265, 0.198);

    const white = new THREE.Mesh(new THREE.SphereGeometry(eyeSize, 14, 12), eyeWhiteMat);
    white.scale.set(1.0, 1.08, 0.58);
    eyePivot.add(white);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(eyeSize * 0.56, 12, 10), irisMat);
    iris.scale.set(1.0, 1.05, 0.5);
    iris.position.set(0, -0.002, eyeSize * 0.45);
    eyePivot.add(iris);

    const glint = new THREE.Mesh(new THREE.SphereGeometry(eyeSize * 0.2, 8, 8), glintMat);
    glint.position.set(side * 0.012, eyeSize * 0.22, eyeSize * 0.7);
    eyePivot.add(glint);

    if (lashes) {
      const lash = new THREE.Mesh(new THREE.TorusGeometry(eyeSize * 0.92, 0.0085, 6, 12, Math.PI * 0.85), lashMat);
      lash.position.set(0, 0.006, 0.02);
      lash.rotation.z = Math.PI * 0.075;
      eyePivot.add(lash);
    }

    const lid = new THREE.Mesh(new THREE.SphereGeometry(eyeSize * 1.08, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), eyelidMat);
    lid.scale.set(1.02, 1.05, 0.65);
    lid.rotation.x = -Math.PI * 0.58;
    lid.visible = false;
    eyePivot.add(lid);

    headGroup.add(eyePivot);
    eyes.push({ eyePivot, lid });
  });

  // Eyebrows
  const browMat = clayMat(browColor || hairColor, { roughness: 0.85 });
  const brows = [];
  [-1, 1].forEach(side => {
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.056, 4, 8), browMat);
    brow.position.set(side * 0.09, 0.345, 0.20);
    brow.rotation.z = Math.PI / 2 + (smileType === 'stern' ? side * 0.24 : side * -0.05);
    headGroup.add(brow);
    brows.push(brow);
  });

  // Mouth
  const mouthGroup = new THREE.Group();
  mouthGroup.position.set(0, 0.135, 0.218);
  const mouthMat = clayMat('#8c3939', { roughness: 0.7 });
  if (smileType === 'stern') {
    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.0105, 6, 14, Math.PI * 0.78), mouthMat);
    smile.rotation.z = Math.PI * 0.11;
    smile.position.y = -0.02;
    mouthGroup.add(smile);
  } else if (smileType === 'ironic') {
    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.011, 6, 16, Math.PI * 0.75), mouthMat);
    smile.rotation.z = Math.PI * 1.18;
    smile.rotation.y = 0.15;
    smile.position.set(0.01, 0.012, 0);
    mouthGroup.add(smile);
  } else {
    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.054, 0.0115, 6, 16, Math.PI * 0.85), mouthMat);
    smile.rotation.z = Math.PI * 1.075;
    smile.position.y = 0.016;
    mouthGroup.add(smile);
  }
  headGroup.add(mouthGroup);

  // Glasses
  if (glasses === 'round' || glasses === 'cat') {
    const frameMat = metalMat(glasses === 'round' ? '#4a4e57' : '#262930', 0.35, 0.65);
    const lensMat = new THREE.MeshStandardMaterial({
      color: '#d8f1ff',
      transparent: true,
      opacity: 0.22,
      roughness: 0.15
    });
    [-1, 1].forEach(side => {
      const r = glasses === 'round' ? 0.064 : 0.060;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.008, 8, 20), frameMat);
      rim.position.set(side * 0.088, 0.262, 0.236);
      if (glasses === 'cat') rim.scale.set(1.15, 0.82, 1);
      headGroup.add(rim);

      const lens = new THREE.Mesh(new THREE.CircleGeometry(r * 0.94, 16), lensMat);
      lens.position.set(side * 0.088, 0.262, 0.235);
      if (glasses === 'cat') lens.scale.set(1.15, 0.82, 1);
      headGroup.add(lens);
    });
    const bridge = new THREE.Mesh(new THREE.CapsuleGeometry(0.006, 0.042, 4, 6), frameMat);
    bridge.rotation.z = Math.PI / 2;
    bridge.position.set(0, 0.264, 0.238);
    headGroup.add(bridge);
  }

  // Mustache
  if (mustache) {
    const mColor = mustache === 'italian' ? '#241b18' : mustache === 'host' ? '#2b1e1b' : '#5e3c24';
    const mMat = clayMat(mColor, { roughness: 0.86 });
    [-1, 1].forEach(side => {
      const part = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, mustache === 'italian' ? 0.075 : 0.056, 6, 10), mMat);
      part.position.set(side * (mustache === 'italian' ? 0.05 : 0.042), 0.168, 0.234);
      part.rotation.z = side * (mustache === 'italian' ? 1.18 : 1.32);
      part.rotation.y = side * -0.25;
      headGroup.add(part);
      if (mustache === 'italian') {
        const curl = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 8), mMat);
        curl.position.set(side * 0.095, 0.178, 0.215);
        headGroup.add(curl);
      }
    });
  }

  headGroup.scale.setScalar(headScale);
  return { headGroup, eyes, brows, mouthGroup };
}

function buildArm(side, sleeveColor, skinColor, opts = {}) {
  const shoulder = new THREE.Group();
  shoulder.position.set(side * (opts.shoulderX ?? 0.255), opts.shoulderY ?? 0.84, 0);

  const upperLen = opts.upperLen ?? 0.24;
  const foreLen = opts.foreLen ?? 0.22;
  const armRad = opts.radius ?? 0.064;

  const upperMesh = new THREE.Mesh(
    new THREE.CapsuleGeometry(armRad, upperLen - armRad, 6, 12),
    clayMat(sleeveColor, { map: opts.sleeveMap })
  );
  upperMesh.position.y = -upperLen * 0.48;
  upperMesh.castShadow = true;
  shoulder.add(upperMesh);

  const elbow = new THREE.Group();
  elbow.position.set(0, -upperLen, 0);
  shoulder.add(elbow);

  const foreMat = opts.shortSleeve ? clayMat(skinColor) : clayMat(sleeveColor, { map: opts.sleeveMap });
  const foreMesh = new THREE.Mesh(
    new THREE.CapsuleGeometry(armRad * 0.88, foreLen - armRad * 0.8, 6, 12),
    foreMat
  );
  foreMesh.position.y = -foreLen * 0.48;
  foreMesh.castShadow = true;
  elbow.add(foreMesh);

  const hand = new THREE.Group();
  hand.position.set(0, -foreLen, 0);
  const handMesh = new THREE.Mesh(new THREE.SphereGeometry(armRad * 0.94, 12, 10), clayMat(skinColor));
  handMesh.scale.set(0.95, 1.05, 0.92);
  hand.add(handMesh);
  elbow.add(hand);

  return { shoulder, elbow, hand };
}

function buildBaseBody({
  torsoColor = '#4a90e2',
  torsoMap = null,
  pantsColor = '#343a4d',
  shoeColor = '#f4f4f6',
  skinColor = '#f1cbb0',
  heightScale = 1.0,
  widthScale = 1.0,
  torsoHeight = 0.50,
  skirt = false,
  skirtColor = null,
  sleeveColor = null,
  sleeveMap = null,
  shortSleeve = false,
  armRadius = 0.064,
  upperLen = 0.24,
  foreLen = 0.22,
  headOpts = {}
}) {
  const root = new THREE.Group();
  const hips = new THREE.Group();
  hips.position.y = 0.42;
  root.add(hips);

  // Legs
  const legMat = clayMat(pantsColor);
  const shoeMat = clayMat(shoeColor, { roughness: 0.65 });
  [-1, 1].forEach(side => {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.072 * widthScale, 0.26, 6, 12), legMat);
    leg.position.set(side * 0.105 * widthScale, -0.18, 0);
    leg.castShadow = true;
    hips.add(leg);

    const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 10), shoeMat);
    shoe.scale.set(0.88, 0.58, 1.38);
    shoe.position.set(side * 0.105 * widthScale, -0.37, 0.045);
    shoe.castShadow = true;
    hips.add(shoe);
  });

  // Torso group
  const torsoGroup = new THREE.Group();
  hips.add(torsoGroup);

  const torso = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.215 * widthScale, Math.max(0.14, torsoHeight - 0.18), 8, 18),
    clayMat(torsoColor, { map: torsoMap })
  );
  torso.position.y = torsoHeight * 0.56;
  torso.castShadow = true;
  torsoGroup.add(torso);

  if (skirt) {
    const skirtMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.205 * widthScale, 0.29 * widthScale, 0.32, 20),
      clayMat(skirtColor || torsoColor)
    );
    skirtMesh.position.y = 0.05;
    skirtMesh.castShadow = true;
    torsoGroup.add(skirtMesh);
  }

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.085, 0.12, 12), clayMat(skinColor));
  neck.position.y = torsoHeight + 0.08;
  torsoGroup.add(neck);

  // Head
  const headData = buildHead({ skinColor, ...headOpts });
  headData.headGroup.position.y = torsoHeight + 0.08;
  torsoGroup.add(headData.headGroup);

  // Arms — natural low resting position!
  const sColor = sleeveColor || torsoColor;
  const shoulderX = 0.24 * widthScale;
  const shoulderY = torsoHeight - 0.03;

  const leftArm = buildArm(-1, sColor, skinColor, {
    shoulderX, shoulderY, radius: armRadius, upperLen, foreLen, shortSleeve, sleeveMap
  });
  const rightArm = buildArm(1, sColor, skinColor, {
    shoulderX, shoulderY, radius: armRadius, upperLen, foreLen, shortSleeve, sleeveMap
  });

  // Default relaxed low arm pose (slightly angled outward, gentle elbow bend forward)
  leftArm.shoulder.rotation.set(-0.08, 0, -0.14);
  leftArm.elbow.rotation.set(-0.34, 0, 0);
  rightArm.shoulder.rotation.set(-0.08, 0, 0.14);
  rightArm.elbow.rotation.set(-0.34, 0, 0);

  torsoGroup.add(leftArm.shoulder);
  torsoGroup.add(rightArm.shoulder);

  root.scale.set(1, heightScale, 1);

  return {
    root,
    hips,
    torsoGroup,
    headGroup: headData.headGroup,
    eyes: headData.eyes,
    brows: headData.brows,
    leftArm,
    rightArm,
    baseRest: {
      leftShoulder: { x: -0.08, y: 0, z: -0.14 },
      leftElbow: { x: -0.34, y: 0, z: 0 },
      rightShoulder: { x: -0.08, y: 0, z: 0.14 },
      rightElbow: { x: -0.34, y: 0, z: 0 }
    },
    blinkTimer: 1.5 + Math.random() * 2.5,
    phase: Math.random() * Math.PI * 2,
    state: 'idle',
    stateTimer: 0
  };
}

function addHairCap(headGroup, color, y = 0.30, r = 0.256) {
  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(r, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.56),
    clayMat(color, { roughness: 0.85 })
  );
  cap.position.y = y;
  cap.rotation.x = -0.22;
  cap.castShadow = true;
  headGroup.add(cap);
  return cap;
}

export function createCharacter(id) {
  const tex = getTex();
  let rig;

  switch (id) {
    case 'detective': {
      rig = buildBaseBody({
        torsoColor: '#d9bc92',
        pantsColor: '#4c4138',
        shoeColor: '#3a2c22',
        headOpts: { hairColor: '#5c3c24', mustache: 'brown', smileType: 'happy' }
      });
      const head = rig.headGroup;
      // Trench coat skirt flare & belt
      const flare = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.27, 0.34, 18), clayMat('#d9bc92'));
      flare.position.y = 0.06;
      rig.torsoGroup.add(flare);
      const belt = new THREE.Mesh(new THREE.TorusGeometry(0.212, 0.022, 8, 22), clayMat('#a8875a'));
      belt.rotation.x = Math.PI / 2;
      belt.position.y = 0.20;
      rig.torsoGroup.add(belt);
      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.03), metalMat('#e8c15d'));
      buckle.position.set(0, 0.20, 0.215);
      rig.torsoGroup.add(buckle);
      // Shirt + Tie
      const tie = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.17, 6), clayMat('#523a29'));
      tie.rotation.z = Math.PI;
      tie.position.set(0, 0.36, 0.205);
      rig.torsoGroup.add(tie);
      // Buttons
      [-0.06, 0.06].forEach(bx => {
        [0.14, 0.28, 0.37].forEach(by => {
          const b = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), clayMat('#665441'));
          b.position.set(bx, by, 0.215);
          rig.torsoGroup.add(b);
        });
      });
      // Fedora hat
      const hatMat = clayMat('#7c5234', { roughness: 0.88 });
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.026, 22), hatMat);
      brim.position.set(0, 0.42, 0);
      brim.rotation.x = -0.05;
      head.add(brim);
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.16, 20), hatMat);
      crown.position.set(0, 0.50, -0.01);
      head.add(crown);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.208, 0.214, 0.04, 20), clayMat('#472e1d'));
      band.position.set(0, 0.445, -0.01);
      head.add(band);
      // Magnifying glass in right hand
      const mag = new THREE.Group();
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.14, 8), clayMat('#5e3b20'));
      handle.position.y = 0.07;
      mag.add(handle);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.012, 8, 18), metalMat('#4e5964'));
      rim.position.y = 0.19;
      mag.add(rim);
      const glass = new THREE.Mesh(
        new THREE.CircleGeometry(0.068, 16),
        new THREE.MeshStandardMaterial({ color: '#c4efff', transparent: true, opacity: 0.48, roughness: 0.1 })
      );
      glass.position.y = 0.19;
      mag.add(glass);
      mag.rotation.set(0.3, 0, -0.25);
      rig.rightArm.hand.add(mag);
      // Notebook in left hand
      const book = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.025), clayMat('#4a3426'));
      book.position.set(0.02, -0.02, 0.05);
      book.rotation.set(-0.6, 0.2, 0);
      rig.leftArm.hand.add(book);
      // Natural detective pose
      rig.baseRest.rightShoulder = { x: -0.52, y: 0, z: 0.16 };
      rig.baseRest.rightElbow = { x: -0.82, y: 0, z: -0.1 };
      rig.baseRest.leftShoulder = { x: -0.35, y: 0, z: -0.12 };
      rig.baseRest.leftElbow = { x: -0.68, y: 0, z: 0.1 };
      break;
    }

    case 'chef': {
      rig = buildBaseBody({
        torsoColor: '#f5f5f5',
        pantsColor: '#565961',
        shoeColor: '#2c2f36',
        widthScale: 1.12,
        headOpts: { hairColor: '#241b18', mustache: 'italian', smileType: 'happy' }
      });
      // Red neckerchief
      const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.036, 8, 18), clayMat('#e03e36'));
      scarf.rotation.x = Math.PI / 2;
      scarf.position.y = 0.50;
      rig.torsoGroup.add(scarf);
      const knot = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.11, 8), clayMat('#e03e36'));
      knot.rotation.z = Math.PI;
      knot.position.set(0, 0.43, 0.165);
      rig.torsoGroup.add(knot);
      // Double-breasted buttons
      [-0.06, 0.06].forEach(bx => {
        [0.18, 0.30, 0.40].forEach(by => {
          const btn = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), clayMat('#9aa0a8'));
          btn.position.set(bx, by, 0.22);
          rig.torsoGroup.add(btn);
        });
      });
      // Puffy chef toque hat
      const hatBase = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.225, 0.14, 18), clayMat('#fafafa'));
      hatBase.position.y = 0.46;
      rig.headGroup.add(hatBase);
      [[0, 0.58, 0, 0.17], [-0.11, 0.56, 0.04, 0.12], [0.11, 0.56, 0.04, 0.12], [0, 0.56, -0.09, 0.12]].forEach(([x, y, z, r]) => {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), clayMat('#ffffff'));
        puff.position.set(x, y, z);
        rig.headGroup.add(puff);
      });
      // Pizza tray in right hand
      const pizzaGrp = new THREE.Group();
      const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.016, 20), metalMat('#9da6b0'));
      pizzaGrp.add(tray);
      const pizza = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.022, 20), clayMat('#ffffff', { map: tex.pizza }));
      pizza.position.y = 0.016;
      pizzaGrp.add(pizza);
      pizzaGrp.position.set(-0.08, -0.01, 0.14);
      pizzaGrp.rotation.x = 0.12;
      rig.rightArm.hand.add(pizzaGrp);
      rig.baseRest.rightShoulder = { x: -0.52, y: 0.18, z: 0.12 };
      rig.baseRest.rightElbow = { x: -0.95, y: 0, z: -0.15 };
      break;
    }

    case 'grandma': {
      rig = buildBaseBody({
        torsoColor: '#f0b8d0',
        torsoMap: tex.floral,
        sleeveColor: '#e59fc0',
        skirt: true,
        skirtColor: '#cf9cc0',
        pantsColor: '#e7c1a5',
        shoeColor: '#6b4754',
        heightScale: 0.94,
        headOpts: {
          hairColor: '#e4e6eb',
          browColor: '#c9ccd4',
          glasses: 'round',
          smileType: 'happy',
          lashes: true
        }
      });
      // Cute pink knit cardigan sides
      [-1, 1].forEach(side => {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.42, 0.24), clayMat('#e8a3c4'));
        panel.position.set(side * 0.145, 0.28, 0.08);
        rig.torsoGroup.add(panel);
      });
      // White/gray hair cap + bun
      addHairCap(rig.headGroup, '#e7eaef', 0.295, 0.258);
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 14), clayMat('#e7eaef'));
      bun.position.set(0, 0.50, -0.08);
      rig.headGroup.add(bun);
      // Pearls necklace
      for (let i = -3; i <= 3; i++) {
        const ang = i * 0.22;
        const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.017, 8, 8), clayMat('#fffaf0', { roughness: 0.25 }));
        pearl.position.set(Math.sin(ang) * 0.13, 0.46 - Math.cos(ang) * 0.02, Math.cos(ang) * 0.145);
        rig.torsoGroup.add(pearl);
      }
      // Cute handbag hanging from left hand
      const bag = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.13, 0.06), clayMat('#9e4e6e'));
      body.position.y = -0.10;
      bag.add(body);
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.009, 6, 12, Math.PI), clayMat('#6b2d47'));
      handle.position.y = -0.035;
      bag.add(handle);
      rig.leftArm.hand.add(bag);
      rig.baseRest.leftShoulder = { x: -0.20, y: 0, z: -0.14 };
      rig.baseRest.leftElbow = { x: -0.55, y: 0, z: 0 };
      rig.baseRest.rightShoulder = { x: -0.16, y: 0, z: 0.12 };
      rig.baseRest.rightElbow = { x: -0.45, y: 0, z: 0 };
      break;
    }

    case 'footballer': {
      rig = buildBaseBody({
        torsoColor: '#1f8cff',
        pantsColor: '#f4f6fa',
        shoeColor: '#1f232b',
        shortSleeve: true,
        headOpts: { hairColor: '#3b261b', smileType: 'happy' }
      });
      // Jersey stripes
      [-0.08, 0, 0.08].forEach(sx => {
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.42, 0.43), clayMat('#ffffff'));
        stripe.position.set(sx, 0.28, 0);
        rig.torsoGroup.add(stripe);
      });
      // Sporty hair
      addHairCap(rig.headGroup, '#3b261b', 0.30, 0.255);
      const quiff = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), clayMat('#3b261b'));
      quiff.scale.set(1.5, 0.7, 1.1);
      quiff.position.set(0, 0.48, 0.10);
      rig.headGroup.add(quiff);
      // Soccer ball held gently under left arm/hand
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 14), clayMat('#ffffff', { map: tex.soccer, roughness: 0.55 }));
      ball.position.set(0.04, -0.02, 0.09);
      rig.leftArm.hand.add(ball);
      rig.baseRest.leftShoulder = { x: -0.28, y: 0, z: -0.14 };
      rig.baseRest.leftElbow = { x: -0.70, y: 0, z: 0.15 };
      break;
    }

    case 'tourist': {
      rig = buildBaseBody({
        torsoColor: '#2bc4c9',
        pantsColor: '#e8c488',
        shoeColor: '#ff7066',
        shortSleeve: true,
        headOpts: { hairColor: '#6e4527', smileType: 'happy', lashes: true }
      });
      addHairCap(rig.headGroup, '#6e4527', 0.295, 0.255);
      // Wide sun hat with pink ribbon
      const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.38, 0.024, 22), clayMat('#f2d08f'));
      hatBrim.position.set(0, 0.43, -0.01);
      hatBrim.rotation.x = -0.10;
      rig.headGroup.add(hatBrim);
      const hatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 0.13, 18), clayMat('#f2d08f'));
      hatTop.position.set(0, 0.49, -0.02);
      rig.headGroup.add(hatTop);
      const ribbon = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.21, 0.036, 18), clayMat('#ff5c9e'));
      ribbon.position.set(0, 0.445, -0.02);
      rig.headGroup.add(ribbon);
      // Camera on strap / chest
      const cam = new THREE.Group();
      cam.add(new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.085, 0.065), clayMat('#2c303a')));
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.045, 14), metalMat('#94a3b8'));
      lens.rotation.x = Math.PI / 2;
      lens.position.z = 0.045;
      cam.add(lens);
      cam.position.set(0, 0.25, 0.23);
      rig.torsoGroup.add(cam);
      break;
    }

    case 'astronaut': {
      rig = buildBaseBody({
        torsoColor: '#eef3f9',
        pantsColor: '#dde5ef',
        shoeColor: '#3a4a63',
        headOpts: { hairColor: '#5c3b28', smileType: 'happy', lashes: true }
      });
      // Cyan & orange NASA-like trim
      const chestBox = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.13, 0.045), clayMat('#cbd5e1'));
      chestBox.position.set(0, 0.30, 0.205);
      rig.torsoGroup.add(chestBox);
      [-0.04, 0, 0.04].forEach((bx, i) => {
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), clayMat(['#ff5757', '#26e6d5', '#ffc938'][i]));
        dot.position.set(bx, 0.30, 0.23);
        rig.torsoGroup.add(dot);
      });
      // Helmet collar ring & clear bubble helmet (open face so she stays super cute!)
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.032, 10, 22), clayMat('#ff8243'));
      collar.rotation.x = Math.PI / 2;
      collar.position.y = 0.50;
      rig.torsoGroup.add(collar);
      addHairCap(rig.headGroup, '#5c3b28', 0.295, 0.25);
      const helmetBack = new THREE.Mesh(
        new THREE.SphereGeometry(0.325, 22, 18, Math.PI * 0.15, Math.PI * 1.7, 0, Math.PI * 0.9),
        new THREE.MeshStandardMaterial({ color: '#c8ecff', transparent: true, opacity: 0.28, roughness: 0.12 })
      );
      helmetBack.rotation.y = Math.PI * 0.5;
      helmetBack.position.y = 0.25;
      rig.headGroup.add(helmetBack);
      break;
    }

    case 'party': {
      rig = buildBaseBody({
        torsoColor: '#ff7043',
        pantsColor: '#2d3b59',
        shoeColor: '#ffffff',
        shortSleeve: true,
        headOpts: { hairColor: '#3a281d', smileType: 'happy' }
      });
      // White t-shirt under open colorful shirt
      const tee = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.40, 0.08), clayMat('#ffffff'));
      tee.position.set(0, 0.28, 0.19);
      rig.torsoGroup.add(tee);
      addHairCap(rig.headGroup, '#3a281d', 0.30, 0.255);
      // Stylish sunglasses resting on head
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 0.06), clayMat('#1a1d24'));
      frame.position.set(0, 0.41, 0.17);
      rig.headGroup.add(frame);
      // Portable speaker in right hand
      const spk = new THREE.Group();
      spk.add(new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.13, 0.10), clayMat('#2a2640')));
      [-0.05, 0.05].forEach(sx => {
        const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.02, 14), clayMat('#26e6d5', { emissive: '#26e6d5', emissiveIntensity: 0.25 }));
        cone.rotation.x = Math.PI / 2;
        cone.position.set(sx, 0, 0.052);
        spk.add(cone);
      });
      spk.position.set(0.02, -0.05, 0.04);
      rig.rightArm.hand.add(spk);
      rig.baseRest.rightShoulder = { x: -0.22, y: 0, z: 0.18 };
      rig.baseRest.rightElbow = { x: -0.60, y: 0, z: 0 };
      break;
    }

    case 'gymbro': {
      rig = buildBaseBody({
        torsoColor: '#36b57e',
        pantsColor: '#2c303a',
        shoeColor: '#ff6e52',
        widthScale: 1.24,
        armRadius: 0.078,
        shortSleeve: true,
        headOpts: { hairColor: '#3a261c', smileType: 'happy' }
      });
      addHairCap(rig.headGroup, '#3a261c', 0.30, 0.255);
      // Sporty headband
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.242, 0.026, 8, 22), clayMat('#ff5c5c'));
      band.rotation.x = Math.PI / 2 - 0.1;
      band.position.y = 0.39;
      rig.headGroup.add(band);
      // Dumbbell in right hand
      const db = new THREE.Group();
      db.add(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.18, 8), metalMat('#94a3b8')));
      [-0.085, 0.085].forEach(dy => {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.045, 14), clayMat('#2b2f38'));
        w.position.y = dy;
        db.add(w);
      });
      db.rotation.z = Math.PI / 2;
      rig.rightArm.hand.add(db);
      rig.baseRest.rightShoulder = { x: -0.25, y: 0, z: 0.18 };
      rig.baseRest.rightElbow = { x: -0.78, y: 0, z: 0 };
      break;
    }

    case 'farmer': {
      rig = buildBaseBody({
        torsoColor: '#d94848',
        torsoMap: tex.plaid,
        pantsColor: '#3a6ea5',
        shoeColor: '#5e3c24',
        headOpts: { hairColor: '#6b472b', mustache: 'brown', smileType: 'happy' }
      });
      // Denim overalls front bib & straps
      const bib = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.26, 0.08), clayMat('#3a6ea5'));
      bib.position.set(0, 0.22, 0.18);
      rig.torsoGroup.add(bib);
      // Straw hat
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.36, 0.024, 22), clayMat('#e6be6c'));
      brim.position.y = 0.43;
      rig.headGroup.add(brim);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 0.14, 18), clayMat('#e6be6c'));
      top.position.y = 0.50;
      rig.headGroup.add(top);
      const sband = new THREE.Mesh(new THREE.CylinderGeometry(0.206, 0.212, 0.036, 18), clayMat('#b84434'));
      sband.position.y = 0.45;
      rig.headGroup.add(sband);
      // Wheat stalks in left hand
      const wheat = new THREE.Group();
      for (let i = -1; i <= 1; i++) {
        const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.28, 6), clayMat('#d9b650'));
        stalk.rotation.z = i * 0.15;
        stalk.position.set(i * 0.025, 0.10, 0);
        wheat.add(stalk);
      }
      rig.leftArm.hand.add(wheat);
      rig.baseRest.leftShoulder = { x: -0.28, y: 0, z: -0.14 };
      rig.baseRest.leftElbow = { x: -0.58, y: 0, z: 0 };
      break;
    }

    case 'influencer': {
      rig = buildBaseBody({
        torsoColor: '#ffb3c9',
        pantsColor: '#b7a6e8',
        shoeColor: '#ffffff',
        heightScale: 0.98,
        headOpts: { hairColor: '#6d442b', smileType: 'happy', lashes: true }
      });
      // Cute hair + high ponytail with pink scrunchie (matching reference!)
      addHairCap(rig.headGroup, '#6d442b', 0.295, 0.258);
      const scrunchie = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.028, 8, 16), clayMat('#ff6fa8'));
      scrunchie.position.set(0, 0.48, -0.14);
      scrunchie.rotation.x = Math.PI / 2.4;
      rig.headGroup.add(scrunchie);
      const pony = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.18, 6, 12), clayMat('#6d442b'));
      pony.position.set(0, 0.39, -0.24);
      pony.rotation.x = -0.35;
      rig.headGroup.add(pony);
      // Selfie stick with glowing ring light & smartphone!
      const stick = new THREE.Group();
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.40, 8), clayMat('#39404d'));
      pole.position.y = 0.20;
      stick.add(pole);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.088, 0.014, 8, 22),
        clayMat('#ffffff', { emissive: '#fff6d6', emissiveIntensity: 0.65 })
      );
      ring.position.y = 0.43;
      stick.add(ring);
      const phone = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.098, 0.014), clayMat('#1f232c'));
      phone.position.set(0, 0.43, 0.008);
      stick.add(phone);
      stick.rotation.set(0.18, 0, -0.22);
      rig.rightArm.hand.add(stick);
      rig.baseRest.rightShoulder = { x: -0.45, y: 0.08, z: 0.22 };
      rig.baseRest.rightElbow = { x: -0.58, y: 0, z: -0.1 };
      break;
    }

    case 'teacher': {
      rig = buildBaseBody({
        torsoColor: '#2c3d47',
        skirt: true,
        skirtColor: '#26353e',
        pantsColor: '#e8c4a6',
        shoeColor: '#232830',
        heightScale: 1.0,
        headOpts: {
          hairColor: '#75685f',
          browColor: '#4f453e',
          glasses: 'cat',
          smileType: 'stern',
          lashes: true
        }
      });
      // White blouse front + red scarf
      const blouse = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 0.08), clayMat('#e6eff2'));
      blouse.position.set(0, 0.31, 0.19);
      rig.torsoGroup.add(blouse);
      const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.026, 8, 16), clayMat('#d9463e'));
      scarf.rotation.x = Math.PI / 2;
      scarf.position.y = 0.49;
      rig.torsoGroup.add(scarf);
      // Hair bun
      addHairCap(rig.headGroup, '#75685f', 0.295, 0.256);
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 12), clayMat('#75685f'));
      bun.position.set(0, 0.50, -0.07);
      rig.headGroup.add(bun);
      // Wooden ruler in right hand
      const ruler = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.44, 0.014), clayMat('#ffffff', { map: tex.ruler }));
      ruler.position.set(0, 0.20, 0.02);
      ruler.rotation.z = -0.18;
      rig.rightArm.hand.add(ruler);
      rig.baseRest.rightShoulder = { x: -0.42, y: 0, z: 0.18 };
      rig.baseRest.rightElbow = { x: -0.78, y: 0, z: -0.08 };
      break;
    }

    case 'host':
    default: {
      // «Μίστερ Μπαζ»: tall, slim, witty, glitter jacket, oversized bowtie, retro chrome mic, ironic smile!
      rig = buildBaseBody({
        torsoColor: '#1ab6d9',
        torsoMap: tex.glitter,
        pantsColor: '#1a1b2c',
        shoeColor: '#181822',
        heightScale: 1.16,
        widthScale: 0.88,
        torsoHeight: 0.56,
        headOpts: {
          hairColor: '#261a16',
          smileType: 'ironic',
          headScale: 0.94
        }
      });
      // White dress shirt V
      const shirt = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.40, 0.08), clayMat('#f8fafc'));
      shirt.position.set(0, 0.34, 0.175);
      rig.torsoGroup.add(shirt);
      // Oversized flashy magenta/gold bowtie!
      const bowMat = clayMat('#ff3b9a', { roughness: 0.38, emissive: '#ff3b9a', emissiveIntensity: 0.15 });
      [-1, 1].forEach(side => {
        const wing = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.115, 6), bowMat);
        wing.rotation.z = side * Math.PI * 0.5;
        wing.position.set(side * 0.068, 0.50, 0.215);
        rig.torsoGroup.add(wing);
      });
      const bowCenter = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), metalMat('#ffd447'));
      bowCenter.position.set(0, 0.50, 0.22);
      rig.torsoGroup.add(bowCenter);
      // Styled wavy TV-host hair
      addHairCap(rig.headGroup, '#261a16', 0.30, 0.252);
      const wave = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), clayMat('#261a16'));
      wave.scale.set(1.6, 0.72, 1.15);
      wave.position.set(0.03, 0.48, 0.11);
      wave.rotation.z = -0.2;
      rig.headGroup.add(wave);
      // Retro chrome microphone in right hand
      const mic = new THREE.Group();
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, 0.20, 10), metalMat('#2d333d'));
      stick.position.y = 0.08;
      mic.add(stick);
      const headMic = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 12), metalMat('#d8e2ee', 0.18, 0.9));
      headMic.scale.set(0.95, 1.25, 0.95);
      headMic.position.y = 0.20;
      mic.add(headMic);
      mic.rotation.set(0.3, 0, -0.25);
      rig.rightArm.hand.add(mic);
      rig.baseRest.rightShoulder = { x: -0.58, y: 0, z: 0.12 };
      rig.baseRest.rightElbow = { x: -0.82, y: 0, z: -0.1 };
      rig.baseRest.leftShoulder = { x: -0.18, y: 0, z: -0.22 };
      rig.baseRest.leftElbow = { x: -0.42, y: 0, z: 0.08 };
      break;
    }
  }

  return rig;
}

export function setCharacterState(rig, state) {
  if (!rig) return;
  rig.state = state;
  rig.stateTimer = 0;
}

export function animateCharacter(rig, dt, time) {
  if (!rig) return;
  rig.stateTimer += dt;
  const p = rig.phase;
  const base = rig.baseRest;

  // Natural blinking
  rig.blinkTimer -= dt;
  let blinking = false;
  if (rig.blinkTimer <= 0.12) blinking = true;
  if (rig.blinkTimer <= 0) rig.blinkTimer = 2.4 + Math.random() * 3.0;
  for (const e of rig.eyes) {
    e.lid.visible = blinking;
  }

  // Smooth target transforms
  let hipY = 0.42 + Math.sin(time * 2.1 + p) * 0.01;
  let hipX = Math.sin(time * 0.9 + p) * 0.012;
  let torsoRotZ = Math.sin(time * 0.9 + p) * 0.018;
  let torsoRotX = Math.sin(time * 2.1 + p) * 0.015;
  let headRotY = Math.sin(time * 0.7 + p * 1.4) * 0.065;
  let headRotX = Math.sin(time * 1.1 + p) * 0.03;
  let headRotZ = Math.sin(time * 0.55 + p) * 0.025;

  let ls = { ...base.leftShoulder };
  let le = { ...base.leftElbow };
  let rs = { ...base.rightShoulder };
  let re = { ...base.rightElbow };

  if (rig.state === 'thinking') {
    torsoRotZ += 0.035;
    headRotZ = 0.09 + Math.sin(time * 1.5 + p) * 0.02;
    headRotX = -0.05;
    headRotY = Math.sin(time * 1.1) * 0.10;
    ls.x = -0.32;
    le.x = -0.82;
  } else if (rig.state === 'celebrate') {
    const bounce = Math.abs(Math.sin(rig.stateTimer * 7.5));
    hipY = 0.42 + bounce * 0.12;
    torsoRotX = -0.06;
    headRotX = -0.08 + Math.sin(rig.stateTimer * 10) * 0.05;
    // Cheerful moderate arms up (never zombie-straight)
    ls.x = -1.25 + Math.sin(rig.stateTimer * 9) * 0.15;
    ls.z = -0.45;
    le.x = -0.55;
    rs.x = -1.25 + Math.cos(rig.stateTimer * 9) * 0.15;
    rs.z = 0.45;
    re.x = -0.55;
  } else if (rig.state === 'sad') {
    hipY = 0.39;
    torsoRotX = 0.10;
    headRotX = 0.14;
    headRotY = Math.sin(rig.stateTimer * 6.0) * 0.14 * Math.max(0, 1 - rig.stateTimer * 0.4);
    ls.x = 0.04;
    le.x = -0.18;
    rs.x = 0.04;
    re.x = -0.18;
  } else if (rig.state === 'hostTalk') {
    hipY = 0.42 + Math.sin(time * 2.8) * 0.014;
    headRotY = Math.sin(time * 1.8) * 0.12;
    headRotX = Math.sin(time * 2.4) * 0.05;
    ls.x = -0.45 + Math.sin(time * 3.2) * 0.22;
    ls.z = -0.35;
    le.x = -0.78 + Math.cos(time * 3.0) * 0.16;
  }

  // Smooth damping lerp for lifelike weight
  const k = Math.min(1, dt * 8.5);
  rig.hips.position.y += (hipY - rig.hips.position.y) * k;
  rig.hips.position.x += (hipX - rig.hips.position.x) * k;
  rig.torsoGroup.rotation.z += (torsoRotZ - rig.torsoGroup.rotation.z) * k;
  rig.torsoGroup.rotation.x += (torsoRotX - rig.torsoGroup.rotation.x) * k;
  rig.headGroup.rotation.y += (headRotY - rig.headGroup.rotation.y) * k;
  rig.headGroup.rotation.x += (headRotX - rig.headGroup.rotation.x) * k;
  rig.headGroup.rotation.z += (headRotZ - rig.headGroup.rotation.z) * k;

  rig.leftArm.shoulder.rotation.x += (ls.x - rig.leftArm.shoulder.rotation.x) * k;
  rig.leftArm.shoulder.rotation.z += (ls.z - rig.leftArm.shoulder.rotation.z) * k;
  rig.leftArm.elbow.rotation.x += (le.x - rig.leftArm.elbow.rotation.x) * k;

  rig.rightArm.shoulder.rotation.x += (rs.x - rig.rightArm.shoulder.rotation.x) * k;
  rig.rightArm.shoulder.rotation.z += (rs.z - rig.rightArm.shoulder.rotation.z) * k;
  rig.rightArm.elbow.rotation.x += (re.x - rig.rightArm.elbow.rotation.x) * k;
}
