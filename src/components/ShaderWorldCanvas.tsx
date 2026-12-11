"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const VERTEX_SHADER = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float waveA = sin(pos.x * 1.45 + uTime * 0.7 + uScroll * 2.2) * 0.22;
    float waveB = cos(pos.y * 1.8 - uTime * 0.55) * 0.16;
    float mouseDist = distance(uv, uMouse);
    float ripple = exp(-mouseDist * 4.5) * 0.28 * sin(uTime * 2.0 - mouseDist * 10.0);
    pos.z += waveA + waveB + ripple;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;

  void main() {
    float gridX = abs(fract(vUv.x * 18.0) - 0.5);
    float gridY = abs(fract(vUv.y * 12.0 + uScroll * 0.35) - 0.5);
    float line = smoothstep(0.46, 0.495, max(gridX, gridY));

    float band = sin(vUv.x * 6.0 + vUv.y * 4.0 - uTime * 0.65 + uScroll * 3.0) * 0.5 + 0.5;
    float radial = 1.0 - smoothstep(0.0, 0.72, distance(vUv, vec2(0.55, 0.45)));
    float pointerGlow = exp(-distance(vUv, uMouse) * 5.0) * 0.55;

    vec3 obsidian = vec3(0.0, 0.012, 0.008);
    vec3 emerald = vec3(0.16, 0.82, 0.44);
    vec3 deepForest = vec3(0.03, 0.22, 0.12);

    vec3 color = obsidian;
    color += deepForest * band * radial * 0.9;
    color += emerald * line * (0.14 + 0.28 * radial + pointerGlow);
    color += emerald * pointerGlow * 0.28;

    float vignette = smoothstep(0.95, 0.2, distance(vUv, vec2(0.5, 0.5)));
    gl_FragColor = vec4(color * vignette, 0.92);
  }
`;

/**
 * Interactive Three.js GLSL shader surface reactive to pointer and scroll.
 * Falls back gracefully when WebGL is unavailable or reduced motion is enabled.
 */
export function ShaderWorldCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, -0.35, 3.15);
    camera.lookAt(0, 0, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.55, 0.45) },
    };

    const geometry = new THREE.PlaneGeometry(7.2, 4.6, 54, 36);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -0.32;
    scene.add(mesh);

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      uniforms.uMouse.value.x = (event.clientX - rect.left) / rect.width;
      uniforms.uMouse.value.y = 1.0 - (event.clientY - rect.top) / rect.height;
    };

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      uniforms.uScroll.value = window.scrollY / maxScroll;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let frameId = 0;
    const clock = new THREE.Clock();

    const renderLoop = () => {
      uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(renderLoop);
    };
    frameId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="shader-world-canvas" aria-hidden="true" />;
}
