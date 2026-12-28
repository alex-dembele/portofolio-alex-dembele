import { clouds, composite, mountain, quad, terrain, volume } from "./shaders";
import { weather, type Weather, type WeatherName } from "./weather";

type Vec = number[];
type State = Record<string, Vec>;

const linear = (hex: string): Vec =>
  [1, 3, 5].map((i) => Math.pow(parseInt(hex.slice(i, i + 2), 16) / 255, 2.2));

function toState(w: Weather): State {
  const [elevation, azimuth] = w.sun.map((d) => (d * Math.PI) / 180);
  return {
    altitude: [w.altitude], look: [w.yaw, w.pitch],
    sun: [Math.cos(elevation) * Math.sin(azimuth), Math.sin(elevation), -Math.cos(elevation) * Math.cos(azimuth)],
    zenith: linear(w.zenith), mid: linear(w.mid), horizon: linear(w.horizon),
    light: linear(w.light).map((v) => v * w.power), shade: linear(w.shade),
    slab: [w.base, w.top], cloud: [w.cover, w.density, w.stretch, w.tower],
    wind: [w.wind], haze: [w.haze], glow: [w.glow], stars: [w.stars], city: [w.city], bow: [w.bow], storm: [w.storm], disc: [w.disc], dim: w.dim,
  };
}
const states = Object.fromEntries(Object.entries(weather).map(([k, w]) => [k, toState(w)])) as Record<WeatherName, State>;

const mix = (a: State, b: State, t: number): State =>
  Object.fromEntries(Object.keys(a).map((k) => [k, a[k].map((v, i) => v + (b[k][i] - v) * t)]));
const smooth = (t: number) => t * t * (3 - 2 * t);

