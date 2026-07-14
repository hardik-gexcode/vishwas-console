import { Suspense, useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const GOLD = "#FFD449";
const TEAL = "#4A8A96";

function useNodePositions(count: number, radius: number) {
  return useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      pts.push(
        new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta),
          radius * Math.cos(phi)
        )
      );
    }
    return pts;
  }, [count, radius]);
}

/** Scroll progress (0→1) across the first ~1.3 viewport heights, shared via ref (no re-renders). */
function useScrollProgress() {
  const progress = useRef(0);
  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: () => window.innerHeight * 1.3,
      scrub: true,
      onUpdate: (self) => {
        progress.current = self.progress;
      },
    });
    return () => st.kill();
  }, []);
  return progress;
}

function TrustNetwork() {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const nodesGroup = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const nodes = useNodePositions(14, 1.55);
  const { mouse, camera } = useThree();
  const scrollProgress = useScrollProgress();

  const pulse = useRef(0);
  const hoverTarget = useRef(0);
  const hoverValue = useRef(0);

  const edges = useMemo(() => {
    const pairs: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 1.5) pairs.push([nodes[i], nodes[j]]);
      }
    }
    return pairs;
  }, [nodes]);

  function triggerPulse() {
    pulse.current = 1;
  }

  useFrame((_, delta) => {
    if (!group.current) return;

    const scroll = scrollProgress.current;
    const baseSpeed = 0.16 + scroll * 0.55;
    group.current.rotation.y += delta * baseSpeed;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, mouse.y * 0.22, 0.04);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -mouse.x * 0.13, 0.04);

    // scroll gently zooms the camera out and fades the whole thing back
    const targetZ = 4.7 + scroll * 2.2;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.06);

    // decay the click-pulse; ease the hover glow toward its target
    pulse.current = THREE.MathUtils.lerp(pulse.current, 0, 0.055);
    hoverValue.current = THREE.MathUtils.lerp(hoverValue.current, hoverTarget.current, 0.12);

    if (core.current) {
      const s = 1 + pulse.current * 0.7 + hoverValue.current * 0.18;
      core.current.scale.setScalar(s);
      const mat = core.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.1 + pulse.current * 2.2 + hoverValue.current * 0.7;
    }
    if (ring.current) {
      const rs = 1 + pulse.current * 2.6;
      ring.current.scale.setScalar(rs);
      const mat = ring.current.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, 0.5 - pulse.current * 0.1) * pulse.current;
    }
    if (nodesGroup.current) {
      const spread = 1 + pulse.current * 0.22;
      nodesGroup.current.scale.setScalar(spread);
    }
  });

  return (
    <group ref={group} scale={0.92}>
      <mesh>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshStandardMaterial
          color={TEAL}
          wireframe
          transparent
          opacity={0.3}
          emissive={TEAL}
          emissiveIntensity={0.35}
        />
      </mesh>

      {edges.map(([a, b], i) => (
        <Line key={i} points={[a, b]} color={GOLD} transparent opacity={0.16} lineWidth={1} />
      ))}

      <group ref={nodesGroup}>
        {nodes.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.042, 12, 12]} />
            <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={1} />
          </mesh>
        ))}
      </group>

      <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.34, 0.37, 48]} />
        <meshBasicMaterial color={GOLD} transparent opacity={0} side={THREE.DoubleSide} />
      </mesh>

      <mesh
        ref={core}
        onPointerOver={() => (hoverTarget.current = 1)}
        onPointerOut={() => (hoverTarget.current = 0)}
        onClick={triggerPulse}
      >
        <sphereGeometry args={[0.24, 32, 32]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={1.1} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function TrustOrb() {
  return (
    <div className="absolute inset-0 translate-y-[6%]" aria-hidden="false">
      <Canvas
        camera={{ position: [0, 0, 4.7], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
        style={{ pointerEvents: "auto" }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[3, 3, 3]} intensity={40} color={GOLD} />
        <pointLight position={[-3, -2, -3]} intensity={20} color={TEAL} />
        <Suspense fallback={null}>
          <Float speed={1.4} rotationIntensity={0.22} floatIntensity={0.5}>
            <TrustNetwork />
          </Float>
        </Suspense>
      </Canvas>
    </div>
  );
}
