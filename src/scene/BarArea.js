import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export class BarArea {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    
    this.bartender = null;
    this.bottles = [];
    this.barLights = [];
    this.shaker = null;

    this.init();
    this.scene.add(this.group);
  }

  init() {
    this.group.position.set(6.8, 0, 3.5);
    this.group.rotation.y = -Math.PI / 2; // Facing towards the dance floor

    this.createBarCounter();
    this.createBackShelvesAndBottles();
    this.createPendantLamps();
    this.createBarStools();
    this.createBartender();
  }

  createBarFacadeTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    // Deep walnut/graphite gradient
    const bg = ctx.createLinearGradient(0, 0, 0, 256);
    bg.addColorStop(0, '#10121e');
    bg.addColorStop(0.5, '#181422');
    bg.addColorStop(1, '#090a10');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 256);

    // Fluted vertical wooden/metallic slats
    for (let x = 0; x < 1024; x += 20) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.fillRect(x, 0, 6, 256);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.fillRect(x + 6, 0, 4, 256);
    }

    // Horizontal brass accent trim bands
    ctx.fillStyle = 'rgba(255, 198, 105, 0.45)';
    ctx.fillRect(0, 22, 1024, 4);
    ctx.fillRect(0, 230, 1024, 4);

    // Center illuminated lounge emblem
    ctx.strokeStyle = 'rgba(255, 0, 127, 0.5)';
    ctx.lineWidth = 3;
    ctx.strokeRect(312, 54, 400, 148);

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = '#ff007f';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#fff0f7';
    ctx.font = 'bold 58px sans-serif';
    ctx.fillText('JMF BAR', 512, 114);
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#00f0ff';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('COCKTAILS  •  LOUNGE  •  24/7', 512, 166);
    ctx.restore();

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  createBarCountertopTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    // Dark polished marble base
    ctx.fillStyle = '#141520';
    ctx.fillRect(0, 0, 1024, 256);

    // Subtle diagonal veining
    ctx.strokeStyle = 'rgba(180, 195, 235, 0.08)';
    for (let i = 0; i < 14; i++) {
      ctx.lineWidth = 1 + (i % 3);
      ctx.beginPath();
      const startX = i * 82 - 60;
      ctx.moveTo(startX, 0);
      ctx.bezierCurveTo(startX + 40, 90, startX - 20, 170, startX + 75, 256);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(0, 240, 255, 0.06)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      const startX = 90 + i * 165;
      ctx.beginPath();
      ctx.moveTo(startX, 0);
      ctx.bezierCurveTo(startX - 50, 110, startX + 60, 160, startX - 20, 256);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  createBackBarTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, 0, 512);
    bg.addColorStop(0, '#0a0b14');
    bg.addColorStop(0.5, '#131022');
    bg.addColorStop(1, '#07080e');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 512);

    // Subtle vertical backlit mirror slats
    for (let x = 0; x < 1024; x += 32) {
      ctx.fillStyle = (x % 64 === 0) ? 'rgba(0, 240, 255, 0.03)' : 'rgba(255, 0, 127, 0.025)';
      ctx.fillRect(x, 0, 14, 512);
    }

    // Art-deco diamond lattice backdrop lines
    ctx.strokeStyle = 'rgba(255, 200, 110, 0.08)';
    ctx.lineWidth = 2;
    for (let x = -512; x < 1536; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 512, 512);
      ctx.moveTo(x + 512, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  createMenuCardTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 192;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0d0f1a';
    ctx.fillRect(0, 0, 128, 192);
    ctx.strokeStyle = '#ff007f';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 116, 180);
    ctx.fillStyle = '#00f0ff';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MENU', 64, 38);
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(22, 62 + i * 20, 84, 4);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  createBarCounter() {
    const marbleTex = this.createBarCountertopTexture();
    const counterSideMat = new THREE.MeshStandardMaterial({
      color: 0x12131e,
      roughness: 0.22,
      metalness: 0.78
    });
    const counterTopMat = new THREE.MeshStandardMaterial({
      map: marbleTex,
      roughness: 0.16,
      metalness: 0.55
    });

    // Main Counter Top (length 5.2m, height 0.12m -> y = 1.09..1.21, depth 0.8m)
    const topGeo = new THREE.BoxGeometry(5.2, 0.12, 0.8);
    const counterTop = new THREE.Mesh(topGeo, [
      counterSideMat,
      counterSideMat,
      counterTopMat,
      counterSideMat,
      counterSideMat,
      counterSideMat
    ]);
    counterTop.position.set(0, 1.15, 0);
    counterTop.castShadow = true;
    counterTop.receiveShadow = true;
    this.group.add(counterTop);

    // Subtle brass/chrome front nosing lip
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xcfb27a, metalness: 0.9, roughness: 0.24 });
    const frontTrim = new THREE.Mesh(new THREE.BoxGeometry(5.22, 0.02, 0.025), trimMat);
    frontTrim.position.set(0, 1.202, 0.402);
    this.group.add(frontTrim);

    // Illuminated LED glow strip tucked cleanly under the counter lip
    const ledMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(5.22, 0.036, 0.035), ledMat);
    ledStrip.position.set(0, 1.078, 0.388);
    this.group.add(ledStrip);
    this.barLights.push(ledMat);

    // Subtle floor kickstrip LED along base of counter
    const kickStrip = new THREE.Mesh(new THREE.BoxGeometry(5.02, 0.03, 0.03), ledMat);
    kickStrip.position.set(0, 0.02, 0.315);
    this.group.add(kickStrip);

    // Front Bar Face Panel seated flush with floor (y=0) and counterTop bottom (y=1.09)
    const facadeTex = this.createBarFacadeTexture();
    const faceSideMat = new THREE.MeshStandardMaterial({
      color: 0x0b0c12,
      roughness: 0.8,
      metalness: 0.15
    });
    const face = new THREE.Mesh(
      new THREE.BoxGeometry(5.0, 1.09, 0.62),
      [
        faceSideMat,
        faceSideMat,
        faceSideMat,
        faceSideMat,
        new THREE.MeshStandardMaterial({
          map: facadeTex,
          emissiveMap: facadeTex,
          emissive: new THREE.Color(0xffffff),
          emissiveIntensity: 0.36,
          roughness: 0.52,
          metalness: 0.3
        }),
        faceSideMat
      ]
    );
    face.position.set(0, 0.545, 0);
    face.castShadow = true;
    face.receiveShadow = true;
    this.group.add(face);

    // Chrome Footrest Rail with floor posts & brackets anchoring it to the bar face (z = 0.31)
    const railMat = new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 0.95, roughness: 0.1 });
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 5.0, 16), railMat);
    rail.rotation.z = Math.PI / 2;
    rail.position.set(0, 0.2, 0.45);
    this.group.add(rail);

    for (const bx of [-2.1, -0.7, 0.7, 2.1]) {
      const bracket = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.15, 10), railMat);
      bracket.rotation.x = Math.PI / 2;
      bracket.position.set(bx, 0.2, 0.38);
      this.group.add(bracket);

      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.018, 0.2, 10), railMat);
      post.position.set(bx, 0.1, 0.45);
      this.group.add(post);
    }

    // Glasses seated cleanly on counterTop (top surface y = 1.21) with coasters, cocktails & straws
    // Uses transparent glossy Standard/Physical material (no transmission pass -> avoids extra full-scene render)
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xdceeff,
      transparent: true,
      opacity: 0.34,
      roughness: 0.08,
      metalness: 0.2,
      envMapIntensity: 1.4
    });
    const coasterMat = new THREE.MeshStandardMaterial({ color: 0x1e2030, roughness: 0.85 });
    const drinkColors = [0x00f0ff, 0xff007f, 0xffd700, 0x00ff88];

    for (let i = 0; i < 4; i++) {
      const gx = -1.8 + i * 1.2;
      const coaster = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.006, 16), coasterMat);
      coaster.position.set(gx, 1.213, 0.1);
      this.group.add(coaster);

      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.12, 16), glassMat);
      glass.position.set(gx, 1.276, 0.1); // bottom sits flush on coaster top (1.216)
      this.group.add(glass);

      const liquid = new THREE.Mesh(
        new THREE.CylinderGeometry(0.034, 0.027, 0.075, 12),
        new THREE.MeshBasicMaterial({ color: drinkColors[i % drinkColors.length], transparent: true, opacity: 0.85 })
      );
      liquid.position.set(gx, 1.258, 0.1);
      this.group.add(liquid);

      const straw = new THREE.Mesh(
        new THREE.CylinderGeometry(0.0035, 0.0035, 0.16, 6),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      straw.position.set(gx + 0.012, 1.31, 0.1);
      straw.rotation.z = -0.18;
      this.group.add(straw);

      // Lime garnish wedge on rim for alternating cocktails
      if (i % 2 === 0) {
        const lime = new THREE.Mesh(
          new THREE.CylinderGeometry(0.02, 0.02, 0.007, 10, 1, false, 0, Math.PI),
          new THREE.MeshStandardMaterial({ color: 0x84cc16, roughness: 0.5 })
        );
        lime.rotation.z = Math.PI / 2;
        lime.position.set(gx - 0.036, 1.335, 0.1);
        this.group.add(lime);
      }
    }

    // Two standing glowing table menu cards
    const menuTex = this.createMenuCardTexture();
    const menuMat = new THREE.MeshStandardMaterial({
      map: menuTex,
      emissiveMap: menuTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.28,
      roughness: 0.35
    });
    const menuFrameMat = new THREE.MeshStandardMaterial({ color: 0x1a1c28, metalness: 0.7, roughness: 0.3 });
    for (const mx of [-1.2, 1.2]) {
      const mBase = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.012, 0.05), menuFrameMat);
      mBase.position.set(mx, 1.216, 0.22);
      this.group.add(mBase);
      const mCard = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.15, 0.008), [menuFrameMat, menuFrameMat, menuFrameMat, menuFrameMat, menuMat, menuMat]);
      mCard.position.set(mx, 1.295, 0.22);
      this.group.add(mCard);
    }

    // Rubber service bar mat & bartender jigger right in front of bartender
    const barMatMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.008, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x0d0e14, roughness: 0.92 })
    );
    barMatMesh.position.set(0, 1.214, -0.2);
    this.group.add(barMatMesh);

    const jiggerTop = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.008, 0.045, 12), railMat);
    jiggerTop.position.set(0.18, 1.26, -0.2);
    const jiggerBot = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.018, 0.032, 12), railMat);
    jiggerBot.position.set(0.18, 1.23, -0.2);
    this.group.add(jiggerTop, jiggerBot);

    // Chrome dual-tap draft tower on the left end of the counter
    const tapGroup = new THREE.Group();
    tapGroup.position.set(-2.22, 1.21, -0.14);
    const tapFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.072, 0.018, 16), trimMat);
    tapFlange.position.y = 0.009;
    const tapCol = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.28, 16), railMat);
    tapCol.position.y = 0.15;
    const tapCap = new THREE.Mesh(new THREE.SphereGeometry(0.042, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), trimMat);
    tapCap.position.y = 0.29;
    tapGroup.add(tapFlange, tapCol, tapCap);
    for (const tx of [-0.032, 0.032]) {
      const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.06, 8), trimMat);
      nozzle.rotation.x = Math.PI / 2.2;
      nozzle.position.set(tx, 0.24, 0.055);
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.005, 0.09, 8), new THREE.MeshStandardMaterial({ color: tx < 0 ? 0x00f0ff : 0xff007f, roughness: 0.3 }));
      handle.position.set(tx, 0.30, 0.055);
      handle.rotation.x = 0.2;
      tapGroup.add(nozzle, handle);
    }
    this.group.add(tapGroup);
  }

  createBackShelvesAndBottles() {
    // Back Bar Wall Unit grounded cleanly to the floor (y = 0..3.8) with backlit art-deco panel
    const backBarTex = this.createBackBarTexture();
    const backSideMat = new THREE.MeshStandardMaterial({ color: 0x080910, roughness: 0.9 });
    const shelfBack = new THREE.Mesh(
      new THREE.BoxGeometry(5.0, 3.8, 0.2),
      [
        backSideMat,
        backSideMat,
        backSideMat,
        backSideMat,
        new THREE.MeshStandardMaterial({ map: backBarTex, roughness: 0.45, metalness: 0.35 }),
        backSideMat
      ]
    );
    shelfBack.position.set(0, 1.9, -1.2);
    shelfBack.receiveShadow = true;
    this.group.add(shelfBack);

    // Side structural frame uprights (y = 0..3.30) anchoring both glass shelves and overhead lamp gantry
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x1c1e2a, metalness: 0.88, roughness: 0.28 });
    for (const sx of [-2.42, 2.42]) {
      const upright = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.30, 0.36), frameMat);
      upright.position.set(sx, 1.65, -1.04);
      this.group.add(upright);
    }

    // 3 Glass Shelves (transparent glossy material, no expensive transmission pass)
    const shelfMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.28,
      roughness: 0.08,
      metalness: 0.3,
      envMapIntensity: 1.3
    });

    const bottleColors = [0xff0055, 0x00f0ff, 0xffd700, 0x00ff88, 0x9d4edd, 0xff8800, 0x3a86ff, 0xff00aa];

    // Group bottle geometries by color → 8 draw calls (+1 merged call for metallic foil caps)
    const bottleGeosByColor = {};
    bottleColors.forEach(c => { bottleGeosByColor[c] = []; });
    const bottleCapGeos = [];

    for (let s = 0; s < 3; s++) {
      const y = 1.2 + s * 0.7;
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.04, 0.35), shelfMat);
      shelf.position.set(0, y, -1.05);
      this.group.add(shelf);

      // Backlight under each shelf
      const shelfLed = new THREE.Mesh(
        new THREE.BoxGeometry(4.8, 0.02, 0.02),
        new THREE.MeshBasicMaterial({ color: s % 2 === 0 ? 0x00f0ff : 0xff007f })
      );
      shelfLed.position.set(0, y - 0.03, -1.0);
      this.group.add(shelfLed);
      this.barLights.push(shelfLed.material);

      // Support brackets under each shelf connecting to the back wall
      for (const bx of [-1.8, -0.6, 0.6, 1.8]) {
        const sBracket = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.06, 0.28), frameMat);
        sBracket.position.set(bx, y - 0.05, -1.02);
        this.group.add(sBracket);
      }

      // Collect bottle geometries (body + tapered neck) by color, seated flush on shelf top (y + 0.02)
      for (let b = 0; b < 14; b++) {
        const bottleColor = bottleColors[(s * 5 + b) % bottleColors.length];
        const bx = -2.1 + b * 0.32;
        const body = new THREE.CylinderGeometry(0.036, 0.038, 0.20, 8);
        body.applyMatrix4(new THREE.Matrix4().makeTranslation(bx, y + 0.12, -1.05));
        const neck = new THREE.CylinderGeometry(0.014, 0.032, 0.09, 8);
        neck.applyMatrix4(new THREE.Matrix4().makeTranslation(bx, y + 0.265, -1.05));
        bottleGeosByColor[bottleColor].push(body, neck);

        const cap = new THREE.CylinderGeometry(0.016, 0.016, 0.022, 8);
        cap.applyMatrix4(new THREE.Matrix4().makeTranslation(bx, y + 0.315, -1.05));
        bottleCapGeos.push(cap);
      }
    }

    // Create 1 merged mesh per unique bottle color (8 draw calls total)
    bottleColors.forEach(bottleColor => {
      const geos = bottleGeosByColor[bottleColor];
      if (!geos.length) return;
      const mergedGeo = mergeGeometries(geos);
      geos.forEach(g => g.dispose());
      const bMat = new THREE.MeshStandardMaterial({
        color: bottleColor,
        emissive: bottleColor,
        emissiveIntensity: 0.4,
        roughness: 0.1,
        metalness: 0.6,
        transparent: true,
        opacity: 0.85
      });
      const mesh = new THREE.Mesh(mergedGeo, bMat);
      this.group.add(mesh);
      this.bottles.push(mesh);
    });

    if (bottleCapGeos.length > 0) {
      const mergedCaps = mergeGeometries(bottleCapGeos);
      bottleCapGeos.forEach(g => g.dispose());
      const capMat = new THREE.MeshStandardMaterial({ color: 0xe6c88a, metalness: 0.92, roughness: 0.2 });
      this.group.add(new THREE.Mesh(mergedCaps, capMat));
    }


    // Neon "BAR LOUNGE" Sign above shelves
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 512;
    signCanvas.height = 128;
    const ctx = signCanvas.getContext('2d');
    ctx.fillStyle = '#05060a';
    ctx.fillRect(0, 0, 512, 128);
    ctx.font = '900 48px Orbitron, sans-serif';
    ctx.fillStyle = '#ff007f';
    ctx.shadowColor = '#ff007f';
    ctx.shadowBlur = 16;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🍸 JMF BAR 🍸', 256, 64);

    const signTexture = new THREE.CanvasTexture(signCanvas);
    const signMat = new THREE.MeshBasicMaterial({ map: signTexture });
    const signFrame = new THREE.Mesh(
      new THREE.BoxGeometry(2.48, 0.68, 0.04),
      new THREE.MeshStandardMaterial({ color: 0x1e1828, metalness: 0.85, roughness: 0.3 })
    );
    signFrame.position.set(0, 3.4, -1.095);
    this.group.add(signFrame);

    const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6), signMat);
    signMesh.position.set(0, 3.4, -1.07);
    this.group.add(signMesh);

    // Subtle neon accent bars framing the top & bottom of the sign
    const signAccentMat = new THREE.MeshBasicMaterial({ color: 0xff007f });
    this.barLights.push(signAccentMat);
    for (const sy of [3.08, 3.72]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.02, 0.02), signAccentMat);
      bar.position.set(0, sy, -1.07);
      this.group.add(bar);
    }
  }

  createPendantLamps() {
    // Cantilevered steel lamp gantry anchored to the back-bar uprights at x = ±2.42, y = 3.25
    const gantryMat = new THREE.MeshStandardMaterial({ color: 0x1c1e2a, metalness: 0.9, roughness: 0.28 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xcfb27a, metalness: 0.9, roughness: 0.22 });
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffd58a });

    for (const sx of [-2.42, 2.42]) {
      // Horizontal arm extending forward from upright (z = -1.04) over the counter (z = 0.06)
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.055, 1.12), gantryMat);
      arm.position.set(sx, 3.25, -0.48);
      this.group.add(arm);
    }

    const crossBar = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.05, 0.05), gantryMat);
    crossBar.position.set(0, 3.25, 0.04);
    this.group.add(crossBar);

    // 3 warm industrial-lounge pendant lamps hanging squarely over the counter
    for (const lx of [-1.6, 0, 1.6]) {
      const lamp = new THREE.Group();
      lamp.position.set(lx, 0, 0.04);

      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.68, 8), gantryMat);
      cord.position.y = 2.91; // spans y = 2.57..3.25 (attached to crossBar)
      lamp.add(cord);

      const shadeMat = new THREE.MeshStandardMaterial({
        color: 0x151620,
        metalness: 0.85,
        roughness: 0.28,
        side: THREE.DoubleSide
      });
      const shade = new THREE.Mesh(new THREE.ConeGeometry(0.20, 0.16, 20, 1, true), shadeMat);
      shade.position.y = 2.51; // top y = 2.59 (meets cord), bottom rim y = 2.43
      lamp.add(shade);

      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.008, 8, 24), brassMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 2.43;
      lamp.add(rim);

      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), bulbMat);
      bulb.position.y = 2.48;
      lamp.add(bulb);

      this.group.add(lamp);
    }
  }

  createBarStools() {
    const stoolMat = new THREE.MeshStandardMaterial({ color: 0x181928, roughness: 0.4, metalness: 0.5 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xeeeeee, metalness: 0.95, roughness: 0.1 });
    const cushionMat = new THREE.MeshStandardMaterial({ color: 0xff0055, roughness: 0.6 });

    for (let i = 0; i < 4; i++) {
      const stool = new THREE.Group();
      const x = -1.6 + i * 1.1;
      stool.position.set(x, 0, 0.85);

      // Base
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.03, 24), chromeMat);
      base.position.y = 0.015;
      stool.add(base);

      // Pole
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.75, 16), chromeMat);
      pole.position.y = 0.4;
      stool.add(pole);

      // Foot ring with 3 radial spokes connecting it to the central pole
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.015, 8, 24), chromeMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.25;
      stool.add(ring);

      for (let sp = 0; sp < 3; sp++) {
        const angle = (sp / 3) * Math.PI * 2;
        const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.12, 8), chromeMat);
        spoke.rotation.z = Math.PI / 2;
        spoke.rotation.y = angle;
        spoke.position.set(Math.cos(angle) * 0.06, 0.25, -Math.sin(angle) * 0.06);
        stool.add(spoke);
      }

      // Seat Cushion with chrome trim ring & low curved lounge backrest
      const seatTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.228, 0.228, 0.02, 24), chromeMat);
      seatTrim.position.y = 0.745;
      stool.add(seatTrim);

      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 24), cushionMat);
      seat.position.y = 0.78;
      stool.add(seat);

      // Curved low backrest supported by 2 chrome posts at the rear (+Z away from bar counter)
      const back = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.028, 10, 20, Math.PI), cushionMat);
      back.rotation.x = Math.PI / 2;
      back.position.set(0, 0.96, 0);
      stool.add(back);

      for (const px of [-0.14, 0.14]) {
        const bPost = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.19, 8), chromeMat);
        bPost.position.set(px, 0.87, 0.155);
        stool.add(bPost);
      }

      this.group.add(stool);
    }
  }

  createBartender() {
    // 3D Bartender Character behind the bar
    const btGroup = new THREE.Group();
    btGroup.position.set(0, 0, -0.6); // Standing between counter and shelves

    const vestMat = new THREE.MeshStandardMaterial({ color: 0x111118, roughness: 0.6 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0xefefef, roughness: 0.5 });
    const bowTieMat = new THREE.MeshStandardMaterial({ color: 0xff0055 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xd69d78, roughness: 0.5 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x0a0a10, roughness: 0.8 });
    const shakerMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.95, roughness: 0.1 });

    // 1. Tailored Trousers & Polished Dress Shoes
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0x07070a, roughness: 0.2, metalness: 0.8 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd700, roughness: 0.2, metalness: 0.9 });

    const buildBTLeg = (isLeft) => {
      const side = isLeft ? -1 : 1;
      const legGroup = new THREE.Group();
      legGroup.position.set(side * 0.14, 0.9, 0);

      // Thigh
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.4, 14), pantsMat);
      thigh.position.y = -0.2;
      legGroup.add(thigh);

      // Knee & Shin (grounded cleanly on floor y=0.00 while keeping torso above bar counter)
      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.48, 14), pantsMat);
      shin.position.y = -0.61;
      legGroup.add(shin);

      // Polished Club Oxford Shoe
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.22), shoeMat);
      shoe.position.set(0, -0.86, 0.04);
      legGroup.add(shoe);

      return legGroup;
    };

    btGroup.add(buildBTLeg(true), buildBTLeg(false));

    // 2. Torso (Formal White Shirt + Tailored Vest + Gold Pocket Chain)
    const torso = new THREE.Group();
    torso.position.set(0, 0.9, 0);

    const torsoMesh = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.74, 0.32), shirtMat);
    torsoMesh.position.y = 0.37;
    torso.add(torsoMesh);

    // Black Waistcoat / Vest
    const vest = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.7, 0.33), vestMat);
    vest.position.y = 0.35;
    torso.add(vest);

    // Gold Pocket Watch Chain draped downward across vest
    const chain = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.01, 8, 16, Math.PI), goldMat);
    chain.position.set(0.06, 0.24, 0.175);
    chain.rotation.z = Math.PI - Math.PI / 10;
    torso.add(chain);

    // Shirt Collar & Red Bowtie
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.2), shirtMat);
    collar.position.set(0, 0.72, 0.05);
    const bowTie = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.04), bowTieMat);
    bowTie.position.set(0, 0.7, 0.18);
    torso.add(collar, bowTie);

    // 3. Head & Groomed Hairstyle
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.78, 0);

    // Neck bridging shirt collar (y = 0.72) cleanly into jaw (y = 0.01..0.15 local)
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.068, 0.14, 14), skinMat);
    neck.position.y = 0.01;
    headGroup.add(neck);

    const cranium = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.26), skinMat);
    cranium.position.y = 0.18;
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.22), skinMat);
    jaw.position.set(0, 0.08, 0.02);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.06, 0.05), skinMat);
    nose.position.set(0, 0.16, 0.14);
    headGroup.add(cranium, jaw, nose);

    // Groomed Pompadour Hair
    const hair = new THREE.Mesh(
      new THREE.BoxGeometry(0.31, 0.14, 0.3),
      new THREE.MeshStandardMaterial({ color: 0x181008, roughness: 0.7 })
    );
    hair.position.set(0, 0.33, -0.01);
    headGroup.add(hair);

    // Stylish Club Sunglasses for Bartender
    const glasses = new THREE.Group();
    glasses.position.set(0, 0.20, 0.16);

    const darkLensMat = new THREE.MeshStandardMaterial({
      color: 0x050508,
      roughness: 0.1,
      metalness: 0.95,
      emissive: 0x1a0525,
      emissiveIntensity: 0.4
    });
    const goldFrameMat = new THREE.MeshStandardMaterial({
      color: 0xffd700,
      roughness: 0.2,
      metalness: 0.9
    });

    // Left & Right Lenses
    const lensL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.07, 0.02), darkLensMat);
    lensL.position.x = -0.065;
    const lensR = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.07, 0.02), darkLensMat);
    lensR.position.x = 0.065;
    glasses.add(lensL, lensR);

    // Frame Bridge & Browline
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.02, 0.03), goldFrameMat);
    bridge.position.y = 0.035;
    const templeL = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.015, 0.18), goldFrameMat);
    templeL.position.set(-0.14, 0.02, -0.08);
    const templeR = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.015, 0.18), goldFrameMat);
    templeR.position.set(0.14, 0.02, -0.08);
    glasses.add(bridge, templeL, templeR);

    headGroup.add(glasses);

    torso.add(headGroup);

    // Left & Right Properly Hierarchical Articulated Arms holding Cocktail Shaker
    const buildBartenderArm = (isLeft) => {
      const side = isLeft ? -1 : 1;
      const arm = new THREE.Group();
      arm.position.set(side * 0.28, 0.62, 0.02);

      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), shirtMat);
      arm.add(shoulder);

      const upperGeo = new THREE.CylinderGeometry(0.065, 0.055, 0.28, 12);
      upperGeo.translate(0, -0.14, 0);
      const upperArm = new THREE.Mesh(upperGeo, shirtMat);
      arm.add(upperArm);

      const elbow = new THREE.Group();
      elbow.position.set(0, -0.28, 0);
      elbow.add(new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), skinMat));

      const foreGeo = new THREE.CylinderGeometry(0.05, 0.042, 0.26, 12);
      foreGeo.translate(0, -0.13, 0);
      elbow.add(new THREE.Mesh(foreGeo, skinMat));

      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 0.08), skinMat);
      hand.position.set(0, -0.27, 0);
      elbow.add(hand);

      // Reach forward & inward so both hands meet the cocktail shaker sides
      arm.rotation.set(-0.55, 0, side * 0.05);
      elbow.rotation.set(-1.20, 0, -side * 0.92);
      arm.add(elbow);
      torso.add(arm);
      return { arm, elbow };
    };

    const btArmL = buildBartenderArm(true);
    const btArmR = buildBartenderArm(false);
    const armL = btArmL.arm;
    const armR = btArmR.arm;

    // Stainless Steel Cocktail Shaker (positioned directly between the bartender's hands)
    const shakerGroup = new THREE.Group();
    shakerGroup.position.set(0, 0.45, 0.38);
    
    const shakerBody = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.045, 0.24, 16), shakerMat);
    const shakerCap = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.08, 16), shakerMat);
    shakerCap.position.y = 0.14;
    const shakerTop = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.03, 12), shakerMat);
    shakerTop.position.y = 0.19;
    shakerGroup.add(shakerBody, shakerCap, shakerTop);
    shakerGroup.rotation.z = Math.PI / 8;
    torso.add(shakerGroup);

    btGroup.add(torso);
    this.group.add(btGroup);

    this.bartender = {
      group: btGroup,
      torso,
      head: headGroup,
      shaker: shakerGroup,
      armL,
      armR,
      elbowL: btArmL.elbow,
      elbowR: btArmR.elbow
    };
  }

  update(audioAnalysis, isPlaying, themeColors) {
    const time = performance.now() * 0.001;
    const bass = audioAnalysis.bass;
    const beat = audioAnalysis.beat;

    // 1. Bartender shaking cocktail to the rhythm
    if (this.bartender) {
      const shakeSpeed = isPlaying ? 8.0 : 2.0;
      const shakeWave = Math.sin(time * shakeSpeed);
      const shakeAmp = isPlaying ? 0.06 + bass * 0.04 : 0.015;

      this.bartender.shaker.position.y = 0.45 + shakeWave * shakeAmp;
      this.bartender.shaker.rotation.z = Math.PI / 10 + Math.cos(time * shakeSpeed) * 0.22;

      // Pivot arms cleanly in sync with the shaker between both hands
      this.bartender.armL.rotation.x = -0.55 - shakeWave * (isPlaying ? 0.12 : 0.04);
      this.bartender.armR.rotation.x = -0.55 - shakeWave * (isPlaying ? 0.12 : 0.04);
      this.bartender.elbowL.rotation.x = -1.20 - shakeWave * (isPlaying ? 0.12 : 0.03);
      this.bartender.elbowR.rotation.x = -1.20 - shakeWave * (isPlaying ? 0.12 : 0.03);

      // Head bobs in rhythm
      this.bartender.head.rotation.x = Math.sin(time * 4) * (0.08 + bass * 0.1);
      this.bartender.torso.rotation.y = Math.sin(time * 1.5) * 0.15;
    }

    // 2. Pulse shelf bottles with audio energy
    const glow = 0.3 + (isPlaying ? bass * 1.2 + beat * 0.8 : 0.1);
    for (let b of this.bottles) {
      b.material.emissiveIntensity = glow;
    }

    // 3. Theme updates
    if (themeColors) {
      for (let lightMat of this.barLights) {
        lightMat.color.setHex(themeColors.secondary || 0xff007f);
      }
    }
  }
}
