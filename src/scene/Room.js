import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { getEpoxyFloorTextures, getConcreteWallTextures } from './PBRTextures.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export class Room {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.neonElements = [];
    this.cityBuildings = [];
    this.vipLights = [];
    this.wallWashNeonMats = [];
    this.columnLedMats = [];
    this.billboardNeonMats = [];
    this.skywayTrails = [];
    this.artLightboxMats = [];
    this.stageCanvas = null;
    this.stageTexture = null;
    this.stageCtx = null;
    this.stagePhase = 0;

    // Generative Wall Panels
    this.leftWallCanvas = null;
    this.leftWallCtx = null;
    this.leftWallTex = null;
    this.rightWallCanvas = null;
    this.rightWallCtx = null;
    this.rightWallTex = null;
    this.wallParticles = [];
    this.wallGenMode = 0;
    this.lastWallGenSwitch = 0;

    // Overhead Kinetic Ceiling LED Light Tubes (Mega-club array)
    this.ceilingTubes = [];
    this.ceilingTubeMats = [];

    this.init();
    this.scene.add(this.group);
  }

  init() {
    this.createFloor();
    this.createWalls();
    this.createGenerativeWallPanels();
    this.createCeilingTrusses();
    this.createCeilingLightTubes();
    this.createWindowAndSkyline();
    this.createAcousticPanels();
    this.createNeonSigns();
    this.createClubArtAndPosters();
    this.createVIPLounge();
    this.createStageScreen();
  }

  createFloor() {
    // 1. Planar floor reflector underneath the scuffed epoxy surface (subtle real-time reflections)
    this.floorReflector = null;
    try {
      const reflectorGeo = new THREE.PlaneGeometry(26, 24);
      this.floorReflector = new Reflector(reflectorGeo, {
        clipBias: 0.003,
        textureWidth: 512,
        textureHeight: 512,
        color: 0x2d3242,
        multisample: 0
      });
      this.floorReflector.rotation.x = -Math.PI / 2;
      this.floorReflector.position.y = -0.004;
      this.group.add(this.floorReflector);
    } catch (err) {
      console.warn('[Room] Planar floor reflector unavailable:', err.message);
      this.floorReflector = null;
    }

    // 2. Polished reflective epoxy nightclub floor (26m x 24m) with procedural PBR maps
    const floorGeo = new THREE.PlaneGeometry(26, 24);
    const floorPbr = getEpoxyFloorTextures();
    this.floorMat = new THREE.MeshStandardMaterial({
      color: 0x0e101d,
      roughness: 1.0,
      roughnessMap: floorPbr.roughnessMap,
      bumpMap: floorPbr.bumpMap,
      bumpScale: 0.015,
      metalness: 0.6,
      envMapIntensity: 0.72,
      transparent: !!this.floorReflector,
      opacity: this.floorReflector ? 0.86 : 1.0
    });
    const floor = new THREE.Mesh(floorGeo, this.floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.group.add(floor);

    // 2. Architectural Floor Line Insets (Separating Stage, Dancefloor, and Lounge)
    const lineMat = new THREE.MeshBasicMaterial({ color: 0x00d8ee, transparent: true, opacity: 0.36 });
    this.wallWashNeonMats.push(lineMat);

    // Stage border line
    const stageLine = new THREE.Mesh(new THREE.PlaneGeometry(16, 0.06), lineMat);
    stageLine.rotation.x = -Math.PI / 2;
    stageLine.position.set(0, 0.006, -1.2);
    this.group.add(stageLine);

    // Central circular glow ring around the DJ & dancefloor
    const ringGeo = new THREE.RingGeometry(4.2, 4.28, 64);
    const ringMesh = new THREE.Mesh(ringGeo, lineMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.set(0, 0.006, 3.5);
    this.group.add(ringMesh);

    // Outer dancefloor runway neon lines
    const leftRunway = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 14), lineMat);
    leftRunway.rotation.x = -Math.PI / 2;
    leftRunway.position.set(-5.8, 0.006, 4.0);
    const rightRunway = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 14), lineMat);
    rightRunway.rotation.x = -Math.PI / 2;
    rightRunway.position.set(5.8, 0.006, 4.0);
    this.group.add(leftRunway, rightRunway);

    // Cross-grid neon lines across the dancefloor perimeter
    for (let gz = -0.5; gz <= 8.5; gz += 1.8) {
      const gridLine = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 0.02), lineMat);
      gridLine.rotation.x = -Math.PI / 2;
      gridLine.position.set(0, 0.005, gz);
      this.group.add(gridLine);
    }
  }

  createWalls() {
    const concretePbr = getConcreteWallTextures();
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x20243c,
      roughness: 1.0,
      roughnessMap: concretePbr.roughnessMap,
      bumpMap: concretePbr.bumpMap,
      bumpScale: 0.03,
      metalness: 0.2,
      envMapIntensity: 0.8
    });

    // 1. Back Wall (behind DJ, with big window opening)
    const backLeftPillar = new THREE.Mesh(new THREE.BoxGeometry(7, 9, 0.4), wallMat);
    backLeftPillar.position.set(-8.5, 4.5, -9.8);
    backLeftPillar.receiveShadow = true;
    this.group.add(backLeftPillar);

    const backRightPillar = new THREE.Mesh(new THREE.BoxGeometry(7, 9, 0.4), wallMat);
    backRightPillar.position.set(8.5, 4.5, -9.8);
    backRightPillar.receiveShadow = true;
    this.group.add(backRightPillar);

    // Glowing vertical LED light battens on the window pillars
    const windowLedMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.85 });
    this.wallWashNeonMats.push(windowLedMat);

    const leftWindowLed = new THREE.Mesh(new THREE.BoxGeometry(0.06, 8.2, 0.06), windowLedMat);
    leftWindowLed.position.set(-5.0, 4.5, -9.6);
    const rightWindowLed = new THREE.Mesh(new THREE.BoxGeometry(0.06, 8.2, 0.06), windowLedMat);
    rightWindowLed.position.set(5.0, 4.5, -9.6);
    this.group.add(leftWindowLed, rightWindowLed);

    // Top window lintel
    const backTopLintel = new THREE.Mesh(new THREE.BoxGeometry(24, 1.8, 0.4), wallMat);
    backTopLintel.position.set(0, 8.1, -9.8);
    this.group.add(backTopLintel);

    // Bottom window sill
    const backBottomSill = new THREE.Mesh(new THREE.BoxGeometry(24, 1.2, 0.4), wallMat);
    backBottomSill.position.set(0, 0.6, -9.8);
    this.group.add(backBottomSill);

    // 2. Left Wall & Right Wall
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 9, 24), wallMat);
    leftWall.position.set(-12, 4.5, 2);
    leftWall.receiveShadow = true;
    this.group.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 9, 24), wallMat);
    rightWall.position.set(12, 4.5, 2);
    rightWall.receiveShadow = true;
    this.group.add(rightWall);

    // 3. Ceiling with concrete texture
    const ceilingMat = new THREE.MeshStandardMaterial({
      color: 0x141728,
      roughness: 1.0,
      roughnessMap: concretePbr.roughnessMap,
      bumpMap: concretePbr.bumpMap,
      bumpScale: 0.025,
      metalness: 0.18
    });
    const ceiling = new THREE.Mesh(new THREE.BoxGeometry(26, 0.4, 24), ceilingMat);
    ceiling.position.set(0, 9, 2);
    this.group.add(ceiling);

    // 4. Heavy Architectural Structural Columns (2 on Left, 2 on Right)
    const columnPositions = [
      { x: -11.7, z: -1.5 },
      { x: -11.7, z: 6.5 },
      { x: 11.7, z: -1.5 },
      { x: 11.7, z: 6.5 }
    ];

    const columnMat = new THREE.MeshStandardMaterial({
      color: 0x262b44,
      roughness: 1.0,
      roughnessMap: concretePbr.roughnessMap,
      bumpMap: concretePbr.bumpMap,
      bumpScale: 0.035,
      metalness: 0.32,
      envMapIntensity: 0.95
    });

    const columnLedMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    this.columnLedMats.push(columnLedMat);
    const steelTrimMat = new THREE.MeshStandardMaterial({ color: 0x161826, metalness: 0.9, roughness: 0.25 });
    const brassColMat = new THREE.MeshStandardMaterial({ color: 0xd4af6a, metalness: 0.9, roughness: 0.24 });

    columnPositions.forEach(pos => {
      // Main concrete pillar (1.2m wide, 9m tall, 0.8m deep)
      const colMesh = new THREE.Mesh(new THREE.BoxGeometry(0.8, 9, 1.2), columnMat);
      colMesh.position.set(pos.x, 4.5, pos.z);
      colMesh.castShadow = true;
      colMesh.receiveShadow = true;
      this.group.add(colMesh);

      // Architectural steel plinth base & top capital
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.45, 1.32), steelTrimMat);
      base.position.set(pos.x, 0.225, pos.z);
      this.group.add(base);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.36, 1.32), steelTrimMat);
      cap.position.set(pos.x, 8.62, pos.z);
      this.group.add(cap);

      // Brass mid-height accent collar band
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.05, 1.28), brassColMat);
      band.position.set(pos.x, 2.6, pos.z);
      this.group.add(band);

      // Recessed vertical RGB LED light slot running up the column
      const slotX = pos.x < 0 ? pos.x + 0.41 : pos.x - 0.41;
      const ledSlot = new THREE.Mesh(new THREE.BoxGeometry(0.04, 7.9, 0.08), columnLedMat);
      ledSlot.position.set(slotX, 4.45, pos.z);
      this.group.add(ledSlot);
    });

    // Architectural wall sconce uplighters / downlighters on wide rear window pillars (x = ±8.5)
    const sconceBodyMat = new THREE.MeshStandardMaterial({ color: 0x181b2a, metalness: 0.9, roughness: 0.25 });
    const sconceGlowMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this.wallWashNeonMats.push(sconceGlowMat);

    for (const wx of [-8.5, 8.5]) {
      const fixture = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.42, 0.16), sconceBodyMat);
      fixture.position.set(wx, 4.4, -9.52);
      this.group.add(fixture);

      const upCone = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.8, 16, 1, true), sconceGlowMat);
      upCone.position.set(wx, 6.0, -9.48);
      this.group.add(upCone);

      const downCone = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.8, 16, 1, true), sconceGlowMat);
      downCone.rotation.z = Math.PI;
      downCone.position.set(wx, 2.8, -9.48);
      this.group.add(downCone);
    }

    // 5. Continuous Floor and Ceiling LED Cove Washers (Скрытая подсветка стен)
    const coveLedMat = new THREE.MeshBasicMaterial({ color: 0xff007f, transparent: true, opacity: 0.85 });
    this.wallWashNeonMats.push(coveLedMat);

    // Bottom baseboard cove strips
    const baseLeft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 23.6), coveLedMat);
    baseLeft.position.set(-11.75, 0.04, 2);
    const baseRight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 23.6), coveLedMat);
    baseRight.position.set(11.75, 0.04, 2);
    const baseBack = new THREE.Mesh(new THREE.BoxGeometry(23.6, 0.06, 0.06), coveLedMat);
    baseBack.position.set(0, 0.04, -9.75);
    this.group.add(baseLeft, baseRight, baseBack);

    // Ceiling cornice cove strips
    const topLeft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 23.6), coveLedMat);
    topLeft.position.set(-11.75, 8.75, 2);
    const topRight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 23.6), coveLedMat);
    topRight.position.set(11.75, 8.75, 2);
    const topBack = new THREE.Mesh(new THREE.BoxGeometry(23.6, 0.06, 0.06), coveLedMat);
    topBack.position.set(0, 8.75, -9.75);
    this.group.add(topLeft, topRight, topBack);
  }

  createCeilingTrusses() {
    // Stage Lighting Aluminum Triangular Truss System (Y = 8.25)
    const trussMat = new THREE.MeshStandardMaterial({
      color: 0x242738,
      metalness: 0.95,
      roughness: 0.2
    });

    const trussGeos = [];

    // Helper to build a triangular truss segment
    const addTrussBeam = (x1, y, z1, x2, z2) => {
      const length = Math.hypot(x2 - x1, z2 - z1);
      const angle = Math.atan2(x2 - x1, z2 - z1);

      // 3 main tubular rails
      const r = 0.03;
      const railGeo = new THREE.CylinderGeometry(r, r, length, 8);

      // Top rail
      const g1 = railGeo.clone();
      g1.rotateX(Math.PI / 2);
      g1.rotateY(angle);
      g1.translate((x1 + x2) / 2, y + 0.18, (z1 + z2) / 2);
      trussGeos.push(g1);

      // Bottom left rail
      const g2 = railGeo.clone();
      g2.rotateX(Math.PI / 2);
      g2.rotateY(angle);
      g2.translate((x1 + x2) / 2 - 0.15 * Math.cos(angle), y - 0.12, (z1 + z2) / 2 + 0.15 * Math.sin(angle));
      trussGeos.push(g2);

      // Bottom right rail
      const g3 = railGeo.clone();
      g3.rotateX(Math.PI / 2);
      g3.rotateY(angle);
      g3.translate((x1 + x2) / 2 + 0.15 * Math.cos(angle), y - 0.12, (z1 + z2) / 2 - 0.15 * Math.sin(angle));
      trussGeos.push(g3);

      railGeo.dispose();
    };

    // 2 Longitudinal Main Trusses (along Z)
    addTrussBeam(-5.5, 8.25, -9.2, -5.5, 11.0);
    addTrussBeam(5.5, 8.25, -9.2, 5.5, 11.0);

    // 3 Cross-Stage Trusses (along X)
    addTrussBeam(-11.5, 8.25, -2.0, 11.5, -2.0); // Stage front
    addTrussBeam(-11.5, 8.25, 4.5, 11.5, 4.5);   // Dancefloor center
    addTrussBeam(-11.5, 8.25, 9.8, 11.5, 9.8);   // Rear stage

    const mergedTrusses = mergeGeometries(trussGeos);
    trussGeos.forEach(g => g.dispose());
    const trussMesh = new THREE.Mesh(mergedTrusses, trussMat);
    trussMesh.castShadow = true;
    this.group.add(trussMesh);

    // Suspension hanger rods anchoring overhead truss grid (top rail y = 8.43) to ceiling (bottom y = 8.80)
    const hangerGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.42, 6);
    const hangerPositions = [
      [-5.5, -2.0], [-5.5, 4.5], [-5.5, 9.8],
      [5.5, -2.0], [5.5, 4.5], [5.5, 9.8],
      [-5.5, -7.5], [5.5, -7.5]
    ];
    for (const [hx, hz] of hangerPositions) {
      const hanger = new THREE.Mesh(hangerGeo, trussMat);
      hanger.position.set(hx, 8.62, hz);
      this.group.add(hanger);
    }

    // Add Suspended PAR Stage Cans with Glowing Lens rings
    const parMat = new THREE.MeshStandardMaterial({ color: 0x11121a, metalness: 0.9, roughness: 0.3 });
    const lensMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    this.wallWashNeonMats.push(lensMat);

    const parPositions = [
      { x: -4.0, z: -2.0, rotX: Math.PI / 4, rotY: Math.PI / 6 },
      { x: 4.0, z: -2.0, rotX: Math.PI / 4, rotY: -Math.PI / 6 },
      { x: -3.0, z: 4.5, rotX: Math.PI / 6, rotY: Math.PI / 4 },
      { x: 3.0, z: 4.5, rotX: Math.PI / 6, rotY: -Math.PI / 4 },
      { x: 0.0, z: 4.5, rotX: 0, rotY: 0 }
    ];

    parPositions.forEach(p => {
      const parGroup = new THREE.Group();
      parGroup.position.set(p.x, 8.0, p.z);
      parGroup.rotation.set(p.rotX, p.rotY, 0);

      // Clamp & Body
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.45, 16), parMat);
      body.rotation.x = Math.PI / 2;
      parGroup.add(body);

      // Lens
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.13, 16), lensMat);
      lens.position.z = 0.23;
      parGroup.add(lens);

      // Mounting clamp bracket connecting PAR can to overhead truss rail (y = 8.13)
      const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.06), parMat);
      clamp.position.set(p.x, 8.10, p.z);
      this.group.add(clamp);

      this.group.add(parGroup);
    });
  }

  createWindowAndSkyline() {
    const skylineGroup = new THREE.Group();
    skylineGroup.position.set(0, 0, -14);

    // 1. Deep Cyberpunk Night Horizon Gradient Backdrop
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 1024;
    skyCanvas.height = 512;
    const sctx = skyCanvas.getContext('2d');

    const skyGrad = sctx.createLinearGradient(0, 0, 0, 512);
    skyGrad.addColorStop(0.0, '#03040a');
    skyGrad.addColorStop(0.4, '#0e081e');
    skyGrad.addColorStop(0.75, '#1e0836');
    skyGrad.addColorStop(0.92, '#ff0055');
    skyGrad.addColorStop(1.0, '#ffaa00');
    sctx.fillStyle = skyGrad;
    sctx.fillRect(0, 0, 1024, 512);

    // Add distant neon atmospheric glow & haze
    sctx.fillStyle = 'rgba(0, 240, 255, 0.12)';
    sctx.beginPath();
    sctx.arc(512, 450, 280, 0, Math.PI * 2);
    sctx.fill();

    const skyTex = new THREE.CanvasTexture(skyCanvas);
    const skyBackdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(54, 26),
      new THREE.MeshBasicMaterial({ map: skyTex })
    );
    skyBackdrop.position.set(0, 7.5, -4.5);
    skylineGroup.add(skyBackdrop);

    // 2. Procedural Glowing Cyberpunk Skyscraper Window Texture
    const winCanvas = document.createElement('canvas');
    winCanvas.width = 512;
    winCanvas.height = 512;
    const wctx = winCanvas.getContext('2d');
    wctx.fillStyle = '#06070d';
    wctx.fillRect(0, 0, 512, 512);

    const winPalette = ['#00f0ff', '#ff007f', '#ffd700', '#00ff88', '#ffffff', '#ff6600'];
    for (let wy = 12; wy < 500; wy += 20) {
      for (let wx = 12; wx < 500; wx += 16) {
        if (Math.random() < 0.42) {
          wctx.fillStyle = winPalette[Math.floor(Math.random() * winPalette.length)];
          wctx.shadowColor = wctx.fillStyle;
          wctx.shadowBlur = 6;
          wctx.fillRect(wx, wy, 8, 12);
        }
      }
    }
    const winTexture = new THREE.CanvasTexture(winCanvas);
    winTexture.wrapS = THREE.RepeatWrapping;
    winTexture.wrapT = THREE.RepeatWrapping;
    winTexture.repeat.set(1.5, 3.0);

    const buildingMat = new THREE.MeshStandardMaterial({
      color: 0x11131f,
      map: winTexture,
      roughness: 0.3,
      metalness: 0.7,
      emissive: 0x11131f,
      emissiveIntensity: 0.6
    });

    const windowColors = [0x00f0ff, 0xff007f, 0xffd000, 0x00ff88, 0xffffff];

    // 60 Skyscraper Towers with Varied Architecture
    const buildingGeos = [];
    for (let i = 0; i < 55; i++) {
      const width = 0.9 + Math.random() * 1.8;
      const height = 4.5 + Math.random() * 9.5;
      const depth = 0.9 + Math.random() * 1.8;
      const x = -22 + i * 0.8 + (Math.random() - 0.5) * 0.4;
      const z = (Math.random() - 0.5) * 4.0;

      const g = new THREE.BoxGeometry(width, height, depth);
      g.applyMatrix4(new THREE.Matrix4().makeTranslation(x, height / 2 - 1, z));
      buildingGeos.push(g);

      // Blinking rooftop aviation red beacons
      const beaconGeo = new THREE.SphereGeometry(0.08, 8, 8);
      const beaconCol = windowColors[Math.floor(Math.random() * windowColors.length)];
      const beaconMat = new THREE.MeshBasicMaterial({ color: beaconCol });
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.set(x, height - 0.9, z);
      skylineGroup.add(beacon);
      this.cityBuildings.push(beacon);
    }

    const mergedBuildings = mergeGeometries(buildingGeos);
    buildingGeos.forEach(g => g.dispose());
    skylineGroup.add(new THREE.Mesh(mergedBuildings, buildingMat));

    // 3. Glowing Holographic Rooftop Billboards Outside
    const createSkylineBillboard = (text, x, y, z, colorHex) => {
      const bCanvas = document.createElement('canvas');
      bCanvas.width = 512;
      bCanvas.height = 128;
      const bctx = bCanvas.getContext('2d');
      bctx.fillStyle = '#060812';
      bctx.fillRect(0, 0, 512, 128);
      bctx.font = '900 48px Orbitron, sans-serif';
      bctx.fillStyle = colorHex;
      bctx.shadowColor = colorHex;
      bctx.shadowBlur = 20;
      bctx.textAlign = 'center';
      bctx.textBaseline = 'middle';
      bctx.fillText(text, 256, 64);

      const bTex = new THREE.CanvasTexture(bCanvas);
      const bMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(3.6, 0.9),
        new THREE.MeshBasicMaterial({ map: bTex, transparent: true, opacity: 0.9 })
      );
      bMesh.position.set(x, y, z);
      skylineGroup.add(bMesh);
    };

    createSkylineBillboard('⚡ JMF 24/7 ⚡', -6.0, 9.5, -2.0, '#00f0ff');
    createSkylineBillboard('● CYBER RADIO ●', 5.5, 10.2, -1.5, '#ff007f');
    createSkylineBillboard('NEO TOKYO', 0.0, 11.5, -3.0, '#00ff88');

    // 4. Moving Aerial Vehicle Traffic / Light Trails outside
    const trailMat1 = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.8 });
    const trailMat2 = new THREE.MeshBasicMaterial({ color: 0xff0055, transparent: true, opacity: 0.8 });

    for (let t = 0; t < 6; t++) {
      const tMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.2, 8), t % 2 === 0 ? trailMat1 : trailMat2);
      tMesh.rotation.z = Math.PI / 2;
      const initialY = 3.5 + t * 1.1;
      const initialX = -18 + t * 6;
      tMesh.position.set(initialX, initialY, -1.0 + (t % 3) * 0.8);
      skylineGroup.add(tMesh);
      this.skywayTrails.push({ mesh: tMesh, speed: 0.08 + (t % 3) * 0.04, dir: t % 2 === 0 ? 1 : -1 });
    }

    // 5. Heavy Club Window Frame & Glass
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x1a1b26,
      metalness: 0.9,
      roughness: 0.2
    });
    const mullionGeos = [-4.5, -1.5, 1.5, 4.5].map(x => {
      const g = new THREE.BoxGeometry(0.14, 7, 0.2);
      g.applyMatrix4(new THREE.Matrix4().makeTranslation(x, 4.7, -9.8));
      return g;
    });
    const hGeo = new THREE.BoxGeometry(12, 0.14, 0.2);
    hGeo.applyMatrix4(new THREE.Matrix4().makeTranslation(0, 5.0, -9.8));
    mullionGeos.push(hGeo);
    const mergedMullions = mergeGeometries(mullionGeos);
    mullionGeos.forEach(g => g.dispose());
    this.group.add(new THREE.Mesh(mergedMullions, frameMat));

    // Glass pane (no transmission pass — avoids full-scene extra render every frame)
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x162b40,
      transparent: true,
      opacity: 0.24,
      roughness: 0.08,
      metalness: 0.25,
      envMapIntensity: 1.35,
      depthWrite: false
    });
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(12, 7), glassMat);
    glass.position.set(0, 4.7, -9.75);
    this.group.add(glass);

    this.group.add(skylineGroup);
  }

  createClubArtAndPosters() {
    // 4 Framed Backlit Rave Art Lightboxes (2 on left wall, 2 on right wall)
    const createLightbox = (title, sub, x, y, z, rotY, color1, color2) => {
      const pCanvas = document.createElement('canvas');
      pCanvas.width = 512;
      pCanvas.height = 768;
      const pctx = pCanvas.getContext('2d');

      // Dark metallic poster background
      const grad = pctx.createLinearGradient(0, 0, 512, 768);
      grad.addColorStop(0, '#06070e');
      grad.addColorStop(1, '#12081f');
      pctx.fillStyle = grad;
      pctx.fillRect(0, 0, 512, 768);

      // Cyber geometric graphics
      pctx.strokeStyle = color1;
      pctx.lineWidth = 4;
      pctx.shadowColor = color1;
      pctx.shadowBlur = 15;
      pctx.beginPath();
      pctx.arc(256, 355, 155, 0, Math.PI * 2);
      pctx.stroke();

      pctx.lineWidth = 2;
      pctx.beginPath();
      pctx.arc(256, 355, 112, 0, Math.PI * 2);
      pctx.stroke();

      // Perspective scanlines / synthwave grid below center ring
      pctx.strokeStyle = color2;
      pctx.lineWidth = 2;
      pctx.shadowColor = color2;
      pctx.shadowBlur = 10;
      pctx.beginPath();
      for (let i = 0; i < 12; i++) {
        pctx.moveTo(86, 448 + i * 16);
        pctx.lineTo(426, 448 + i * 16);
      }
      pctx.stroke();

      // Graphic equalizer bars across bottom third
      for (let b = 0; b < 14; b++) {
        const bh = 24 + Math.abs(Math.sin(b * 0.65 + title.length)) * 78;
        pctx.fillStyle = b % 2 === 0 ? color1 : color2;
        pctx.globalAlpha = 0.75;
        pctx.fillRect(88 + b * 24, 650 - bh, 14, bh);
      }
      pctx.globalAlpha = 1.0;

      // Inner border & corner registration brackets
      pctx.shadowBlur = 0;
      pctx.strokeStyle = 'rgba(255,255,255,0.22)';
      pctx.lineWidth = 2;
      pctx.strokeRect(24, 24, 464, 720);
      pctx.strokeStyle = color1;
      pctx.lineWidth = 4;
      for (const [cx, cy, dx, dy] of [[24,24,1,1],[488,24,-1,1],[24,744,1,-1],[488,744,-1,-1]]) {
        pctx.beginPath();
        pctx.moveTo(cx, cy + dy * 36);
        pctx.lineTo(cx, cy);
        pctx.lineTo(cx + dx * 36, cy);
        pctx.stroke();
      }

      // Poster Typography
      pctx.font = '900 36px Orbitron, sans-serif';
      pctx.fillStyle = '#ffffff';
      pctx.textAlign = 'center';
      pctx.fillText(title, 256, 120);

      pctx.font = '700 20px "Space Grotesk", sans-serif';
      pctx.fillStyle = color1;
      pctx.fillText(sub, 256, 170);

      pctx.font = '800 16px Orbitron, sans-serif';
      pctx.fillStyle = color2;
      pctx.fillText('JMF 24/7 SOUND SYSTEM', 256, 710);

      const pTex = new THREE.CanvasTexture(pCanvas);
      const pMat = new THREE.MeshStandardMaterial({
        map: pTex,
        emissive: 0x111122,
        emissiveIntensity: 0.6,
        roughness: 0.2,
        metalness: 0.8
      });
      this.artLightboxMats.push(pMat);

      // Poster Mesh
      const poster = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 3.0), pMat);
      poster.position.set(x, y, z);
      poster.rotation.y = rotY;
      this.group.add(poster);

      // Outer illuminated neon frame + dark backing (poster sits proud of backing with zero z-fighting)
      const frameMat = new THREE.MeshBasicMaterial({ color: color1 });
      this.wallWashNeonMats.push(frameMat);

      const frameBox = new THREE.Mesh(new THREE.BoxGeometry(2.08, 3.08, 0.06), new THREE.MeshStandardMaterial({ color: 0x06070c }));
      frameBox.position.set(x + (rotY > 0 ? -0.04 : 0.04), y, z);
      frameBox.rotation.y = rotY;
      this.group.add(frameBox);

      const neonBorder = new THREE.Mesh(new THREE.BoxGeometry(2.14, 3.14, 0.02), frameMat);
      neonBorder.position.set(x + (rotY > 0 ? -0.055 : 0.055), y, z);
      neonBorder.rotation.y = rotY;
      this.group.add(neonBorder);
    };

    // Bay 1 (z = -9.2..-2.1, behind stage columns) — clear of LED wall screen & acoustic panels
    createLightbox('UNDERGROUND', 'LIVE ELECTRONIC SETS', -11.72, 4.6, -4.2, Math.PI / 2, '#00f0ff', '#ff007f');
    createLightbox('CYBER SESSIONS', 'TOKYO NIGHTS & BASS', 11.72, 4.6, -4.2, -Math.PI / 2, '#ff007f', '#00f0ff');

    // Bay 3 (z = +7.1..+11.0, toward main stage) — symmetric, no overlap with LED wall screen
    createLightbox('ACID MATRIX', 'ANALOG MODULAR SYNTH', -11.72, 4.6, 9.0, Math.PI / 2, '#00ff88', '#ffd700');
    createLightbox('DEEP SUB', 'PRO HARDWARE BROADCAST', 11.72, 4.6, 9.0, -Math.PI / 2, '#9d4edd', '#00f0ff');
  }

  createAcousticPanels() {
    const foamMat = new THREE.MeshStandardMaterial({
      color: 0x181824,
      roughness: 0.95,
      metalness: 0.05
    });

    // Placed cleanly in the rear window-side bay (z = -7.6, clear of both columns and posters)
    const acFrameMat = new THREE.MeshStandardMaterial({ color: 0x0d0f18, metalness: 0.82, roughness: 0.32 });
    const createPanelGrid = (wallX, rotY) => {
      const panelGroup = new THREE.Group();
      const backplate = new THREE.Mesh(new THREE.BoxGeometry(3.55, 3.65, 0.04), acFrameMat);
      backplate.position.set(0, 4.45, -0.04);
      panelGroup.add(backplate);

      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
          const panel = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.88, 0.12), foamMat);
          panel.position.set((col - 1) * 1.12, 3.3 + row * 1.15, 0.02);
          panel.rotation.z = (row + col) % 2 === 0 ? 0 : Math.PI / 4;
          panelGroup.add(panel);
        }
      }
      panelGroup.position.set(wallX, 0, -7.6);
      panelGroup.rotation.y = rotY;
      this.group.add(panelGroup);
    };

    createPanelGrid(-11.75, Math.PI / 2);
    createPanelGrid(11.75, -Math.PI / 2);
  }

  createNeonSigns() {
    // "JMF RADIO - ON AIR" glowing sign above the window
    const signBacking = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 1.4, 0.1),
      new THREE.MeshStandardMaterial({ color: 0x050508, roughness: 0.5 })
    );
    signBacking.position.set(0, 8.0, -9.5);
    this.group.add(signBacking);

    // Neon tubes border (full rectangle, stepped slightly proud of signMesh to prevent z-fighting)
    const borderMat = new THREE.MeshBasicMaterial({ color: 0xff0044 });
    const borderTop = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.05, 0.04), borderMat);
    borderTop.position.set(0, 8.66, -9.41);
    const borderBottom = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.05, 0.04), borderMat);
    borderBottom.position.set(0, 7.34, -9.41);
    const borderLeft = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.37, 0.04), borderMat);
    borderLeft.position.set(-2.575, 8.0, -9.41);
    const borderRight = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.37, 0.04), borderMat);
    borderRight.position.set(2.575, 8.0, -9.41);
    this.group.add(borderTop, borderBottom, borderLeft, borderRight);

    // Glowing JMF RADIO canvas texture
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 1024;
    signCanvas.height = 256;
    const ctx = signCanvas.getContext('2d');
    
    ctx.fillStyle = '#050508';
    ctx.fillRect(0, 0, 1024, 256);
    
    ctx.font = '900 80px Orbitron, sans-serif';
    ctx.fillStyle = '#00f0ff';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 24;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('JMF RADIO', 512, 90);
    
    ctx.font = '800 36px Orbitron, sans-serif';
    ctx.fillStyle = '#ff0044';
    ctx.shadowColor = '#ff0044';
    ctx.shadowBlur = 18;
    ctx.fillText('● 24/7 LIVE ON AIR ●', 512, 180);

    const signTexture = new THREE.CanvasTexture(signCanvas);
    const signTextMat = new THREE.MeshBasicMaterial({ map: signTexture, transparent: true });
    const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 1.15), signTextMat);
    signMesh.position.set(0, 8.0, -9.435);
    this.group.add(signMesh);

    // Decorative wall neon equalizer bars mounted symmetrically BELOW both LED screens (y = 2.0, z = +0.5..+4.5)
    const eqNeonMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const eqGeos = [];
    for (const wx of [-11.74, 11.74]) {
      for (let i = 0; i < 9; i++) {
        const height = 0.65 + Math.sin(i * 0.7) * 0.45;
        const g = new THREE.BoxGeometry(0.05, height, 0.14);
        g.applyMatrix4(new THREE.Matrix4().makeTranslation(wx, 2.0, 0.5 + i * 0.5));
        eqGeos.push(g);
      }
    }
    const mergedEqBars = mergeGeometries(eqGeos);
    eqGeos.forEach(g => g.dispose());
    this.group.add(new THREE.Mesh(mergedEqBars, eqNeonMat));
    this.neonElements.push(eqNeonMat);
  }

  createVipLeatherTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#1b1426';
    ctx.fillRect(0, 0, 256, 256);

    // Subtle diamond-tufted leather stitching
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.lineWidth = 2;
    for (let x = -256; x < 512; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 256, 256);
      ctx.moveTo(x + 256, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }

    // Tuft buttons at intersections
    ctx.fillStyle = '#0e0a14';
    for (let y = 24; y < 256; y += 48) {
      for (let x = 24; x < 256; x += 48) {
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 1);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  createVipRugTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#140f1d';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle plush woven grain
    for (let i = 0; i < 600; i++) {
      const rx = (i * 73) % 512;
      const ry = (i * 137) % 512;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.02)' : 'rgba(157, 78, 221, 0.03)';
      ctx.fillRect(rx, ry, 18, 2);
    }

    // Inner gold/neon art-deco border
    ctx.strokeStyle = 'rgba(255, 208, 0, 0.55)';
    ctx.lineWidth = 5;
    ctx.strokeRect(20, 20, 472, 472);
    ctx.strokeStyle = 'rgba(255, 0, 127, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(34, 34, 444, 444);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  createVIPLounge() {
    // VIP Section located on the left side (x = -7.5, z = 3.5), facing dancefloor (+X in world)
    const vipGroup = new THREE.Group();
    vipGroup.position.set(-7.5, 0, 3.5);
    vipGroup.rotation.y = Math.PI / 2;

    const RUG_TOP = 0.024;
    const leatherTex = this.createVipLeatherTexture();
    const leatherMat = new THREE.MeshStandardMaterial({
      map: leatherTex,
      roughness: 0.45,
      metalness: 0.2
    });
    const leatherSolidMat = new THREE.MeshStandardMaterial({
      color: 0x16121f,
      roughness: 0.5,
      metalness: 0.2
    });
    const cushionMat = new THREE.MeshStandardMaterial({
      color: 0x9d4edd,
      roughness: 0.65
    });
    const cushionAccentMat = new THREE.MeshStandardMaterial({
      color: 0xff007f,
      roughness: 0.62
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd4af6a,
      metalness: 0.92,
      roughness: 0.22
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x0d0e16,
      metalness: 0.85,
      roughness: 0.3
    });
    const underGlowMat = new THREE.MeshBasicMaterial({ color: 0xff007f });
    const velvetMat = new THREE.MeshStandardMaterial({ color: 0x8c1240, roughness: 0.8 });

    // 0. Plush VIP Area Rug anchoring the whole lounge zone
    const rug = new THREE.Mesh(
      new THREE.BoxGeometry(4.8, RUG_TOP, 3.9),
      new THREE.MeshStandardMaterial({ map: this.createVipRugTexture(), roughness: 0.9, metalness: 0.05 })
    );
    rug.position.set(0, RUG_TOP / 2, 1.2);
    rug.receiveShadow = true;
    vipGroup.add(rug);

    // Helper: Build a grounded tufted leather VIP sofa with brass feet, under-glow, arms & pillows
    const buildSofa = (width, zCenter, facingSign, pillowCount) => {
      const sGroup = new THREE.Group();
      sGroup.position.set(0, RUG_TOP, zCenter);
      if (facingSign < 0) sGroup.rotation.y = Math.PI;

      // Short brass feet (y = 0..0.06)
      for (const fx of [-width / 2 + 0.16, width / 2 - 0.16]) {
        for (const fz of [-0.42, 0.42]) {
          const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.025, 0.06, 10), brassMat);
          foot.position.set(fx, 0.03, fz);
          sGroup.add(foot);
        }
      }

      // Base seat frame + tufted seat cushion (y = 0.06..0.44)
      const seatBase = new THREE.Mesh(new THREE.BoxGeometry(width, 0.22, 1.06), leatherSolidMat);
      seatBase.position.set(0, 0.17, 0);
      seatBase.castShadow = true;
      seatBase.receiveShadow = true;
      sGroup.add(seatBase);

      const seatTop = new THREE.Mesh(new THREE.BoxGeometry(width - 0.06, 0.16, 1.0), leatherMat);
      seatTop.position.set(0, 0.36, 0.02);
      seatTop.receiveShadow = true;
      sGroup.add(seatTop);

      // Subtle under-sofa neon accent strip
      const glow = new THREE.Mesh(new THREE.BoxGeometry(width - 0.2, 0.022, 0.025), underGlowMat);
      glow.position.set(0, 0.07, 0.51);
      sGroup.add(glow);

      // Tufted backrest (y = 0.06..1.04) with brass top cap trim
      const back = new THREE.Mesh(new THREE.BoxGeometry(width, 0.98, 0.30), leatherMat);
      back.position.set(0, 0.55, -0.40);
      sGroup.add(back);

      const backTrim = new THREE.Mesh(new THREE.BoxGeometry(width + 0.02, 0.03, 0.32), brassMat);
      backTrim.position.set(0, 1.04, -0.40);
      sGroup.add(backTrim);

      // Both armrests (y = 0.06..0.68)
      for (const side of [-1, 1]) {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.62, 1.06), leatherSolidMat);
        arm.position.set(side * (width / 2 - 0.12), 0.37, 0);
        sGroup.add(arm);
      }

      // Throw pillows resting cleanly on seatTop top surface (y = 0.44)
      const usableW = width - 0.9;
      for (let c = 0; c < pillowCount; c++) {
        const px = pillowCount === 1 ? 0 : -usableW / 2 + (c / (pillowCount - 1)) * usableW;
        const pMat = c % 2 === 0 ? cushionMat : cushionAccentMat;
        const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.38, 0.14), pMat);
        pillow.position.set(px, 0.625, -0.18);
        pillow.rotation.x = -0.22;
        sGroup.add(pillow);
      }

      vipGroup.add(sGroup);
    };

    // 1. Rear Main VIP Sofa (z = 0, facing +Z toward coffee table)
    buildSofa(4.2, 0, 1, 4);

    // 2. Facing VIP Sofa (z = 2.4, facing -Z toward coffee table)
    buildSofa(3.0, 2.4, -1, 3);

    // 3. Sleek VIP Glass Coffee Table seated flush on rug (y = RUG_TOP)
    const tableBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 0.40, 0.80),
      darkMetalMat
    );
    tableBase.position.set(0, RUG_TOP + 0.20, 1.2); // y = 0.024..0.424
    tableBase.castShadow = true;
    tableBase.receiveShadow = true;
    vipGroup.add(tableBase);

    const tableTrim = new THREE.Mesh(
      new THREE.BoxGeometry(2.18, 0.028, 0.83),
      brassMat
    );
    tableTrim.position.set(0, RUG_TOP + 0.12, 1.2);
    vipGroup.add(tableTrim);

    // 4 short brass risers bridging base (0.424) flush to glass top bottom (0.444)
    for (const rx of [-0.95, 0.95]) {
      for (const rz of [0.88, 1.52]) {
        const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.022, 10), brassMat);
        riser.position.set(rx, RUG_TOP + 0.41, rz);
        vipGroup.add(riser);
      }
    }

    const tableMat = new THREE.MeshStandardMaterial({
      color: 0x161c2e,
      transparent: true,
      opacity: 0.56,
      roughness: 0.08,
      metalness: 0.35,
      envMapIntensity: 1.4
    });
    const tableTopY = RUG_TOP + 0.464; // top surface = 0.488
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.044, 1.0), tableMat);
    tableTop.position.set(0, RUG_TOP + 0.442, 1.2); // bottom = 0.420 (seats on base/risers), top = 0.464
    vipGroup.add(tableTop);

    const TABLE_TOP_Y = RUG_TOP + 0.464;

    // Brass perimeter edge around glass tabletop
    for (const sz of [0.70, 1.70]) {
      const edge = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.018, 0.018), brassMat);
      edge.position.set(0, TABLE_TOP_Y - 0.012, sz);
      vipGroup.add(edge);
    }

    // Designer glowing cordless table lamp seated flush on tabletop
    const lampFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.02, 16), brassMat);
    lampFoot.position.set(0, TABLE_TOP_Y + 0.01, 1.2);
    const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.14, 12), brassMat);
    lampStem.position.set(0, TABLE_TOP_Y + 0.09, 1.2);
    const tableLampMat = new THREE.MeshStandardMaterial({
      color: 0xff007f,
      emissive: 0xff007f,
      emissiveIntensity: 0.85,
      roughness: 0.18
    });
    const lampShade = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.105, 0.11, 20), tableLampMat);
    lampShade.position.set(0, TABLE_TOP_Y + 0.185, 1.2);
    vipGroup.add(lampFoot, lampStem, lampShade);
    this.vipLights.push(tableLampMat);

    // VIP Bottle Service: chrome ice bucket + champagne bottle
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e6f0, metalness: 0.95, roughness: 0.12 });
    const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.085, 0.18, 18), chromeMat);
    bucket.position.set(-0.62, TABLE_TOP_Y + 0.09, 1.15);
    const ice = new THREE.Mesh(
      new THREE.CylinderGeometry(0.102, 0.102, 0.02, 16),
      new THREE.MeshStandardMaterial({ color: 0xd8f4ff, roughness: 0.25, metalness: 0.1 })
    );
    ice.position.set(-0.62, TABLE_TOP_Y + 0.165, 1.15);
    const champBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.042, 0.18, 12),
      new THREE.MeshStandardMaterial({ color: 0x163822, roughness: 0.18, metalness: 0.35 })
    );
    champBody.position.set(-0.62, TABLE_TOP_Y + 0.18, 1.15);
    const champNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.036, 0.10, 12),
      brassMat
    );
    champNeck.position.set(-0.62, TABLE_TOP_Y + 0.32, 1.15);
    vipGroup.add(bucket, ice, champBody, champNeck);

    // 4 champagne flutes seated cleanly on tabletop
    const fluteMat = new THREE.MeshStandardMaterial({ color: 0xffe699, transparent: true, opacity: 0.85, roughness: 0.1, metalness: 0.2 });
    for (const [fx, fz] of [[-0.36, 1.32], [0.42, 1.06], [0.64, 1.28], [0.84, 1.10]]) {
      const fBase = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.008, 12), chromeMat);
      fBase.position.set(fx, TABLE_TOP_Y + 0.004, fz);
      const fStem = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.07, 8), chromeMat);
      fStem.position.set(fx, TABLE_TOP_Y + 0.042, fz);
      const fBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.012, 0.085, 12), fluteMat);
      fBowl.position.set(fx, TABLE_TOP_Y + 0.115, fz);
      vipGroup.add(fBase, fStem, fBowl);
    }

    // 4. Grounded Feature Backdrop Wall & Framed VIP Neon Sign (replaces floating sign)
    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 3.6, 0.14),
      darkMetalMat
    );
    backWall.position.set(0, 1.8, -0.78);
    backWall.receiveShadow = true;
    vipGroup.add(backWall);

    for (const rx of [-1.45, -0.72, 0, 0.72, 1.45]) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.04, 3.4, 0.04), brassMat);
      slat.position.set(rx, 1.75, -0.69);
      vipGroup.add(slat);
    }

    const vipCanvas = document.createElement('canvas');
    vipCanvas.width = 512;
    vipCanvas.height = 128;
    const vctx = vipCanvas.getContext('2d');
    vctx.fillStyle = '#08060f';
    vctx.fillRect(0, 0, 512, 128);
    vctx.strokeStyle = '#ffd000';
    vctx.lineWidth = 5;
    vctx.strokeRect(8, 8, 496, 112);
    vctx.font = '900 48px Orbitron, sans-serif';
    vctx.fillStyle = '#ffd000';
    vctx.shadowColor = '#ffd000';
    vctx.shadowBlur = 16;
    vctx.textAlign = 'center';
    vctx.textBaseline = 'middle';
    vctx.fillText('VIP LOUNGE', 256, 64);

    const vipTexture = new THREE.CanvasTexture(vipCanvas);
    vipTexture.colorSpace = THREE.SRGBColorSpace;
    const vipSignMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4, 0.6),
      new THREE.MeshBasicMaterial({ map: vipTexture })
    );
    vipSignMesh.position.set(0, 2.75, -0.655);
    vipGroup.add(vipSignMesh);

    // 5. VIP Velvet Rope Stanchions along the stage-facing edge (local x = +2.35)
    const stanchionZs = [-0.2, 1.2, 2.6];
    for (const sz of stanchionZs) {
      const stBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.03, 16), brassMat);
      stBase.position.set(2.35, 0.015, sz);
      const stPole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.88, 12), brassMat);
      stPole.position.set(2.35, 0.455, sz);
      const stBall = new THREE.Mesh(new THREE.SphereGeometry(0.034, 12, 12), brassMat);
      stBall.position.set(2.35, 0.91, sz);
      vipGroup.add(stBase, stPole, stBall);
    }
    for (let i = 0; i < stanchionZs.length - 1; i++) {
      const z1 = stanchionZs[i];
      const z2 = stanchionZs[i + 1];
      const ropeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(2.35, 0.80, z1),
        new THREE.Vector3(2.35, 0.56, (z1 + z2) / 2),
        new THREE.Vector3(2.35, 0.80, z2)
      ]);
      const rope = new THREE.Mesh(new THREE.TubeGeometry(ropeCurve, 16, 0.022, 8, false), velvetMat);
      vipGroup.add(rope);
    }

    this.group.add(vipGroup);
  }

  createStageScreen() {
    const stageGroup = new THREE.Group();
    stageGroup.position.set(0, 0, 11.2);

    // 1. Massive LED Stage Backdrop Screen (1024x512 Canvas)
    this.stageCanvas = document.createElement('canvas');
    this.stageCanvas.width = 1024;
    this.stageCanvas.height = 512;
    this.stageCtx = this.stageCanvas.getContext('2d');

    this.stageTexture = new THREE.CanvasTexture(this.stageCanvas);
    this.stageTexture.minFilter = THREE.LinearFilter;
    this.stageTexture.magFilter = THREE.LinearFilter;

    const screenGeo = new THREE.PlaneGeometry(10.5, 5.2);
    const screenMat = new THREE.MeshBasicMaterial({
      map: this.stageTexture,
      side: THREE.FrontSide
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 4.4, -0.1);
    screenMesh.rotation.y = Math.PI; // Face towards DJ booth and dance floor
    stageGroup.add(screenMesh);

    // 2. Heavy Stage Screen Frame / Bezel
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x07080f,
      metalness: 0.9,
      roughness: 0.2
    });
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.2, 0.3), frameMat);
    frameTop.position.set(0, 7.1, 0);
    const frameBottom = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.3, 0.3), frameMat);
    frameBottom.position.set(0, 1.7, 0);
    const frameLeft = new THREE.Mesh(new THREE.BoxGeometry(0.3, 5.6, 0.3), frameMat);
    frameLeft.position.set(-5.35, 4.4, 0);
    const frameRight = new THREE.Mesh(new THREE.BoxGeometry(0.3, 5.6, 0.3), frameMat);
    frameRight.position.set(5.35, 4.4, 0);
    stageGroup.add(frameTop, frameBottom, frameLeft, frameRight);

    // 3. Full Neon Outline Trim around stage screen (stepped slightly proud at z = -0.16 to avoid z-fighting)
    const trimMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    this.wallWashNeonMats.push(trimMat);
    const trimTop = new THREE.Mesh(new THREE.BoxGeometry(10.7, 0.04, 0.04), trimMat);
    trimTop.position.set(0, 7.0, -0.16);
    const trimBot = new THREE.Mesh(new THREE.BoxGeometry(10.7, 0.04, 0.04), trimMat);
    trimBot.position.set(0, 1.82, -0.16);
    const trimLeft = new THREE.Mesh(new THREE.BoxGeometry(0.04, 5.22, 0.04), trimMat);
    trimLeft.position.set(-5.22, 4.41, -0.16);
    const trimRight = new THREE.Mesh(new THREE.BoxGeometry(0.04, 5.22, 0.04), trimMat);
    trimRight.position.set(5.22, 4.41, -0.16);
    stageGroup.add(trimTop, trimBot, trimLeft, trimRight);

    // 4. Elevated Club Stage Platform with illuminated front nosing & 4 steel support columns
    const stageRiser = new THREE.Mesh(
      new THREE.BoxGeometry(12.0, 0.5, 2.5),
      new THREE.MeshStandardMaterial({ color: 0x0d0e18, metalness: 0.7, roughness: 0.3 })
    );
    stageRiser.position.set(0, 0.25, -1.0);
    stageGroup.add(stageRiser);

    const riserLed = new THREE.Mesh(new THREE.BoxGeometry(12.02, 0.04, 0.04), trimMat);
    riserLed.position.set(0, 0.48, -2.26);
    stageGroup.add(riserLed);

    const riserBaseLed = new THREE.Mesh(new THREE.BoxGeometry(12.02, 0.03, 0.04), trimMat);
    riserBaseLed.position.set(0, 0.025, -2.26);
    stageGroup.add(riserBaseLed);

    for (const sx of [-5.35, -1.8, 1.8, 5.35]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.12, 0.24), frameMat);
      col.position.set(sx, 1.04, 0);
      stageGroup.add(col);
    }

    // 5. Left & Right Neon Wall Banners
    const createNeonBanner = (text, xPos, colorHex) => {
      const bannerCanvas = document.createElement('canvas');
      bannerCanvas.width = 512;
      bannerCanvas.height = 128;
      const bCtx = bannerCanvas.getContext('2d');
      bCtx.fillStyle = '#05060d';
      bCtx.fillRect(0, 0, 512, 128);
      bCtx.font = '900 44px Orbitron, sans-serif';
      bCtx.fillStyle = colorHex;
      bCtx.shadowColor = colorHex;
      bCtx.shadowBlur = 18;
      bCtx.textAlign = 'center';
      bCtx.textBaseline = 'middle';
      bCtx.fillText(text, 256, 64);

      const bannerTex = new THREE.CanvasTexture(bannerCanvas);
      const bannerFrame = new THREE.Mesh(
        new THREE.BoxGeometry(3.72, 1.02, 0.08),
        new THREE.MeshStandardMaterial({ color: 0x0c0e18, metalness: 0.85, roughness: 0.3 })
      );
      bannerFrame.position.set(xPos + (xPos < 0 ? -0.045 : 0.045), 7.35, 2.5);
      bannerFrame.rotation.y = xPos < 0 ? Math.PI / 2 : -Math.PI / 2;
      this.group.add(bannerFrame);

      const bannerMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(3.6, 0.9),
        new THREE.MeshBasicMaterial({ map: bannerTex })
      );
      // Positioned cleanly ABOVE the center generative LED wall screen (top edge y = 6.50)
      bannerMesh.position.set(xPos, 7.35, 2.5);
      bannerMesh.rotation.y = xPos < 0 ? Math.PI / 2 : -Math.PI / 2;
      this.group.add(bannerMesh);
    };

    createNeonBanner('VIP LOUNGE', -11.75, '#ff007f');
    createNeonBanner('COCKTAIL BAR', 11.75, '#00f0ff');

    this.group.add(stageGroup);
    this.drawInitialStageScreen();
  }

  setTrackInfo(currentTrack, nextTrack, elapsedTime, duration) {
    this.currentTrack = currentTrack;
    this.nextTrack = nextTrack;
    this.elapsedTime = elapsedTime || 0;
    this.duration = duration || 180;
  }

  drawInitialStageScreen() {
    if (!this.stageCtx) return;
    const ctx = this.stageCtx;
    ctx.fillStyle = '#05060c';
    ctx.fillRect(0, 0, 1024, 512);

    ctx.font = '900 76px Orbitron, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 24;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('JMF RADIO', 512, 180);

    ctx.font = '700 22px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#00f0ff';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 12;
    ctx.fillText('● 24/7 PRO VIRTUAL DJ ● ON AIR ●', 512, 240);

    if (this.stageTexture) this.stageTexture.needsUpdate = true;
  }

  updateStageScreen(audioAnalysis, themeColors) {
    if (!this.stageCtx) return;
    const now = performance.now();
    // Throttle 1024x512 stage canvas redraws to ~24 FPS to protect GPU texture upload bandwidth
    if (this.lastStageDraw && (now - this.lastStageDraw < 42)) return;
    this.lastStageDraw = now;
    const ctx = this.stageCtx;
    const w = 1024;
    const h = 512;

    if (this.vjMode === undefined) {
      this.vjMode = 0;
      this.lastVJSwitch = now;
      this.spectrumPeaks = new Float32Array(48);
      this.scrollTickerX = 0;
      this.radialAngle = 0;
    }

    if (now - this.lastVJSwitch > 18000 || (audioAnalysis.bass > 0.88 && Math.random() < 0.03 && now - this.lastVJSwitch > 5000)) {
      this.vjMode = (this.vjMode + 1) % 5;
      this.lastVJSwitch = now;
    }

    const primaryHex = themeColors ? '#' + themeColors.primary.toString(16).padStart(6, '0') : '#00f0ff';
    const subHex = themeColors ? '#' + themeColors.secondary.toString(16).padStart(6, '0') : '#ff007f';
    const accentHex = themeColors ? '#' + themeColors.accent.toString(16).padStart(6, '0') : '#9d4edd';

    // Dark motion blur trails
    ctx.fillStyle = 'rgba(5, 6, 14, 0.28)';
    ctx.fillRect(0, 0, w, h);

    const bass = audioAnalysis.bass || 0;
    const beat = audioAnalysis.beat || 0;
    const treble = audioAnalysis.treble || 0;
    const raw = audioAnalysis.rawArray || [];
    const time = now * 0.002;

    // VJ BACKGROUNDS
    if (this.vjMode === 0) {
      // 1. Cyber Waves
      ctx.lineWidth = 3 + bass * 4;
      for (let wave = 0; wave < 4; wave++) {
        ctx.beginPath();
        ctx.strokeStyle = wave % 2 === 0 ? primaryHex : subHex;
        ctx.shadowColor = ctx.strokeStyle;
        ctx.shadowBlur = 14 + bass * 16;
        for (let x = 0; x < w; x += 16) {
          const freqVal = raw[(x / w * 32) | 0] || 0;
          const y = h / 2 + Math.sin(x * 0.015 + time * 2 + wave) * (40 + bass * 70) + (freqVal / 255) * 50;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    } else if (this.vjMode === 1) {
      // 2. High-Density EQ Spectrum Bars
      const numBars = 40;
      const barW = (w - 120) / numBars;
      for (let i = 0; i < numBars; i++) {
        const rawVal = raw[i % raw.length] || 0;
        const targetH = (rawVal / 255) * 260 * (1.0 + bass * 0.5);
        this.spectrumPeaks[i] = Math.max(targetH, (this.spectrumPeaks[i] || 0) * 0.92);

        const bx = 60 + i * barW;
        const by = h - 60 - this.spectrumPeaks[i];

        const barGrad = ctx.createLinearGradient(0, by, 0, h - 60);
        barGrad.addColorStop(0, subHex);
        barGrad.addColorStop(0.5, primaryHex);
        barGrad.addColorStop(1, 'rgba(0, 240, 255, 0.1)');

        ctx.fillStyle = barGrad;
        ctx.shadowColor = primaryHex;
        ctx.shadowBlur = 10;
        ctx.fillRect(bx + 2, by, barW - 4, this.spectrumPeaks[i]);
      }
    } else if (this.vjMode === 2) {
      // 3. Hyperspace Cyber Grid
      ctx.strokeStyle = primaryHex;
      ctx.shadowColor = primaryHex;
      ctx.shadowBlur = 12;
      ctx.lineWidth = 1.5;
      const horizonY = h * 0.45;

      for (let x = -w; x < w * 2; x += 64) {
        ctx.beginPath();
        ctx.moveTo(w / 2, horizonY);
        ctx.lineTo(x + Math.sin(time) * 40, h);
        ctx.stroke();
      }
      for (let y = horizonY; y < h; y += 24 + bass * 12) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    } else if (this.vjMode === 3) {
      // 4. Radial Pulse Rings
      this.radialAngle += 0.02 + bass * 0.04;
      const cx = w / 2;
      const cy = h / 2;
      for (let r = 0; r < 5; r++) {
        const radius = (r * 50 + (time * 80) % 250) * (1.0 + bass * 0.3);
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = r % 2 === 0 ? primaryHex : subHex;
        ctx.shadowColor = ctx.strokeStyle;
        ctx.shadowBlur = 16;
        ctx.lineWidth = 2 + beat * 4;
        ctx.stroke();
      }
    } else {
      // 5. Lissajous Vector Scope
      ctx.lineWidth = 3;
      ctx.strokeStyle = accentHex;
      ctx.shadowColor = accentHex;
      ctx.shadowBlur = 20;
      ctx.beginPath();
      for (let t = 0; t < Math.PI * 2; t += 0.05) {
        const x = w / 2 + Math.sin(t * 3 + time * 3) * (180 + bass * 60);
        const y = h / 2 + Math.cos(t * 2 + time * 2) * (120 + treble * 50);
        if (t === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    }

    // TOP STATUS BAR (Live Status, Genre & Time)
    ctx.fillStyle = 'rgba(5, 6, 12, 0.75)';
    ctx.fillRect(0, 0, w, 52);

    ctx.fillStyle = '#ff0055';
    ctx.shadowColor = '#ff0055';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(32, 26, 7 + beat * 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '800 14px Orbitron, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.shadowBlur = 0;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('ON AIR  |  JMF RADIO 24/7', 52, 26);

    const genre = this.currentTrack?.genre;
    const genreText = genre ? (genre.name || 'ALL STYLES').replace(/^[\p{Emoji}\p{Extended_Pictographic}\uFE0F\s]+/u, '').trim() : 'ALL STYLES';
    const genreColor = genre?.color || '#00f0ff';

    ctx.font = '900 13px Orbitron, sans-serif';
    const gWidth = ctx.measureText(genreText).width + 24;
    const gX = 512 - gWidth / 2;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.strokeStyle = genreColor;
    ctx.lineWidth = 1.5;
    ctx.shadowColor = genreColor;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.roundRect(gX, 12, gWidth, 28, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(genreText, 512, 26);

    const bpm = this.currentTrack?.bpm || 128;
    const curMin = Math.floor(this.elapsedTime / 60);
    const curSec = Math.floor(this.elapsedTime % 60).toString().padStart(2, '0');
    const totMin = Math.floor(this.duration / 60);
    const totSec = Math.floor(this.duration % 60).toString().padStart(2, '0');

    ctx.font = '700 13px Orbitron, sans-serif';
    ctx.fillStyle = '#00f0ff';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 8;
    ctx.textAlign = 'right';
    ctx.fillText(`BPM: ${bpm}  |  ${curMin}:${curSec} / ${totMin}:${totSec}`, w - 24, 26);

    // CENTER METADATA (Artist & Track Title)
    const artistName = this.currentTrack?.artist ? this.currentTrack.artist.toUpperCase() : 'JMF RESIDENT DJ';
    const trackTitle = this.currentTrack?.title ? this.currentTrack.title.toUpperCase() : 'LIVE AUDIO BROADCAST';

    ctx.save();
    ctx.translate(512, 135);
    const scale = 1.0 + (audioAnalysis.bass || 0) * 0.08;
    ctx.scale(scale, scale);

    ctx.font = '900 42px Orbitron, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = (audioAnalysis.bass || 0) > 0.65 ? subHex : accentHex;
    ctx.shadowBlur = 20 + (audioAnalysis.bass || 0) * 20;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(artistName.length > 28 ? artistName.substring(0, 26) + '...' : artistName, 0, 0);
    ctx.restore();

    ctx.save();
    ctx.font = '700 26px "Space Grotesk", sans-serif';
    ctx.fillStyle = accentHex;
    ctx.shadowColor = accentHex;
    ctx.shadowBlur = 14;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const titleWidth = ctx.measureText(trackTitle).width;
    if (titleWidth > 800) {
      this.scrollTickerX = (this.scrollTickerX - 1.2) % (titleWidth + 200);
      ctx.fillText(trackTitle, 512 + this.scrollTickerX, 195);
      ctx.fillText(trackTitle, 512 + this.scrollTickerX + titleWidth + 200, 195);
    } else {
      ctx.fillText(trackTitle, 512, 195);
    }
    ctx.restore();

    const vjModeNames = ['CYBER WAVES', 'SPECTRUM PEAKS', 'HYPERSPACE GRID', 'RADIAL ORBIT', 'VECTOR SCOPE'];
    ctx.font = '700 11px Orbitron, sans-serif';
    ctx.fillStyle = 'rgba(148, 163, 184, 0.4)';
    ctx.shadowBlur = 0;
    ctx.textAlign = 'left';
    ctx.fillText(`[ VJ: ${vjModeNames[this.vjMode]} ]`, 24, h - 18);

    if (this.stageTexture) this.stageTexture.needsUpdate = true;
  }

  update(audioAnalysis, themeColors) {
    const time = performance.now() * 0.002;
    const bass = audioAnalysis ? audioAnalysis.bass : 0;
    const beat = audioAnalysis ? audioAnalysis.beat : 0;

    // 1. Animate rooftop beacons
    for (let i = 0; i < this.cityBuildings.length; i++) {
      const beacon = this.cityBuildings[i];
      beacon.scale.setScalar(0.8 + 0.4 * Math.sin(time * 2 + i));
    }

    // 2. Animate skyway aerial vehicle traffic outside window
    for (let trail of this.skywayTrails) {
      trail.mesh.position.x += trail.speed * trail.dir;
      if (trail.dir > 0 && trail.mesh.position.x > 22) {
        trail.mesh.position.x = -22;
      } else if (trail.dir < 0 && trail.mesh.position.x < -22) {
        trail.mesh.position.x = 22;
      }
    }

    // 3. Theme & Audio Reactivity for Wall Cove Washers & Structural Columns
    if (themeColors) {
      for (let lamp of this.vipLights) {
        lamp.emissive.setHex(themeColors.accent || 0xff007f);
        lamp.emissiveIntensity = 0.5 + bass * 1.5;
      }

      for (let mat of this.columnLedMats) {
        mat.color.setHex(themeColors.primary || 0x00f0ff);
      }

      for (let mat of this.wallWashNeonMats) {
        mat.opacity = 0.45 + bass * 0.45 + beat * 0.2;
        if (mat.color && themeColors.primary) {
          mat.color.setHex(themeColors.primary);
        }
      }

      for (let mat of this.artLightboxMats) {
        mat.emissiveIntensity = 0.4 + bass * 0.6 + beat * 0.4;
      }
    }

    // 4. Animate Kinetic Overhead Ceiling LED Light Tubes (Mega-club wave)
    if (this.ceilingTubes.length > 0) {
      const primaryHex = themeColors ? themeColors.primary : 0x00f0ff;
      const secHex = themeColors ? themeColors.secondary : 0xff007f;
      const accentHex = themeColors ? themeColors.accent : 0x9d4edd;

      for (let i = 0; i < this.ceilingTubes.length; i++) {
        const tube = this.ceilingTubes[i];
        const wave = Math.sin(time * 3.5 + tube.gridX * 0.6 + tube.gridZ * 0.6);
        const waveY = Math.cos(time * 2.0 + tube.gridX * 0.4) * 0.15;
        tube.mesh.position.y = tube.baseY + waveY + (bass * 0.2);

        const intensity = 0.45 + wave * 0.35 + bass * 0.4 + beat * 0.3;
        tube.mat.opacity = Math.min(1.0, intensity);

        if (wave > 0.4) {
          tube.mat.color.setHex(primaryHex);
        } else if (wave < -0.4) {
          tube.mat.color.setHex(secHex);
        } else {
          tube.mat.color.setHex(accentHex);
        }
      }
    }

    this.updateGenerativeWallPanels(audioAnalysis, themeColors);
    this.updateStageScreen(audioAnalysis, themeColors);
  }

  createCeilingLightTubes() {
    // Array of 36 suspended kinetic LED tubes arranged across the club ceiling
    const tubeGeo = new THREE.CylinderGeometry(0.025, 0.025, 1.8, 12);
    const cableGeo = new THREE.CylinderGeometry(0.004, 0.004, 1.2, 6);
    const cableMat = new THREE.MeshStandardMaterial({ color: 0x11121a, metalness: 0.9, roughness: 0.3 });

    const rows = 6;
    const cols = 6;
    const startX = -5.0;
    const endX = 5.0;
    const startZ = -3.5;
    const endZ = 7.5;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = startX + (c / (cols - 1)) * (endX - startX);
        const z = startZ + (r / (rows - 1)) * (endZ - startZ);
        const baseY = 6.8 + ((r + c) % 2) * 0.35;

        const tubeGroup = new THREE.Group();
        tubeGroup.position.set(x, baseY, z);

        // Suspension cable from ceiling down to tube
        const cable = new THREE.Mesh(cableGeo, cableMat);
        cable.position.y = 1.5;
        tubeGroup.add(cable);

        // Glowing LED Pixel Tube
        const tubeMat = new THREE.MeshBasicMaterial({
          color: (r + c) % 2 === 0 ? 0x00f0ff : 0xff007f,
          transparent: true,
          opacity: 0.8
        });
        this.ceilingTubeMats.push(tubeMat);

        const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
        tubeGroup.add(tubeMesh);

        // Chrome end caps
        const capMat = new THREE.MeshStandardMaterial({ color: 0x333646, metalness: 0.95, roughness: 0.2 });
        const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 12), capMat);
        topCap.position.y = 0.9;
        const btmCap = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 12), capMat);
        btmCap.position.y = -0.9;
        tubeGroup.add(topCap, btmCap);

        this.group.add(tubeGroup);
        this.ceilingTubes.push({
          mesh: tubeGroup,
          mat: tubeMat,
          baseY: baseY,
          gridX: c,
          gridZ: r
        });
      }
    }
  }

  createGenerativeWallPanels() {
    // 1. Left Wall Generative LED Screen (1024x512 Canvas)
    this.leftWallCanvas = document.createElement('canvas');
    this.leftWallCanvas.width = 512;
    this.leftWallCanvas.height = 256;
    this.leftWallCtx = this.leftWallCanvas.getContext('2d');
    this.leftWallTex = new THREE.CanvasTexture(this.leftWallCanvas);
    this.leftWallTex.minFilter = THREE.LinearFilter;
    this.leftWallTex.magFilter = THREE.LinearFilter;

    const screenGeo = new THREE.PlaneGeometry(5.8, 3.2);
    const leftScreenMat = new THREE.MeshBasicMaterial({ map: this.leftWallTex });
    const leftScreen = new THREE.Mesh(screenGeo, leftScreenMat);
    leftScreen.position.set(-11.72, 4.9, 2.5);
    leftScreen.rotation.y = Math.PI / 2;
    this.group.add(leftScreen);

    // Frame & Neon Outline for both Generative Wall Screens (centered in bay z = -0.9..+5.9)
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x0a0b12, metalness: 0.9, roughness: 0.2 });
    const screenNeonMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.85 });
    this.wallWashNeonMats.push(screenNeonMat);

    const addScreenFrame = (frameX, neonX) => {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.32, 5.92), frameMat);
      frame.position.set(frameX, 4.9, 2.5);
      this.group.add(frame);

      const top = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 6.02), screenNeonMat);
      top.position.set(neonX, 6.58, 2.5);
      const bot = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 6.02), screenNeonMat);
      bot.position.set(neonX, 3.22, 2.5);
      const lft = new THREE.Mesh(new THREE.BoxGeometry(0.04, 3.4, 0.04), screenNeonMat);
      lft.position.set(neonX, 4.9, -0.49);
      const rgt = new THREE.Mesh(new THREE.BoxGeometry(0.04, 3.4, 0.04), screenNeonMat);
      rgt.position.set(neonX, 4.9, 5.49);
      this.group.add(top, bot, lft, rgt);
    };
    addScreenFrame(-11.76, -11.70);

    // 2. Right Wall Generative LED Screen (1024x512 Canvas)
    this.rightWallCanvas = document.createElement('canvas');
    this.rightWallCanvas.width = 512;
    this.rightWallCanvas.height = 256;
    this.rightWallCtx = this.rightWallCanvas.getContext('2d');
    this.rightWallTex = new THREE.CanvasTexture(this.rightWallCanvas);
    this.rightWallTex.minFilter = THREE.LinearFilter;
    this.rightWallTex.magFilter = THREE.LinearFilter;

    const rightScreenMat = new THREE.MeshBasicMaterial({ map: this.rightWallTex });
    const rightScreen = new THREE.Mesh(screenGeo, rightScreenMat);
    rightScreen.position.set(11.72, 4.9, 2.5);
    rightScreen.rotation.y = -Math.PI / 2;
    this.group.add(rightScreen);

    addScreenFrame(11.76, 11.70);

    // Initialize Wall Flow Particles
    this.wallParticles = [];
    for (let i = 0; i < 70; i++) {
      this.wallParticles.push({
        x: Math.random() * 1024,
        y: Math.random() * 512,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        rad: 1.5 + Math.random() * 3.5,
        colorIdx: i % 4
      });
    }
    this.wallGenMode = 0;
    this.lastWallGenSwitch = performance.now();
    this.lastWallGenDraw = 0;
  }

  updateGenerativeWallPanels(audioAnalysis, themeColors) {
    if (!this.leftWallCtx || !this.rightWallCtx) return;
    const now = performance.now();
    // Throttle 2D procedural canvas redraws to ~25 FPS to protect GPU/CPU performance
    if (now - this.lastWallGenDraw < 40) return;
    this.lastWallGenDraw = now;

    const time = now * 0.002;
    const bass = audioAnalysis ? audioAnalysis.bass : 0;
    const beat = audioAnalysis ? audioAnalysis.beat : 0;
    const treble = audioAnalysis ? audioAnalysis.treble : 0;
    const raw = (audioAnalysis && audioAnalysis.rawArray) ? audioAnalysis.rawArray : [];

    // Switch generative modes every 15 seconds or on intense drops
    if (now - this.lastWallGenSwitch > 15000 || (bass > 0.9 && Math.random() < 0.02 && now - this.lastWallGenSwitch > 6000)) {
      this.wallGenMode = (this.wallGenMode + 1) % 4;
      this.lastWallGenSwitch = now;
    }

    const primaryHex = themeColors ? '#' + themeColors.primary.toString(16).padStart(6, '0') : '#00f0ff';
    const subHex = themeColors ? '#' + themeColors.secondary.toString(16).padStart(6, '0') : '#ff007f';
    const accentHex = themeColors ? '#' + themeColors.accent.toString(16).padStart(6, '0') : '#9d4edd';
    const colorPalette = [primaryHex, subHex, accentHex, '#ffffff'];

    const ctxL = this.leftWallCtx;
    const ctxR = this.rightWallCtx;
    const w = this.leftWallCanvas.width;
    const h = this.leftWallCanvas.height;

    // Disable expensive per-primitive shadowBlur in hot Canvas2D loop
    ctxL.shadowBlur = 0;
    ctxR.shadowBlur = 0;

    // Dark motion blur trails
    ctxL.fillStyle = 'rgba(6, 7, 14, 0.25)';
    ctxL.fillRect(0, 0, w, h);
    ctxR.fillStyle = 'rgba(6, 7, 14, 0.25)';
    ctxR.fillRect(0, 0, w, h);

    if (this.wallGenMode === 0) {
      // Mode 0: Cyber Voronoi Flow Field & Bioluminescent Particles
      for (let p of this.wallParticles) {
        const px = (p.x * 0.5 + w) % w;
        const py = (p.y * 0.5 + h) % h;
        const angle = Math.sin(px * 0.012 + time) * Math.cos(py * 0.012 + time) * Math.PI * 2;
        const speed = 2.0 + bass * 6.0 + beat * 4.0;
        p.vx = Math.cos(angle) * speed;
        p.vy = Math.sin(angle) * speed;
        p.x = (p.x + p.vx + 1024) % 1024;
        p.y = (p.y + p.vy + 512) % 512;

        const drawX = p.x * 0.5;
        const drawY = p.y * 0.5;
        const col = colorPalette[p.colorIdx % colorPalette.length];

        ctxL.fillStyle = col;
        ctxL.beginPath();
        ctxL.arc(drawX, drawY, Math.max(1.2, p.rad * 0.65 * (1.0 + bass * 0.8)), 0, Math.PI * 2);
        ctxL.fill();

        ctxR.fillStyle = col;
        ctxR.beginPath();
        ctxR.arc(w - drawX, drawY, Math.max(1.2, p.rad * 0.65 * (1.0 + treble * 0.8)), 0, Math.PI * 2);
        ctxR.fill();
      }

      ctxL.strokeStyle = 'rgba(0, 240, 255, 0.18)';
      ctxL.beginPath();
      for (let i = 0; i < this.wallParticles.length - 1; i += 2) {
        ctxL.moveTo(this.wallParticles[i].x * 0.5, this.wallParticles[i].y * 0.5);
        ctxL.lineTo(this.wallParticles[i + 1].x * 0.5, this.wallParticles[i + 1].y * 0.5);
      }
      ctxL.stroke();

    } else if (this.wallGenMode === 1) {
      // Mode 1: Hyperspace Concentric Polyhedra & Tunnel Warp
      const cx = w / 2;
      const cy = h / 2;

      for (let ring = 1; ring <= 8; ring++) {
        const rad = (ring * 24 + (time * 60) % 175) * (1.0 + bass * 0.25);
        const col = ring % 2 === 0 ? primaryHex : subHex;

        ctxL.strokeStyle = col;
        ctxL.lineWidth = 1.5 + (ring % 2 === 0 ? beat * 2.5 : 0.7);

        ctxL.save();
        ctxL.translate(cx, cy);
        ctxL.rotate(time * 0.8 + ring * 0.4);
        ctxL.strokeRect(-rad / 2, -rad / 2, rad, rad);
        ctxL.restore();

        ctxR.strokeStyle = col;
        ctxR.lineWidth = 1.5 + (ring % 2 === 0 ? treble * 2.5 : 0.7);

        ctxR.save();
        ctxR.translate(cx, cy);
        ctxR.rotate(-time * 0.8 - ring * 0.4);
        ctxR.beginPath();
        for (let side = 0; side < 6; side++) {
          const a = (side / 6) * Math.PI * 2;
          const hx = Math.cos(a) * rad;
          const hy = Math.sin(a) * rad;
          if (side === 0) ctxR.moveTo(hx, hy);
          else ctxR.lineTo(hx, hy);
        }
        ctxR.closePath();
        ctxR.stroke();
        ctxR.restore();
      }

    } else if (this.wallGenMode === 2) {
      // Mode 2: Matrix Digital Code Stream & Audio Spectrum Pillars
      ctxL.font = '700 11px monospace';
      ctxR.font = '700 11px monospace';
      const cols = 32;
      const colWidth = w / cols;

      for (let c = 0; c < cols; c++) {
        // rawArray is already normalized to [0..1]
        const freq = raw[c % raw.length] || 0;
        const charY = (Math.sin(time * 3 + c * 0.5) * 100 + 128 + (time * 40) % 256) % 256;
        const charCode = String.fromCharCode(0x30A0 + ((c + (time * 10) | 0) % 96));

        const col = (freq > 0.55) ? '#ffffff' : ((c % 2 === 0) ? primaryHex : subHex);
        ctxL.fillStyle = col;
        ctxL.fillText(charCode, c * colWidth + 4, charY);

        ctxR.fillStyle = col;
        ctxR.fillText(charCode, w - (c * colWidth + 10), charY);
      }

      ctxL.strokeStyle = accentHex;
      ctxL.lineWidth = 2;
      ctxL.beginPath();
      for (let x = 0; x < w; x += 12) {
        // rawArray is normalized [0..1]; do not divide by 255 again
        const v = raw[(x / w * 32) | 0] || 0;
        const y = h - 30 - v * 90 * (1.0 + bass * 0.5);
        if (x === 0) ctxL.moveTo(x, y);
        else ctxL.lineTo(x, y);
      }
      ctxL.stroke();

    } else {
      // Mode 3: Retro 3D Synthwave Horizon & Neon Sun
      const cx = w / 2;
      const horizonY = h * 0.55;

      const sunRad = 55 * (1.0 + bass * 0.15);
      const sunGrad = ctxL.createLinearGradient(0, horizonY - sunRad, 0, horizonY + sunRad);
      sunGrad.addColorStop(0, '#ffd700');
      sunGrad.addColorStop(0.5, '#ff007f');
      sunGrad.addColorStop(1, '#9d4edd');

      ctxL.fillStyle = sunGrad;
      ctxL.beginPath();
      ctxL.arc(cx, horizonY, sunRad, Math.PI, Math.PI * 2);
      ctxL.fill();

      ctxR.fillStyle = sunGrad;
      ctxR.beginPath();
      ctxR.arc(cx, horizonY, sunRad, Math.PI, Math.PI * 2);
      ctxR.fill();

      ctxL.strokeStyle = primaryHex;
      ctxL.lineWidth = 1.2;

      for (let x = -w; x < w * 2; x += 36) {
        ctxL.beginPath();
        ctxL.moveTo(cx, horizonY);
        ctxL.lineTo(x + Math.sin(time) * 15, h);
        ctxL.stroke();
      }
      for (let y = horizonY; y < h; y += 12 + bass * 6) {
        ctxL.beginPath();
        ctxL.moveTo(0, y);
        ctxL.lineTo(w, y);
        ctxL.stroke();
      }

      ctxR.strokeStyle = primaryHex;
      ctxR.lineWidth = 1.2;

      for (let x = -w; x < w * 2; x += 36) {
        ctxR.beginPath();
        ctxR.moveTo(cx, horizonY);
        ctxR.lineTo(x - Math.sin(time) * 15, h);
        ctxR.stroke();
      }
      for (let y = horizonY; y < h; y += 12 + bass * 6) {
        ctxR.beginPath();
        ctxR.moveTo(0, y);
        ctxR.lineTo(w, y);
        ctxR.stroke();
      }
    }

    if (this.leftWallTex) this.leftWallTex.needsUpdate = true;
    if (this.rightWallTex) this.rightWallTex.needsUpdate = true;
  }
}
