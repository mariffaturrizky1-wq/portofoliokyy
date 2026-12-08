import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

/**
 * Builds a sharp 4-faceted curved anime hair blade (diamond cross-section)
 * so Gojo's blindfold-pushed spiky white hair looks crisp and cel-shaded,
 * with zero spherical/ball shapes.
 */
function createAnimeHairBlade(
  length: number,
  baseWidth: number,
  depth: number,
  bendOut: number,
  bendSide = 0,
): THREE.BufferGeometry {
  const segments = 7;
  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const taper = Math.pow(1 - t, 1.18);
    const w = baseWidth * taper;
    const d = depth * taper;

    const y = t * length;
    const zOffset = bendOut * t * t;
    const xOffset = bendSide * t * t;

    // 4 vertices per ring: front ridge (0), right edge (1), back ridge (2), left edge (3)
    positions.push(
      xOffset,
      y,
      zOffset + d, // front ridge
      xOffset + w,
      y,
      zOffset, // right
      xOffset,
      y,
      zOffset - d * 0.8, // back ridge
      xOffset - w,
      y,
      zOffset, // left
    );
  }

  for (let i = 0; i < segments; i += 1) {
    const ring = i * 4;
    const next = (i + 1) * 4;

    for (let side = 0; side < 4; side += 1) {
      const nextSide = (side + 1) % 4;
      const a = ring + side;
      const b = ring + nextSide;
      const c = next + nextSide;
      const d = next + side;

      indices.push(a, b, c, a, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(positions, 3),
  );
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Builds a sculpted anime jawline & head via LatheGeometry (sharp tapered chin,
 * flat-planed cheeks, non-spherical silhouette).
 */
function createAnimeHeadGeometry(): THREE.LatheGeometry {
  const profilePoints = [
    new THREE.Vector2(0.0, -0.45),
    new THREE.Vector2(0.11, -0.42),
    new THREE.Vector2(0.26, -0.3),
    new THREE.Vector2(0.36, -0.14),
    new THREE.Vector2(0.39, 0.04),
    new THREE.Vector2(0.39, 0.22),
    new THREE.Vector2(0.33, 0.36),
    new THREE.Vector2(0.2, 0.44),
    new THREE.Vector2(0.0, 0.46),
  ];
  return new THREE.LatheGeometry(profilePoints, 28);
}

/**
 * Builds Gojo's V-tapered Jujutsu High dark jacket torso.
 */
function createJacketTorsoGeometry(): THREE.LatheGeometry {
  const points = [
    new THREE.Vector2(0.0, -1.62),
    new THREE.Vector2(0.42, -1.6),
    new THREE.Vector2(0.45, -1.25),
    new THREE.Vector2(0.56, -0.88),
    new THREE.Vector2(0.64, -0.62),
    new THREE.Vector2(0.3, -0.48),
    new THREE.Vector2(0.0, -0.48),
  ];
  return new THREE.LatheGeometry(points, 24);
}

/**
 * Builds a 3-band discrete gradient map for crisp anime cel-shading.
 */
function createToonGradientTexture(): THREE.DataTexture {
  const shades = new Uint8Array([
    68, 68, 76, 255,
    168, 170, 180, 255,
    255, 255, 255, 255,
  ]);
  const texture = new THREE.DataTexture(shades, 3, 1, THREE.RGBAFormat);
  texture.minFilter = THREE.NearestFilter;
  texture.magFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;
  return texture;
}

interface HairSpikeSpec {
  id: string;
  position: [number, number, number];
  rotation: [number, number, number];
  geometry: THREE.BufferGeometry;
}

/**
 * Stylized 3D Cel-Shaded Gojo Satoru (Jujutsu Kaisen) Bust & Domain Seal:
 * - Gravity-defying spiky white hair blades pushed up by his black blindfold
 * - Glowing Six Eyes (Rikugan) azure slit glint under the blindfold rim
 * - High-collar Jujutsu Tech dark uniform + gold swirl button
 * - Unlimited Void (Muryokusho) crossed-finger Domain Expansion hand seal
 * - Jagged Black Flash / Cursed Energy lightning arcs (zero spheres/balls)
 */
export function KineticSculpture() {
  const rootRef = useRef<THREE.Group>(null);
  const floatGroupRef = useRef<THREE.Group>(null);
  const headGroupRef = useRef<THREE.Group>(null);
  const handGroupRef = useRef<THREE.Group>(null);
  const slashGroupRef = useRef<THREE.Group>(null);
  const lightningGroupRef = useRef<THREE.Group>(null);
  const leftEyeMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const rightEyeMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const pointerTargetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const pointerSmoothRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const scrollProgressRef = useRef<number>(0);

  const toonGradient = useMemo(() => createToonGradientTexture(), []);
  const headGeometry = useMemo(() => createAnimeHeadGeometry(), []);
  const torsoGeometry = useMemo(() => createJacketTorsoGeometry(), []);

  const hairSpikes = useMemo<HairSpikeSpec[]>(() => {
    const specs: HairSpikeSpec[] = [];

    // 1. Tall crown spikes fanning upward (Gojo's signature blindfold hair silhouette)
    const crownCount = 10;
    for (let i = 0; i < crownCount; i += 1) {
      const angle = (i / crownCount) * Math.PI * 2;
      const isFront = Math.cos(angle) > 0.2;
      const length = isFront ? 0.88 + (i % 3) * 0.11 : 0.78 + (i % 2) * 0.12;
      const radius = 0.17;
      specs.push({
        id: `crown-${i}`,
        position: [
          Math.sin(angle) * radius,
          0.32,
          Math.cos(angle) * radius * 0.9,
        ],
        rotation: [
          Math.cos(angle) * 0.26,
          angle,
          -Math.sin(angle) * 0.24,
        ],
        geometry: createAnimeHairBlade(
          length,
          0.13,
          0.09,
          0.16,
          (i % 2 === 0 ? 1 : -1) * 0.05,
        ),
      });
    }

    // 2. Mid-outer flared spikes right above the blindfold band
    const midCount = 12;
    for (let i = 0; i < midCount; i += 1) {
      const angle = (i / midCount) * Math.PI * 2 + 0.22;
      const radius = 0.31;
      const length = 0.66 + (i % 3) * 0.09;
      specs.push({
        id: `mid-${i}`,
        position: [
          Math.sin(angle) * radius,
          0.22,
          Math.cos(angle) * radius * 0.9,
        ],
        rotation: [
          Math.cos(angle) * 0.54,
          angle,
          -Math.sin(angle) * 0.48,
        ],
        geometry: createAnimeHairBlade(
          length,
          0.115,
          0.075,
          0.22,
          (i % 2 === 0 ? -1 : 1) * 0.06,
        ),
      });
    }

    // 3. Signature loose front bangs dipping subtly over the top of the black blindfold
    specs.push(
      {
        id: 'bang-left',
        position: [-0.13, 0.22, 0.37],
        rotation: [2.55, -0.18, 0.22],
        geometry: createAnimeHairBlade(0.32, 0.055, 0.035, -0.06, -0.03),
      },
      {
        id: 'bang-right',
        position: [0.15, 0.23, 0.37],
        rotation: [2.5, 0.2, -0.25],
        geometry: createAnimeHairBlade(0.28, 0.05, 0.032, -0.05, 0.04),
      },
      {
        id: 'side-tuft-left',
        position: [-0.38, 0.16, 0.12],
        rotation: [0.3, -1.35, 0.72],
        geometry: createAnimeHairBlade(0.46, 0.08, 0.05, 0.12, 0.02),
      },
      {
        id: 'side-tuft-right',
        position: [0.38, 0.16, 0.12],
        rotation: [0.3, 1.35, -0.72],
        geometry: createAnimeHairBlade(0.46, 0.08, 0.05, 0.12, -0.02),
      },
    );

    return specs;
  }, []);

  const smirkLine = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.085, -0.265, 0.345),
      new THREE.Vector3(0.01, -0.285, 0.365),
      new THREE.Vector3(0.105, -0.245, 0.34),
    );
    const geometry = new THREE.BufferGeometry().setFromPoints(
      curve.getPoints(14),
    );
    const material = new THREE.LineBasicMaterial({ color: '#181416' });
    return new THREE.Line(geometry, material);
  }, []);

  const lightningBolts = useMemo(() => {
    const boltPaths: Array<{
      id: string;
      color: string;
      points: Array<[number, number, number]>;
    }> = [
      {
        id: 'black-flash-1',
        color: '#FF4D2D',
        points: [
          [-0.95, -0.95, 0.15],
          [-0.76, -0.58, 0.28],
          [-0.88, -0.35, 0.22],
          [-0.62, 0.08, 0.35],
          [-0.72, 0.42, 0.18],
        ],
      },
      {
        id: 'black-flash-2',
        color: '#FF4D2D',
        points: [
          [0.92, -0.82, 0.1],
          [0.74, -0.44, 0.26],
          [0.86, -0.18, 0.2],
          [0.64, 0.24, 0.3],
          [0.78, 0.62, 0.12],
        ],
      },
      {
        id: 'six-eyes-arc-1',
        color: '#38BDF8',
        points: [
          [-0.36, -1.05, 0.62],
          [-0.18, -0.88, 0.72],
          [-0.24, -0.68, 0.66],
          [-0.04, -0.48, 0.68],
        ],
      },
      {
        id: 'black-flash-3',
        color: '#FF4D2D',
        points: [
          [0.34, -1.18, 0.56],
          [0.2, -0.92, 0.68],
          [0.32, -0.74, 0.62],
          [0.14, -0.52, 0.66],
        ],
      },
    ];

    return boltPaths.map((spec) => {
      const vectors = spec.points.map((pt) => new THREE.Vector3(...pt));
      const geometry = new THREE.BufferGeometry().setFromPoints(vectors);
      const material = new THREE.LineBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.9,
      });
      return {
        id: spec.id,
        line: new THREE.Line(geometry, material),
      };
    });
  }, []);

  useEffect(() => {
    return () => {
      toonGradient.dispose();
      headGeometry.dispose();
      torsoGeometry.dispose();
      for (const spike of hairSpikes) {
        spike.geometry.dispose();
      }
      smirkLine.geometry.dispose();
      (smirkLine.material as THREE.Material).dispose();
      for (const bolt of lightningBolts) {
        bolt.line.geometry.dispose();
        (bolt.line.material as THREE.Material).dispose();
      }
    };
  }, [hairSpikes, headGeometry, lightningBolts, smirkLine, toonGradient, torsoGeometry]);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -((event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
      pointerTargetRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTargetRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handleScroll = () => {
      const maxRange = Math.max(window.innerHeight, 1);
      scrollProgressRef.current = THREE.MathUtils.clamp(
        window.scrollY / maxRange,
        0,
        1,
      );
    };

    handleScroll();
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const lerpFactor = 1 - Math.pow(0.0012, clampedDelta);
    const elapsed = state.clock.elapsedTime;

    pointerSmoothRef.current.x = THREE.MathUtils.lerp(
      pointerSmoothRef.current.x,
      pointerTargetRef.current.x,
      lerpFactor,
    );
    pointerSmoothRef.current.y = THREE.MathUtils.lerp(
      pointerSmoothRef.current.y,
      pointerTargetRef.current.y,
      lerpFactor,
    );

    const px = pointerSmoothRef.current.x;
    const py = pointerSmoothRef.current.y;
    const scroll = scrollProgressRef.current;

    // Subtle Live2D-style body + head layered tracking
    if (rootRef.current) {
      rootRef.current.rotation.y = px * 0.24 + scroll * 0.35;
      rootRef.current.rotation.x = -py * 0.12 + scroll * 0.12;
      rootRef.current.scale.setScalar(1 - scroll * 0.06);
    }

    if (floatGroupRef.current) {
      floatGroupRef.current.position.y = Math.sin(elapsed * 1.9) * 0.055 - 0.1;
    }

    if (headGroupRef.current) {
      headGroupRef.current.rotation.y = px * 0.22;
      headGroupRef.current.rotation.x = -py * 0.18 + Math.sin(elapsed * 1.9) * 0.025;
      headGroupRef.current.rotation.z = -px * 0.05;
    }

    if (handGroupRef.current) {
      handGroupRef.current.position.y =
        -0.84 + Math.sin(elapsed * 2.4 + 0.8) * 0.03;
      handGroupRef.current.rotation.z = px * 0.08;
    }

    // Domain Expansion crescent slash blades behind Gojo
    if (slashGroupRef.current) {
      slashGroupRef.current.rotation.z = elapsed * 0.32 + scroll * 0.9;
    }

    // Stepped anime lightning flicker via scene-graph group ref
    if (lightningGroupRef.current) {
      const pulse = Math.sin(elapsed * 14) > -0.25 ? 1 : 0.32;
      lightningGroupRef.current.scale.setScalar(
        0.98 + Math.sin(elapsed * 9) * 0.03,
      );
      lightningGroupRef.current.rotation.z = Math.sin(elapsed * 6) * 0.04;
      for (const child of lightningGroupRef.current.children) {
        if (child instanceof THREE.Line && child.material instanceof THREE.LineBasicMaterial) {
          child.material.opacity = pulse * 0.88;
        }
      }
    }

    // Six Eyes azure glint reacts to cursor proximity
    const pointerMagnitude = Math.min(1, Math.hypot(px, py));
    const eyeOpacity = 0.62 + pointerMagnitude * 0.38;
    if (leftEyeMatRef.current) {
      leftEyeMatRef.current.opacity = eyeOpacity;
    }
    if (rightEyeMatRef.current) {
      rightEyeMatRef.current.opacity = eyeOpacity;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Background Domain Expansion (Unlimited Void) sharp crescent slash arcs — NOT balls */}
      <group ref={slashGroupRef} position={[0, 0.08, -0.72]}>
        <mesh rotation={[0.18, -0.22, 0.4]}>
          <ringGeometry args={[1.48, 1.515, 48, 1, 0.2, Math.PI * 0.82]} />
          <meshBasicMaterial
            color="#FF4D2D"
            side={THREE.DoubleSide}
            transparent
            opacity={0.78}
          />
        </mesh>
        <mesh rotation={[-0.2, 0.24, Math.PI + 0.35]}>
          <ringGeometry args={[1.46, 1.49, 48, 1, 0.1, Math.PI * 0.74]} />
          <meshBasicMaterial
            color="#38BDF8"
            side={THREE.DoubleSide}
            transparent
            opacity={0.55}
          />
        </mesh>
        <mesh rotation={[0, 0, -0.6]}>
          <ringGeometry args={[1.72, 1.735, 48, 1, 0, Math.PI * 0.45]} />
          <meshBasicMaterial
            color="#F4F1EA"
            side={THREE.DoubleSide}
            transparent
            opacity={0.22}
          />
        </mesh>
      </group>

      {/* Levitating Gojo Satoru Bust + Domain Hand Seal */}
      <group ref={floatGroupRef}>
        {/* === HEAD, BLINDFOLD, SIX EYES & SPIKY WHITE HAIR === */}
        <group ref={headGroupRef} position={[0, 0.26, 0]}>
          {/* Sculpted Anime Face & Jaw (scaled Z for authentic anime profile) */}
          <group scale={[1, 1, 0.9]}>
            <mesh geometry={headGeometry}>
              <meshToonMaterial
                color="#FADAC3"
                gradientMap={toonGradient}
              />
            </mesh>
            {/* Inverted-hull black anime ink outline */}
            <mesh geometry={headGeometry} scale={[1.035, 1.03, 1.035]}>
              <meshBasicMaterial color="#07070A" side={THREE.BackSide} />
            </mesh>
          </group>

          {/* Stylized Anime Nose Ridge & Confident Smirk */}
          <mesh position={[0, -0.13, 0.365]} rotation={[0.22, 0, 0]}>
            <coneGeometry args={[0.028, 0.09, 3]} />
            <meshToonMaterial color="#EABFA3" gradientMap={toonGradient} />
          </mesh>
          <primitive object={smirkLine} />

          {/* Left & Right Stylized Ears */}
          <mesh position={[-0.39, -0.04, -0.02]} rotation={[0, 0, 0.18]}>
            <boxGeometry args={[0.06, 0.16, 0.09]} />
            <meshToonMaterial color="#F2C8AC" gradientMap={toonGradient} />
          </mesh>
          <mesh position={[0.39, -0.04, -0.02]} rotation={[0, 0, -0.18]}>
            <boxGeometry args={[0.06, 0.16, 0.09]} />
            <meshToonMaterial color="#F2C8AC" gradientMap={toonGradient} />
          </mesh>

          {/* Iconic Pitch-Black Blindfold Wrap */}
          <group position={[0, 0.055, 0]} scale={[1.02, 1, 0.93]}>
            <mesh>
              <cylinderGeometry args={[0.415, 0.402, 0.24, 32]} />
              <meshToonMaterial color="#101017" gradientMap={toonGradient} />
            </mesh>
            {/* Subtle cloth fold crease across blindfold */}
            <mesh position={[0, 0.03, 0]} rotation={[0.05, 0, 0.04]}>
              <cylinderGeometry args={[0.421, 0.418, 0.035, 32, 1, true]} />
              <meshBasicMaterial
                color="#242432"
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Anime ink outline on blindfold */}
            <mesh scale={[1.03, 1.04, 1.03]}>
              <cylinderGeometry args={[0.415, 0.402, 0.24, 32]} />
              <meshBasicMaterial color="#050507" side={THREE.BackSide} />
            </mesh>
          </group>

          {/* Six Eyes (Rikugan) Razor-Thin Glowing Azure Slits peeking under blindfold */}
          <mesh position={[-0.135, -0.066, 0.372]} rotation={[0, 0.22, -0.08]}>
            <planeGeometry args={[0.13, 0.018]} />
            <meshBasicMaterial
              ref={leftEyeMatRef}
              color="#38BDF8"
              transparent
              opacity={0.78}
            />
          </mesh>
          <mesh position={[0.135, -0.066, 0.372]} rotation={[0, -0.22, 0.08]}>
            <planeGeometry args={[0.13, 0.018]} />
            <meshBasicMaterial
              ref={rightEyeMatRef}
              color="#38BDF8"
              transparent
              opacity={0.78}
            />
          </mesh>

          {/* Spiky Snow-White Hair Crown (Curved Faceted Anime Hair Blades) */}
          <group>
            {hairSpikes.map((spike) => (
              <group
                key={spike.id}
                position={spike.position}
                rotation={spike.rotation}
              >
                <mesh geometry={spike.geometry}>
                  <meshToonMaterial
                    color="#F4F6FC"
                    gradientMap={toonGradient}
                  />
                </mesh>
                <mesh geometry={spike.geometry} scale={[1.09, 1.03, 1.09]}>
                  <meshBasicMaterial color="#090A10" side={THREE.BackSide} />
                </mesh>
              </group>
            ))}
          </group>
        </group>

        {/* === NECK & JUJUTSU HIGH DARK UNIFORM === */}
        {/* Neck */}
        <mesh position={[0, -0.28, -0.02]}>
          <cylinderGeometry args={[0.145, 0.165, 0.3, 18]} />
          <meshToonMaterial color="#ECC2A6" gradientMap={toonGradient} />
        </mesh>

        {/* Tall Stiff Jujutsu Tech Stand-Up Collar */}
        <group position={[0, -0.31, -0.01]} scale={[1.04, 1, 0.95]}>
          <mesh>
            <cylinderGeometry args={[0.31, 0.265, 0.36, 26, 1, true]} />
            <meshToonMaterial
              color="#131520"
              gradientMap={toonGradient}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh scale={[1.04, 1.02, 1.04]}>
            <cylinderGeometry args={[0.31, 0.265, 0.36, 26, 1, true]} />
            <meshBasicMaterial color="#050508" side={THREE.BackSide} />
          </mesh>
        </group>

        {/* V-Tapered Dark Jujutsu Jacket Torso */}
        <group scale={[1.08, 1, 0.72]}>
          <mesh geometry={torsoGeometry}>
            <meshToonMaterial color="#12141E" gradientMap={toonGradient} />
          </mesh>
          <mesh geometry={torsoGeometry} scale={[1.03, 1.015, 1.035]}>
            <meshBasicMaterial color="#050508" side={THREE.BackSide} />
          </mesh>
        </group>

        {/* Structured Angular Anime Shoulder Pads / Sleeves */}
        <mesh position={[-0.64, -0.78, -0.02]} rotation={[0.15, 0, 0.32]}>
          <cylinderGeometry args={[0.17, 0.14, 0.62, 14]} />
          <meshToonMaterial color="#12141E" gradientMap={toonGradient} />
        </mesh>
        <mesh position={[0.64, -0.78, 0.08]} rotation={[0.45, 0, -0.34]}>
          <cylinderGeometry args={[0.17, 0.14, 0.62, 14]} />
          <meshToonMaterial color="#12141E" gradientMap={toonGradient} />
        </mesh>

        {/* Iconic Gold Jujutsu High Swirl Button */}
        <mesh
          position={[-0.17, -0.74, 0.37]}
          rotation={[Math.PI * 0.46, 0, 0]}
        >
          <cylinderGeometry args={[0.048, 0.048, 0.024, 18]} />
          <meshToonMaterial color="#F5B942" gradientMap={toonGradient} />
        </mesh>

        {/* === DOMAIN EXPANSION: UNLIMITED VOID (MURYOKUSHO) HAND SEAL === */}
        <group ref={handGroupRef} position={[0.06, -0.84, 0.56]}>
          {/* Forearm Cuff */}
          <mesh position={[0.16, -0.26, -0.14]} rotation={[-0.45, 0, 0.48]}>
            <cylinderGeometry args={[0.105, 0.125, 0.38, 14]} />
            <meshToonMaterial color="#131520" gradientMap={toonGradient} />
          </mesh>

          {/* Stylized Palm */}
          <mesh position={[0, -0.06, 0]} rotation={[0.1, -0.15, 0.05]}>
            <boxGeometry args={[0.15, 0.18, 0.075]} />
            <meshToonMaterial color="#FADAC3" gradientMap={toonGradient} />
          </mesh>
          <mesh
            position={[0, -0.06, 0]}
            rotation={[0.1, -0.15, 0.05]}
            scale={[1.08, 1.06, 1.1]}
          >
            <boxGeometry args={[0.15, 0.18, 0.075]} />
            <meshBasicMaterial color="#07070A" side={THREE.BackSide} />
          </mesh>

          {/* Upright Index Finger (Muryokusho Seal) */}
          <mesh position={[-0.032, 0.12, 0.01]} rotation={[0, 0, -0.03]}>
            <cylinderGeometry args={[0.019, 0.023, 0.22, 10]} />
            <meshToonMaterial color="#FADAC3" gradientMap={toonGradient} />
          </mesh>

          {/* Middle Finger Crossed Over Index Finger (Iconic Gojo Domain Seal!) */}
          <mesh position={[0.005, 0.115, 0.036]} rotation={[0.08, 0, 0.24]}>
            <cylinderGeometry args={[0.018, 0.022, 0.23, 10]} />
            <meshToonMaterial color="#F3CCA8" gradientMap={toonGradient} />
          </mesh>

          {/* Folded Ring & Pinky Fingers + Thumb */}
          <mesh position={[0.042, -0.01, 0.04]} rotation={[Math.PI * 0.42, 0, 0]}>
            <cylinderGeometry args={[0.018, 0.02, 0.09, 10]} />
            <meshToonMaterial color="#EABFA3" gradientMap={toonGradient} />
          </mesh>
          <mesh position={[0.072, -0.03, 0.035]} rotation={[Math.PI * 0.42, 0, 0]}>
            <cylinderGeometry args={[0.016, 0.018, 0.08, 10]} />
            <meshToonMaterial color="#EABFA3" gradientMap={toonGradient} />
          </mesh>
          <mesh position={[-0.055, -0.02, 0.044]} rotation={[0.3, 0.2, -0.7]}>
            <cylinderGeometry args={[0.019, 0.022, 0.11, 10]} />
            <meshToonMaterial color="#F3CCA8" gradientMap={toonGradient} />
          </mesh>
        </group>

        {/* === JAGGED BLACK FLASH & SIX EYES CURSED ENERGY LIGHTNING === */}
        <group ref={lightningGroupRef}>
          {lightningBolts.map((bolt) => (
            <primitive key={bolt.id} object={bolt.line} />
          ))}
        </group>
      </group>
    </group>
  );
}
