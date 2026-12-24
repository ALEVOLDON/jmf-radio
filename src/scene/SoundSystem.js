import * as THREE from 'three';

export class SoundSystem {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.speakers = [];
    this.subCones = [];
    this.tweeters = [];
    this.eqLedBars = [];
    this.hornMaterials = [];
    this.init();
    this.scene.add(this.group);
  }

  init() {
    // 1. Left & Right massive Club Monitor Towers
    this.createSpeakerTower(-3.4, 0, -2.6, Math.PI / 8);
    this.createSpeakerTower(3.4, 0, -2.6, -Math.PI / 8);

    // 2. Extra Dancefloor Sub-bass Kick Bins (under the stage corners)
    this.createSubBassBin(-4.8, 0, 0.2, Math.PI / 6);
    this.createSubBassBin(4.8, 0, 0.2, -Math.PI / 6);
  }

  createSpeakerTower(x, y, z, rotY) {
    const towerGroup = new THREE.Group();
    towerGroup.position.set(x, y, z);
    towerGroup.rotation.y = rotY;

    // Main Heavy Wooden / Carbon Fiber Cabinet (1.3m x 3.6m x 1.1m)
    const cabinetMat = new THREE.MeshStandardMaterial({
      color: 0x0c0d14,
      roughness: 0.35,
      metalness: 0.5
    });
    const cabinet = new THREE.Mesh(new THREE.BoxGeometry(1.3, 3.6, 1.1), cabinetMat);
    cabinet.position.y = 1.8;
    cabinet.castShadow = true;
    cabinet.receiveShadow = true;
    towerGroup.add(cabinet);

    // Front Baffle Bevel
    const baffleMat = new THREE.MeshStandardMaterial({
      color: 0x161824,
      roughness: 0.2,
      metalness: 0.7
    });
    const baffle = new THREE.Mesh(new THREE.BoxGeometry(1.16, 3.48, 0.08), baffleMat);
    baffle.position.set(0, 1.8, 0.55);
    towerGroup.add(baffle);

    // Subwoofer 1 (Bottom 18-inch High-Excursion Cone) — front baffle face is at z = 0.59
    const cone1 = this.createWooferCone(0, 0.95, 0.59, 0.44);
    towerGroup.add(cone1.group);
    this.subCones.push(cone1);

    // Subwoofer 2 (Middle 15-inch Punch Cone)
    const cone2 = this.createWooferCone(0, 2.05, 0.59, 0.38);
    towerGroup.add(cone2.group);
    this.subCones.push(cone2);

    // Funktion-One Style Flared Horn Array (Top) — DoubleSide so inside of flare renders cleanly
    const hornMat = new THREE.MeshStandardMaterial({
      color: 0x9d4edd,
      emissive: 0x9d4edd,
      emissiveIntensity: 0.4,
      roughness: 0.15,
      metalness: 0.85,
      side: THREE.DoubleSide
    });
    this.hornMaterials.push(hornMat);

    // Rear dark throat plate flush with baffle so open horn has solid backing
    const throatPlate = new THREE.Mesh(
      new THREE.CircleGeometry(0.16, 24),
      new THREE.MeshStandardMaterial({ color: 0x06070c, roughness: 0.9 })
    );
    throatPlate.position.set(0, 3.0, 0.594);
    towerGroup.add(throatPlate);

    // Horn cone spans z = 0.58 (seated inside baffle) to z = 0.88 (flared mouth)
    const hornGeo = new THREE.ConeGeometry(0.32, 0.30, 24, 1, true);
    const hornMesh = new THREE.Mesh(hornGeo, hornMat);
    hornMesh.rotation.x = -Math.PI / 2;
    hornMesh.position.set(0, 3.0, 0.73);
    towerGroup.add(hornMesh);

    const hornLip = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.018, 12, 32), hornMat);
    hornLip.position.set(0, 3.0, 0.88);
    towerGroup.add(hornLip);

    // Central Tweeter Bullet Phase Plug inside Horn (tapers outward toward +Z audience)
    const tweeterGeo = new THREE.CylinderGeometry(0.05, 0.12, 0.22, 16);
    const tweeterMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.8,
      roughness: 0.1,
      metalness: 0.9
    });
    const tweeter = new THREE.Mesh(tweeterGeo, tweeterMat);
    tweeter.rotation.x = Math.PI / 2;
    tweeter.position.set(0, 3.0, 0.72);
    towerGroup.add(tweeter);
    this.tweeters.push(tweeter);

    // Front-edge LED EQ Level Meter (12 segments) — placed proud of cabinet face (z = 0.575 > 0.55)
    // Mirrored on the inner edge of each tower so both meters face the dancefloor center
    const innerSide = x < 0 ? 1 : -1;
    const ledMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    for (let i = 0; i < 12; i++) {
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.025), ledMat.clone());
      led.position.set(innerSide * 0.615, 0.8 + i * 0.18, 0.568);
      towerGroup.add(led);
      this.eqLedBars.push(led);
    }

    // Glowing JMF PRO AUDIO badge plates on both cabinet sides (visible from all angles)
    const badgeMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    for (const side of [-1, 1]) {
      const badge = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.35, 0.7), badgeMat);
      badge.position.set(side * 0.66, 3.2, 0);
      towerGroup.add(badge);
    }

    this.group.add(towerGroup);
    this.speakers.push(towerGroup);
  }

  createSubBassBin(x, y, z, rotY) {
    const binGroup = new THREE.Group();
    binGroup.position.set(x, y, z);
    binGroup.rotation.y = rotY;

    // Heavy Double 21-inch Subwoofer Bin (1.6m x 0.9m x 1.2m)
    const binMat = new THREE.MeshStandardMaterial({
      color: 0x0a0b10,
      roughness: 0.4,
      metalness: 0.4
    });
    const bin = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.9, 1.2), binMat);
    bin.position.y = 0.45;
    bin.castShadow = true;
    bin.receiveShadow = true;
    binGroup.add(bin);

    // 2 Subwoofer Drivers in Front (radius 0.26, outer edge ~0.292 -> ±0.762 max, inner ±0.178)
    const cone1 = this.createWooferCone(-0.47, 0.45, 0.60, 0.26);
    const cone2 = this.createWooferCone(0.47, 0.45, 0.60, 0.26);
    binGroup.add(cone1.group, cone2.group);
    this.subCones.push(cone1, cone2);

    // Front Bass Reflex Port Ring (Center, outer radius 0.09 -> clear 0.088m gap to each driver)
    const portInterior = new THREE.Mesh(
      new THREE.CircleGeometry(0.072, 24),
      new THREE.MeshStandardMaterial({ color: 0x040508, roughness: 0.95 })
    );
    portInterior.position.set(0, 0.45, 0.604);
    binGroup.add(portInterior);

    const portRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.075, 0.015, 12, 24),
      new THREE.MeshStandardMaterial({ color: 0x00f0ff, emissive: 0x00f0ff, emissiveIntensity: 0.45 })
    );
    portRing.position.set(0, 0.45, 0.608);
    binGroup.add(portRing);

    this.group.add(binGroup);
  }

  createWooferCone(x, y, z, radius) {
    const group = new THREE.Group();
    group.position.set(x, y, z);

    // Dark recessed basket backing flush with baffle so cone never clips behind cabinet face
    const backing = new THREE.Mesh(
      new THREE.CircleGeometry(radius + 0.02, 32),
      new THREE.MeshStandardMaterial({ color: 0x050609, roughness: 0.9 })
    );
    backing.position.z = 0.004;
    group.add(backing);

    // Outer Rubber Surround Ring (fixed to cabinet — never inflates past enclosure bounds)
    const surroundGeo = new THREE.TorusGeometry(radius, 0.032, 16, 32);
    const surroundMat = new THREE.MeshStandardMaterial({
      color: 0x14151c,
      roughness: 0.85
    });
    const surround = new THREE.Mesh(surroundGeo, surroundMat);
    surround.position.z = 0.068;
    group.add(surround);

    // Recessed Woofer Cone (DoubleSide so inner concave surface renders; wide rim seats on surround at z=0.068)
    const coneHeight = 0.06;
    const coneGeo = new THREE.ConeGeometry(radius, coneHeight, 32, 1, true);
    const coneMat = new THREE.MeshStandardMaterial({
      color: 0x262938,
      roughness: 0.32,
      metalness: 0.4,
      side: THREE.DoubleSide
    });
    const coneMesh = new THREE.Mesh(coneGeo, coneMat);
    coneMesh.rotation.x = -Math.PI / 2;
    coneMesh.position.z = 0.038; // apex z = 0.008 (in front of backing), rim z = 0.068 (on surround)
    group.add(coneMesh);

    // Center Dust Cap seated at cone apex
    const capGeo = new THREE.SphereGeometry(radius * 0.34, 16, 16);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0x0c0e16,
      roughness: 0.22,
      metalness: 0.78
    });
    const cap = new THREE.Mesh(capGeo, capMat);
    cap.scale.z = 0.45;
    cap.position.z = 0.018;
    group.add(cap);

    return { group, coneMesh, cap, baseRadius: radius, baseConeZ: 0.038, baseCapZ: 0.018 };
  }

  update(audioAnalysis, themeColors) {
    const bass = audioAnalysis ? audioAnalysis.bass : 0;
    const beat = audioAnalysis ? audioAnalysis.beat : 0;
    const treble = audioAnalysis ? audioAnalysis.treble : 0;
    const rawFreq = (audioAnalysis && audioAnalysis.rawArray) ? audioAnalysis.rawArray : [];

    // Realistic linear speaker cone excursion along Z (surround stays anchored to cabinet)
    const excursion = Math.min(0.055, bass * 0.025 + beat * 0.025);
    const coneScale = 1.0 + Math.min(0.03, bass * 0.025);

    for (let cone of this.subCones) {
      cone.coneMesh.position.z = cone.baseConeZ + excursion;
      cone.coneMesh.scale.set(coneScale, 1.0, coneScale);
      cone.cap.position.z = cone.baseCapZ + excursion * 1.15;
    }

    // Horn flare & Tweeter glow intensity reacts to treble & theme
    const tweeterGlow = 0.4 + treble * 3.0;
    for (let tw of this.tweeters) {
      tw.material.emissiveIntensity = Math.min(3.5, tweeterGlow);
      if (themeColors && themeColors.primary) {
        tw.material.emissive.setHex(themeColors.primary);
      }
    }

    for (let hMat of this.hornMaterials) {
      hMat.emissiveIntensity = 0.3 + bass * 0.8 + beat * 0.5;
      if (themeColors && themeColors.accent) {
        hMat.emissive.setHex(themeColors.accent);
      }
    }

    // LED EQ meters on speaker sides
    for (let i = 0; i < this.eqLedBars.length; i++) {
      const led = this.eqLedBars[i];
      const levelIndex = i % 12;
      const freqVal = rawFreq[levelIndex * 2] || 0;
      const isLit = (levelIndex / 12) <= (freqVal * 1.3);

      if (isLit) {
        if (levelIndex > 9) {
          led.material.color.setHex(0xff0044);
        } else if (levelIndex > 6) {
          led.material.color.setHex(0xffaa00);
        } else {
          led.material.color.setHex(themeColors ? themeColors.primary : 0x00f0ff);
        }
      } else {
        led.material.color.setHex(0x151620);
      }
    }
  }
}
