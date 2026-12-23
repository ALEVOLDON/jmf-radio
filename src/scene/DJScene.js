import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { Room } from './Room.js';
import { SoundSystem } from './SoundSystem.js';
import { DJCharacter } from './DJCharacter.js';
import { Lighting } from './Lighting.js';
import { DanceFloor } from './DanceFloor.js';
import { BarArea } from './BarArea.js';

export const CAMERA_PRESETS = {
  pov: {
    position: new THREE.Vector3(0, 1.38, -0.65),
    target: new THREE.Vector3(0, 1.15, 6.0)
  },
  booth: {
    position: new THREE.Vector3(0, 1.8, 2.6),
    target: new THREE.Vector3(0, 1.4, 0)
  },
  dance: {
    position: new THREE.Vector3(0, 2.8, 8.6),
    target: new THREE.Vector3(0, 1.1, 4.0)
  },
  bar: {
    position: new THREE.Vector3(4.0, 2.3, 5.2),
    target: new THREE.Vector3(6.8, 1.4, 3.5)
  },
  lounge: {
    position: new THREE.Vector3(-4.2, 2.3, 5.2),
    target: new THREE.Vector3(-7.5, 1.2, 3.5)
  },
  decks: {
    position: new THREE.Vector3(0, 2.6, 1.0),
    target: new THREE.Vector3(0, 1.1, -0.2)
  },
  top: {
    position: new THREE.Vector3(0, 7.5, 8.5),
    target: new THREE.Vector3(0, 1.0, 2.5)
  },
  room: {
    position: new THREE.Vector3(7.5, 4.8, 9.5),
    target: new THREE.Vector3(0, 1.5, 2.5)
  },
  cinematic: {
    position: new THREE.Vector3(-6.5, 3.2, 7.5),
    target: new THREE.Vector3(0, 1.4, 2.0)
  }
};

export class DJScene {
  constructor(container) {
    this.container = container;
    this.width = container.clientWidth || window.innerWidth || 1280;
    this.height = container.clientHeight || window.innerHeight || 720;

    // Core Three.js components with moody deep nightclub atmosphere
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x060814);
    this.scene.fog = new THREE.FogExp2(0x060814, 0.018);

