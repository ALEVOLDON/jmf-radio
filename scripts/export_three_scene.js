import fs from 'fs';
import path from 'path';
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

// Setup DOM, FileReader and Canvas Mocks for Node.js
class MockCanvas {
  constructor(width = 256, height = 256) {
    this.width = width;
    this.height = height;
  }
  getContext(type) {
    return {
      fillStyle: '#000000',
      strokeStyle: '#ffffff',
      lineWidth: 1,
      font: '12px sans-serif',
      textAlign: 'center',
      textBaseline: 'middle',
      shadowColor: '#000000',
      shadowBlur: 0,
      globalAlpha: 1,
      fillRect: () => {},
      strokeRect: () => {},
      clearRect: () => {},
      beginPath: () => {},
      closePath: () => {},
      moveTo: () => {},
      lineTo: () => {},
      arc: () => {},
      rect: () => {},
      fill: () => {},
      stroke: () => {},
      fillText: () => {},
      strokeText: () => {},
      measureText: () => ({ width: 50 }),
      createLinearGradient: () => ({
        addColorStop: () => {}
      }),
      createRadialGradient: () => ({
        addColorStop: () => {}
      }),
      drawImage: () => {},
      getImageData: () => ({ data: new Uint8Array(this.width * this.height * 4) }),
      putImageData: () => {},
      save: () => {},
      restore: () => {},
      translate: () => {},
      rotate: () => {},
      scale: () => {}
    };
  }
  toDataURL() {
    return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
  }
  toBlob(callback, type, quality) {
    const pngBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
    const buffer = Buffer.from(pngBase64, 'base64');
    const blob = new Blob([buffer], { type: type || 'image/png' });
    if (callback) callback(blob);
  }
}

class MockImage {}

class MockFileReader {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then(buf => {
      this.result = buf;
      if (this.onload) this.onload({ target: this });
      if (this.onloadend) this.onloadend({ target: this });
    });
  }
  readAsDataURL(blob) {
    this.result = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
    if (this.onload) this.onload({ target: this });
    if (this.onloadend) this.onloadend({ target: this });
  }
}

globalThis.FileReader = MockFileReader;
globalThis.HTMLCanvasElement = MockCanvas;
globalThis.HTMLImageElement = MockImage;
globalThis.OffscreenCanvas = MockCanvas;
globalThis.document = {
  createElement: (tag) => {
    if (tag === 'canvas') return new MockCanvas();
    if (tag === 'img') return new MockImage();
    return {};
  }
};

globalThis.window = {
  innerWidth: 1920,
  innerHeight: 1080,
  devicePixelRatio: 1,
  addEventListener: () => {}
};

// Import Scene Subsystems
import { Room } from '../src/scene/Room.js';
import { SoundSystem } from '../src/scene/SoundSystem.js';
import { DJCharacter } from '../src/scene/DJCharacter.js';
import { DanceFloor } from '../src/scene/DanceFloor.js';
import { BarArea } from '../src/scene/BarArea.js';
import { Lighting } from '../src/scene/Lighting.js';

async function exportLiveScene() {
  console.log('🏗️ Building full live Three.js scene with all latest features...');

  const scene = new THREE.Scene();
  scene.name = 'JMF_Nightclub_Live_Scene';

  const room = new Room(scene);
  const soundSystem = new SoundSystem(scene);
  const dj = new DJCharacter(scene);
  const danceFloor = new DanceFloor(scene);
  const barArea = new BarArea(scene);
  const lighting = new Lighting(scene);

  console.log('✅ Scene built successfully!');
  console.log(`- Room children: ${room.group.children.length}`);
  console.log(`- DJ Booth & Gear children: ${dj.group.children.length}`);
  console.log(`- Dancefloor & Dancers children: ${danceFloor.group.children.length}`);
  console.log(`- Bar Area children: ${barArea.group.children.length}`);
  console.log(`- Sound System children: ${soundSystem.group.children.length}`);
  console.log(`- Lighting Rig children: ${lighting.group.children.length}`);

  // Name groups for clean Blender hierarchy
  room.group.name = '01_Club_Architecture_and_Skyline';
  dj.group.name = '02_DJ_Booth_and_Pioneer_Gear';
  danceFloor.group.name = '03_Dancefloor_and_Dancers';
  barArea.group.name = '04_Bar_Lounge_and_Bartender';
  soundSystem.group.name = '05_Sound_System_and_Subwoofers';
  lighting.group.name = '06_Lighting_Trusses_and_Lasers';

  const exporter = new GLTFExporter();
  
  const outputDir = path.resolve('blender/export_live');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const glbPath = path.join(outputDir, 'JMF_Nightclub_Live_Full.glb');

  console.log('📦 Exporting to GLB binary...');
  try {
    const gltf = await exporter.parseAsync(scene, { binary: true, embedImages: true });
    if (gltf instanceof ArrayBuffer) {
      fs.writeFileSync(glbPath, Buffer.from(gltf));
    } else {
      const output = JSON.stringify(gltf, null, 2);
      fs.writeFileSync(path.join(outputDir, 'JMF_Nightclub_Live_Full.gltf'), output);
    }
    console.log(`🎉 Successfully exported Live Scene to: ${glbPath}`);
    console.log(`File size: ${(fs.statSync(glbPath).size / 1024 / 1024).toFixed(2)} MB`);
  } catch (err) {
    console.error('❌ Export failed:', err);
  }
}

exportLiveScene().catch(console.error);
