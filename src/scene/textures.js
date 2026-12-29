import * as THREE from 'three';

export function createLedBackdropTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  let currentTitle = '';
  let currentSub = '';

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.repeat.x = -1;
  texture.offset.x = 1;

  const rings = [
    { x: 0.14, y: 0.36, r: 165, color: '#28e3ff', speed: 0.35, phase: 0 },
    { x: 0.34, y: 0.25, r: 130, color: '#ff52c2', speed: -0.25, phase: 1.2 },
    { x: 0.50, y: 0.44, r: 195, color: '#ff42b0', speed: 0.22, phase: 2.3 },
    { x: 0.68, y: 0.28, r: 145, color: '#29e8ff', speed: -0.32, phase: 0.6 },
    { x: 0.86, y: 0.42, r: 175, color: '#d84dff', speed: 0.28, phase: 3.1 },
    { x: 0.24, y: 0.68, r: 120, color: '#ff58be', speed: 0.19, phase: 4.0 },
    { x: 0.78, y: 0.66, r: 130, color: '#2be0ff', speed: -0.21, phase: 2.0 },
    { x: 0.50, y: 0.18, r: 110, color: '#ffe066', speed: 0.15, phase: 1.5 }
  ];

  function draw(time) {
    const w = canvas.width;
    const h = canvas.height;

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#1e0e47');
    grad.addColorStop(0.5, '#5b1882');
    grad.addColorStop(1, '#260b47');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle vertical light columns
    for (let i = 0; i < 12; i++) {
      const bx = (i / 12) * w + Math.sin(time * 0.4 + i) * 18;
      const colGrad = ctx.createLinearGradient(bx, 0, bx + 55, 0);
      colGrad.addColorStop(0, 'rgba(255,100,220,0)');
      colGrad.addColorStop(0.5, i % 2 === 0 ? 'rgba(130,50,255,0.14)' : 'rgba(40,220,255,0.11)');
      colGrad.addColorStop(1, 'rgba(255,100,220,0)');
      ctx.fillStyle = colGrad;
      ctx.fillRect(bx, 0, 55, h);
    }

    // Interlocking glowing neon rings (matching reference style!)
    ctx.save();
    for (const ring of rings) {
      const cx = ring.x * w + Math.sin(time * ring.speed + ring.phase) * 16;
      const cy = ring.y * h + Math.cos(time * ring.speed * 0.8 + ring.phase) * 10;
      const r = ring.r * (0.94 + Math.sin(time * 1.1 + ring.phase) * 0.06);

      ctx.strokeStyle = ring.color;
      ctx.lineWidth = 10;
      ctx.globalAlpha = 0.25;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineWidth = 4;
      ctx.globalAlpha = 0.82;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Subtle glowing dots
    ctx.save();
    for (let i = 0; i < 36; i++) {
      const px = ((i * 97.3) % w);
      const py = ((i * 61.7 + Math.sin(time * 0.8 + i) * 12) % h);
      const alpha = 0.25 + 0.35 * Math.abs(Math.sin(time * 1.4 + i));
      ctx.fillStyle = i % 3 === 0 ? `rgba(56,238,255,${alpha})` : `rgba(255,120,220,${alpha})`;
      ctx.beginPath();
      ctx.arc(px, py, 2.5 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Optional round title on LED wall
    if (currentTitle) {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(18, 8, 44, 0.7)';
      ctx.beginPath();
      ctx.roundRect(w * 0.22, h * 0.28, w * 0.56, h * 0.32, 28);
      ctx.fill();
      ctx.strokeStyle = '#36ecff';
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = '#ffe57a';
      ctx.font = '800 50px "Baloo 2", "Rubik", sans-serif';
      ctx.shadowColor = '#ff47be';
      ctx.shadowBlur = 18;
      ctx.fillText(currentTitle, w / 2, h * 0.41);

      if (currentSub) {
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#dff6ff';
        ctx.font = '600 24px "Rubik", sans-serif';
        ctx.fillText(currentSub, w / 2, h * 0.52);
      }
      ctx.restore();
    }

    texture.needsUpdate = true;
  }

  draw(0);

  return {
    texture,
    update(time) {
      draw(time);
    },
    setBanner(title, sub = '') {
      currentTitle = title;
      currentSub = sub;
      draw(performance.now() * 0.001);
    }
  };
}

export function createFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const g = ctx.createRadialGradient(256, 256, 20, 256, 256, 256);
  g.addColorStop(0, '#2a1857');
  g.addColorStop(0.55, '#190e3a');
  g.addColorStop(1, '#0e0724');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle concentric glossy reflection rings
  const ringColors = ['#2de0ff', '#ff47bd', '#a855f7', '#2de0ff'];
  [90, 150, 205, 240].forEach((r, idx) => {
    ctx.strokeStyle = ringColors[idx];
    ctx.globalAlpha = 0.28 - idx * 0.04;
    ctx.lineWidth = idx === 2 ? 4 : 2.5;
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createFloralDressTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#cf9cc0';
  ctx.fillRect(0, 0, 128, 128);
  const spots = [
    [20, 22], [65, 18], [108, 30], [38, 60], [88, 64], [18, 98], [64, 102], [112, 96]
  ];
  for (const [x, y] of spots) {
    ctx.fillStyle = '#92b07d';
    ctx.beginPath(); ctx.ellipse(x + 7, y + 6, 6, 3, 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd1e1';
    for (let a = 0; a < 5; a++) {
      const ang = (a / 5) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(x + Math.cos(ang) * 5, y + Math.sin(ang) * 5, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#ffe580';
    ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

export function createPlaidTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#d94848';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  for (let i = 0; i < 128; i += 32) {
    ctx.fillRect(i, 0, 8, 128);
    ctx.fillRect(0, i, 128, 8);
  }
  ctx.fillStyle = 'rgba(30,60,120,0.45)';
  for (let i = 16; i < 128; i += 32) {
    ctx.fillRect(i, 0, 5, 128);
    ctx.fillRect(0, i, 128, 5);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function createGlitterJacketTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 128, 128);
  g.addColorStop(0, '#0fa7c9');
  g.addColorStop(0.5, '#1989b8');
  g.addColorStop(1, '#2653b8');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 180; i++) {
    const x = (i * 47.7) % 128;
    const y = (i * 83.3) % 128;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255,235,130,0.85)' : i % 2 === 0 ? 'rgba(130,245,255,0.85)' : 'rgba(255,140,220,0.75)';
    ctx.fillRect(x, y, 3, 3);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function createPizzaTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#d99145';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#cf3725';
  ctx.beginPath(); ctx.arc(64, 64, 52, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffd159';
  ctx.beginPath(); ctx.arc(64, 64, 46, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#b82520';
  [[44, 46], [82, 48], [64, 78], [46, 80], [84, 76], [64, 40]].forEach(([x, y]) => {
    ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = '#328c44';
  [[56, 60], [74, 62], [58, 92]].forEach(([x, y]) => {
    ctx.beginPath(); ctx.ellipse(x, y, 5, 3, 0.4, 0, Math.PI * 2); ctx.fill();
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSoccerBallTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f7f7f7';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#1e2026';
  [[32, 32], [96, 32], [64, 64], [32, 96], [96, 96]].forEach(([x, y]) => {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      const px = x + Math.cos(a) * 14;
      const py = y + Math.sin(a) * 14;
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createRulerTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#e5b869';
  ctx.fillRect(0, 0, 64, 256);
  ctx.fillStyle = '#5c3b14';
  for (let y = 10; y < 248; y += 10) {
    const w = y % 30 === 0 ? 22 : 12;
    ctx.fillRect(0, y, w, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