    this.camera = new THREE.PerspectiveCamera(50, this.width / this.height, 0.1, 80);
    this.camera.position.copy(CAMERA_PRESETS.booth.position);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5)); // Cap at 1.5x — avoids 4x pixel count on HiDPI
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.95;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.container.appendChild(this.renderer.domElement);

    // Subtle PBR environment reflections for chrome, brushed metal, glass, and epoxy floor
    this.pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    this.pmremGenerator.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    this.envRenderTarget = this.pmremGenerator.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envRenderTarget.texture;
    this.scene.environmentIntensity = 0.38;
    roomEnv.dispose();

    // Post-processing: half-resolution soft bloom for neon glow & lasers
    this.composer = null;
    this.bloomPass = null;
    try {
      this.composer = new EffectComposer(this.renderer);
      this.composer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      this.composer.setSize(this.width, this.height);
      const renderPass = new RenderPass(this.scene, this.camera);
      this.bloomPass = new UnrealBloomPass(
        new THREE.Vector2(Math.max(1, Math.floor(this.width / 2)), Math.max(1, Math.floor(this.height / 2))),
        0.28, // strength — subtle neon halo without blowing out floor/DJ
        0.40, // radius
        0.92  // threshold — only true bright emitters bloom
      );
      const outputPass = new OutputPass();
      this.composer.addPass(renderPass);
      this.composer.addPass(this.bloomPass);
      this.composer.addPass(outputPass);
    } catch (err) {
      console.warn('[DJScene] Post-processing disabled, falling back to direct render:', err.message);
      this.composer = null;
    }

    // Orbit Controls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.02;
    this.controls.minDistance = 1.5;
    this.controls.maxDistance = 16.0;
    this.controls.target.copy(CAMERA_PRESETS.booth.target);

    // Scene Subsystems
    this.room = new Room(this.scene);
    this.soundSystem = new SoundSystem(this.scene);
    this.dj = new DJCharacter(this.scene);
    this.danceFloor = new DanceFloor(this.scene);
    this.barArea = new BarArea(this.scene);
    this.lighting = new Lighting(this.scene);

    // Graphics Quality Preset ('high' on desktop, 'low' default on mobile/narrow viewports)
    const savedQuality = typeof localStorage !== 'undefined' ? localStorage.getItem('jmf_quality') : null;
    this.quality = savedQuality === 'low' || savedQuality === 'high'
      ? savedQuality
      : (window.innerWidth <= 820 ? 'low' : 'high');
    this.setQuality(this.quality);

    // Camera preset transition state
    this.activePreset = 'booth';
    this.targetCamPos = new THREE.Vector3().copy(CAMERA_PRESETS.booth.position);
    this.targetCamLook = new THREE.Vector3().copy(CAMERA_PRESETS.booth.target);
    this.isTransitioningCam = false;
    this.isCinematicOrbit = false;
    this.cinematicAngle = 0;
    this.isTopOrbit = false;
    this.topAngle = 0;
    this.lastFrameTime = performance.now();
    this.isContextLost = false;

    // Allow users to take over smoothly from orbit/transition modes
    this.controls.addEventListener('start', () => {
      this.isTransitioningCam = false;
      this.isCinematicOrbit = false;
      this.isTopOrbit = false;
    });

    // Bound handlers for proper cleanup & WebGL context loss resilience
    this.onResizeBound = () => this.onResize();
    window.addEventListener('resize', this.onResizeBound);

    this.onContextLostBound = (e) => {
      e.preventDefault();
      this.isContextLost = true;
      console.warn('[DJScene] WebGL context lost');
    };
    this.onContextRestoredBound = () => {
      this.isContextLost = false;
      console.info('[DJScene] WebGL context restored');
    };
    this.renderer.domElement.addEventListener('webglcontextlost', this.onContextLostBound, false);
    this.renderer.domElement.addEventListener('webglcontextrestored', this.onContextRestoredBound, false);
  }

  dispose() {
    window.removeEventListener('resize', this.onResizeBound);
    this.renderer.domElement.removeEventListener('webglcontextlost', this.onContextLostBound);
    this.renderer.domElement.removeEventListener('webglcontextrestored', this.onContextRestoredBound);
    if (this.envRenderTarget) this.envRenderTarget.dispose();
    if (this.pmremGenerator) this.pmremGenerator.dispose();
    if (this.composer) this.composer.dispose();
    this.controls.dispose();
    this.renderer.dispose();
  }

  setCameraPreset(presetName) {
    if (!CAMERA_PRESETS[presetName]) return;
    this.activePreset = presetName;

    // In 1st-person POV mode, hide DJ upper body so view over decks is 100% unobstructed
    if (this.dj && this.dj.djTorso) {
      this.dj.djTorso.visible = (presetName !== 'pov');
    }

    if (presetName === 'cinematic') {
      this.isCinematicOrbit = true;
      this.isTopOrbit = false;
    } else if (presetName === 'top') {
      this.isTopOrbit = true;
      this.isCinematicOrbit = false;
    } else {
      this.isCinematicOrbit = false;
      this.isTopOrbit = false;
      this.targetCamPos.copy(CAMERA_PRESETS[presetName].position);
      this.targetCamLook.copy(CAMERA_PRESETS[presetName].target);
      this.isTransitioningCam = true;
    }
  }

  setTheme(themeName) {
    this.lighting.setTheme(themeName);
  }

  setQuality(level) {
    const isHigh = level !== 'low';
    this.quality = isHigh ? 'high' : 'low';
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('jmf_quality', this.quality);
    }

    const dpr = isHigh ? Math.min(window.devicePixelRatio || 1, 1.5) : 1.0;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(this.width, this.height);

    if (this.composer) {
      this.composer.setPixelRatio(dpr);
      this.composer.setSize(this.width, this.height);
    }
    if (this.bloomPass) {
      this.bloomPass.enabled = isHigh;
    }
    if (this.room && this.room.floorReflector) {
      this.room.floorReflector.visible = isHigh;
    }
    if (this.room && this.room.floorMat) {
      const useTransparency = isHigh && !!this.room.floorReflector;
      this.room.floorMat.transparent = useTransparency;
      this.room.floorMat.opacity = useTransparency ? 0.86 : 1.0;
      this.room.floorMat.needsUpdate = true;
    }
    if (this.lighting && this.lighting.setRectLightsEnabled) {
      this.lighting.setRectLightsEnabled(isHigh);
    }
    if (this.scene) {
      this.scene.environmentIntensity = isHigh ? 0.38 : 0.25;
    }
  }

  onResize() {
    this.width = this.container.clientWidth || window.innerWidth;
    this.height = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.width, this.height);
    if (this.composer) {
      this.composer.setSize(this.width, this.height);
    }
    if (this.bloomPass) {
      this.bloomPass.setSize(Math.max(1, Math.floor(this.width / 2)), Math.max(1, Math.floor(this.height / 2)));
    }
  }

  setTrackInfo(currentTrack, nextTrack, elapsedTime, duration) {
    if (this.room && this.room.setTrackInfo) {
      this.room.setTrackInfo(currentTrack, nextTrack, elapsedTime, duration);
    }
  }

  update(audioAnalysis, isPlaying) {
    if (this.isContextLost) return;

    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTime) / 1000));
    this.lastFrameTime = now;
    const frameScale = dt * 60;

    const safeAnalysis = audioAnalysis || {
      bass: 0,
      mids: 0,
      treble: 0,
      volume: 0,
      rawArray: [],
      beat: 0,
      activeDeck: 'A',
      crossfadeProgress: 0,
      isCrossfading: false,
      deckALevel: 0,
      deckBLevel: 0,
      bpmA: 128,
      bpmB: 126
    };

    // 1. Frame-rate-independent camera interpolation & perimeter orbits
    if (this.isTopOrbit) {
      this.topAngle += 0.15 * dt;
      const radiusX = 7.5;
      const radiusZ = 6.5;
      this.camera.position.x = Math.cos(this.topAngle) * radiusX;
      this.camera.position.z = 2.5 + Math.sin(this.topAngle) * radiusZ;
      this.camera.position.y = 7.2 + Math.sin(this.topAngle * 2.0) * 0.3;
      this.controls.target.set(0, 1.0, 2.5);
    } else if (this.isCinematicOrbit) {
      this.cinematicAngle += 0.15 * dt;
      const radius = 8.5;
      const camY = 3.5 + Math.sin(this.cinematicAngle * 1.2) * 0.8;
      this.camera.position.x = Math.cos(this.cinematicAngle) * radius;
      this.camera.position.z = 2.5 + Math.sin(this.cinematicAngle) * radius;
      this.camera.position.y = camY;
      this.controls.target.set(0, 1.3, 2.5);
    } else if (this.isTransitioningCam) {
      const alpha = 1 - Math.pow(1 - 0.07, frameScale);
      this.camera.position.lerp(this.targetCamPos, alpha);
      this.controls.target.lerp(this.targetCamLook, alpha);

      if (this.camera.position.distanceTo(this.targetCamPos) < 0.02) {
        this.isTransitioningCam = false;
      }
    }

    this.controls.update();

    // 2. Update Subsystems with Safe Guards
    const theme = this.lighting ? this.lighting.currentTheme : null;
    try { if (this.room) this.room.update(safeAnalysis, theme); } catch (e) { console.warn('[DJScene] room update error:', e); }
    try { if (this.soundSystem) this.soundSystem.update(safeAnalysis, theme); } catch (e) { console.warn('[DJScene] soundSystem update error:', e); }
    try { if (this.dj) this.dj.update(safeAnalysis, isPlaying, theme); } catch (e) { console.warn('[DJScene] dj update error:', e); }
    try { if (this.danceFloor) this.danceFloor.update(safeAnalysis, isPlaying, theme); } catch (e) { console.warn('[DJScene] danceFloor update error:', e); }
    try { if (this.barArea) this.barArea.update(safeAnalysis, isPlaying, theme); } catch (e) { console.warn('[DJScene] barArea update error:', e); }
    try { if (this.lighting) this.lighting.update(safeAnalysis); } catch (e) { console.warn('[DJScene] lighting update error:', e); }

    // 3. Render with soft bloom post-processing (High quality) or direct render (Low quality)
    if (this.composer && this.quality === 'high') {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }
}
