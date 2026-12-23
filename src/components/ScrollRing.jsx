import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import ringModelUrl from "../ring/nhan_lap_lanh.glb?url";

const STAGE_SIZE = 200; // Logical px size of the fixed HiDPI WebGL stage

function smoothstep(t) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Adds a gentle pause/dwell zone around each milestone so the ring
 * visibly settles and sparkles on key landmarks before rotating to the next.
 */
function dwellProgress(t, edge = 0.14) {
  if (t <= edge) return 0;
  if (t >= 1 - edge) return 1;
  return smoothstep((t - edge) / (1 - edge * 2));
}

function getMilestonePose(key, isMobile, vw) {
  const sideOffset = isMobile ? 28 : Math.min(180, vw * 0.16);
  switch (key) {
    case "hero":
      return {
        offsetX: isMobile ? -vw * 0.34 : -Math.min(250, vw * 0.22),
        offsetY: -12,
        scale: isMobile ? 0.48 : 0.62,
        rotX: Math.PI / 2, // Nhẫn nằm ngang
        rotY: 0,
        rotZ: 0,
        turns: 1,
      };

    case "morning":
      return {
        offsetX: isMobile ? -vw * 0.34 : -Math.min(250, vw * 0.22),
        offsetY: -12,
        scale: isMobile ? 0.48 : 0.62,

        rotX: 0.65,
        rotY: 0.45,
        rotZ: -0.15,

        turns: 1,
      };
    case "story":
      return {
        offsetX: isMobile ? -vw * 0.34 : -Math.min(250, vw * 0.22),
        offsetY: -12,
        scale: isMobile ? 0.48 : 0.62,
        rotX: -0.2,
        rotY: 0.62,
        rotZ: 0.18,
        turns: 1,
      };
    case "day23":
      return {
        offsetX: 0,
        offsetY: -4, // slight nudge so the circular band hole centers over "23"
        scale: isMobile ? 0.42 : 0.45, // snug golden ring framing the heart + day 23
        rotX: 0,
        rotY: 0,
        rotZ: 0,
        turns: 1,
        lockToElement: true,
      };
    case "countdown":
      return {
        offsetX: isMobile ? vw * 0.34 : Math.min(255, vw * 0.22),
        offsetY: -10,
        scale: isMobile ? 0.5 : 0.68,
        rotX: 0.32,
        rotY: -0.68,
        rotZ: 0.2,
        turns: 1,
      };
    case "gallery":
      return {
        offsetX: isMobile ? vw * 0.34 : Math.min(255, vw * 0.22),
        offsetY: -10,
        scale: isMobile ? 0.5 : 0.68,
        rotX: 0.32,
        rotY: -0.68,
        rotZ: 0.2,
        turns: 1,
      };
    case "rsvp":
      return {
        offsetX: isMobile ? vw * 0.34 : Math.min(255, vw * 0.22),
        offsetY: -10,
        scale: isMobile ? 0.5 : 0.68,
        rotX: 0.32,
        rotY: -0.68,
        rotZ: 0.2,
        turns: 1,
      };
    case "footer":
    default:
      return {
        offsetX: 0,
        offsetY: -16,
        scale: isMobile ? 0.48 : 0.58,
        rotX: Math.PI / 2, // Nhẫn nằm ngang
        rotY: 0,
        rotZ: 0,
        turns: 1,
      };
  }
}

const MILESTONE_ORDER = [
  "hero",
  "story",
  "morning",
  "day23",
  "countdown",
  "gallery",
  "rsvp",
  "footer",
];

