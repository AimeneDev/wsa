"use client";

import { Canvas } from "@react-three/fiber";
import { Bounds, Center, OrbitControls, useGLTF } from "@react-three/drei";
import { Suspense, useEffect } from "react";

function KitchenModel({ url }: { url: string }) {
  const gltf = useGLTF(url);
  useEffect(() => {
    return () => {
      try {
        useGLTF.clear(url);
      } catch {
        /* ignore */
      }
    };
  }, [url]);

  return (
    <Center>
      <primitive object={gltf.scene.clone()} />
    </Center>
  );
}

export function KitchenViewer({
  url,
  className,
}: {
  url: string | null | undefined;
  className?: string;
}) {
  if (!url) {
    return (
      <div className={`kitchen-viewer kitchen-viewer--empty ${className ?? ""}`}>
        <p className="muted">لا توجد معاينة بعد — اضبط الأبعاد ثم اضغط «توليد المعاينة».</p>
      </div>
    );
  }

  return (
    <div className={`kitchen-viewer ${className ?? ""}`}>
      <Canvas camera={{ position: [6, 4, 8], fov: 40 }} dpr={[1, 1.75]}>
        <color attach="background" args={["#e8edf3"]} />
        <ambientLight intensity={0.55} />
        <directionalLight position={[8, 12, 4]} intensity={1.1} castShadow />
        <hemisphereLight args={["#f5f8fc", "#8a96a8", 0.65]} />
        <Suspense fallback={null}>
          <Bounds fit clip observe margin={1.2}>
            <KitchenModel url={url} />
          </Bounds>
        </Suspense>
        <OrbitControls makeDefault enableDamping dampingFactor={0.08} />
        <gridHelper args={[20, 20, "#aeb9c9", "#d0d8e4"]} position={[0, -0.01, 0]} />
      </Canvas>
    </div>
  );
}
