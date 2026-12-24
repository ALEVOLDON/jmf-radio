import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export class DJCharacter {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    
    // Components
    this.turntables = [];
    this.mixerKnobs = [];
    this.vuLeds = [];
    this.vuInstanced = null;
    this.vuColorLit = [
      new THREE.Color(0x00ff88),
      new THREE.Color(0xffcc00),
      new THREE.Color(0xff0044)
    ];
    this.vuColorOff = new THREE.Color(0x0a140e);
    this.djMesh = null;
    this.djHead = null;
    this.djLeftArm = null;
    this.djRightArm = null;
    this.djTorso = null;
    this.laptopCanvas = null;
    this.laptopTexture = null;
    this.laptopCtx = null;

    // Stage Backdrop Elements Behind DJ
    this.haloRings = [];
    this.haloRays = [];
    this.synthVUs = [];
    this.stageBlinders = [];
    this.hologramRing = null;

    this.init();
    this.scene.add(this.group);
  }

  init() {
    this.createDJBooth();
    this.createTurntablesAndMixer();
    this.createLaptop();
    this.createDJAvatar();
    this.createStageBackdropBehindDJ();
  }

  createBoothFacadeTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    // Deep brushed dark base
    const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
    bg.addColorStop(0, '#0b0d17');
    bg.addColorStop(0.5, '#121526');
    bg.addColorStop(1, '#080a12');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle slatted architectural ribs
    for (let x = 0; x < canvas.width; x += 24) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.025)';
      ctx.fillRect(x, 0, 4, canvas.height);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
      ctx.fillRect(x + 4, 0, 3, canvas.height);
    }

    // Center illuminated frame
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.35)';
    ctx.lineWidth = 3;
    ctx.strokeRect(210, 36, 604, 184);

    // Side diagonal accents
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.5)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 3; i++) {
      const lx = 70 + i * 32;
      ctx.beginPath();
      ctx.moveTo(lx, 56);
      ctx.lineTo(lx + 40, 200);
      ctx.stroke();

      const rx = canvas.width - 70 - i * 32;
      ctx.beginPath();
      ctx.moveTo(rx, 56);
      ctx.lineTo(rx - 40, 200);
      ctx.stroke();
    }

    // Glowing brand typography
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#e8fbff';
    ctx.font = 'bold 76px sans-serif';
    ctx.fillText('JMF RADIO', canvas.width / 2, 114);
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#00f0ff';
    ctx.font = 'bold 24px monospace';
    ctx.fillText('LIVE 3D BOOTH  •  EST. 2026', canvas.width / 2, 178);
    ctx.restore();

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  createVinylTexture(accentHex, sideLabel) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    const cx = 256;
    const cy = 256;

    // Vinyl base
    ctx.fillStyle = '#090a0f';
    ctx.fillRect(0, 0, 512, 512);

    // Concentric record grooves
    for (let r = 88; r < 248; r += 2) {
      const lum = (r % 8 === 0) ? 30 : (r % 4 === 0 ? 18 : 11);
      ctx.strokeStyle = `rgb(${lum}, ${lum + 2}, ${lum + 6})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Classic vinyl dual-cone specular sheen (rotates with disc)
    ctx.save();
    ctx.translate(cx, cy);
    for (const rot of [0, Math.PI]) {
      ctx.save();
      ctx.rotate(rot);
      const grad = ctx.createLinearGradient(0, -240, 120, 0);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.5, 'rgba(255,255,255,0.12)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 244, -0.45, 0.25);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    // Subtle track break rings
    ctx.strokeStyle = 'rgba(0,0,0,0.65)';
    ctx.lineWidth = 3;
    for (const r of [125, 168, 208]) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Center record label
    ctx.fillStyle = '#12131c';
    ctx.beginPath();
    ctx.arc(cx, cy, 86, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.arc(cx, cy, 78, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0e1018';
    ctx.beginPath();
    ctx.arc(cx, cy, 48, 0, Math.PI * 2);
    ctx.fill();

    // High-contrast cue marker stripe so rotation reads unmistakably
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx - 5, cy - 78, 10, 34);
    ctx.fillRect(cx - 3, cy - 236, 6, 30);

    // Label text
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('JMF', cx, cy + 28);
    ctx.fillStyle = accentHex;
    ctx.font = 'bold 13px monospace';
    ctx.fillText(sideLabel, cx, cy - 16);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  createStrobeTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#181a24';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 4 classic Technics-style stroboscope dot rows
    ctx.fillStyle = '#cfd4e6';
    for (let row = 0; row < 4; row++) {
      const y = 6 + row * 7;
      const step = row === 1 ? 8 : (row === 2 ? 12 : 16);
      const r = row === 1 ? 2.1 : 1.5;
      for (let x = 4; x < canvas.width; x += step) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.repeat.set(2, 1);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  createMixerFaceplateTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Dark anodized brushed faceplate
    ctx.fillStyle = '#12131c';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 2) {
      ctx.fillStyle = (y % 4 === 0) ? 'rgba(255,255,255,0.018)' : 'rgba(0,0,0,0.08)';
      ctx.fillRect(0, y, 512, 1);
    }

    // Section divider lines
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 14, 484, 484);

    // Top FX/Master bar
    ctx.fillStyle = 'rgba(0, 240, 255, 0.08)';
    ctx.fillRect(16, 16, 480, 44);
    ctx.fillStyle = '#e8f4ff';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('JMF', 28, 45);
    ctx.fillStyle = '#00f0ff';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('DJM-A9 PRO', 82, 44);
    ctx.fillStyle = '#ff007f';
    ctx.textAlign = 'right';
    ctx.fillText('BEAT FX', 484, 44);
    ctx.textAlign = 'left';

    // Channel strip backgrounds & labels
    const chXs = [68, 178, 334, 444];
    chXs.forEach((cx, idx) => {
      const label = idx < 2 ? `CH ${idx + 1}` : (idx === 2 ? 'CH 3' : 'CH 4');
      const isMain = idx === 0 || idx === 3;
      ctx.fillStyle = isMain ? 'rgba(255,255,255,0.035)' : 'rgba(255,255,255,0.015)';
      ctx.fillRect(cx - 42, 68, 84, 330);

      ctx.fillStyle = idx === 0 ? '#ff007f' : (idx === 3 ? '#00f0ff' : '#8a92aa');
      ctx.font = 'bold 13px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, cx, 86);

      // Tick rings around EQ/Trim knob rows
      for (let row = 0; row < 4; row++) {
        const ky = 118 + row * 48;
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.lineWidth = 1.5;
        for (let a = -2.2; a <= 2.2; a += 0.55) {
          const r1 = 15;
          const r2 = 19;
          ctx.beginPath();
          ctx.moveTo(cx + Math.sin(a) * r1, ky - Math.cos(a) * r1);
          ctx.lineTo(cx + Math.sin(a) * r2, ky - Math.cos(a) * r2);
          ctx.stroke();
        }
      }

      // Vertical fader slot + scale ticks
      ctx.fillStyle = '#05060a';
      ctx.fillRect(cx - 3, 298, 6, 86);
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 1.5;
      for (let t = 0; t <= 8; t++) {
        const ty = 302 + t * 10;
        ctx.beginPath();
        ctx.moveTo(cx - 14, ty);
        ctx.lineTo(cx - 6, ty);
        ctx.moveTo(cx + 6, ty);
        ctx.lineTo(cx + 14, ty);
        ctx.stroke();
      }
    });

    // Center VU / Master label
    ctx.fillStyle = '#9aa3bd';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('LEVEL / MST', 256, 86);

    // Crossfader slot & scale
    ctx.fillStyle = '#05060a';
    ctx.fillRect(142, 444, 228, 8);
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 10; i++) {
      const tx = 148 + i * 21.6;
      const h = (i === 0 || i === 5 || i === 10) ? 14 : 8;
      ctx.beginPath();
      ctx.moveTo(tx, 434 - h / 2);
      ctx.lineTo(tx, 434 + h / 2);
      ctx.moveTo(tx, 462 - h / 2);
      ctx.lineTo(tx, 462 + h / 2);
      ctx.stroke();
    }
    // Mixer is rotated 180° (facing DJ at -Z): local left (+X in world) = Deck B, local right (-X in world) = Deck A
    ctx.fillStyle = '#ff007f';
    ctx.font = 'bold 13px monospace';
    ctx.textAlign = 'right';
    ctx.fillText('B', 132, 453);
    ctx.fillStyle = '#00f0ff';
    ctx.textAlign = 'left';
    ctx.fillText('A', 380, 453);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  createBeatFxScreenTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#050911';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, 248, 120);

    ctx.fillStyle = '#00f0ff';
    ctx.font = 'bold 28px monospace';
    ctx.fillText('ECHO 1/2', 18, 42);
    ctx.fillStyle = '#ff007f';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('128.0 BPM', 18, 76);

    // Parameter bar
    ctx.fillStyle = '#1b2236';
    ctx.fillRect(18, 92, 220, 18);
    ctx.fillStyle = '#00f0ff';
    ctx.fillRect(18, 92, 136, 18);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  createDJBooth() {
    // Modern layered DJ Booth with illuminated facade & steel corner trusses
    const tableMat = new THREE.MeshStandardMaterial({
      color: 0x14151f,
      roughness: 0.28,
      metalness: 0.72
    });
    const trimMetalMat = new THREE.MeshStandardMaterial({
      color: 0x2a2e40,
      roughness: 0.22,
      metalness: 0.9
    });
    const legMat = new THREE.MeshStandardMaterial({
      color: 0x0b0c14,
      metalness: 0.92,
      roughness: 0.25
    });

    // Main tabletop (top surface at y = 1.11)
    const topGeo = new THREE.BoxGeometry(3.6, 0.12, 1.4);
    const tableTop = new THREE.Mesh(topGeo, tableMat);
    tableTop.position.set(0, 1.05, 0);
    tableTop.receiveShadow = true;
    tableTop.castShadow = true;
    this.group.add(tableTop);

    // Recessed under-bevel lip & metallic front bumper
    const underLip = new THREE.Mesh(new THREE.BoxGeometry(3.48, 0.05, 1.3), trimMetalMat);
    underLip.position.set(0, 0.97, 0);
    this.group.add(underLip);

    const frontRail = new THREE.Mesh(new THREE.BoxGeometry(3.64, 0.03, 0.045), trimMetalMat);
    frontRail.position.set(0, 1.105, 0.7);
    this.group.add(frontRail);

    // Front illuminated LED glow trim (dual cyan/magenta accent bars)
    const ledCyanMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const ledPinkMat = new THREE.MeshBasicMaterial({ color: 0xff007f });
    const ledTrim = new THREE.Mesh(new THREE.BoxGeometry(3.62, 0.032, 0.035), ledCyanMat);
    ledTrim.position.set(0, 1.045, 0.705);
    this.group.add(ledTrim);

    // Bottom plinth LED kickstrip along the floor
    const kickStrip = new THREE.Mesh(new THREE.BoxGeometry(3.42, 0.03, 0.04), ledCyanMat);
    kickStrip.position.set(0, 0.025, 0.675);
    this.group.add(kickStrip);

    // Sturdy corner posts with steel caps — merged into 1 draw call
    const legPositions = [[-1.68, -0.56], [-1.68, 0.56], [1.68, -0.56], [1.68, 0.56]];
    const legGeos = legPositions.map(([x, z]) => {
      const g = new THREE.BoxGeometry(0.09, 0.99, 0.09);
      g.applyMatrix4(new THREE.Matrix4().makeTranslation(x, 0.495, z));
      return g;
    });
    const mergedLegs = mergeGeometries(legGeos);
    legGeos.forEach(g => g.dispose());
    const legsMesh = new THREE.Mesh(mergedLegs, legMat);
    legsMesh.castShadow = true;
    this.group.add(legsMesh);

    // Vertical neon accent pillars on front corners
    for (const [x, mat] of [[-1.68, ledCyanMat], [1.68, ledPinkMat]]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.92, 0.02), mat);
      strip.position.set(x, 0.5, 0.61);
      this.group.add(strip);
    }

    // Front illuminated facade panel flush with floor (y=0) and tabletop bottom (y=0.99)
    const facadeTex = this.createBoothFacadeTexture();
    const facade = new THREE.Mesh(
      new THREE.BoxGeometry(3.38, 0.99, 0.04),
      [
        legMat,
        legMat,
        legMat,
        legMat,
        new THREE.MeshStandardMaterial({
          map: facadeTex,
          emissiveMap: facadeTex,
          emissive: new THREE.Color(0xffffff),
          emissiveIntensity: 0.42,
          roughness: 0.45,
          metalness: 0.35
        }),
        legMat
      ]
    );
    facade.position.set(0, 0.495, 0.65);
    this.group.add(facade);
  }

  createTurntablesAndMixer() {
    const TABLE_TOP_Y = 1.11;
    const deckMat = new THREE.MeshStandardMaterial({
      color: 0x1a1c28,
      roughness: 0.25,
      metalness: 0.72
    });
    const bezelMat = new THREE.MeshStandardMaterial({
      color: 0x2c3044,
      roughness: 0.22,
      metalness: 0.88
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xd4d9e8,
      metalness: 0.95,
      roughness: 0.14
    });
    const darkRubberMat = new THREE.MeshStandardMaterial({
      color: 0x0b0c12,
      roughness: 0.85,
      metalness: 0.1
    });
    const strobeTex = this.createStrobeTexture();

    // Helper: Create Detailed Direct-Drive Turntable Deck (Left & Right)
    const createDeck = (x) => {
      const isLeft = x < 0;
      const accentHex = isLeft ? 0x00f0ff : 0xff007f;
      const accentCss = isLeft ? '#00f0ff' : '#ff007f';
      const accentGlowMat = new THREE.MeshBasicMaterial({ color: accentHex });
      const deckGroup = new THREE.Group();
      deckGroup.position.set(x, TABLE_TOP_Y, 0);
      // Orient turntable controls (Start/Stop, Cue, Pitch) toward DJ standing at -Z
      deckGroup.rotation.y = Math.PI;

      // 4 rubber isolation feet resting cleanly on table top
      const footGeos = [[-0.38, -0.36], [0.38, -0.36], [-0.38, 0.36], [0.38, 0.36]].map(([fx, fz]) => {
        const g = new THREE.CylinderGeometry(0.036, 0.04, 0.014, 12);
        g.applyMatrix4(new THREE.Matrix4().makeTranslation(fx, 0.007, fz));
        return g;
      });
      const feetMesh = new THREE.Mesh(mergeGeometries(footGeos), darkRubberMat);
      footGeos.forEach(g => g.dispose());
      deckGroup.add(feetMesh);

      // Main chamfered deck plinth (bottom y = 0.014, top y = 0.074)
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.06, 0.88), deckMat);
      body.position.y = 0.044;
      body.castShadow = true;
      body.receiveShadow = true;
      deckGroup.add(body);

      // Brushed metal top trim frame
      const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.016, 0.90), bezelMat);
      bezel.position.y = 0.022;
      deckGroup.add(bezel);

      // Recessed platter well & glowing under-platter halo ring
      const platterX = -0.06;
      const wellRim = new THREE.Mesh(new THREE.TorusGeometry(0.362, 0.012, 10, 48), chromeMat);
      wellRim.rotation.x = Math.PI / 2;
      wellRim.position.set(platterX, 0.075, -0.01);
      deckGroup.add(wellRim);

      const haloRing = new THREE.Mesh(new THREE.TorusGeometry(0.352, 0.006, 8, 48), accentGlowMat);
      haloRing.rotation.x = Math.PI / 2;
      haloRing.position.set(platterX, 0.078, -0.01);
      deckGroup.add(haloRing);

      // Spinning Platter + Strobe Rim + Textured Vinyl Record
      const vinylGroup = new THREE.Group();
      vinylGroup.position.set(platterX, 0.092, -0.01);

      const strobeSideMat = new THREE.MeshStandardMaterial({
        map: strobeTex,
        metalness: 0.85,
        roughness: 0.25
      });
      const platter = new THREE.Mesh(
        new THREE.CylinderGeometry(0.34, 0.352, 0.026, 48),
        [strobeSideMat, bezelMat, darkRubberMat]
      );
      vinylGroup.add(platter);

      // Vinyl disc with grooves, sheen, label & cue stripe
      const vinylTex = this.createVinylTexture(accentCss, isLeft ? 'SIDE A' : 'SIDE B');
      const vinylMat = new THREE.MeshStandardMaterial({
        map: vinylTex,
        roughness: 0.28,
        metalness: 0.32
      });
      const vinylSideMat = new THREE.MeshStandardMaterial({ color: 0x05060a, roughness: 0.4 });
      const record = new THREE.Mesh(
        new THREE.CylinderGeometry(0.328, 0.328, 0.008, 48),
        [vinylSideMat, vinylMat, vinylSideMat]
      );
      record.position.y = 0.015;
      vinylGroup.add(record);

      // Center metal spindle
      const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.032, 12), chromeMat);
      spindle.position.y = 0.022;
      vinylGroup.add(spindle);

      deckGroup.add(vinylGroup);

      // Detailed S-Shaped Tonearm Assembly (Rear-Right of platter)
      const armBaseX = 0.31;
      const armBaseZ = -0.25;

      const gimbalRing = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.074, 0.024, 24), bezelMat);
      gimbalRing.position.set(armBaseX, 0.086, armBaseZ);
      deckGroup.add(gimbalRing);

      const gimbalHub = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.056, 16), chromeMat);
      gimbalHub.position.set(armBaseX, 0.112, armBaseZ);
      deckGroup.add(gimbalHub);

      // Anti-skate dial
      const antiSkate = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.016, 12), darkRubberMat);
      antiSkate.position.set(armBaseX + 0.052, 0.098, armBaseZ + 0.02);
      deckGroup.add(antiSkate);

      // Rear counterweight
      const counterweight = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.046, 16), chromeMat);
      counterweight.rotation.x = Math.PI / 2;
      counterweight.position.set(armBaseX, 0.125, armBaseZ - 0.058);
      deckGroup.add(counterweight);

      // Curved S-shaped tonearm tube
      const armCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(armBaseX, 0.125, armBaseZ - 0.02),
        new THREE.Vector3(armBaseX - 0.008, 0.125, armBaseZ + 0.08),
        new THREE.Vector3(armBaseX + 0.018, 0.122, armBaseZ + 0.21),
        new THREE.Vector3(armBaseX - 0.042, 0.118, armBaseZ + 0.34),
        new THREE.Vector3(armBaseX - 0.105, 0.115, armBaseZ + 0.42)
      ]);
      const armTube = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 24, 0.009, 10, false), chromeMat);
      deckGroup.add(armTube);

      // Headshell + Cartridge hovering right over vinyl grooves
      const headshell = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.016, 0.056), darkRubberMat);
      headshell.position.set(armBaseX - 0.12, 0.112, armBaseZ + 0.445);
      headshell.rotation.y = 0.58;
      deckGroup.add(headshell);

      const stylusLed = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.008, 0.012), accentGlowMat);
      stylusLed.position.set(armBaseX - 0.128, 0.108, armBaseZ + 0.466);
      deckGroup.add(stylusLed);

      // Pop-up Needle Target Illuminator Lamp (front-right corner near platter edge)
      const lampHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.032, 12), chromeMat);
      lampHousing.position.set(0.24, 0.09, 0.28);
      deckGroup.add(lampHousing);
      const lampBulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.01, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xfff6d0 })
      );
      lampBulb.position.set(0.23, 0.108, 0.268);
      deckGroup.add(lampBulb);

      // Pitch Fader Slot + Chrome Slider Cap (Right edge)
      const pitchSlot = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.006, 0.28), darkRubberMat);
      pitchSlot.position.set(0.39, 0.074, 0.16);
      deckGroup.add(pitchSlot);

      const pitchScale = new THREE.Mesh(
        new THREE.BoxGeometry(0.048, 0.004, 0.29),
        new THREE.MeshStandardMaterial({ color: 0x222536, roughness: 0.4, metalness: 0.5 })
      );
      pitchScale.position.set(0.39, 0.074, 0.16);
      deckGroup.add(pitchScale);

      const pitchKnob = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.022, 0.026), chromeMat);
      pitchKnob.position.set(0.39, 0.086, isLeft ? 0.13 : 0.19);
      deckGroup.add(pitchKnob);

      const pitchLine = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.004, 0.005), accentGlowMat);
      pitchLine.position.set(0.39, 0.098, isLeft ? 0.13 : 0.19);
      deckGroup.add(pitchLine);

      // Start/Stop button (front-left) with lit bezel
      const startPad = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.016, 0.068), bezelMat);
      startPad.position.set(-0.37, 0.08, 0.34);
      deckGroup.add(startPad);
      const startLed = new THREE.Mesh(
        new THREE.BoxGeometry(0.062, 0.006, 0.012),
        new THREE.MeshBasicMaterial({ color: 0x00ff88 })
      );
      startLed.position.set(-0.37, 0.089, 0.362);
      deckGroup.add(startLed);

      // 33 / 45 RPM speed buttons
      for (let i = 0; i < 2; i++) {
        const rpmBtn = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.012, 0.028), i === 0 ? accentGlowMat : bezelMat);
        rpmBtn.position.set(-0.275 + i * 0.044, 0.079, 0.356);
        deckGroup.add(rpmBtn);
      }

      // Cue / Sync illuminated pads along front edge
      const cueButton = new THREE.Mesh(
        new THREE.CylinderGeometry(0.026, 0.028, 0.016, 20),
        new THREE.MeshBasicMaterial({ color: 0xffa600 })
      );
      cueButton.position.set(-0.37, 0.08, 0.25);
      deckGroup.add(cueButton);

      const powerStrobe = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.024, 16), chromeMat);
      powerStrobe.position.set(-0.37, 0.084, 0.16);
      deckGroup.add(powerStrobe);
      const powerDot = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff2244 }));
      powerDot.position.set(-0.37, 0.098, 0.16);
      deckGroup.add(powerDot);

      // Front & rear accent badge strips (visible to both DJ and audience)
      const frontStripe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.008, 0.008), accentGlowMat);
      frontStripe.position.set(0.0, 0.056, 0.442);
      deckGroup.add(frontStripe);
      const rearStripe = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.008, 0.008), accentGlowMat);
      rearStripe.position.set(0.0, 0.056, -0.442);
      deckGroup.add(rearStripe);

      this.group.add(deckGroup);
      this.turntables.push({ group: deckGroup, vinyl: vinylGroup });
    };

    createDeck(-1.0); // Left Turntable (Deck A / Cyan)
    createDeck(1.0);  // Right Turntable (Deck B / Magenta)

    // Central DJ Mixer (Pioneer DJM-A9 inspired) — oriented toward DJ at -Z
    const mixerGroup = new THREE.Group();
    mixerGroup.position.set(0, TABLE_TOP_Y, 0);
    mixerGroup.rotation.y = Math.PI;

    // 4 rubber isolation feet
    const mFootGeos = [[-0.36, -0.38], [0.36, -0.38], [-0.36, 0.38], [0.36, 0.38]].map(([fx, fz]) => {
      const g = new THREE.CylinderGeometry(0.032, 0.036, 0.014, 12);
      g.applyMatrix4(new THREE.Matrix4().makeTranslation(fx, 0.007, fz));
      return g;
    });
    const mFeetMesh = new THREE.Mesh(mergeGeometries(mFootGeos), darkRubberMat);
    mFootGeos.forEach(g => g.dispose());
    mixerGroup.add(mFeetMesh);

    // Main chassis with detailed faceplate CanvasTexture on top
    const mixerFaceTex = this.createMixerFaceplateTexture();
    const mixerSideMat = new THREE.MeshStandardMaterial({ color: 0x151620, roughness: 0.35, metalness: 0.68 });
    const mixerBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.068, 0.90),
      [
        mixerSideMat,
        mixerSideMat,
        new THREE.MeshStandardMaterial({ map: mixerFaceTex, roughness: 0.32, metalness: 0.55 }),
        mixerSideMat,
        mixerSideMat,
        mixerSideMat
      ]
    );
    mixerBody.position.y = 0.048;
    mixerBody.castShadow = true;
    mixerBody.receiveShadow = true;
    mixerGroup.add(mixerBody);

    // Brushed aluminum side cheeks
    for (const sx of [-0.425, 0.425]) {
      const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.072, 0.91), bezelMat);
      cheek.position.set(sx, 0.048, 0);
      mixerGroup.add(cheek);
    }

    // Mini OLED Beat FX display (upper-right rear)
    const fxScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.18, 0.08),
      new THREE.MeshBasicMaterial({ map: this.createBeatFxScreenTexture() })
    );
    fxScreen.rotation.x = -Math.PI / 2;
    fxScreen.position.set(0.28, 0.084, -0.37);
    mixerGroup.add(fxScreen);

    // Recessed crossfader knob (animated in update())
    const xfGroup = new THREE.Group();
    xfGroup.position.set(0, 0.095, 0.34);
    const xfBody = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.026, 0.068), chromeMat);
    const xfCap = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.006, 0.07), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    xfCap.position.y = 0.014;
    xfGroup.add(xfBody, xfCap);
    mixerGroup.add(xfGroup);
    this.xFader = xfGroup;

    // 4 Channel Faders with metallic caps & center lines — merged into 2 draw calls
    const chXs = [-0.308, -0.128, 0.128, 0.308];
    const faderOffsetsZ = [0.11, 0.16, 0.18, 0.11];
    const faderBodyGeos = [];
    const faderLineGeos = [];
    chXs.forEach((cx, i) => {
      const fz = faderOffsetsZ[i];
      const b = new THREE.BoxGeometry(0.046, 0.024, 0.03);
      b.applyMatrix4(new THREE.Matrix4().makeTranslation(cx, 0.094, fz));
      faderBodyGeos.push(b);
      const l = new THREE.BoxGeometry(0.048, 0.005, 0.007);
      l.applyMatrix4(new THREE.Matrix4().makeTranslation(cx, 0.107, fz));
      faderLineGeos.push(l);
    });
    const fadersMesh = new THREE.Mesh(mergeGeometries(faderBodyGeos), darkRubberMat);
    const faderLinesMesh = new THREE.Mesh(mergeGeometries(faderLineGeos), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    faderBodyGeos.forEach(g => g.dispose());
    faderLineGeos.forEach(g => g.dispose());
    mixerGroup.add(fadersMesh, faderLinesMesh);

    // Rotary EQ / Trim / Color FX Knobs — merged (body + indicator caps + color FX caps)
    const knobBodyGeo = new THREE.CylinderGeometry(0.019, 0.023, 0.032, 14);
    const knobCapGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.005, 12);
    const knobBodyMat = new THREE.MeshStandardMaterial({ color: 0x202230, roughness: 0.32, metalness: 0.55 });
    const knobCapMat = new THREE.MeshStandardMaterial({ color: 0xe6eaf5, roughness: 0.25, metalness: 0.35 });
    const colorFxMat = new THREE.MeshStandardMaterial({ color: 0x00f0ff, emissive: 0x00f0ff, emissiveIntensity: 0.35, roughness: 0.2 });

    const bodyGeos = [];
    const capGeos = [];
    const fxCapGeos = [];

    chXs.forEach((cx) => {
      for (let row = 0; row < 4; row++) {
        const kz = -0.242 + row * 0.084;
        const gb = knobBodyGeo.clone();
        gb.applyMatrix4(new THREE.Matrix4().makeTranslation(cx, 0.098, kz));
        bodyGeos.push(gb);

        const gc = knobCapGeo.clone();
        gc.applyMatrix4(new THREE.Matrix4().makeTranslation(cx, 0.115, kz));
        if (row === 3) fxCapGeos.push(gc);
        else capGeos.push(gc);
      }
    });

    knobBodyGeo.dispose();
    knobCapGeo.dispose();

    const knobsMesh = new THREE.Mesh(mergeGeometries(bodyGeos), knobBodyMat);
    const capsMesh = new THREE.Mesh(mergeGeometries(capGeos), knobCapMat);
    const fxCapsMesh = new THREE.Mesh(mergeGeometries(fxCapGeos), colorFxMat);
    bodyGeos.forEach(g => g.dispose());
    capGeos.forEach(g => g.dispose());
    fxCapGeos.forEach(g => g.dispose());
    mixerGroup.add(knobsMesh, capsMesh, fxCapsMesh);
    this.mixerKnobsMesh = knobsMesh;

    // Illuminated channel CUE buttons (A/B active) & Beat FX ON button
    const cueMatCyan = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const cueMatPink = new THREE.MeshBasicMaterial({ color: 0xff007f });
    const cueMatAmber = new THREE.MeshBasicMaterial({ color: 0xffb300 });
    for (let i = 0; i < 4; i++) {
      // Mixer faces DJ (-Z): i=0 aligns with Deck B (+X in world), i=3 with Deck A (-X in world)
      const mat = i === 0 ? cueMatPink : (i === 3 ? cueMatCyan : bezelMat);
      const cueBtn = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.012, 0.022), mat);
      cueBtn.position.set(chXs[i], 0.088, 0.25);
      mixerGroup.add(cueBtn);
    }
    const fxOnBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.022, 0.014, 16), cueMatAmber);
    fxOnBtn.position.set(0.32, 0.089, 0.34);
    mixerGroup.add(fxOnBtn);

    // Live Animated Mixer VU Meter Bars (4 cols x 8 segs = 32 LEDs in ONE InstancedMesh draw call)
    const vuSegGeo = new THREE.BoxGeometry(0.022, 0.012, 0.018);
    const vuSegMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const vuCols = [-0.048, -0.016, 0.016, 0.048];
    const vuCount = vuCols.length * 8;
    const vuInst = new THREE.InstancedMesh(vuSegGeo, vuSegMat, vuCount);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let c = 0; c < vuCols.length; c++) {
      for (let s = 0; s < 8; s++) {
        // Bottom (s=0) near front (+z), top peak (s=7) toward rear (-z)
        dummy.position.set(vuCols[c], 0.085, 0.02 - s * 0.034);
        dummy.updateMatrix();
        vuInst.setMatrixAt(idx, dummy.matrix);
        vuInst.setColorAt(idx, this.vuColorOff);
        idx++;
      }
    }
    vuInst.instanceMatrix.needsUpdate = true;
    if (vuInst.instanceColor) vuInst.instanceColor.needsUpdate = true;
    mixerGroup.add(vuInst);
    this.vuInstanced = vuInst;

    // Front headphone jack plug detail
    const hpJack = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.035, 12), chromeMat);
    hpJack.rotation.x = Math.PI / 2;
    hpJack.position.set(-0.28, 0.046, 0.462);
    mixerGroup.add(hpJack);

    this.group.add(mixerGroup);
  }

  createLaptopKeyboardTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#181a24';
    ctx.fillRect(0, 0, 512, 320);

    // Subtle speaker grilles on sides
    ctx.fillStyle = '#0e1018';
    ctx.fillRect(14, 24, 24, 152);
    ctx.fillRect(474, 24, 24, 152);

    // Backlit chiclet key rows
    for (let row = 0; row < 5; row++) {
      const cols = row === 4 ? 8 : 13;
      const kw = (412 - (cols - 1) * 4) / cols;
      const ky = 26 + row * 31;
      for (let col = 0; col < cols; col++) {
        const kx = 50 + col * (kw + 4);
        ctx.fillStyle = '#0c0d14';
        ctx.fillRect(kx, ky, kw, 25);
        ctx.strokeStyle = row === 4 ? 'rgba(255,0,127,0.45)' : 'rgba(0,240,255,0.35)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(kx + 1, ky + 1, kw - 2, 23);
      }
    }

    // Trackpad
    ctx.fillStyle = '#12141e';
    ctx.fillRect(178, 198, 156, 102);
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 2;
    ctx.strokeRect(178, 198, 156, 102);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  createLaptopLidTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#181b26';
    ctx.fillRect(0, 0, 512, 320);

    // Brushed aluminum horizontal lines
    for (let y = 0; y < 320; y += 3) {
      ctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.06)';
      ctx.fillRect(0, y, 512, 1);
    }

    // Neon rim border
    ctx.strokeStyle = 'rgba(0,240,255,0.5)';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 472, 280);

    // Illuminated brand crest facing the audience
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#e8fbff';
    ctx.font = 'bold 68px sans-serif';
    ctx.fillText('JMF', 256, 150);
    ctx.shadowBlur = 6;
    ctx.fillStyle = '#ff007f';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('RADIO • LIVE', 256, 208);
    ctx.restore();

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  createLaptop() {
    const TABLE_TOP_Y = 1.11;
    // Stand sits cleanly on the right edge of the tabletop (no overlap with right deck ending at x=1.47)
    // and angles the laptop screen directly toward the DJ at (0, 1.7, -1.0).
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(1.66, TABLE_TOP_Y, 0.04);
    laptopGroup.rotation.y = Math.atan2(-1.66, -1.04); // ≈ -2.13 rad: local +Z faces DJ

    const standMat = new THREE.MeshStandardMaterial({ color: 0x202332, metalness: 0.88, roughness: 0.25 });
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x2b2e3d, metalness: 0.72, roughness: 0.28 });
    const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0b0c12, roughness: 0.85, metalness: 0.1 });

    // Heavy flat base plate resting cleanly on tabletop (y = 0..0.016)
    const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.016, 0.24), standMat);
    standBase.position.set(0, 0.008, -0.02);
    standBase.castShadow = true;
    standBase.receiveShadow = true;
    laptopGroup.add(standBase);

    // Angled riser neck lifting the laptop clear above the turntable deck
    const standNeck = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.28, 0.032), standMat);
    standNeck.position.set(0, 0.135, -0.06);
    standNeck.rotation.x = 0.22;
    standNeck.castShadow = true;
    laptopGroup.add(standNeck);

    // Tilted aluminum laptop tray + front retention lip
    const trayGroup = new THREE.Group();
    trayGroup.position.set(0, 0.25, 0.02);
    trayGroup.rotation.x = 0.24; // slightly angled down toward DJ for ergonomics

    const trayPlate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.012, 0.30), standMat);
    trayPlate.position.set(0, -0.014, 0);
    trayGroup.add(trayPlate);

    // Front retention stoppers so laptop rests firmly on tray
    for (const sx of [-0.15, 0.15]) {
      const lip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.028, 0.014), rubberMat);
      lip.position.set(sx, 0.004, 0.165);
      trayGroup.add(lip);
    }

    // Laptop Base with backlit keyboard & trackpad facing up toward DJ
    const kbTex = this.createLaptopKeyboardTexture();
    const laptopBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.50, 0.018, 0.32),
      [
        baseMat,
        baseMat,
        new THREE.MeshStandardMaterial({ map: kbTex, emissiveMap: kbTex, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.28, roughness: 0.35, metalness: 0.4 }),
        baseMat,
        baseMat,
        baseMat
      ]
    );
    laptopBase.position.set(0, 0.001, 0);
    laptopBase.castShadow = true;
    trayGroup.add(laptopBase);

    // Laptop Screen Lid (hinged at rear edge z = -0.155, angled comfortably toward DJ)
    this.laptopCanvas = document.createElement('canvas');
    this.laptopCanvas.width = 512;
    this.laptopCanvas.height = 256;
    this.laptopCtx = this.laptopCanvas.getContext('2d');

    this.laptopTexture = new THREE.CanvasTexture(this.laptopCanvas);
    const screenMat = new THREE.MeshBasicMaterial({ map: this.laptopTexture });
    const lidTex = this.createLaptopLidTexture();

    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.01, -0.155);
    lidPivot.rotation.x = -0.34; // lean lid slightly back so screen faces DJ's eyes

    const screenHousing = new THREE.Mesh(
      new THREE.BoxGeometry(0.50, 0.32, 0.016),
      [
        baseMat,
        baseMat,
        baseMat,
        baseMat,
        baseMat,
        new THREE.MeshStandardMaterial({ map: lidTex, emissiveMap: lidTex, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.35, roughness: 0.32, metalness: 0.55 })
      ]
    );
    screenHousing.position.set(0, 0.16, 0);
    screenHousing.castShadow = true;
    lidPivot.add(screenHousing);

    const screenDisplay = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.275), screenMat);
    screenDisplay.position.set(0, 0.16, 0.009);
    lidPivot.add(screenDisplay);

    trayGroup.add(lidPivot);
    laptopGroup.add(trayGroup);
    this.group.add(laptopGroup);
  }

  createDJAvatar() {
    // Stylized Cyber / Lo-Fi DJ Character standing cleanly behind the booth and grounded on floor
    const djGroup = new THREE.Group();
    djGroup.position.set(0, -0.06, -1.0);

    // Materials
    const hoodieMat = new THREE.MeshStandardMaterial({
      color: 0x181928,
      roughness: 0.65,
      metalness: 0.2
    });
    const pantsMat = new THREE.MeshStandardMaterial({
      color: 0x0c0d16,
      roughness: 0.75,
      metalness: 0.2
    });
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xdfb190,
      roughness: 0.5
    });
    const headphoneMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.7,
      metalness: 0.8
    });
    const shoeMat = new THREE.MeshStandardMaterial({
      color: 0x141520,
      roughness: 0.4,
      metalness: 0.6
    });
    const cyanGlowMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });

    // ==========================================
    // 1. PELVIS, LEGS & HIGH-TOP SNEAKERS
    // ==========================================
    const pelvis = new THREE.Group();
    pelvis.position.set(0, 0.9, 0);

    const pelvisMesh = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.22, 0.32), pantsMat);
    pelvisMesh.position.y = -0.06;
    pelvis.add(pelvisMesh);

    // Techwear Belt & Side Straps
    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.05, 0.34), cyanGlowMat);
    belt.position.y = 0.02;
    pelvis.add(belt);

    const buildDJLeg = (isLeft) => {
      const side = isLeft ? -1 : 1;
      const hip = new THREE.Group();
      hip.position.set(side * 0.16, -0.12, 0);

      // Thigh with Cargo Pocket
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.38, 14), pantsMat);
      thigh.position.y = -0.18;
      hip.add(thigh);

      const cargoPocket = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.1), pantsMat);
      cargoPocket.position.set(side * 0.09, -0.18, 0);
      hip.add(cargoPocket);

      // Knee Joint
      const knee = new THREE.Group();
      knee.position.set(0, -0.38, 0);

      const kneeBall = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), pantsMat);
      knee.add(kneeBall);

      // Shin / Calf
      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.34, 14), pantsMat);
      shin.position.y = -0.16;
      knee.add(shin);

      // High-Top DJ Kicks
      const shoeGroup = new THREE.Group();
      shoeGroup.position.set(0, -0.34, 0);

      const shoeUpper = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.25), shoeMat);
      shoeUpper.position.set(0, 0.06, 0.04);

      const shoeSole = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.035, 0.27), cyanGlowMat);
      shoeSole.position.set(0, 0.018, 0.04);

      shoeGroup.add(shoeUpper, shoeSole);
      knee.add(shoeGroup);

      hip.add(knee);
      pelvis.add(hip);
      return { hip, knee };
    };

    this.djLegL = buildDJLeg(true);
    this.djLegR = buildDJLeg(false);
    djGroup.add(pelvis);

    // ==========================================
    // 2. TORSO & OVERSIZED HOODIE
    // ==========================================
    this.djTorso = new THREE.Group();
    this.djTorso.position.set(0, 0.9, 0);

    const torsoMesh = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.78, 0.44), hoodieMat);
    torsoMesh.position.y = 0.4;
    torsoMesh.castShadow = true;
    this.djTorso.add(torsoMesh);

    // Kangaroo Pouch Pocket
    const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.22, 0.06), hoodieMat);
    pouch.position.set(0, 0.26, 0.23);
    this.djTorso.add(pouch);

    // Flat draped hoodie collar resting cleanly on torso top around neck (no neck clipping)
    const hoodCollar = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.03, 12, 28), hoodieMat);
    hoodCollar.position.set(0, 0.79, 0);
    hoodCollar.rotation.x = Math.PI / 2;
    this.djTorso.add(hoodCollar);

    // Glowing DJ Waveform on chest
    const logoMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.3, 0.2),
      new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.9 })
    );
    logoMesh.position.set(0, 0.52, 0.23);
    this.djTorso.add(logoMesh);

    // ==========================================
    // 3. HEAD, JAWLINE, SNAPBACK & VISOR
    // ==========================================
    this.djHead = new THREE.Group();
    this.djHead.position.set(0, 0.85, 0);

    // Neck seated cleanly from torso top into jaw inside the hoodie collar
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.16, 16), skinMat);
    neck.position.y = 0.02;
    this.djHead.add(neck);

    // Cranium & Jaw
    const cranium = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.26, 0.32), skinMat);
    cranium.position.y = 0.23;

    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.26), skinMat);
    jaw.position.set(0, 0.14, 0.04);

    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.06), skinMat);
    nose.position.set(0, 0.24, 0.18);

    this.djHead.add(cranium, jaw, nose);

    // DJ Snapback Cap (Turned backwards)
    const capMat = new THREE.MeshStandardMaterial({ color: 0x00f0ff, roughness: 0.4 });
    const capDome = new THREE.Mesh(new THREE.SphereGeometry(0.205, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2), capMat);
    capDome.position.y = 0.345;
    capDome.scale.set(1.0, 0.65, 1.0);
    const capBrim = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.03, 0.22), capMat);
    capBrim.position.set(0, 0.35, -0.21);
    capBrim.rotation.x = -Math.PI / 16;
    this.djHead.add(capDome, capBrim);

    // DJ Studio Monitoring Headphones (arch oriented UP over the cap, connecting cleanly to ear cups)
    const hpBand = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.022, 12, 32, Math.PI), headphoneMat);
    hpBand.position.set(0, 0.295, 0);
    hpBand.scale.set(1.0, 1.02, 1.0);
    this.djHead.add(hpBand);

    const earCupL = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.05, 16), headphoneMat);
    earCupL.rotation.z = Math.PI / 2;
    earCupL.position.set(-0.20, 0.26, 0);
    const earCupR = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.05, 16), headphoneMat);
    earCupR.rotation.z = Math.PI / 2;
    earCupR.position.set(0.20, 0.26, 0);
    this.djHead.add(earCupL, earCupR);

    // Cyberpunk Visor Shades
    const djGlassesGroup = new THREE.Group();
    djGlassesGroup.position.set(0, 0.27, 0.19);

    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.9,
      roughness: 0.1,
      metalness: 0.9,
      transparent: true,
      opacity: 0.92
    });
    const visorLens = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.09, 0.03), visorMat);
    djGlassesGroup.add(visorLens);

    const frameMat = new THREE.MeshStandardMaterial({ color: 0x080910, roughness: 0.2, metalness: 0.95 });
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.025, 0.04), frameMat);
    frameTop.position.set(0, 0.05, 0);
    const templeL = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.2), frameMat);
    templeL.position.set(-0.18, 0.02, -0.09);
    const templeR = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.2), frameMat);
    templeR.position.set(0.18, 0.02, -0.09);
    djGlassesGroup.add(frameTop, templeL, templeR);

    this.djHead.add(djGlassesGroup);
    this.djTorso.add(this.djHead);

    // ==========================================
    // 4. ARTICULATED DJ ARMS (TURNTABLE & MIXER)
    // ==========================================
    const gloveMat = new THREE.MeshStandardMaterial({ color: 0x111218, roughness: 0.3, metalness: 0.8 });

    // 4A. Left Arm — proper hierarchical joint chain (shoulder -> bicep -> elbow -> forearm -> hand)
    // In Three.js: Rx(-angle) swings a -Y bone forward (+Z); Rz(-angle) swings -Y outward left (-X).
    this.djLeftArm = new THREE.Group();
    this.djLeftArm.position.set(-0.36, 0.65, 0.04);

    const shoulderCapL = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 14), hoodieMat);
    this.djLeftArm.add(shoulderCapL);

    const bicepGeoL = new THREE.CylinderGeometry(0.075, 0.065, 0.34, 14);
    bicepGeoL.translate(0, -0.17, 0);
    const bicepL = new THREE.Mesh(bicepGeoL, hoodieMat);
    this.djLeftArm.add(bicepL);

    this.djLeftElbow = new THREE.Group();
    this.djLeftElbow.position.set(0, -0.34, 0);

    const elbowBallL = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 12), skinMat);
    this.djLeftElbow.add(elbowBallL);

    const foreGeoL = new THREE.CylinderGeometry(0.06, 0.05, 0.34, 14);
    foreGeoL.translate(0, -0.17, 0);
    const foreL = new THREE.Mesh(foreGeoL, skinMat);
    this.djLeftElbow.add(foreL);

    const djWristbandL = new THREE.Mesh(
      new THREE.TorusGeometry(0.055, 0.014, 8, 16),
      new THREE.MeshBasicMaterial({ color: 0x00f0ff })
    );
    djWristbandL.position.set(0, -0.31, 0);
    djWristbandL.rotation.x = Math.PI / 2;
    this.djLeftElbow.add(djWristbandL);

    const handL = new THREE.Group();
    handL.position.set(0, -0.35, 0);
    const palmL = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.035, 0.11), gloveMat);
    palmL.rotation.x = Math.PI / 2;
    const thumbL = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.025, 0.045), gloveMat);
    thumbL.position.set(0.05, 0.0, 0.025);
    handL.add(palmL, thumbL);
    this.djLeftElbow.add(handL);

    // Base resting pose reaching forward toward left turntable
    this.djLeftArm.rotation.set(-0.55, 0, -0.22);
    this.djLeftElbow.rotation.set(-0.95, 0, -0.12);
    this.djLeftArm.add(this.djLeftElbow);
    this.djTorso.add(this.djLeftArm);

    // 4B. Right Arm — proper hierarchical joint chain reaching toward center mixer
    this.djRightArm = new THREE.Group();
    this.djRightArm.position.set(0.36, 0.65, 0.04);

    const shoulderCapR = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 14), hoodieMat);
    this.djRightArm.add(shoulderCapR);

    const bicepGeoR = new THREE.CylinderGeometry(0.075, 0.065, 0.34, 14);
    bicepGeoR.translate(0, -0.17, 0);
    const bicepR = new THREE.Mesh(bicepGeoR, hoodieMat);
    this.djRightArm.add(bicepR);

    this.djRightElbow = new THREE.Group();
    this.djRightElbow.position.set(0, -0.34, 0);

    const elbowBallR = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 12), skinMat);
    this.djRightElbow.add(elbowBallR);

    const foreGeoR = new THREE.CylinderGeometry(0.06, 0.05, 0.34, 14);
    foreGeoR.translate(0, -0.17, 0);
    const foreR = new THREE.Mesh(foreGeoR, skinMat);
    this.djRightElbow.add(foreR);

    const djWristbandR = new THREE.Mesh(
      new THREE.TorusGeometry(0.055, 0.014, 8, 16),
      new THREE.MeshBasicMaterial({ color: 0xff007f })
    );
    djWristbandR.position.set(0, -0.31, 0);
    djWristbandR.rotation.x = Math.PI / 2;
    this.djRightElbow.add(djWristbandR);

    const handR = new THREE.Group();
    handR.position.set(0, -0.35, 0);
    const palmR = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.035, 0.11), gloveMat);
    palmR.rotation.x = Math.PI / 2;
    const thumbR = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.025, 0.045), gloveMat);
    thumbR.position.set(-0.05, 0.0, 0.025);
    handR.add(palmR, thumbR);
    this.djRightElbow.add(handR);

    // Base resting pose reaching forward-inward toward center mixer
    this.djRightArm.rotation.set(-0.58, 0, 0.12);
    this.djRightElbow.rotation.set(-0.98, 0, -0.18);
    this.djRightArm.add(this.djRightElbow);
    this.djTorso.add(this.djRightArm);

    djGroup.add(this.djTorso);
    this.djMesh = djGroup;
    this.group.add(djGroup);
  }

  update(audioAnalysis, isPlaying, themeColors) {
    const time = performance.now() * 0.001;
    const bass = audioAnalysis ? (audioAnalysis.bass || 0) : 0;
    const beat = audioAnalysis ? (audioAnalysis.beat || 0) : 0;
    const mids = audioAnalysis ? (audioAnalysis.mids || 0) : 0;
    const treble = audioAnalysis ? (audioAnalysis.treble || 0) : 0;
    const rawFreq = (audioAnalysis && audioAnalysis.rawArray) ? audioAnalysis.rawArray : [];

    // 1. Spin Vinyl records when music is playing
    if (isPlaying && this.turntables.length > 0) {
      this.turntables.forEach(t => {
        if (t.mesh) t.mesh.rotation.y += 0.04;
        else if (t.vinyl) t.vinyl.rotation.y += 0.04;
      });
    }

    // 2. Animate Mixer Crossfader position (mixer is rotated 180° to face DJ at -Z,
    //    so Deck A (-X in world) is +X locally and Deck B (+X in world) is -X locally)
    if (this.xFader && audioAnalysis && audioAnalysis.crossfadeProgress !== undefined) {
      const targetX = (0.5 - audioAnalysis.crossfadeProgress) * 0.3;
      this.xFader.position.x = THREE.MathUtils.lerp(this.xFader.position.x, targetX, 0.1);
    }

    // 3. DJ Head Bobbing (anchored above torso collar y=0.79 so head never clips inside body)
    if (this.djHead) {
      const bobFreq = isPlaying ? 5.0 : 1.5;
      const bobAmount = isPlaying ? Math.min(0.055, 0.018 + bass * 0.022 + beat * 0.02) : 0.008;
      this.djHead.position.y = 0.85 - Math.abs(Math.sin(time * bobFreq)) * bobAmount;
      this.djHead.rotation.x = Math.sin(time * bobFreq) * (0.06 + bass * 0.10);
      this.djHead.rotation.y = Math.sin(time * 1.5) * 0.1;
    }

    // 4. DJ Torso Groove / Body Sway
    if (this.djTorso) {
      const swayFreq = isPlaying ? 2.5 : 0.8;
      this.djTorso.rotation.z = Math.sin(time * swayFreq) * (0.025 + bass * 0.045);
      this.djTorso.position.y = 0.9 + Math.cos(time * swayFreq * 2) * (0.008 + bass * 0.015);
    }

    // 5. Realistic DJ Arm Kinematics & Scratching (anchored joints — never detach elbow)
    if (this.djLeftArm && isPlaying) {
      const scratchOsc = Math.sin(time * 7.5);
      this.djLeftArm.rotation.x = -0.55 + Math.sin(time * 3.2) * (0.06 + bass * 0.05);
      this.djLeftArm.rotation.z = -0.22 + Math.sin(time * 2.5) * 0.05;
      if (this.djLeftElbow) {
        this.djLeftElbow.rotation.x = -0.95 + scratchOsc * 0.08;
        this.djLeftElbow.rotation.z = -0.12 + scratchOsc * 0.08;
      }
    }

    if (this.djRightArm && isPlaying) {
      if (audioAnalysis && audioAnalysis.isCrossfading) {
        const faderPos = (audioAnalysis.crossfadeProgress || 0.5) - 0.5;
        this.djRightArm.rotation.x = -0.60 + Math.sin(time * 5.0) * 0.05;
        this.djRightArm.rotation.z = 0.12 - faderPos * 0.18;
        if (this.djRightElbow) {
          this.djRightElbow.rotation.x = -0.95;
        }
      } else {
        this.djRightArm.rotation.x = -0.58 + Math.sin(time * 3.0) * (0.06 + bass * 0.06);
        this.djRightArm.rotation.z = 0.12 + Math.cos(time * 2.2) * 0.06;
        if (this.djRightElbow) {
          this.djRightElbow.rotation.x = -0.98 + Math.sin(time * 4.0) * 0.10;
        }
      }
    }

    // 6. Mixer VU-Meter LEDs animation (4 cols x 8 segs via InstancedMesh)
    //    Mixer faces DJ (-Z): cols 0-1 are Deck B (+X world), cols 2-3 are Deck A (-X world)
    if (this.vuInstanced) {
      const cf = (audioAnalysis && audioAnalysis.crossfadeProgress !== undefined) ? audioAnalysis.crossfadeProgress : 0.5;
      const colLevels = [
        Math.min(1, (bass * 0.7 + treble * 0.55) * (0.65 + cf * 0.35)),
        Math.min(1, mids * 1.25 * (0.65 + cf * 0.35)),
        Math.min(1, mids * 1.25 * (1 - cf * 0.35)),
        Math.min(1, bass * 1.15 * (1 - cf * 0.45))
      ];
      let idx = 0;
      for (let c = 0; c < 4; c++) {
        const chVal = isPlaying ? Math.max(0.08, colLevels[c]) : 0;
        for (let s = 0; s < 8; s++) {
          const threshold = (s + 0.35) / 8;
          if (isPlaying && chVal >= threshold) {
            const color = s >= 7 ? this.vuColorLit[2] : (s >= 5 ? this.vuColorLit[1] : this.vuColorLit[0]);
            this.vuInstanced.setColorAt(idx, color);
          } else {
            this.vuInstanced.setColorAt(idx, this.vuColorOff);
          }
          idx++;
        }
      }
      if (this.vuInstanced.instanceColor) this.vuInstanced.instanceColor.needsUpdate = true;
    }

    // 7. Laptop Screen Waveform Live Drawing
    if (this.laptopCtx) {
      this.drawLaptopScreen(audioAnalysis, isPlaying);
    }

    // 8. Animate Stage Backdrop Behind DJ (Halo Rings, Matrix Blinders, Synth Racks)
    if (isPlaying) {
      // Halo Rings pulse & breathe to bass
      if (this.haloRings.length > 0) {
        const pulse = 1.0 + bass * 0.12 + beat * 0.08;
        this.haloRings[0].scale.set(pulse, pulse, 1.0);
        if (this.haloRings[1]) {
          this.haloRings[1].rotation.z = time * 0.6;
          this.haloRings[1].scale.set(1.0 + beat * 0.15, 1.0 + beat * 0.15, 1.0);
        }
      }

      // Radial Light Blades
      for (let i = 0; i < this.haloRays.length; i++) {
        const ray = this.haloRays[i];
        const rayIntensity = 0.3 + Math.sin(time * 3 + i) * 0.3 + (i % 2 === 0 ? bass * 0.6 : treble * 0.6);
        ray.material.opacity = Math.min(1.0, rayIntensity);
      }

      // Matrix Strobe Blinders flash on heavy beat drops
      for (let blinder of this.stageBlinders) {
        if (beat > 0.78 && bass > 0.55) {
          blinder.material.emissiveIntensity = 4.0;
        } else {
          blinder.material.emissiveIntensity *= 0.82;
        }
      }

      // Synth Rack VU-Meter bars (rawArray is already normalized to [0..1])
      for (let i = 0; i < this.synthVUs.length; i++) {
        const vu = this.synthVUs[i];
        const freqVal = rawFreq[(i * 3) % rawFreq.length] || 0;
        vu.scale.y = Math.max(0.1, freqVal * 1.6 * (1.0 + bass * 0.5));
      }

      // Holographic Cyber Crest rotation
      if (this.hologramRing) {
        this.hologramRing.rotation.z = -time * 0.8;
      }
    }
  }

  createStageBackdropBehindDJ() {
    const backdropGroup = new THREE.Group();
    backdropGroup.position.set(0, 0, -1.6);

    const metalMat = new THREE.MeshStandardMaterial({ color: 0x141520, roughness: 0.3, metalness: 0.9 });
    const cyanMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const pinkMat = new THREE.MeshBasicMaterial({ color: 0xff007f });

    // ==========================================
    // 1. GLOWING STAGE HALO ARCH BEHIND DJ (Y = 2.3)
    // ==========================================
    const haloGroup = new THREE.Group();
    haloGroup.position.set(0, 2.4, 0);

    // Outer Aluminum Truss Ring
    const trussRing = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.04, 12, 48), metalMat);
    haloGroup.add(trussRing);

    // Inner Glowing Neon Halo Ring 1 (Cyan)
    const neonRing1 = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.025, 8, 48), cyanMat);
    haloGroup.add(neonRing1);
    this.haloRings.push(neonRing1);

    // Inner Glowing Neon Halo Ring 2 (Pink)
    const neonRing2 = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.02, 8, 48), pinkMat);
    haloGroup.add(neonRing2);
    this.haloRings.push(neonRing2);

    // 8 Radial Light Blades radiating from the Halo
    const rayMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const ray = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.04, 0.55, 8), rayMat.clone());
      ray.position.set(Math.cos(angle) * 2.12, Math.sin(angle) * 2.12, 0);
      ray.rotation.z = angle + Math.PI / 2;
      haloGroup.add(ray);
      this.haloRays.push(ray);
    }

    backdropGroup.add(haloGroup);

    // Support legs & floor plates anchoring the Halo Arch cleanly to y = 0
    // At x = ±1.35 on a ring of radius 1.9 centered at y = 2.4, arch height is 2.4 - sqrt(1.9^2 - 1.35^2) ≈ 1.063
    for (const side of [-1, 1]) {
      const legX = side * 1.35;
      const haloLeg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.08, 0.08), metalMat);
      haloLeg.position.set(legX, 0.54, 0);
      haloLeg.castShadow = true;
      backdropGroup.add(haloLeg);

      const haloFoot = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.22), metalMat);
      haloFoot.position.set(legX, 0.02, 0);
      haloFoot.receiveShadow = true;
      backdropGroup.add(haloFoot);
    }

    // ==========================================
    // 2. MODULAR SYNTH & AUDIO RACK TOWERS (LEFT & RIGHT)
    // ==========================================
    const createSynthRackTower = (xPos, rotY) => {
      const rackGroup = new THREE.Group();
      rackGroup.position.set(xPos, 0, 0.4);
      rackGroup.rotation.y = rotY;

      // 19-inch Flight Case Slanted Body
      const caseMat = new THREE.MeshStandardMaterial({ color: 0x0a0b12, roughness: 0.4, metalness: 0.6 });
      const rackCase = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.6, 0.75), caseMat);
      rackCase.position.y = 0.8;
      rackCase.castShadow = true;
      rackGroup.add(rackCase);

      // Aluminum Flight Case Edge Trims
      const edgeMat = new THREE.MeshStandardMaterial({ color: 0x44485a, metalness: 0.95, roughness: 0.2 });
      const topEdge = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.04, 0.78), edgeMat);
      topEdge.position.y = 1.6;
      rackGroup.add(topEdge);

      // Front Modular Panels (3 Synth Units)
      for (let unit = 0; unit < 3; unit++) {
        const uY = 0.35 + unit * 0.45;
        const panelFace = new THREE.Mesh(
          new THREE.BoxGeometry(0.78, 0.38, 0.04),
          new THREE.MeshStandardMaterial({ color: 0x181a26, metalness: 0.7, roughness: 0.3 })
        );
        panelFace.position.set(0, uY, 0.38);
        rackGroup.add(panelFace);

        // LED VU Meter Array per unit
        for (let v = 0; v < 6; v++) {
          const vuBar = new THREE.Mesh(
            new THREE.BoxGeometry(0.03, 0.22, 0.02),
            new THREE.MeshBasicMaterial({ color: v < 4 ? 0x00ff88 : (v === 4 ? 0xffaa00 : 0xff0044) })
          );
          vuBar.position.set(-0.28 + v * 0.06, uY, 0.41);
          rackGroup.add(vuBar);
          this.synthVUs.push(vuBar);
        }

        // Rotary Dials on Synth Panel
        for (let d = 0; d < 4; d++) {
          const dial = new THREE.Mesh(
            new THREE.CylinderGeometry(0.025, 0.025, 0.03, 12),
            new THREE.MeshStandardMaterial({ color: 0x00f0ff, emissive: 0x00f0ff, emissiveIntensity: 0.4 })
          );
          dial.rotation.x = Math.PI / 2;
          dial.position.set(0.12 + (d % 2) * 0.1, uY - 0.06 + Math.floor(d / 2) * 0.12, 0.41);
          rackGroup.add(dial);
        }
      }

      // Small Oscilloscope Display Screen on Top Unit
      const oscCanvas = document.createElement('canvas');
      oscCanvas.width = 256;
      oscCanvas.height = 128;
      const octx = oscCanvas.getContext('2d');
      octx.fillStyle = '#050c08';
      octx.fillRect(0, 0, 256, 128);
      octx.strokeStyle = '#00ff88';
      octx.lineWidth = 2;
      octx.beginPath();
      for (let ox = 0; ox < 256; ox += 8) {
        const oy = 64 + Math.sin(ox * 0.08) * 35;
        if (ox === 0) octx.moveTo(ox, oy);
        else octx.lineTo(ox, oy);
      }
      octx.stroke();

      const oscTex = new THREE.CanvasTexture(oscCanvas);
      const oscScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.32, 0.16),
        new THREE.MeshBasicMaterial({ map: oscTex })
      );
      oscScreen.position.set(0, 1.35, 0.41);
      rackGroup.add(oscScreen);

      backdropGroup.add(rackGroup);
    };

    createSynthRackTower(-2.1, Math.PI / 6);
    createSynthRackTower(2.1, -Math.PI / 6);

    // ==========================================
    // 3. MATRIX STROBE BLINDER ARRAY (CENTER BACKDROP + GROUNDED TRUSS FRAME)
    // ==========================================
    const blinderFrameZ = -0.38;
    const blinderZ = -0.30;
    const blinderMat = new THREE.MeshStandardMaterial({
      color: 0xffe066,
      emissive: 0xffe066,
      emissiveIntensity: 0.3,
      roughness: 0.1,
      metalness: 0.9
    });

    // Vertical support uprights grounded from y = 0 to y = 2.66 with floor base plates
    for (const col of [-1, 0, 1]) {
      const px = col * 0.65;
      const upright = new THREE.Mesh(new THREE.BoxGeometry(0.055, 2.66, 0.055), metalMat);
      upright.position.set(px, 1.33, blinderFrameZ);
      upright.castShadow = true;
      backdropGroup.add(upright);

      const footPlate = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.16), metalMat);
      footPlate.position.set(px, 0.0175, blinderFrameZ);
      footPlate.receiveShadow = true;
      backdropGroup.add(footPlate);
    }

    // Horizontal crossbars tying both rows of blinders together
    for (let row = 0; row < 2; row++) {
      const rowY = 1.8 + row * 0.65;
      const crossbar = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.055, 0.055), metalMat);
      crossbar.position.set(0, rowY, blinderFrameZ);
      crossbar.castShadow = true;
      backdropGroup.add(crossbar);
    }

    // Short rear tie-bars anchoring the blinder uprights directly to the lower arc of trussRing (z = 0)
    // On ring R = 1.9 centered at y = 2.4: y = 0.615 at x = ±0.65, and y = 0.50 at x = 0.
    for (const [tx, ty] of [[-0.65, 0.615], [0, 0.50], [0.65, 0.615]]) {
      const tieBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.38), metalMat);
      tieBar.position.set(tx, ty, -0.19);
      backdropGroup.add(tieBar);
    }

    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        const bGroup = new THREE.Group();
        bGroup.position.set((col - 1) * 0.65, 1.8 + row * 0.65, blinderZ);

        // Rear mounting bracket attaching housing to the crossbar
        const bracket = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.08, 8), metalMat);
        bracket.rotation.x = Math.PI / 2;
        bracket.position.z = -0.06;
        bGroup.add(bracket);

        const housing = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.22, 0.15, 6),
          metalMat
        );
        housing.rotation.x = Math.PI / 2;
        bGroup.add(housing);

        const blinderLens = new THREE.Mesh(new THREE.CircleGeometry(0.16, 16), blinderMat.clone());
        blinderLens.position.z = 0.08;
        bGroup.add(blinderLens);
        this.stageBlinders.push(blinderLens);

        backdropGroup.add(bGroup);
      }
    }

    // ==========================================
    // 4. STAGE CRYO CO2 JET NOZZLES (STAGE CORNERS)
    // ==========================================
    const createCryoJet = (xPos) => {
      const cryoGroup = new THREE.Group();
      cryoGroup.position.set(xPos, 0, 0.8);

      const barrel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.1, 0.45, 16),
        new THREE.MeshStandardMaterial({ color: 0x222432, metalness: 0.9, roughness: 0.2 })
      );
      barrel.position.y = 0.225;
      cryoGroup.add(barrel);

      const nozzleRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.075, 0.015, 8, 16),
        new THREE.MeshBasicMaterial({ color: 0x00f0ff })
      );
      nozzleRing.position.y = 0.44;
      nozzleRing.rotation.x = Math.PI / 2;
      cryoGroup.add(nozzleRing);

      backdropGroup.add(cryoGroup);
    };

    createCryoJet(-1.6);
    createCryoJet(1.6);

    this.group.add(backdropGroup);
  }

  drawLaptopScreen(audioAnalysis, isPlaying) {
    const ctx = this.laptopCtx;
    const w = this.laptopCanvas.width;
    const h = this.laptopCanvas.height;

    ctx.fillStyle = '#0e101a';
    ctx.fillRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 1;
    for (let y = 0; y < h; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Draw Live Audio Spectrum Waveform
    const raw = audioAnalysis.rawArray || [];
    const barW = w / 32;

    for (let i = 0; i < 32; i++) {
      const val = isPlaying ? (raw[i] || 0) : 0.05 + 0.05 * Math.sin(i * 0.5 + performance.now() * 0.003);
      const barH = val * (h * 0.7);

      const grad = ctx.createLinearGradient(0, h - barH, 0, h);
      grad.addColorStop(0, '#00f0ff');
      grad.addColorStop(0.6, '#9d4edd');
      grad.addColorStop(1, '#ff007f');

      ctx.fillStyle = grad;
      ctx.fillRect(i * barW + 2, h - barH - 20, barW - 4, barH);
    }

    // Header info text & Deck indicator
    ctx.font = 'bold 18px sans-serif';
    ctx.fillStyle = audioAnalysis.isCrossfading ? '#ff007f' : '#00f0ff';
    const deckInfo = audioAnalysis.isCrossfading 
      ? `MIXING: DECK ${audioAnalysis.activeDeck} ➔ DECK ${audioAnalysis.activeDeck === 'A' ? 'B' : 'A'} (${Math.round(audioAnalysis.crossfadeProgress * 100)}%)`
      : `DECK ${audioAnalysis.activeDeck || 'A'} ACTIVE // ON AIR`;
    ctx.fillText(deckInfo, 16, 30);

    ctx.font = '14px monospace';
    ctx.fillStyle = '#8a8d9b';
    ctx.fillText(`BPM: 128.0   VOL: ${Math.round(audioAnalysis.volume * 100)}%   EQ: BASS SWAP ON`, 16, 52);

    this.laptopTexture.needsUpdate = true;
  }
}
