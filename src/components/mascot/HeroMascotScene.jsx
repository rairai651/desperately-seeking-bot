import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { CinematicController, SETTLED_CAMERA } from './CinematicController'
import { ROBOT_METRICS } from './RobotRig'

function projectScreenToWorld(screenX, screenY, wrapRect, width, height, targetZ = 0) {
  const aspect = width / Math.max(height, 1)
  const settledCam = new THREE.PerspectiveCamera(SETTLED_CAMERA.fov, aspect, 0.1, 100)
  settledCam.position.copy(SETTLED_CAMERA.position)
  settledCam.lookAt(SETTLED_CAMERA.target)
  settledCam.updateProjectionMatrix()
  settledCam.updateMatrixWorld(true)

  const ndcX = ((screenX - wrapRect.left) / Math.max(width, 1)) * 2 - 1
  const ndcY = -((screenY - wrapRect.top) / Math.max(height, 1)) * 2 + 1

  const vec = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(settledCam)
  const dir = vec.sub(settledCam.position).normalize()
  const t = (targetZ - settledCam.position.z) / dir.z
  const worldPos = settledCam.position.clone().add(dir.multiplyScalar(t))

  const dist = settledCam.position.z - targetZ
  const halfH = Math.tan(THREE.MathUtils.degToRad(SETTLED_CAMERA.fov / 2)) * dist
  const pxPerUnit = height / (halfH * 2)

  return {
    worldPos,
    pxPerUnit,
    frustumBounds: { top: halfH, bottom: -halfH, right: halfH * aspect, left: -halfH * aspect },
  }
}

export function HeroMascotScene({
  targetRef,
  playKey = 0,
}) {
  const wrapRef = useRef(null)
  const [sceneMetrics, setSceneMetrics] = useState(null)
  const [contextLost, setContextLost] = useState(false)

  const reducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  }, [])

  useEffect(() => {
    const computeAnchor = () => {
      const wrap = wrapRef.current
      const stage = targetRef?.current
      if (!wrap || !stage) return

      const wrapRect = wrap.getBoundingClientRect()
      const stageRect = stage.getBoundingClientRect()
      if (wrapRect.width === 0 || wrapRect.height === 0 || stageRect.width === 0 || stageRect.height === 0) return

      const screenX = stageRect.left + stageRect.width * 0.55
      const screenY = stageRect.bottom - Math.min(18, stageRect.height * 0.035)

      const { worldPos, pxPerUnit, frustumBounds } = projectScreenToWorld(
        screenX,
        screenY,
        wrapRect,
        wrapRect.width,
        wrapRect.height,
        0
      )

      const scaleByH = (stageRect.height * 0.99) / (pxPerUnit * ROBOT_METRICS.rigHeight)
      const scaleByW = (stageRect.width * 0.88) / (pxPerUnit * ROBOT_METRICS.rigWidth)
      const robotScale = THREE.MathUtils.clamp(Math.min(scaleByH, scaleByW), 1.0, 3.05)

      setSceneMetrics({ anchorWorld: worldPos, frustumBounds, robotScale })
    }

    computeAnchor()

    const ro = new ResizeObserver(computeAnchor)
    if (wrapRef.current) ro.observe(wrapRef.current)
    if (targetRef?.current) ro.observe(targetRef.current)
    window.addEventListener('resize', computeAnchor)

    return () => {
      ro.disconnect()
      window.removeEventListener('resize', computeAnchor)
    }
  }, [targetRef])

  if (contextLost) return null

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -top-16 bottom-0 z-20"
    >
      <Canvas
        shadows="percentage"
        dpr={[1, 2]}
        camera={{
          fov: SETTLED_CAMERA.fov,
          near: 0.1,
          far: 100,
          position: [SETTLED_CAMERA.position.x, SETTLED_CAMERA.position.y, SETTLED_CAMERA.position.z],
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault()
            setContextLost(true)
          })
        }}
      >
        {sceneMetrics && (
          <CinematicController
            key={playKey}
            anchorWorld={sceneMetrics.anchorWorld}
            frustumBounds={sceneMetrics.frustumBounds}
            robotScale={sceneMetrics.robotScale}
            reducedMotion={reducedMotion}
          />
        )}
      </Canvas>
    </div>
  )
}
