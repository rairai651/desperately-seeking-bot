import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import * as THREE from 'three'

const SEGMENTS = 28
const RADIAL = 10
const ROPE_RADIUS = 0.022

function createBraidedRopeTexture() {
  const size = 128
  const colorCanvas = document.createElement('canvas')
  colorCanvas.width = size
  colorCanvas.height = size
  const ctx = colorCanvas.getContext('2d')

  ctx.fillStyle = '#4c6d73'
  ctx.fillRect(0, 0, size, size)

  for (let i = -size; i < size * 2; i += 16) {
    ctx.strokeStyle = '#9fd8dc'
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.moveTo(i, 0)
    ctx.lineTo(i + size, size)
    ctx.stroke()

    ctx.strokeStyle = '#1e393e'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(i + 8, 0)
    ctx.lineTo(i + 8 - size, size)
    ctx.stroke()
  }

  const colorMap = new THREE.CanvasTexture(colorCanvas)
  colorMap.wrapS = THREE.RepeatWrapping
  colorMap.wrapT = THREE.RepeatWrapping
  colorMap.repeat.set(1, 14)
  colorMap.colorSpace = THREE.SRGBColorSpace
  return colorMap
}

export const DynamicRope = forwardRef(function DynamicRope(_props, ref) {
  const meshRef = useRef()
  const knotRef = useRef()
  const tailCapRef = useRef()

  const colorMap = useMemo(() => createBraidedRopeTexture(), [])

  const { geometry, spine } = useMemo(() => {
    const vertCount = (SEGMENTS + 1) * (RADIAL + 1)
    const positions = new Float32Array(vertCount * 3)
    const normals = new Float32Array(vertCount * 3)
    const uvs = new Float32Array(vertCount * 2)

    for (let i = 0; i <= SEGMENTS; i++) {
      const v = i / SEGMENTS
      for (let j = 0; j <= RADIAL; j++) {
        const u = j / RADIAL
        const idx = i * (RADIAL + 1) + j
        uvs[idx * 2] = u
        uvs[idx * 2 + 1] = v
      }
    }

    const indices = []
    for (let i = 0; i < SEGMENTS; i++) {
      for (let j = 0; j < RADIAL; j++) {
        const a = i * (RADIAL + 1) + j
        const b = (i + 1) * (RADIAL + 1) + j
        const c = (i + 1) * (RADIAL + 1) + (j + 1)
        const d = i * (RADIAL + 1) + (j + 1)
        indices.push(a, b, d, b, c, d)
      }
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3))
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))
    geo.setIndex(indices)

    const spinePts = Array.from({ length: SEGMENTS + 1 }, () => new THREE.Vector3())
    return { geometry: geo, spine: spinePts }
  }, [])

  useEffect(() => {
    colorMap.needsUpdate = true
    return () => {
      colorMap.dispose()
      geometry.dispose()
    }
  }, [colorMap, geometry])

  const scratch = useMemo(
    () => ({
      tangent: new THREE.Vector3(),
      refVec: new THREE.Vector3(0, 0, 1),
      right: new THREE.Vector3(),
      forward: new THREE.Vector3(),
    }),
    []
  )

  useImperativeHandle(ref, () => ({
    update({ topX, topY, topZ, endX, endY, endZ, swayLagX, swayLagZ, visible, scale = 1 }) {
      const mesh = meshRef.current
      const knot = knotRef.current
      const tailCap = tailCapRef.current
      if (!mesh || !knot || !tailCap) return

      mesh.visible = visible
      knot.visible = visible
      tailCap.visible = visible
      if (!visible) return

      const radius = ROPE_RADIUS * scale

      for (let i = 0; i <= SEGMENTS; i++) {
        const t = i / SEGMENTS
        const bow = Math.sin(t * Math.PI)
        const p = spine[i]
        p.set(
          topX + (endX - topX) * t + swayLagX * bow,
          topY + (endY - topY) * t,
          topZ + (endZ - topZ) * t + swayLagZ * bow
        )
      }

      const posAttr = geometry.getAttribute('position')
      const normAttr = geometry.getAttribute('normal')
      const { tangent, refVec, right, forward } = scratch

      for (let i = 0; i <= SEGMENTS; i++) {
        const prev = spine[Math.max(0, i - 1)]
        const next = spine[Math.min(SEGMENTS, i + 1)]
        tangent.subVectors(next, prev)
        if (tangent.lengthSq() < 1e-8) tangent.set(0, -1, 0)
        tangent.normalize()

        right.crossVectors(tangent, refVec)
        if (right.lengthSq() < 1e-6) right.set(1, 0, 0)
        right.normalize()
        forward.crossVectors(right, tangent).normalize()

        const center = spine[i]
        for (let j = 0; j <= RADIAL; j++) {
          const theta = (j / RADIAL) * Math.PI * 2
          const cosT = Math.cos(theta)
          const sinT = Math.sin(theta)
          const nx = cosT * right.x + sinT * forward.x
          const ny = cosT * right.y + sinT * forward.y
          const nz = cosT * right.z + sinT * forward.z
          const idx = i * (RADIAL + 1) + j

          posAttr.setXYZ(idx, center.x + nx * radius, center.y + ny * radius, center.z + nz * radius)
          normAttr.setXYZ(idx, nx, ny, nz)
        }
      }

      posAttr.needsUpdate = true
      normAttr.needsUpdate = true
      geometry.computeBoundingSphere()

      const tailPt = spine[SEGMENTS]
      const knotPt = spine[SEGMENTS - 2]
      knot.position.copy(knotPt)
      knot.scale.setScalar(scale)
      tailCap.position.copy(tailPt)
      tailCap.scale.setScalar(scale)
    },
  }))

  return (
    <group name="dynamic-rope">
      <mesh ref={meshRef} geometry={geometry} castShadow frustumCulled={false}>
        <meshStandardMaterial map={colorMap} roughness={0.55} metalness={0.25} />
      </mesh>
      <mesh ref={knotRef} castShadow frustumCulled={false}>
        <torusGeometry args={[0.036, 0.016, 12, 20]} />
        <meshStandardMaterial
          color="#4ef8f2"
          emissive="#1ce0e0"
          emissiveIntensity={1.2}
          roughness={0.28}
          metalness={0.4}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={tailCapRef} castShadow frustumCulled={false}>
        <sphereGeometry args={[0.032, 14, 10]} />
        <meshStandardMaterial color="#0f474a" roughness={0.42} metalness={0.45} />
      </mesh>
    </group>
  )
})
