import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from 'react'

/** A small one-channel texture that changes every frame, such as the pointer trail. */
export interface LiveTexture { data: Uint8Array; width: number; height: number }
type Value = number | readonly [number, number] | readonly [number, number, number]
export interface Frame { seconds: number; delta: number; width: number; height: number }

interface Props {
  frag: string
  className?: string
  /** Drawn pixels per CSS pixel. Soft effects look the same at a fraction of the cost. */
  density?: number
  /** Uniform values for this frame. */
  uniforms?: (frame: Frame) => Record<string, Value>
  /** A picture for `uImage`, loaded when the canvas first comes near the screen. */
  image?: () => TexImageSource | Promise<TexImageSource>
  /** Data for `uTrail`. */
  trail?: (frame: Frame) => LiveTexture
  /** Shown when WebGL is missing. */
  fallback?: ReactNode
}

const VERTEX = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const HEADER = 'precision highp float;uniform vec2 uRes;uniform float uTime;uniform float uDensity;\n'

function compile(gl: WebGLRenderingContext, frag: string) {
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, HEADER + frag]] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(shader))
      return null
    }
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

function makeTexture(gl: WebGLRenderingContext, unit: number) {
  gl.activeTexture(gl.TEXTURE0 + unit)
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
}

/** A full-size fragment shader. It draws only while on screen, and drops its resolution if the device can't keep up. */
export function Shader({ frag, className, density = 1, uniforms, image, trail, fallback }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [failed, setFailed] = useState(false)
  const readUniforms = useEffectEvent((frame: Frame) => uniforms?.(frame) ?? {})
  const readTrail = useEffectEvent((frame: Frame) => trail?.(frame))
  const loadImage = useEffectEvent(() => image?.())

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: true })
    const program = gl && compile(gl, frag)
    if (!gl || !program) {
      setFailed(true)
      return
    }
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'p')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    makeTexture(gl, 0)
    makeTexture(gl, 1)

    const locations = new Map<string, WebGLUniformLocation | null>()
    const at = (name: string) => {
      if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name))
      return locations.get(name) ?? null
    }
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let ready = false
    let asked = false
    let gone = false
    let raf = 0
    let last = 0
    // With reduced motion the clock stands still, past the end of any intro.
    let seconds = still ? 4 : 0
    let slow = 0
    let quality = 1

    const resize = () => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * density * quality))
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * density * quality))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    const draw = (now: number) => {
      const delta = last ? Math.min(0.1, (now - last) / 1000) : 0
      last = now
      seconds += still ? 0 : delta
      slow = delta > 0.034 ? slow + 1 : Math.max(0, slow - 1)
      if (slow > 24 && quality > 0.4) {
        quality *= 0.7
        slow = 0
        resize()
      }
      const frame = { seconds, delta, width: canvas.clientWidth, height: canvas.clientHeight }
      gl.uniform2f(at('uRes'), frame.width, frame.height)
      gl.uniform1f(at('uTime'), seconds)
      gl.uniform1f(at('uDensity'), density * quality)
      gl.uniform1i(at('uImage'), 0)
      gl.uniform1i(at('uTrail'), 1)
      for (const [name, value] of Object.entries(readUniforms(frame))) {
        if (typeof value === 'number') gl.uniform1f(at(name), value)
        else if (value.length === 2) gl.uniform2f(at(name), ...value)
        else gl.uniform3f(at(name), ...value)
      }
      const live = readTrail(frame)
      if (live) {
        gl.activeTexture(gl.TEXTURE1)
        gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, live.width, live.height, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, live.data)
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      canvas.dataset.ready = 'true'
    }
    const loop = (now: number) => {
      draw(now)
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      cancelAnimationFrame(raf)
      last = 0
      raf = requestAnimationFrame(loop)
    }

    let visible = false
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false
      if (!visible) return cancelAnimationFrame(raf)
      if (ready) return start()
      if (asked) return
      asked = true
      Promise.resolve(loadImage()).then((picture) => {
        if (gone) return
        if (picture) {
          gl.activeTexture(gl.TEXTURE0)
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture)
        }
        ready = true
        if (visible) start()
      }, () => !gone && setFailed(true))
    }, { rootMargin: '120px' })
    observer.observe(canvas)
    const sizes = new ResizeObserver(resize)
    sizes.observe(canvas)
    resize()

    return () => {
      gone = true
      cancelAnimationFrame(raf)
      observer.disconnect()
      sizes.disconnect()
      gl.deleteProgram(program)
    }
  }, [frag, density])

  if (failed) return fallback
  return <canvas ref={ref} aria-hidden="true" className={`shader ${className ?? ''}`} />
}
