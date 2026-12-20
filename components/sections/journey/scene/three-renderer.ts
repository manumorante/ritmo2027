import {
  AmbientLight,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  SRGBColorSpace,
  Texture,
  WebGLRenderer,
} from 'three'
import { elements, type Poses, type Viewport } from './choreography.ts'

export type Focus = { x: number; y: number }
export type ThreeScene = ReturnType<typeof createScene>

// Only the loose petals need curvature. Each uses one quadrant of a shared texture.
export function petalGeometry(cell: number) {
  const arc = 1.24
  const radius = 0.5 / Math.sin(arc / 2)
  const geometry = new CylinderGeometry(radius, radius, 1, 16, 1, true, -arc / 2, arc)
  geometry.translate(0, 0, -radius)
  const uv = geometry.attributes.uv
  const column = cell % 2
  const row = 1 - Math.floor(cell / 2)
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, (uv.getX(i) + column) / 2, (uv.getY(i) + row) / 2)
  }
  return geometry
}

export function createScene(
  gl: WebGL2RenderingContext,
  images: Record<string, HTMLImageElement>,
  onLoss: () => void,
) {
  const canvas = gl.canvas as HTMLCanvasElement
  const renderer = new WebGLRenderer({ canvas, context: gl, alpha: true, antialias: false })
  const scene = new Scene()
  const camera = new PerspectiveCamera(38, 1, 1, 10000)
  const light = new DirectionalLight(0xfffaff, 1.65)
  light.position.set(-2, 3, 4)
  scene.add(light, new AmbientLight(0xffffff, 1.95))
  const textures = new Map<string, Texture>()
  for (const [name, image] of Object.entries(images)) {
    const texture = new Texture(image)
    texture.colorSpace = SRGBColorSpace
    texture.needsUpdate = true
    textures.set(name, texture)
  }
  const plane = new PlaneGeometry()
  const objects = elements.map(({ id, image, depth, cell, ratio }, index) => {
    const options = {
      map: textures.get(image),
      transparent: true,
      depthWrite: false,
      alphaTest: 0.001,
    }
    const curved = cell !== undefined
    const material = curved
      ? new MeshLambertMaterial({ ...options, side: DoubleSide, forceSinglePass: true })
      : new MeshBasicMaterial(options)
    const mesh = new Mesh(curved ? petalGeometry(cell) : plane, material)
    mesh.renderOrder = index
    scene.add(mesh)
    return { mesh, id, depth, ratio }
  })
  let distance = 0
  let previousWidth = 0
  let previousHeight = 0
  let previousRatio = 0

  // Changing the backing store clears every layer. Only do it inside the draw
  // that replaces those pixels, never in a resize observer or a loading callback.
  function fitCamera(width: number, height: number) {
    const ratio = Math.min(
      window.devicePixelRatio || 1,
      1.65,
      Math.sqrt(2300000 / (width * height)),
    )
    if (width === previousWidth && height === previousHeight && ratio === previousRatio) return
    renderer.setDrawingBufferSize(width, height, ratio)
    distance = height / (2 * Math.tan((camera.fov * Math.PI) / 360))
    camera.aspect = width / height
    camera.far = distance * 3
    camera.updateProjectionMatrix()
    previousWidth = width
    previousHeight = height
    previousRatio = ratio
  }

  function draw(poses: Poses, { width, height }: Viewport, progress: number, focus: Focus) {
    fitCamera(width, height)
    camera.position.set(
      focus.x * width * 0.018,
      focus.y * height * 0.024,
      distance * (1 - 0.055 * Math.sin(progress * Math.PI)),
    )
    for (const { mesh, id, depth, ratio } of objects) {
      const pose = poses[id]
      mesh.visible = pose.opacity > 0.001
      if (!mesh.visible) continue
      // Convert the shared CSS framing to world units for each depth plane.
      const k = 1 - depth
      mesh.position.set((pose.x - width / 2) * k, (height / 2 - pose.y) * k, depth * distance)
      mesh.scale.set(pose.width * k, pose.width * ratio * k, pose.width * k)
      mesh.rotation.set(pose.tilt, pose.yaw, -pose.turn, 'ZXY')
      mesh.material.opacity = pose.opacity
    }
    renderer.render(scene, camera)
  }
  function dispose() {
    canvas.removeEventListener('webglcontextlost', onLoss)
    for (const { mesh } of objects) {
      if (mesh.geometry !== plane) mesh.geometry.dispose()
      mesh.material.dispose()
    }
    plane.dispose()
    textures.forEach((texture) => {
      texture.dispose()
    })
    renderer.dispose()
    canvas.remove()
  }
  canvas.addEventListener('webglcontextlost', onLoss)
  return { canvas, draw, dispose }
}
