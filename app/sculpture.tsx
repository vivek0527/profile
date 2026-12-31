"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Mesh, TorusKnotGeometry } from "three";
import { useMemo, useRef, useEffect } from "react";
function Object3D({ mode }: { mode: number }) {
  const ref = useRef<Mesh>(null!);
  const geometry = useMemo(() => {
    const g = new TorusKnotGeometry(
      1,
      0.34,
      1200,
      48,
      mode === 1 ? 3 : 2,
      [3, 4, 5][mode],
    );
    g.rotateZ(0.52);
    g.rotateX(-0.36);
    return g.center();
  }, [mode]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame(({ pointer, clock }) => {
    const m = ref.current,
      t = clock.elapsedTime;
    m.rotation.x +=
      (pointer.y * 0.28 + 0.14 * Math.sin(t * 0.42) - m.rotation.x) * 0.06;
    m.rotation.y +=
      (pointer.x * 0.36 + 0.23 * Math.sin(t * 0.38) - m.rotation.y) * 0.06;
    m.rotation.z = Math.sin(t * 0.3) * 0.11;
  });
  return (
    <mesh geometry={geometry} ref={ref}>
      <shaderMaterial
        uniforms={{ freq: { value: mode === 1 ? 240 : 182 } }}
        vertexShader={`varying vec3 N; varying vec2 U; varying float Z;
 void main(){vec4 v=modelViewMatrix*vec4(position,1.); N=normalMatrix*normal; U=uv; Z=v.z+6.;gl_Position=projectionMatrix*v;}`}
        fragmentShader={`varying vec3 N; varying vec2 U; varying float Z; uniform float freq;
 float pulse(float a,float k){return exp(-k*a*a);}
 void main(){vec3 n=normalize(N);float s=n.x*.67+n.y*.86+.28*sin(37.*U.x);
 float f=.5+.5*cos(6.283185*U.x*freq)*(1.-smoothstep(.25,.9,fwidth(U.x)*freq));
 float m=(.11+.68*pulse(s-.45,35.)+.48*pulse(s+.73,120.)+.32*(1.-n.z)+.12*n.y)*(.32+.68*pow(f,.38))+.22*pow(f,7.);
 vec3 light=vec3(.92,.95,1.)*m+vec3(.04,.21,.84)*pulse(s+.23,18.)*(.45+.55*f);
 gl_FragColor=vec4(light*min(1.,.77+.35*Z),1.);}`}
      />
    </mesh>
  );
}
export default function Sculpture({
  mode,
  ready,
}: {
  mode: number;
  ready: () => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.55]}
      camera={{ position: [0, 0, 6], fov: 40 }}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ gl }) => {
        gl.setClearColor(0, 0);
        ready();
      }}
    >
      <Object3D mode={mode} />
    </Canvas>
  );
}