export function createSky(canvas: HTMLCanvasElement, still: boolean, onFrame: (altitude: number) => void) {
  const context = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
  if (!context || !context.getExtension("EXT_color_buffer_float")) throw new Error("WebGL2 float targets unavailable");
  const gl = context;
  gl.getExtension("OES_texture_float_linear");

  function program(fragment: string) {
    const p = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, quad], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      gl.attachShader(p, s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    }
    gl.bindAttribLocation(p, 0, "p");
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "link");
    const cache = new Map<string, WebGLUniformLocation | null>();
    const at = (n: string) => {
      if (!cache.has(n)) cache.set(n, gl.getUniformLocation(p, n));
      return cache.get(n)!;
    };
    return {
      use: () => gl.useProgram(p),
      set(name: string, ...v: number[]) {
        if (v.length === 1) gl.uniform1f(at(name), v[0]);
        else if (v.length === 2) gl.uniform2f(at(name), v[0], v[1]);
        else if (v.length === 3) gl.uniform3f(at(name), v[0], v[1], v[2]);
        else gl.uniform4f(at(name), v[0], v[1], v[2], v[3]);
      },
      int: (name: string, v: number) => gl.uniform1i(at(name), v),
      bind(name: string, unit: number, texture: WebGLTexture, target: number = gl.TEXTURE_2D) {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(target, texture);
        gl.uniform1i(at(name), unit);
      },
    };
  }

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const draw = () => gl.drawArrays(gl.TRIANGLES, 0, 3);
  const fbo = gl.createFramebuffer();

  /* ---- baked once: noise volume and height map ---- */
  const N = 128;
  const noise = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_3D, noise);
  gl.texStorage3D(gl.TEXTURE_3D, 6, gl.RGBA8, N, N, N);
  gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const bake = program(volume);
  bake.use();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.viewport(0, 0, N, N);
  for (let z = 0; z < N; z++) {
    gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, noise, 0, z);
    bake.set("z", (z + 0.5) / N);
    draw();
  }

  gl.bindTexture(gl.TEXTURE_3D, noise);
  gl.generateMipmap(gl.TEXTURE_3D);

  const random = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, random);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, Uint8Array.from({ length: 262144 }, () => Math.random() * 256));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

  interface Target { texture: WebGLTexture; w: number; h: number }
  function target(w: number, h: number): Target {
    const texture = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, w, h);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]])
      gl.texParameteri(gl.TEXTURE_2D, k, v);
    return { texture, w, h };
  }
  function into(t: Target | null) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, t ? fbo : null);
    if (t) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.texture, 0);
    gl.viewport(0, 0, t?.w ?? canvas.width, t?.h ?? canvas.height);
  }
  const land = target(1024, 1024);
  program(terrain).use();
  into(land);
  draw();

  const pMountain = program(mountain);
  const pClouds = program(clouds);
  const pFinal = program(composite);

  let quality = 0.5;
  let sharpness = 1;
  let tMountain: Target, tA: Target, tB: Target;
  function allocate() {
    const ratio = Math.min(devicePixelRatio, 1.5) * sharpness;
    const w = Math.max(2, Math.round(canvas.clientWidth * ratio));
    const h = Math.max(2, Math.round(canvas.clientHeight * ratio));
    canvas.width = w;
    canvas.height = h;
    [tMountain, tA, tB].forEach((t) => t && gl.deleteTexture(t.texture));
    const s = (quality / ratio) * Math.min(1, 1500 / canvas.clientWidth) ;
    tMountain = target(w, h);
    tA = target(Math.ceil(w * s), Math.ceil(h * s));
    tB = target(tA.w, tA.h);
    settle = 0;
  }

  /* ---- where are we on the page ---- */
  let marks: { el: HTMLElement; name: WeatherName }[] = [];
  let covers: HTMLElement[] = [];
  function scan() {
    marks = [...document.querySelectorAll<HTMLElement>("[data-weather]")].map((el) => ({ el, name: el.dataset.weather as WeatherName }));
    covers = [...document.querySelectorAll<HTMLElement>("[data-cover]")];
    settle = 0;
  }
  function wanted(): State {
    if (!marks.length) return states.dawn;
    const middle = innerHeight / 2;
    // Each section owns a plateau; the weather turns between plateaus.
    const spans = marks.map(({ el, name }) => {
      const r = el.getBoundingClientRect();
      const inset = Math.min(r.height * 0.32, innerHeight * 0.42);
      return { from: r.top + inset, to: r.bottom - inset, name };
    });
    if (middle <= spans[0].to) return states[spans[0].name];
    for (let i = 1; i < spans.length; i++) {
      if (middle < spans[i].from) {
        const a = spans[i - 1];
        return mix(states[a.name], states[spans[i].name], smooth((middle - a.to) / (spans[i].from - a.to)));
      }
      if (middle <= spans[i].to) return states[spans[i].name];
    }
    return states[spans[spans.length - 1].name];
  }

  let settle = 0;
  let lastView = "";
  allocate();
  scan();
  let now: State = wanted();
  let wind = 0;
  let frame = 0;
  let fade = still ? 1 : 0;
  let time = 40;
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const flash = { power: 0, x: 0, z: -8, u: 0.6, seed: 0.3, next: 1.5, again: 0 };

  function strike(u?: number) {
    flash.u = u ?? 0.42 + Math.random() * 0.5;
    const spread = (flash.u - 0.5) * 2 * 0.4663 * (canvas.width / canvas.height);
    flash.z = -(5 + Math.random() * 5);
    flash.x = spread * -flash.z;
    flash.seed = Math.random();
    flash.power = 1;
    flash.again = 0.09 + Math.random() * 0.08;
  }

  function render(dt: number) {
    const goal = wanted();
    const ease = still ? 1 : 1 - Math.exp(-dt * 4.2);
    const before = now;
    now = mix(now, goal, ease);
    let moved = Math.abs(now.altitude[0] - before.altitude[0]) * 14 + Math.abs(now.slab[1] - before.slab[1]) * 3 + Math.abs(now.look[1] - before.look[1]) * 20;
    pointer.sx += (pointer.x - pointer.sx) * (1 - Math.exp(-dt * 2));
    pointer.sy += (pointer.y - pointer.sy) * (1 - Math.exp(-dt * 2));
    moved += Math.hypot(pointer.x - pointer.sx, pointer.y - pointer.sy) * 0.25;
    if (!still) {
      time += dt;
      wind += now.wind[0] * dt;
      fade = Math.min(1, fade + dt / 1.6);
    }
    const storm = now.storm[0];
    flash.power *= Math.exp(-dt * 7);
    if (!still && storm > 0.15) {
      if (flash.again > 0 && (flash.again -= dt) <= 0) flash.power = 0.75;
      if ((flash.next -= dt) < 0) {
        flash.next = (2.2 + Math.random() * 4) / storm;
        strike();
      }
    }

    const sunLength = Math.hypot(...now.sun);
    const aspect = canvas.width / canvas.height;
    const common = (p: ReturnType<typeof program>) => {
      p.use();
      p.set("uAspect", aspect);
      p.set("uTime", time);
      p.set("uCam", 0, now.altitude[0], 0);
      p.set("uLook", now.look[0] + pointer.sx * 0.05 + (aspect < 1 ? 0.2 : 0), now.look[1] + pointer.sy * 0.018 + (aspect < 1 ? 0.03 : 0));
      p.set("uZenith", ...now.zenith);
      p.set("uMid", ...now.mid);
      p.set("uHorizon", ...now.horizon);
      p.set("uSunCol", ...now.light);
      p.set("uShade", ...now.shade);
      p.set("uSun", ...now.sun.map((v) => v / sunLength));
      p.set("uHaze", now.haze[0]);
      p.set("uGlow", now.glow[0]);
    };

    // The mountain only changes when the view or the light does.
    const view = [...now.altitude, ...now.look, ...now.sun, ...now.light, ...now.horizon, now.haze[0], pointer.sx * 0.5, pointer.sy * 0.2]
      .map((v) => Math.round(v * 1500)).join();
    if (settle < 2 || view !== lastView) {
      lastView = view;
      common(pMountain);
      pMountain.bind("uLand", 0, land.texture);
      into(tMountain);
      draw();
    }

    // Clouds drift slowly: at rest, every other frame is enough.
    const idle = settle > 24 && moved < 0.004 && flash.power * storm < 0.02;
    if (!idle || frame % 2 === 0) {
    common(pClouds);
    pClouds.bind("uNoise", 0, noise, gl.TEXTURE_3D);
    pClouds.bind("uLandPass", 1, tMountain.texture);
    pClouds.bind("uPrev", 2, tA.texture);
    pClouds.set("uBase", now.slab[0]);
    pClouds.set("uTop", now.slab[1]);
    pClouds.set("uCover", now.cloud[0]);
    pClouds.set("uDensity", now.cloud[1]);
    pClouds.set("uStretch", now.cloud[2]);
    pClouds.set("uTower", now.cloud[3]);
    pClouds.set("uWind", wind + 3.1, wind * 0.25 + 1.7);
    pClouds.set("uFlash", flash.x, now.slab[0] + 0.7, flash.z, flash.power * storm);
    pClouds.int("uFrame", frame);
    pClouds.set("uKeep", settle < 2 ? 0 : 0.9 * Math.exp(-moved * 3 - flash.power * 3));
    into(tB);
    draw();
    [tA, tB] = [tB, tA];
    }

    common(pFinal);
    pFinal.bind("uLandPass", 0, tMountain.texture);
    pFinal.bind("uClouds", 1, tA.texture);
    pFinal.bind("uRand", 2, random);
    pFinal.set("uStars", now.stars[0]);
    pFinal.set("uCity", now.city[0]);
    pFinal.set("uBow", now.bow[0]);
    pFinal.set("uDisc", now.disc[0]);
    pFinal.set("uFade", fade);
    pFinal.set("uDim", now.dim[0], now.dim[1]);
    const horizon = 0.5 - Math.tan(now.look[1]) / 0.4663 / 2;
    const base = horizon + ((now.slab[0] - now.altitude[0]) / -flash.z) / 0.4663 / 2;
    const foot = horizon - now.altitude[0] / -flash.z / 0.4663 / 2;
    pFinal.set("uBolt", flash.u, Math.min(1, base + 0.1), foot, flash.power * Math.max(0, storm * 1.4 - 0.4));
    pFinal.set("uTint", 0, 0, flash.seed);
    into(null);
    draw();
    frame++;
    settle++;
    onFrame(now.altitude[0]);
  }

  /* ---- loop, with quality that follows the machine ---- */
  let raf = 0;
  let last = 0;
  let slow = 0;
  let count = 0;
  function tick(t: number) {
    raf = requestAnimationFrame(tick);
    const raw = t - last;
    last = t;
    if (covers.some((c) => { const r = c.getBoundingClientRect(); return r.top <= 0 && r.bottom >= innerHeight; })) return;
    render(Math.min(0.05, Math.max(0.001, raw / 1000)));
    if (frame > 20 && raw < 200) {
      slow += raw;
      count++;
      if (slow > 700) {
        if (slow / count > 20.5 && (quality > 0.24 || sharpness > 0.7)) {
          if (quality > 0.3) quality *= 0.82;
          else if (sharpness > 0.7) sharpness *= 0.88;
          else quality = 0.24;
          allocate();
        }
        slow = count = 0;
      }
    }
  }
  const start = () => {
    cancelAnimationFrame(raf);
    if (document.hidden) return;
    if (still) {
      // A still picture: average enough frames to remove the noise, then stop.
      settle = 0;
      for (let i = 0; i < 12; i++) render(0.016);
      return;
    }
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };
  let pending = 0;
  const onScroll = () => {
    if (!still || pending) return;
    pending = window.setTimeout(() => { pending = 0; start(); }, 120);
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || still) return;
    pointer.x = (e.clientX / innerWidth) * 2 - 1;
    pointer.y = 1 - (e.clientY / innerHeight) * 2;
  };
  const onDown = (e: PointerEvent) => {
    if (!still && now.storm[0] > 0.6 && !(e.target as HTMLElement).closest("a,button")) strike(e.clientX / innerWidth);
  };
  const resizer = new ResizeObserver(() => { allocate(); if (still) start(); });
  resizer.observe(canvas);
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("pointermove", onMove);
  addEventListener("pointerdown", onDown);
  document.addEventListener("visibilitychange", start);
  start();

  return {
    rescan() { scan(); if (still) start(); },
    stats: () => ({ quality, sharpness, frame }),
    dispose() {
      cancelAnimationFrame(raf);
      clearTimeout(pending);
      resizer.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onDown);
      document.removeEventListener("visibilitychange", start);
    },
  };
}
