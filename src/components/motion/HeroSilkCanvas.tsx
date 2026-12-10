"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Custom Three.js 3D Silk & Lash-Ribbon Atelier Stage.
 * Renders soft undulated silk drapery + delicate curved 3D lash-arc ribbons in the exact Chika brand palette
 * (#FAF6F6 alabaster, #F4E2E6 blush silk, #EBD4DA petal, and soft rose highlights).
 * Automatically pauses off-screen or when tab is hidden, and yields cleanly under prefers-reduced-motion.
 */
export function HeroSilkCanvas({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      // Fallback gracefully to CSS background tone if WebGL is unavailable
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
    camera.position.set(0, 0, 5.4);

    // Custom Silk Shader Material (flat-palette harmonic waves, no neon or synthetic rainbows)
    const uniforms = {
      uTime: { value: 0.4 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uBase: { value: new THREE.Color("#FAF6F6") },
      uSilk: { value: new THREE.Color("#F3E5E8") },
      uBlush: { value: new THREE.Color("#E8CCD3") },
      uRose: { value: new THREE.Color("#D8A7B2") },
    };

    const vertexShader = `
      uniform float uTime;
      uniform vec2 uPointer;
      varying vec2 vUv;
      varying float vWave;

      void main() {
        vUv = uv;
        vec3 pos = position;

        float dist = distance(uv, uPointer * 0.5 + 0.5);
        float ripple = sin(dist * 7.0 - uTime * 1.1) * exp(-dist * 2.6) * 0.14;

        float foldA = sin(pos.x * 1.35 + uTime * 0.45 + pos.y * 0.7) * 0.18;
        float foldB = cos(pos.y * 1.65 - uTime * 0.35 + pos.x * 0.5) * 0.14;

        pos.z += foldA + foldB + ripple;
        vWave = foldA + foldB + ripple;

        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `;

    const fragmentShader = `
      uniform vec3 uBase;
      uniform vec3 uSilk;
      uniform vec3 uBlush;
      uniform vec3 uRose;
      varying vec2 vUv;
      varying float vWave;

      void main() {
        float crest = smoothstep(-0.28, 0.32, vWave);
        float sheen = smoothstep(0.12, 0.36, vWave);

        vec3 col = mix(uBase, uSilk, smoothstep(0.0, 0.85, vUv.x * 0.55 + vUv.y * 0.45));
        col = mix(col, uBlush, crest * 0.65);
        col = mix(col, uRose, sheen * 0.24);

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const silkGeo = new THREE.PlaneGeometry(11, 7, 56, 36);
    const silkMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
    });
    const silkMesh = new THREE.Mesh(silkGeo, silkMat);
    scene.add(silkMesh);

    // 3 Delicate 3D Curved Lash-Arc Filaments inspired by the Chika Eyelash swirl
    const arcGroup = new THREE.Group();
    const arcConfigs = [
      { y: -0.35, radius: 2.35, tilt: 0.18, color: "#C996A2", opacity: 0.32 },
      { y: -0.52, radius: 2.65, tilt: 0.24, color: "#8F4251", opacity: 0.18 },
      { y: 0.45, radius: 2.95, tilt: -0.15, color: "#D6ADB7", opacity: 0.28 },
    ];

    const disposables: { geo: THREE.BufferGeometry; mat: THREE.Material }[] = [
      { geo: silkGeo, mat: silkMat },
    ];

    arcConfigs.forEach((cfg) => {
      const points: THREE.Vector3[] = [];
      for (let i = 0; i <= 48; i++) {
        const t = (i / 48) * Math.PI - Math.PI / 2;
        const x = Math.sin(t) * cfg.radius * 1.45;
        const y = cfg.y - Math.cos(t) * 0.68 + Math.sin(t * 2) * 0.12;
        const z = 0.35 + Math.cos(t) * 0.22;
        points.push(new THREE.Vector3(x, y, z));
      }
      const curve = new THREE.CatmullRomCurve3(points);
      const tubeGeo = new THREE.TubeGeometry(curve, 64, 0.009, 8, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      tube.rotation.z = cfg.tilt;
      arcGroup.add(tube);
      disposables.push({ geo: tubeGeo, mat: tubeMat });
    });

    scene.add(arcGroup);

    const targetPointer = new THREE.Vector2(0, 0);
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetPointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetPointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let isInViewport = true;
    const io = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    // Render one crisp initial frame immediately
    renderer.render(scene, camera);

    if (!prefersReduced) {
      const animate = () => {
        rafId = window.requestAnimationFrame(animate);
        if (!isInViewport || document.hidden) return;

        const elapsed = clock.getElapsedTime();
        uniforms.uTime.value = elapsed;
        uniforms.uPointer.value.lerp(targetPointer, 0.05);

        arcGroup.rotation.x = uniforms.uPointer.value.y * 0.08;
        arcGroup.rotation.y =
          uniforms.uPointer.value.x * 0.12 + Math.sin(elapsed * 0.35) * 0.04;

        renderer.render(scene, camera);
      };
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      io.disconnect();
      disposables.forEach(({ geo, mat }) => {
        geo.dispose();
        mat.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
}
