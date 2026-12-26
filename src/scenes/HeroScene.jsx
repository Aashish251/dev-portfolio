import { useRef, useCallback } from 'react';
import * as THREE from 'three';
import { useThreeScene } from '../hooks/useThreeScene';

const PARTICLE_COUNT = 3200;
const PALETTE = [
  [0.96, 0.52, 0.37],
  [0.31, 0.28, 0.9],
  [0.43, 0.71, 1],
  [0.43, 0.91, 0.72],
  [0.97, 0.78, 0.61],
];
const INNER_RADIUS = 0.85;
const INNER_DETAIL = 4;
const POINT_SIZE = 0.022;
const PARTICLE_OPACITY = 0.9;
const INNER_OPACITY = 0.18;

export default function HeroScene() {
  const canvasRef = useRef(null);
  const pointsRef = useRef(null);
  const innerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const setup = useCallback(({ scene, camera, renderer }) => {
    const par = canvasRef.current?.parentElement;
    const W = par?.clientWidth || window.innerWidth / 2;
    const H = par?.clientHeight || window.innerHeight;

    camera.position.z = 3.8;
    renderer.setSize(W, H);

    // Particles — golden sphere distribution
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const phi = Math.acos(-1 + (2 * i) / PARTICLE_COUNT);
      const theta = Math.sqrt(PARTICLE_COUNT * Math.PI) * phi;
      const r = 1.5 + Math.random() * 0.4;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      const c = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      col[i * 3] = c[0];
      col[i * 3 + 1] = c[1];
      col[i * 3 + 2] = c[2];
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const points = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ size: POINT_SIZE, vertexColors: true, transparent: true, opacity: PARTICLE_OPACITY })
    );
    scene.add(points);
    pointsRef.current = points;

    // Inner wireframe icosahedron
    const iGeo = new THREE.IcosahedronGeometry(INNER_RADIUS, INNER_DETAIL);
    const iMat = new THREE.MeshPhongMaterial({ color: 0x6eb5ff, wireframe: true, opacity: INNER_OPACITY, transparent: true });
    const inner = new THREE.Mesh(iGeo, iMat);
    scene.add(inner);
    innerRef.current = inner;

    scene.add(new THREE.AmbientLight(0xffffff, 0.4));
    const pl1 = new THREE.PointLight(0xf4845f, 2.5, 12);
    pl1.position.set(2, 2, 2);
    scene.add(pl1);
    const pl2 = new THREE.PointLight(0x4f46e5, 2.5, 12);
    pl2.position.set(-2, -1, 1);
    scene.add(pl2);

    // Mouse parallax
    const handleMove = (e) => {
      const r = par?.getBoundingClientRect();
      if (!r) return;
      mouseRef.current = {
        x: ((e.clientX - r.left) / r.width) * 2 - 1,
        y: -((e.clientY - r.top) / r.height) * 2 + 1,
      };
    };
    par?.addEventListener('mousemove', handleMove);
  }, []);

  const update = useCallback(() => {
    const t = Date.now() * 0.001;
    const { x: hx, y: hy } = mouseRef.current;

    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.35 + hx * 0.05;
      pointsRef.current.rotation.x = t * 0.12 + hy * 0.03;
    }

    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.5;
      innerRef.current.rotation.z = t * 0.25;
    }
  }, []);

  useThreeScene(canvasRef, setup, update, []);

  return <canvas id="hero-canvas" ref={canvasRef} />;
}
