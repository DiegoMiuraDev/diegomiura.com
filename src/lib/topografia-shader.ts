const VERT = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_hover;
uniform float u_dpr;
uniform vec2 u_center;
out vec4 o;

// paleta de luz: quente, clara, fria, funda (trocada pelo painel)
uniform vec3 u_c1;
uniform vec3 u_c2;
uniform vec3 u_c3;
uniform vec3 u_c4;
#define CORAL u_c1
#define GELO u_c2
#define ANIL u_c3
#define ABISMO u_c4
#define CORAL2 mix(u_c1, u_c4, 0.16)

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}
// grão fixo na tela, um valor por pixel (hash inteiro: o de cima repete padrões em coordenadas grandes)
float grain(vec2 p) {
  uvec2 q = uvec2(ivec2(p) + 4096);
  uint h = (q.x * 1597334677u) ^ (q.y * 3812015801u);
  h = (h ^ (h >> 16u)) * 0x45d9f3bu;
  h ^= h >> 16u;
  return float(h) / 4294967295.0;
}

// Topografia: um mapa topográfico vivo. Curvas de nível de um terreno de ruído que respira devagar (morros sobem e
// afundam), uma curva mestra mais grossa a cada cinco e um sombreado de relevo fraco entre elas. As linhas são luz:
// finas, com espessura constante em px de tela (fwidth), e a cor segue a altitude: vale anil, encosta gelo, cume
// coral. O ponteiro levanta um morro onde está e as curvas se apertam em volta dele. A esquerda (no celular, o
// topo) é uma planície: menos curvas e mais apagadas, para o texto.
const float N = 28.0;      // curvas no intervalo de altura 0..1

// ruído de valor com interpolação quíntica: a curvatura não tem quebra na borda das células, então as curvas de
// nível saem lisas de ponta a ponta (com a cúbica do common aparecem cotovelos leves)
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}

// terreno de poucas formas grandes: três camadas largas e nenhuma oitava fina. Morros largos e vales longos dão
// curvas que correm em paralelo; as oitavas finas é que faziam ilhotas, laçinhos e dentes
float terrain(vec2 q) {
  float h = 0.64 * vnoise(q);
  h += 0.28 * vnoise(mat2(0.8, 0.6, -0.6, 0.8) * q * 1.85 + vec2(3.1, 7.7));
  h += 0.08 * vnoise(mat2(0.6, -0.8, 0.8, 0.6) * q * 3.3 + vec2(9.4, 1.3));
  return h;
}

float relief(vec2 p, float t, vec2 m) {
  vec2 q = p * 0.9;
  // torção de baixa frequência e amplitude pequena: os morros escorregam sem tremer as linhas
  vec2 w = vec2(vnoise(q * 0.45 + vec2(t, 3.1)), vnoise(q * 0.45 + vec2(7.4, -t))) - 0.5;
  float h = terrain(q + 0.22 * w + vec2(t * 0.5, -t * 0.3));
  // respiração: uma camada bem larga sobe e desce, então os cumes crescem e afundam no lugar
  h += 0.12 * (vnoise(q * 0.6 + vec2(11.0, 5.0)) - 0.5) * sin(t * 6.0 + vnoise(q * 0.35) * 6.28);
  // planície para o texto: no largo, a esquerda; no alto, o topo
  float asp = u_res.x / u_res.y;
  float side = asp > 1.0 ? smoothstep(-0.75, 0.4, p.x) : smoothstep(0.55, -0.15, p.y);
  h = mix(0.42 + 0.3 * (h - 0.42), h, 0.15 + 0.85 * side);
  // o morro do ponteiro: estreito no pico, para as curvas se apertarem em anéis
  vec2 d = p - m;
  h += 0.34 * u_hover * exp(-dot(d, d) * 12.0);
  return h;
}

