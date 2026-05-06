import { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Environment } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { RotateCw, ZoomIn, ZoomOut, Layers, Eye, EyeOff } from 'lucide-react';

// Brain hemisphere mesh
function BrainHemisphere({ position, color, opacity }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[1.5, 64, 64]} />
      <meshPhysicalMaterial
        color={color}
        transparent
        opacity={opacity}
        roughness={0.3}
        metalness={0.1}
        clearcoat={0.4}
        clearcoatRoughness={0.2}
      />
    </mesh>
  );
}

// Brain folds / sulci
function BrainSurface() {
  const meshRef = useRef();
  const geometry = useMemo(() => {
    const geo = new THREE.SphereGeometry(1.52, 128, 128);
    const positions = geo.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);
      const noise = Math.sin(x * 8) * Math.cos(y * 6) * Math.sin(z * 7) * 0.06;
      const noise2 = Math.sin(x * 15 + y * 10) * 0.03;
      positions.setXYZ(
        i,
        x + x * (noise + noise2),
        y + y * (noise + noise2),
        z + z * (noise + noise2)
      );
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshPhysicalMaterial
        color="#2a4a6b"
        transparent
        opacity={0.6}
        roughness={0.5}
        wireframe={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// Tumor visualization
function Tumor({ position, size, color, type, visible }) {
  const meshRef = useRef();
  const glowRef = useRef();

  useFrame((state) => {
    if (meshRef.current && visible) {
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.05);
    }
    if (glowRef.current && visible) {
      glowRef.current.scale.setScalar(1.3 + Math.sin(state.clock.elapsedTime * 1.5) * 0.1);
    }
  });

  if (!visible) return null;

  return (
    <group position={position}>
      {/* Glow */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[size * 1.5, 32, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.15} />
      </mesh>
      {/* Core */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 32, 32]} />
        <meshPhysicalMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          roughness={0.3}
          metalness={0.2}
          transparent
          opacity={0.85}
        />
      </mesh>
      {/* Label */}
      <Html position={[0, size + 0.3, 0]} center>
        <div style={{
          background: 'rgba(10, 14, 26, 0.9)',
          border: `1px solid ${color}`,
          borderRadius: 8,
          padding: '4px 10px',
          fontSize: '11px',
          fontWeight: 600,
          color: 'white',
          whiteSpace: 'nowrap',
          fontFamily: 'Inter, sans-serif',
          backdropFilter: 'blur(10px)',
        }}>
          {type}
        </div>
      </Html>
    </group>
  );
}

// Neural pathways
function NeuralPathways({ visible }) {
  const ref = useRef();

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.001;
    }
  });

  if (!visible) return null;

  const lines = useMemo(() => {
    const result = [];
    for (let i = 0; i < 30; i++) {
      const points = [];
      const start = new THREE.Vector3(
        (Math.random() - 0.5) * 2.5,
        (Math.random() - 0.5) * 2.5,
        (Math.random() - 0.5) * 2.5
      );
      const end = new THREE.Vector3(
        (Math.random() - 0.5) * 2.5,
        (Math.random() - 0.5) * 2.5,
        (Math.random() - 0.5) * 2.5
      );
      const mid = new THREE.Vector3().lerpVectors(start, end, 0.5);
      mid.add(new THREE.Vector3((Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5));

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const pts = curve.getPoints(20);
      result.push(pts);
    }
    return result;
  }, []);

  return (
    <group ref={ref}>
      {lines.map((pts, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={pts.length}
              array={new Float32Array(pts.flatMap(p => [p.x, p.y, p.z]))}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#14b8a6" transparent opacity={0.15} />
        </line>
      ))}
    </group>
  );
}

// Grid floor
function GridFloor() {
  return (
    <gridHelper args={[10, 20, '#1a2332', '#111827']} position={[0, -2.5, 0]} />
  );
}

