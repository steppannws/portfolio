/**
 * The home header's background: a slow relief of contour lines drawn by a fragment shader
 * on one full-size quad. Loaded on demand, so three.js stays out of the first paint.
 */
import {
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from 'three';

const VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const FRAGMENT = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uHover;
uniform float uLines;

vec3 mod289(vec3 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x){ return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v){
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main(){
  vec2 uv = vUv;
  float aspect = uRes.x / max(uRes.y, 1.0);
  // one unit is the short side, so the relief keeps its scale in portrait
  vec2 scale = uRes / max(min(uRes.x, uRes.y), 1.0);
  vec2 p = uv * scale;
  vec2 mp = uMouse * scale;
  float t = uTime * 0.035;

  // a slow height field, warped by a second noise so the ridges drift instead of sliding
  vec2 q = p * 0.95;
  vec2 warp = vec2(snoise(vec3(q * 0.8, t)), snoise(vec3(q * 0.8 + vec2(5.2, 1.3), t * 1.15)));
  q += 0.32 * warp;
  float h = 0.5 + 0.38 * snoise(vec3(q * 1.05, t * 1.3)) + 0.12 * snoise(vec3(q * 2.4 + 3.1, t * 1.8));

  // the pointer raises the terrain under it
  float d = distance(p, mp);
  h += uHover * 0.2 * exp(-d * d * 7.0);

  // the relief is strongest on the right (at the bottom in portrait), away from the headline
  float portrait = step(aspect, 1.0);
  float axis = mix(uv.x + 0.16 * (uv.y - 0.5), 0.5 * uv.x + 0.6 * (1.0 - uv.y), portrait);
  float side = mix(0.07, mix(1.0, 0.6, portrait), smoothstep(0.3, 0.9, axis));
  side = max(side, uHover * 0.8 * exp(-d * d * 5.0));

  float f = h * uLines;
  float w = fwidth(f);
  float line = 1.0 - smoothstep(0.0, 1.5 * w, abs(fract(f - 0.5) - 0.5));
  float major = 1.0 - smoothstep(0.0, 2.4 * w, abs(fract(f * 0.25 - 0.5) - 0.5) * 4.0);

  // light the height field from the upper left so the ridges read as relief
  vec2 slope = vec2(dFdx(h), dFdy(h)) * uRes.y * 0.22;
  float lit = clamp(dot(normalize(vec3(-slope, 1.0)), normalize(vec3(-0.45, 0.55, 0.7))), 0.0, 1.0);

  vec3 ink = vec3(0.067, 0.067, 0.063);
  vec3 ember = vec3(0.761, 0.216, 0.059);
  vec3 glow = vec3(1.0, 0.541, 0.4);
  vec3 paper = vec3(0.957, 0.953, 0.937);

  float heat = smoothstep(0.4, 0.92, h);
  vec3 col = ink;
  col = mix(col, ember * (0.35 + 0.75 * lit), 0.78 * heat * side);
  col = mix(col, glow, 0.42 * smoothstep(0.76, 1.02, h) * lit * side);
  col += paper * 0.05 * (lit - 0.6) * side;
  vec3 lineCol = mix(paper, glow, heat);
  col += lineCol * line * side * mix(0.16, 0.5, heat);
  col += lineCol * major * side * 0.2;

  float vig = smoothstep(1.3, 0.3, distance(uv, vec2(0.66, 0.5)));
  col *= mix(0.7, 1.0, vig);
  col += (hash(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) * 0.03;
  gl_FragColor = vec4(col, 1.0);
}`;

/** Where the pointer rests before anyone moves it: over the relief, right of the headline. */
const REST = { x: 0.72, y: 0.5 };

/**
 * Starts the shader on `canvas` and follows the pointer over `host`.
 * Returns a function that stops it, or null when the browser gives no WebGL 2 context;
 * the header then keeps its CSS background.
 */
export function startHeroShader(
  canvas: HTMLCanvasElement,
  host: HTMLElement,
  lines = 13
): (() => void) | null {
  const gl = canvas.getContext('webgl2', {
    antialias: false,
    alpha: false,
    powerPreference: 'low-power',
  });
  if (!gl) return null;

  const renderer = new WebGLRenderer({ canvas, context: gl });
  const uniforms = {
    uRes: { value: new Vector2(1, 1) },
    uTime: { value: 0 },
    uMouse: { value: new Vector2(REST.x, REST.y) },
    uHover: { value: 0 },
    uLines: { value: lines },
  };
  const material = new ShaderMaterial({
    uniforms,
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    depthTest: false,
    depthWrite: false,
  });
  const geometry = new PlaneGeometry(2, 2);
  const quad = new Mesh(geometry, material);
  quad.frustumCulled = false;
  const scene = new Scene();
  scene.add(quad);
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const target = { x: REST.x, y: REST.y, hover: 0 };
  let clock = 0;
  let last = 0;
  let raf = 0;
  let visible = true;
  let stopped = false;

  const frame = (now: number) => {
    raf = 0;
    if (stopped) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    if (!still) clock += dt;
    // starts a little into the animation, where the relief sits well behind the headline
    uniforms.uTime.value = 40 + clock;
    const mouse = uniforms.uMouse.value;
    mouse.x += (target.x - mouse.x) * 0.06;
    mouse.y += (target.y - mouse.y) * 0.06;
    uniforms.uHover.value += (target.hover - uniforms.uHover.value) * 0.05;
    renderer.render(scene, camera);

    const settling =
      Math.abs(target.hover - uniforms.uHover.value) > 0.002 ||
      Math.abs(target.x - mouse.x) > 0.001 ||
      Math.abs(target.y - mouse.y) > 0.001;
    if (visible && (!still || settling)) kick();
    else last = 0;
  };
  const kick = () => {
    if (!stopped && !raf) raf = requestAnimationFrame(frame);
  };

  const fit = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height, false);
    uniforms.uRes.value.set(width, height);
    kick();
  };
  const resize = new ResizeObserver(fit);
  resize.observe(canvas);

  // nothing is drawn while the header is scrolled out of view
  const watch = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? true;
    kick();
  });
  watch.observe(canvas);

  const onMove = (event: PointerEvent) => {
    const box = host.getBoundingClientRect();
    target.x = (event.clientX - box.left) / box.width;
    target.y = 1 - (event.clientY - box.top) / box.height;
    target.hover = 1;
    kick();
  };
  const onLeave = () => {
    target.hover = 0;
    kick();
  };
  host.addEventListener('pointermove', onMove);
  host.addEventListener('pointerleave', onLeave);

  fit();
  canvas.dataset.live = 'true';

  return () => {
    stopped = true;
    if (raf) cancelAnimationFrame(raf);
    resize.disconnect();
    watch.disconnect();
    host.removeEventListener('pointermove', onMove);
    host.removeEventListener('pointerleave', onLeave);
    geometry.dispose();
    material.dispose();
    // the context stays with the canvas: the same canvas may be started again
    renderer.dispose();
    delete canvas.dataset.live;
  };
}