void main() {
  float asp = u_res.x / u_res.y;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
  vec2 m = (u_mouse - 0.5) * vec2(asp, 1.0);
  float t = u_time * 0.05;
  // no celular em pé o mapa amplia um pouco: menos curvas espremidas na largura curta
  p *= asp < 1.0 ? 1.25 : 1.0;
  m *= asp < 1.0 ? 1.25 : 1.0;

  float h = relief(p, t, m);
  // sombreado de relevo por diferença finita (o dFdx num buffer de meia resolução fica em blocos)
  float e = 0.004;
  vec2 g = vec2(relief(p + vec2(e, 0.0), t, m) - h, relief(p + vec2(0.0, e), t, m) - h) / e;
  vec3 nrm = normalize(vec3(-g * 0.12, 1.0));
  float shade = dot(nrm, normalize(vec3(-0.6, 0.7, 0.55)));

  // distância à curva mais próxima em px do buffer: o fwidth faz a linha ter a mesma espessura no plano e no
  // morro íngreme
  float f = h * N;
  float fw = max(fwidth(f), 1e-4);
  float k = floor(f + 0.5);
  float dpx = abs(f - k) / fw;
  bool master = mod(k, 5.0) == 0.0;
  float px = max(u_dpr, 0.5);
  float hw = (master ? 1.25 : 0.55) * px;                    // meia espessura: 2,5 px a mestra, ~1 px as outras
  float core = 1.0 - smoothstep(hw - 0.5, hw + 0.7, dpx);
  float glow = exp(-dpx / ((master ? 7.0 : 3.5) * px));       // o brilho em volta, também em px
  // perto de um topo ou fundo de vale o declive some e a curva vira um laçinho minúsculo: apaga
  float slope = smoothstep(0.1, 0.32, length(g));
  core *= slope;
  glow *= slope;

  // cor pela altitude
  float a = clamp((h - 0.25) / 0.6, 0.0, 1.0);
  vec3 lc = mix(ANIL, GELO, smoothstep(0.1, 0.55, a));
  lc = mix(lc, CORAL, smoothstep(0.5, 0.82, a));

  // a planície acende menos
  float side = asp > 1.0 ? smoothstep(-0.75, 0.4, p.x) : smoothstep(0.7, -0.1, p.y);
  float lit = 0.25 + 0.75 * side;
  float strength = (master ? 1.0 : 0.62) * lit;

  vec3 bg = ABISMO * (0.55 + 0.35 * a);
  bg *= 0.6 + 0.8 * clamp(shade, 0.0, 1.0);                 // relevo entre as curvas
  bg += mix(ANIL, CORAL, a) * 0.035 * side;
  vec3 col = bg;
  col += lc * glow * (master ? 0.32 : 0.2) * lit;
  col = mix(col, mix(lc, vec3(1.0), master ? 0.25 : 0.1), core * strength);

  col *= smoothstep(2.0, 0.4, length(p * vec2(0.55, 0.9)));  // vinheta leve
  col += (grain(gl_FragCoord.xy) - 0.5) * 0.025;
  o = vec4(col, 1.0);
}`;

export type TopografiaColors = {
  c1: string;
  c2: string;
  c3: string;
  c4: string;
};

export type TopografiaHandle = {
  dispose: () => void;
};

const DEFAULT_COLORS: TopografiaColors = {
  c1: "#ffffff",
  c2: "#cfe0f5",
  c3: "#6ba8e8",
  c4: "#05070a",
};

function hexToRgb(hex: string): [number, number, number] {
  const value = hex.replace("#", "").trim();
  const full =
    value.length === 3
      ? value
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : value;
  const n = Number.parseInt(full, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl: WebGL2RenderingContext) {
  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }
  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

/**
 * WebGL2 runner for the topographic contour shader. Half-resolution canvas, full-screen triangle, pointer hill.
 */
export function mountTopografia(
  host: HTMLElement,
  colors: Partial<TopografiaColors> = {},
): TopografiaHandle {
  const palette = { ...DEFAULT_COLORS, ...colors };
  const canvas = document.createElement("canvas");
  host.prepend(canvas);

  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false });
  if (!gl) {
    host.classList.add("no-gl");
    host.style.background = palette.c4;
    return {
      dispose: () => {
        host.classList.remove("no-gl");
        canvas.remove();
      },
    };
  }

  const program = createProgram(gl);
  if (!program) {
    host.classList.add("no-gl");
    host.style.background = palette.c4;
    return {
      dispose: () => {
        host.classList.remove("no-gl");
        canvas.remove();
      },
    };
  }

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.useProgram(program);

  const loc = {
    res: gl.getUniformLocation(program, "u_res"),
    time: gl.getUniformLocation(program, "u_time"),
    mouse: gl.getUniformLocation(program, "u_mouse"),
    hover: gl.getUniformLocation(program, "u_hover"),
    dpr: gl.getUniformLocation(program, "u_dpr"),
    center: gl.getUniformLocation(program, "u_center"),
    c1: gl.getUniformLocation(program, "u_c1"),
    c2: gl.getUniformLocation(program, "u_c2"),
    c3: gl.getUniformLocation(program, "u_c3"),
    c4: gl.getUniformLocation(program, "u_c4"),
  };

  const [r1, g1, b1] = hexToRgb(palette.c1);
  const [r2, g2, b2] = hexToRgb(palette.c2);
  const [r3, g3, b3] = hexToRgb(palette.c3);
  const [r4, g4, b4] = hexToRgb(palette.c4);
  gl.uniform3f(loc.c1, r1, g1, b1);
  gl.uniform3f(loc.c2, r2, g2, b2);
  gl.uniform3f(loc.c3, r3, g3, b3);
  gl.uniform3f(loc.c4, r4, g4, b4);
  gl.uniform2f(loc.center, 0, 0);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = performance.now();
  let raf = 0;
  let visible = true;
  let running = false;
  let lastFrame = start;
  let scale = 1;
  let mouse = { x: 0.5, y: 0.5 };
  let mouseTarget = { x: 0.5, y: 0.5 };
  let hover = 0;
  let hoverTarget = 0;

  function resize() {
    const rect = host.getBoundingClientRect();
    const cssW = Math.max(1, rect.width);
    const cssH = Math.max(1, rect.height);
    scale = Math.min(window.devicePixelRatio || 1, 2) * 0.5;
    const w = Math.max(1, Math.round(cssW * scale));
    const h = Math.max(1, Math.round(cssH * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl!.viewport(0, 0, w, h);
    gl!.uniform2f(loc.res, w, h);
    gl!.uniform1f(loc.dpr, scale);
  }

  function draw(now: number) {
    const dt = Math.max(0.001, Math.min(0.05, (now - lastFrame) / 1000));
    lastFrame = now;
    const fps = 1 / dt;
    const mouseEase = 1 - 0.94 ** (60 / fps);
    const hoverEase = 1 - 0.96 ** (60 / fps);
    mouse.x += (mouseTarget.x - mouse.x) * mouseEase;
    mouse.y += (mouseTarget.y - mouse.y) * mouseEase;
    hover += (hoverTarget - hover) * hoverEase;

    const time = reduceMotion ? 18 : (now - start) / 1000;
    gl!.uniform1f(loc.time, time);
    gl!.uniform2f(loc.mouse, mouse.x, mouse.y);
    gl!.uniform1f(loc.hover, hover);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }

  function frame(now: number) {
    raf = 0;
    if (!visible || reduceMotion) return;
    draw(now);
    raf = requestAnimationFrame(frame);
  }

  function startLoop() {
    if (running || reduceMotion || !visible) return;
    running = true;
    lastFrame = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function stopLoop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function onPointerMove(event: PointerEvent) {
    const rect = host.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    mouseTarget.x = (event.clientX - rect.left) / rect.width;
    mouseTarget.y = 1 - (event.clientY - rect.top) / rect.height;
    hoverTarget = 1;
    if (reduceMotion) {
      draw(performance.now());
    }
  }

  function onPointerLeave() {
    hoverTarget = 0;
    if (reduceMotion) {
      draw(performance.now());
    }
  }

  resize();
  draw(performance.now());

  const resizeObserver = new ResizeObserver(() => {
    resize();
    if (reduceMotion || !running) draw(performance.now());
  });
  resizeObserver.observe(host);

  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (visible) startLoop();
      else stopLoop();
    },
    { rootMargin: "100px" },
  );
  intersectionObserver.observe(host);

  host.addEventListener("pointermove", onPointerMove, { passive: true });
  host.addEventListener("pointerleave", onPointerLeave);

  if (!reduceMotion) startLoop();

  return {
    dispose: () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      canvas.remove();
    },
  };
}