export default function Visualization3D() {
  const [showTumor, setShowTumor] = useState(true);
  const [showPathways, setShowPathways] = useState(true);
  const [tumorType, setTumorType] = useState('Glioma');
  const [brainOpacity, setBrainOpacity] = useState(0.4);

  const tumorConfig = {
    'Glioma': { position: [-0.5, 0.3, 0.4], size: 0.35, color: '#ef4444' },
    'Meningioma': { position: [0.6, 0.5, -0.2], size: 0.28, color: '#f59e0b' },
    'Pituitary': { position: [0, -0.8, 0.3], size: 0.22, color: '#6366f1' },
  };

  const tumor = tumorConfig[tumorType];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header">
        <h2>3D Brain Tumor Visualization</h2>
        <p>Interactive 3D brain model with tumor localization — powered by Three.js</p>
      </div>

      <div className="grid-2-1">
        {/* 3D Canvas */}
        <div className="card" style={{ padding: 0, overflow: 'hidden', minHeight: 550 }}>
          <Canvas
            camera={{ position: [3, 2, 4], fov: 50 }}
            style={{ height: 550, background: '#0a0e1a' }}
          >
            <ambientLight intensity={0.4} />
            <directionalLight position={[5, 5, 5]} intensity={0.8} color="#14b8a6" />
            <directionalLight position={[-5, 3, -5]} intensity={0.4} color="#6366f1" />
            <pointLight position={[0, 3, 0]} intensity={0.5} color="#fff" />

            <BrainSurface />
            <BrainHemisphere position={[0, 0, 0]} color="#1a3a5c" opacity={brainOpacity} />

            <Tumor
              position={tumor.position}
              size={tumor.size}
              color={tumor.color}
              type={tumorType}
              visible={showTumor}
            />

            <NeuralPathways visible={showPathways} />
            <GridFloor />

            <OrbitControls
              enableDamping
              dampingFactor={0.05}
              minDistance={2.5}
              maxDistance={10}
              autoRotate
              autoRotateSpeed={0.5}
            />
          </Canvas>

          {/* Overlay Info */}
          <div style={{
            position: 'absolute', bottom: 16, left: 16, right: 16,
            display: 'flex', justifyContent: 'space-between',
            pointerEvents: 'none',
          }}>
            <div style={{
              background: 'rgba(10,14,26,0.85)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(20,184,166,0.2)',
              borderRadius: 10, padding: '8px 14px',
              fontSize: '0.72rem', color: '#14b8a6',
            }}>
              🖱️ Drag to rotate • Scroll to zoom • Right-click to pan
            </div>
          </div>
        </div>

        {/* Controls Panel */}
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-header">
              <div className="card-title">Visualization Controls</div>
            </div>

            <div className="form-group">
              <label className="form-label">Tumor Type</label>
              <select
                className="form-select"
                value={tumorType}
                onChange={(e) => setTumorType(e.target.value)}
              >
                <option>Glioma</option>
                <option>Meningioma</option>
                <option>Pituitary</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Brain Opacity: {(brainOpacity * 100).toFixed(0)}%</label>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.05"
                value={brainOpacity}
                onChange={(e) => setBrainOpacity(parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: '#14b8a6' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 16 }}>
              <button
                className={`btn ${showTumor ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                onClick={() => setShowTumor(v => !v)}
                style={{ justifyContent: 'flex-start' }}
              >
                {showTumor ? <Eye size={14} /> : <EyeOff size={14} />}
                Tumor Visualization
              </button>
              <button
                className={`btn ${showPathways ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                onClick={() => setShowPathways(v => !v)}
                style={{ justifyContent: 'flex-start' }}
              >
                {showPathways ? <Eye size={14} /> : <EyeOff size={14} />}
                Neural Pathways
              </button>
            </div>
          </div>

          {/* Tumor Info */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Tumor Information</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                ['Type', tumorType],
                ['Location', tumorType === 'Glioma' ? 'Frontal-Temporal Lobe' : tumorType === 'Meningioma' ? 'Parietal Convexity' : 'Sella Turcica'],
                ['Est. Volume', tumorType === 'Glioma' ? '12.4 cm³' : tumorType === 'Meningioma' ? '8.2 cm³' : '3.7 cm³'],
                ['Growth Rate', tumorType === 'Glioma' ? '2.1 mm/month' : tumorType === 'Meningioma' ? '0.8 mm/month' : '0.5 mm/month'],
                ['Surgical Risk', tumorType === 'Glioma' ? 'High' : tumorType === 'Meningioma' ? 'Moderate' : 'Low'],
              ].map(([label, val]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.82rem', color: '#718096' }}>{label}</span>
                  <span style={{
                    fontSize: '0.82rem', fontWeight: 600,
                    color: val === 'High' ? '#ef4444' : val === 'Moderate' ? '#f59e0b' : '#fff'
                  }}>{val}</span>
                </div>
              ))}
            </div>

            {/* Growth Prediction */}
            <div style={{
              marginTop: 16, padding: 14, borderRadius: 10,
              background: 'rgba(20,184,166,0.05)',
              border: '1px solid rgba(20,184,166,0.1)',
            }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#14b8a6', marginBottom: 8 }}>
                📈 Growth Prediction
              </div>
              {['3 months', '6 months', '12 months'].map((period, i) => {
                const baseVol = tumorType === 'Glioma' ? 12.4 : tumorType === 'Meningioma' ? 8.2 : 3.7;
                const growth = [1.15, 1.35, 1.65][i];
                return (
                  <div key={period} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: '0.78rem', color: '#718096' }}>{period}</span>
                    <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#fff' }}>
                      ~{(baseVol * growth).toFixed(1)} cm³
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
