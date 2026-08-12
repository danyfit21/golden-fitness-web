"use client";

/**
 * ELEMENTO FIRMA — la forja.
 *
 * El isotipo G/F extruido en metal. Arranca en acero crudo, mate, iluminado
 * solo por el neon frio; con el scroll entra la luz clave dorada, baja la
 * rugosidad y el metal se pule hasta resolverse en oro, justo cuando aparece
 * la frase de marca.
 *
 * La luz que lo ilumina no es generica: son seis focos dispuestos en hexagono,
 * que es la parrilla de luz real del techo de la sala de spinning de este
 * gimnasio. Por eso el reflejo del metal es el techo de este local y no el de
 * cualquier otro.
 */

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { ISOTIPO_ALTO, ISOTIPO_ANCHO, ISOTIPO_PATH, ISOTIPO_VIEWBOX } from "@/lib/isotipo";

const ACERO = new THREE.Color("#3c3c40");
const ORO = new THREE.Color("#cbab46");
const NEON = new THREE.Color("#5854d3");
const ORO_LUZ = new THREE.Color("#efc056");

/** Seis focos en hexagono: la parrilla real de la sala de spinning. */
const PARRILLA = Array.from({ length: 6 }, (_, i) => {
  const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
  return [Math.cos(a) * 3.6, Math.sin(a) * 3.6, 2.6] as const;
});

function useGeometria() {
  return useMemo(() => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ISOTIPO_VIEWBOX}"><path fill-rule="evenodd" d="${ISOTIPO_PATH}"/></svg>`;
    const datos = new SVGLoader().parse(svg);
    const formas = datos.paths.flatMap((p) => SVGLoader.createShapes(p));

    const geo = new THREE.ExtrudeGeometry(formas, {
      depth: 34,
      bevelEnabled: true,
      bevelThickness: 4,
      bevelSize: 3.2,
      bevelSegments: 4,
      curveSegments: 12,
    });
    // el SVG tiene la Y hacia abajo y el origen arriba-izquierda
    geo.applyMatrix4(new THREE.Matrix4().makeScale(1, -1, 1));
    geo.translate(-ISOTIPO_ANCHO / 2, ISOTIPO_ALTO / 2, -17);
    geo.computeVertexNormals();
    return geo;
  }, []);
}

function Pieza({ progreso }: { progreso: RefObject<number> }) {
  const geometria = useGeometria();
  const grupo = useRef<THREE.Group>(null);
  const material = useRef<THREE.MeshPhysicalMaterial>(null);
  const clave = useRef<THREE.SpotLight>(null);
  const frios = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  const raton = useRef({ x: 0, y: 0 });

  useFrame((estado, dt) => {
    const p = THREE.MathUtils.clamp(progreso.current ?? 0, 0, 1);
    // curva suave: el pulido ocurre sobre todo en el tramo medio del scroll
    const pulido = THREE.MathUtils.smoothstep(p, 0.05, 0.85);
    const k = 1 - Math.pow(0.0001, dt); // lerp estable a cualquier framerate

    if (material.current) {
      const m = material.current;
      m.color.lerpColors(ACERO, ORO, pulido);
      m.roughness = THREE.MathUtils.lerp(0.86, 0.11, pulido);
      m.clearcoat = pulido * 0.75;
      m.envMapIntensity = THREE.MathUtils.lerp(0.35, 1.6, pulido);
    }
    if (clave.current) clave.current.intensity = THREE.MathUtils.lerp(4, 190, pulido);
    if (frios.current) {
      frios.current.children.forEach((l) => {
        (l as THREE.PointLight).intensity = THREE.MathUtils.lerp(26, 6, pulido);
      });
    }

    if (grupo.current) {
      // reaccion al raton: maximo +-6 grados, con lerp suave.
      // No gira solo: sin raton, se queda quieto.
      raton.current.x = estado.pointer.x;
      raton.current.y = estado.pointer.y;
      const objX = -raton.current.y * THREE.MathUtils.degToRad(6);
      const objY = raton.current.x * THREE.MathUtils.degToRad(6);
      grupo.current.rotation.x += (objX - grupo.current.rotation.x) * k;
      grupo.current.rotation.y += (objY - grupo.current.rotation.y) * k;
      // se endereza y se acerca a medida que se pule
      const escala = (Math.min(viewport.width, viewport.height) / 5.4) * (0.92 + pulido * 0.08);
      grupo.current.scale.setScalar(escala);
      grupo.current.position.z = THREE.MathUtils.lerp(-0.6, 0.2, pulido);
    }
  });

  return (
    <>
      <group ref={grupo} scale={1}>
        <mesh geometry={geometria} scale={0.0125} castShadow={false}>
          <meshPhysicalMaterial
            ref={material}
            metalness={1}
            roughness={0.86}
            color={ACERO}
            clearcoatRoughness={0.25}
            reflectivity={0.9}
          />
        </mesh>
      </group>

      {/* neon frio de la sala, en hexagono */}
      <group ref={frios}>
        {PARRILLA.map(([x, y, z], i) => (
          <pointLight key={i} position={[x, y, z]} color={NEON} intensity={26} distance={16} decay={2} />
        ))}
      </group>

      {/* luz clave dorada: entra con el scroll */}
      <spotLight
        ref={clave}
        position={[3.4, 4.2, 5.2]}
        angle={0.7}
        penumbra={0.85}
        color={ORO_LUZ}
        intensity={4}
        distance={22}
        decay={2}
      />
      <ambientLight intensity={0.14} color={NEON} />
    </>
  );
}

/** Entorno de reflejo: los mismos seis paneles hexagonales, como reflejo. */
function Reflejos() {
  const textura = useMemo(() => {
    const lienzo = document.createElement("canvas");
    lienzo.width = 256;
    lienzo.height = 128;
    const ctx = lienzo.getContext("2d")!;
    ctx.fillStyle = "#0b0b10";
    ctx.fillRect(0, 0, 256, 128);
    // franjas de luz que imitan la parrilla hexagonal del techo
    for (let i = 0; i < 6; i++) {
      const g = ctx.createLinearGradient(0, 0, 0, 128);
      g.addColorStop(0, "rgba(88,84,211,0.85)");
      g.addColorStop(0.5, "rgba(200,196,255,0.95)");
      g.addColorStop(1, "rgba(88,84,211,0.15)");
      ctx.fillStyle = g;
      ctx.fillRect(12 + i * 40, 14 + (i % 2) * 26, 18, 62);
    }
    const g2 = ctx.createLinearGradient(0, 96, 0, 128);
    g2.addColorStop(0, "rgba(239,192,86,0)");
    g2.addColorStop(1, "rgba(239,192,86,0.55)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 96, 256, 32);

    const t = new THREE.CanvasTexture(lienzo);
    t.mapping = THREE.EquirectangularReflectionMapping;
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  useEffect(() => () => textura.dispose(), [textura]);

  // se adjunta como entorno de la escena de forma declarativa
  return <primitive object={textura} attach="environment" />;
}

export default function ForjaEscena({ progreso }: { progreso: RefObject<number> }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <Reflejos />
      <Pieza progreso={progreso} />
    </Canvas>
  );
}