function ScrollRing({ active }) {
  const anchorRef = useRef(null);
  const canvasRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    const anchor = anchorRef.current;
    const canvas = canvasRef.current;
    const glowEl = glowRef.current;
    if (!anchor || !canvas) return undefined;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(STAGE_SIZE, STAGE_SIZE, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();

    // Bright studio environment so metallic rose gold & diamonds actually sparkle
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    // Balanced warm-gold + cool-sparkle lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffe5df, 1.8);
    rimLight.position.set(-5, 3, 4);
    scene.add(rimLight);

    const warmBounce = new THREE.PointLight(0xffd8ce, 0.5, 16);
    warmBounce.position.set(0, -4, 3);
    scene.add(warmBounce);

    const sparkleLight = new THREE.PointLight(0xffffff, 3.0, 12);
    sparkleLight.position.set(1.5, 2.5, 4.5);
    scene.add(sparkleLight);
    // Outer rig rotated by scroll milestones; inner pivot holds centered band at (0,0,0)
    const ringRig = new THREE.Group();
    scene.add(ringRig);

    let modelLoaded = false;
    let disposed = false;
    const diamondMaterials = [];

    const loader = new GLTFLoader();
    loader.load(
      ringModelUrl,
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;

        // Enhance materials: diamonds are baseColor [0,0,0] in this GLB, so give them crisp crystal sparkle
        const metalMeshes = [];

        model.traverse((child) => {
          if (!child.isMesh) return;

          const childName = (child.name || "").toLowerCase();
          const isDiamond = childName.includes("diamond");

          // Giữ nguyên hoàn toàn viên đá từ file .glb
          if (isDiamond) return;

          const updateMetal = (mat) => {
            const matName = (mat?.name || "").toLowerCase();
            // Phòng trường hợp tên mesh không có "diamond" nhưng tên material lại có
            if (matName.includes("diamond")) return mat;

            metalMeshes.push(child);

            // Cách 1: Giữ material gốc của thân nhẫn, chỉ đổi màu (khuyên dùng nếu muốn giữ texture/roughness gốc)
            if (mat && mat.color) {
              const cloned = mat.clone();
              cloned.color.set(0xe2b194); // Đổi mã màu hex bạn muốn ở đây
              cloned.metalness = 0.94;
              cloned.roughness = 0.14;
              cloned.envMapIntensity = 1.9;
              return cloned;
            }

            // Cách 2: Fallback nếu material gốc không có thuộc tính color
            return new THREE.MeshStandardMaterial({
              color: new THREE.Color(0xe2b194),
              metalness: 0.94,
              roughness: 0.14,
              envMapIntensity: 1.9,
            });
          };

          child.material = Array.isArray(child.material)
            ? child.material.map(updateMetal)
            : updateMetal(child.material);
        });

        // Keep circular band hole centered at (0, 0, 0) so it frames day 23 accurately
        // In nhan_lap_lanh.glb, metal spans x:-10.1..10.1 (times node scale 0.001)
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        box.getSize(size);
        const bandDiameter = Math.max(size.x, 0.0202);
        const targetDiameter = 2.05; // fits nicely inside camera view with diamond clearance
        const normScale = targetDiameter / bandDiameter;
        model.scale.multiplyScalar(normScale);

        // Shift slightly down in Y so the hole center stays near origin while diamond crown stays inside frame
        ringRig.add(model);
        modelLoaded = true;
      },
      undefined,
      (err) => {
        console.error("Failed to load nhan_lap_lanh.glb:", err);
      }
    );

    // Smooth animation state
    let curX = window.innerWidth * 0.65;
    let curY = window.innerHeight * 0.35;
    let curScale = 0.7;
    let curRotX = 0.25;
    let curRotY = -0.45;
    let curRotZ = -0.2;
    let initialized = false;
    let rafId = null;

    const getMilestoneTargets = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw < 768;
      const focalY = vh * 0.48;

      const items = [];
      for (const key of MILESTONE_ORDER) {
        const el = document.querySelector(`[data-ring-milestone="${key}"]`);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const pose = getMilestonePose(key, isMobile, vw);

        // Keep horizontal target safely inside the viewport margins
        const rawX = pose.lockToElement ? centerX + pose.offsetX : centerX + pose.offsetX;
        const targetX = pose.lockToElement
          ? rawX
          : Math.max(46, Math.min(vw - 46, rawX));
        const targetY = pose.lockToElement ? centerY + pose.offsetY : centerY + pose.offsetY;

        items.push({
          key,
          anchorY: centerY,
          targetX,
          targetY,
          pose,
          rawDist: Math.abs(centerY - focalY),
        });
      }
      return { items, focalY, vw, vh };
    };

    const animate = (nowMs) => {
      if (disposed) return;
      const tSec = nowMs * 0.001;
      const { items, focalY } = getMilestoneTargets();

      if (items.length > 0 && modelLoaded) {
        // Determine segment around viewport focalY
        let targetX = items[0].targetX;
        let targetY = items[0].targetY;
        let targetScale = items[0].pose.scale;
        let targetRotX = items[0].pose.rotX;
        let targetRotY = items[0].pose.rotY;
        let targetRotZ = items[0].pose.rotZ;
        let lockedDay23 = false;

        if (focalY <= items[0].anchorY) {
          // Above or at first milestone
          const m = items[0];
          targetX = m.targetX;
          targetY = m.targetY;
          targetScale = m.pose.scale;
          targetRotX = m.pose.rotX;
          targetRotY = m.pose.rotY;
          targetRotZ = m.pose.rotZ;
        } else if (focalY >= items[items.length - 1].anchorY) {
          // At or past final milestone
          const m = items[items.length - 1];
          targetX = m.targetX;
          targetY = m.targetY;
          targetScale = m.pose.scale;
          targetRotX = m.pose.rotX;
          targetRotY = m.pose.rotY;
          targetRotZ = m.pose.rotZ;
        } else {
          for (let i = 0; i < items.length - 1; i++) {
            const a = items[i];
            const b = items[i + 1];
            if (focalY >= a.anchorY && focalY <= b.anchorY) {
              const span = Math.max(1, b.anchorY - a.anchorY);
              const rawT = (focalY - a.anchorY) / span;
              const eased = dwellProgress(rawT, 0.14);

              targetX = lerp(a.targetX, b.targetX, eased);
              targetY = lerp(a.targetY, b.targetY, eased);
              targetScale = lerp(a.pose.scale, b.pose.scale, eased);

              const extraSpin = prefersReduced ? 0 : b.pose.turns * Math.PI * 2;
              targetRotX = lerp(a.pose.rotX, b.pose.rotX, eased);
              targetRotY = lerp(a.pose.rotY, b.pose.rotY + extraSpin, eased);
              targetRotZ = lerp(a.pose.rotZ, b.pose.rotZ, eased);

              if (
                (a.key === "day23" && eased < 0.08) ||
                (b.key === "day23" && eased > 0.92)
              ) {
                lockedDay23 = true;
              }
              break;
            }
          }
        }

        // Check direct proximity to day 23 for crisp golden halo lock
        const day23Item = items.find((m) => m.key === "day23");
        if (day23Item && day23Item.rawDist < 120) {
          lockedDay23 = true;
        }

        // Gentle sparkle drift when NOT strictly locked onto day 23
        if (!prefersReduced && !lockedDay23) {
          targetRotY += Math.sin(tSec * 1.1) * 0.1;
          targetRotX += Math.cos(tSec * 0.9) * 0.05;
        }

        if (!initialized) {
          curX = targetX;
          curY = targetY;
          curScale = targetScale;
          curRotX = targetRotX;
          curRotY = targetRotY;
          curRotZ = targetRotZ;
          initialized = true;
        } else {
          // Slightly tighter damping when locked over day 23 so the ring tracks the date cleanly
          const posEase = lockedDay23 ? 0.34 : 0.12;
          const rotEase = lockedDay23 ? 0.22 : 0.1;
          curX = lerp(curX, targetX, posEase);
          curY = lerp(curY, targetY, posEase);
          curScale = lerp(curScale, targetScale, posEase);
          curRotX = lerp(curRotX, targetRotX, rotEase);
          curRotY = lerp(curRotY, targetRotY, rotEase);
          curRotZ = lerp(curRotZ, targetRotZ, rotEase);
        }

        anchor.style.transform = `translate3d(${curX - STAGE_SIZE / 2}px, ${curY - STAGE_SIZE / 2
          }px, 0) scale(${curScale.toFixed(4)})`;
        anchor.style.opacity = "1";

        if (glowEl) {
          glowEl.classList.toggle("is-locked", lockedDay23);
        }

        ringRig.rotation.set(curRotX, curRotY, curRotZ);

        // Orbit sparkle light subtly so diamonds shimmer constantly
        if (!prefersReduced) {
          sparkleLight.position.set(
            Math.cos(tSec * 1.8) * 3.2,
            2.2 + Math.sin(tSec * 2.4) * 1.2,
            4.5
          );
          const pulse = 0.14 + Math.max(0, Math.sin(tSec * 3.2)) * 0.24;
          for (const mat of diamondMaterials) {
            mat.emissiveIntensity = lockedDay23 ? pulse + 0.14 : pulse;
          }
        }

        renderer.render(scene, camera);
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      disposed = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      envTarget.dispose();
      pmrem.dispose();
      scene.traverse((obj) => {
        if (obj.isMesh) {
          obj.geometry?.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m?.dispose());
        }
      });
      renderer.dispose();
    };
  }, [active]);

  if (!active) return null;

  return (
    <div className="scroll-ring-layer" aria-hidden="true">
      <div ref={anchorRef} className="scroll-ring-anchor">
        <div ref={glowRef} className="scroll-ring-glow" />
        <canvas ref={canvasRef} className="scroll-ring-canvas" />
      </div>
    </div>
  );
}

export default ScrollRing;
