import { useEffect, useRef } from 'react';
import { CONFIG } from '../data/portfolio';

const VERTEX_SHADER_SRC = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aTargetPos;
layout(location = 1) in vec3 aScatterPos;
layout(location = 2) in vec3 aNormal;
layout(location = 3) in float aLuminance;
layout(location = 4) in float aSize;
layout(location = 5) in vec3 aDisplacement;

uniform float uTime;
uniform float uAssembly;
uniform float uDpr;
uniform float uAspect;
uniform vec2 uTilt;
uniform vec2 uLightPos;
uniform vec4 uRipples[4];

out float vBrightness;
out float vHighlight;

mat3 rotateY(float a) {
  float c = cos(a), s = sin(a);
  return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
}

mat3 rotateX(float a) {
  float c = cos(a), s = sin(a);
  return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
}

void main() {
  // Smooth cubic ease-out assembly from scattered 3D cloud
  float ease = 1.0 - pow(1.0 - clamp(uAssembly, 0.0, 1.0), 3.0);
  vec3 pos = mix(aScatterPos, aTargetPos, ease);

  // Add elastic spring-damper hole-punch displacement
  pos += aDisplacement;

  // Click ripple shockwaves (ring buffer of 4)
  float rippleBoost = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 rip = uRipples[i];
    if (rip.z > 0.0) {
      float age = uTime - rip.z;
      if (age >= 0.0 && age < 2.2) {
        float dist = length(pos.xy - rip.xy);
        float radius = age * 1.15;
        float band = exp(-pow((dist - radius) * 9.5, 2.0));
        float decay = 1.0 - age / 2.2;
        float wave = sin((dist - radius) * 28.0) * band * decay;
        pos.z += wave * 0.14;
        pos.xy += normalize(pos.xy - rip.xy + 0.0001) * wave * 0.035;
        rippleBoost += band * decay * 0.85;
      }
    }
  }

  // Subtle ambient Z-axis depth breathing
  pos.z += sin(uTime * 1.15 + pos.x * 3.5 + pos.y * 2.5) * 0.018 * ease;
  pos.y += sin(uTime * 0.85 + pos.x * 2.2) * 0.004 * ease;

  // Cursor-driven head turn around center pivot
  mat3 rot = rotateY(uTilt.x) * rotateX(uTilt.y);
  vec3 pivot = vec3(0.0, -0.05, 0.0);
  vec3 rotatedPos = rot * (pos - pivot) + pivot;
  vec3 rotatedNormal = normalize(rot * aNormal);

  // Dynamic cursor point-light relighting
  vec3 lightVec = vec3(uLightPos.x, uLightPos.y, 0.65) - rotatedPos;
  float lightDist = length(lightVec);
  vec3 lightDir = lightVec / max(lightDist, 0.001);
  float diff = max(dot(rotatedNormal, lightDir), 0.0);
  float attenuation = 1.0 / (1.0 + lightDist * lightDist * 1.45);
  float cursorLight = diff * attenuation * 1.35;

  // Perspective projection
  float camZ = 2.15;
  float zDepth = camZ - rotatedPos.z;
  vec2 projected = rotatedPos.xy / zDepth;
  projected.x /= uAspect;

  gl_Position = vec4(projected * 1.65, -rotatedPos.z * 0.25, 1.0);

  float dispMag = length(aDisplacement);
  gl_PointSize = clamp(aSize * uDpr * (1.38 / zDepth) * (1.0 + rippleBoost * 0.35), 1.15, 3.0);

  vBrightness = clamp(aLuminance * 1.15 + cursorLight * 0.42 + rippleBoost * 0.5 - dispMag * 0.2, 0.26, 1.0);
  vHighlight = clamp(cursorLight * 0.75 + rippleBoost * 0.6, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SRC = `#version 300 es
precision mediump float;

in float vBrightness;
in float vHighlight;

out vec4 fragColor;

void main() {
  vec2 coord = gl_PointCoord - vec2(0.5);
  float r = length(coord);
  if (r > 0.5) discard;

  // Razor-sharp stippled light point
  float alpha = smoothstep(0.5, 0.1, r) * clamp(vBrightness, 0.28, 1.0);
  vec3 baseIvory = vec3(0.93, 0.915, 0.89);
  vec3 warmPeak = vec3(1.0, 0.99, 0.97);
  vec3 color = mix(baseIvory, warmPeak, vHighlight);

  fragColor = vec4(color, alpha);
}
`;

const ORBIT_VERTEX_SHADER_SRC = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aPos;

uniform float uAspect;
uniform vec2 uTilt;
uniform float uSpin;
uniform vec3 uRingTilt;

void main() {
  float cs = cos(uSpin), ss = sin(uSpin);
  vec3 p = vec3(aPos.x * cs - aPos.z * ss, aPos.y, aPos.x * ss + aPos.z * cs);

  // Ring inclination (X and Z)
  float cx = cos(uRingTilt.x), sx = sin(uRingTilt.x);
  p = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
  float cz = cos(uRingTilt.z), sz = sin(uRingTilt.z);
  p = vec3(p.x * cz - p.y * sz, p.x * sz + p.y * cz, p.z);

  // Cursor 3D parallax tilt
  float cy = cos(uTilt.x * 0.6), sy = sin(uTilt.x * 0.6);
  p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);

  float camZ = 2.15;
  float zDepth = camZ - p.z;
  vec2 projected = (p.xy + vec2(0.0, -0.02)) / zDepth;
  projected.x /= uAspect;
  gl_Position = vec4(projected * 1.65, -p.z * 0.25, 1.0);
}
`;

const ORBIT_FRAGMENT_SHADER_SRC = `#version 300 es
precision mediump float;

uniform vec4 uColor;
out vec4 fragColor;

void main() {
  fragColor = uColor;
}
`;

/**
 * Generates a high-detail procedural chiaroscuro portrait bust (luminance + depth)
 * on an offscreen 2D canvas so the WebGL2 point cloud works immediately with zero external assets.
 */
function generateProceduralPortrait(size = 384) {
  const lumCanvas = document.createElement('canvas');
  lumCanvas.width = size;
  lumCanvas.height = size;
  const lCtx = lumCanvas.getContext('2d');

  const depthCanvas = document.createElement('canvas');
  depthCanvas.width = size;
  depthCanvas.height = size;
  const dCtx = depthCanvas.getContext('2d');

  const lImg = lCtx.createImageData(size, size);
  const dImg = dCtx.createImageData(size, size);

  // Deterministic pseudo-noise for organic hair/beard stipple
  const hash = (x, y) => {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  };

  const smoothNoise = (x, y) => {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash(ix, iy);
    const b = hash(ix + 1, iy);
    const c = hash(ix, iy + 1);
    const d = hash(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  };

  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      // Normalized coords: x in [-1, 1], y in [-1, 1] (+y up)
      const x = (px / size) * 2 - 1;
      const y = 1 - (py / size) * 2;

      let depth = 0;
      let lum = 0;

      // 1. Shoulders & collar silhouette (lower half)
      const shoulderY = y + 0.72;
      const shoulderEllipse = (x * x) / 0.88 + (shoulderY * shoulderY) / 0.24;
      if (shoulderEllipse < 1.0 && y < -0.35) {
        const sDepth = Math.sqrt(Math.max(0, 1 - shoulderEllipse)) * 0.36;
        depth = Math.max(depth, sDepth);
        const rim = Math.pow(1 - Math.abs(shoulderEllipse - 0.82) * 3.0, 2);
        lum = Math.max(lum, 0.14 + sDepth * 0.45 + Math.max(0, rim) * 0.28);
      }

      // 2. Neck column
      const neckX = x / 0.19;
      const neckY = (y + 0.38) / 0.24;
      if (Math.abs(neckX) < 1.0 && y < -0.14 && y > -0.62) {
        const nDepth = Math.sqrt(Math.max(0, 1 - neckX * neckX)) * 0.38;
        depth = Math.max(depth, nDepth);
        lum = Math.max(lum, 0.2 + nDepth * 0.45);
      }

      // 3. Head cranium + jawline
      const headY = (y - 0.04) / 0.42;
      const jawTaper = y < 0.02 ? 1.0 - Math.max(0, -y) * 0.35 : 1.0;
      const headX = x / (0.31 * jawTaper);
      const headR2 = headX * headX + headY * headY;

      if (headR2 < 1.0) {
        let z = Math.sqrt(1.0 - headR2) * 0.65;

        // Brow ridge
        const brow = Math.exp(-Math.pow((y - 0.14) / 0.06, 2) - Math.pow(x / 0.22, 2));
        z += brow * 0.09;

        // Eye sockets (recessed)
        const leftEye = Math.exp(-Math.pow((x + 0.105) / 0.055, 2) - Math.pow((y - 0.065) / 0.036, 2));
        const rightEye = Math.exp(-Math.pow((x - 0.105) / 0.055, 2) - Math.pow((y - 0.065) / 0.036, 2));
        z -= (leftEye + rightEye) * 0.11;

        // Nose bridge & tip
        const noseBridge = Math.exp(-Math.pow(x / 0.036, 2) - Math.pow((y - 0.01) / 0.12, 2));
        const noseTip = Math.exp(-Math.pow(x / 0.048, 2) - Math.pow((y + 0.085) / 0.045, 2));
        z += noseBridge * 0.14 + noseTip * 0.16;

        // Cheekbones
        const leftCheek = Math.exp(-Math.pow((x + 0.14) / 0.08, 2) - Math.pow((y + 0.04) / 0.07, 2));
        const rightCheek = Math.exp(-Math.pow((x - 0.14) / 0.08, 2) - Math.pow((y + 0.04) / 0.07, 2));
        z += (leftCheek + rightCheek) * 0.08;

        // Lips & mouth recess
        const mouth = Math.exp(-Math.pow(x / 0.085, 2) - Math.pow((y + 0.175) / 0.022, 2));
        z -= mouth * 0.045;

        // Chin prominence
        const chin = Math.exp(-Math.pow(x / 0.09, 2) - Math.pow((y + 0.28) / 0.06, 2));
        z += chin * 0.075;

        depth = Math.max(depth, z);

        // Chiaroscuro key light from upper-right + subtle rim light
        const keyLight = Math.max(0, 0.55 + x * 0.45 + y * 0.35 + z * 0.55);
        const rim = Math.pow(headR2, 2.2) * 0.45;
        let faceLum = 0.22 + keyLight * 0.48 + rim;

        // Darken eye sockets & mouth crease for realistic contrast
        faceLum -= (leftEye + rightEye) * 0.38;
        faceLum -= mouth * 0.24;

        // Beard stipple texture on lower jaw
        if (y < -0.11) {
          const beardMask = Math.min(1, (-0.11 - y) * 5.0) * (1 - Math.exp(-Math.pow(x / 0.09, 2) - Math.pow((y + 0.17) / 0.045, 2)) * 0.5);
          const stipple = hash(px * 0.85, py * 0.85);
          faceLum = faceLum * (1 - beardMask * 0.38) + stipple * beardMask * 0.34;
        }

        lum = Math.max(lum, faceLum);
      }

      // 4. Tousled hair crown above forehead
      const hairY = (y - 0.27) / 0.28;
      const hairX = x / 0.35;
      const hairNoise = smoothNoise(px * 0.055, py * 0.055) * 0.24 + smoothNoise(px * 0.14, py * 0.14) * 0.12;
      const hairField = hairX * hairX + hairY * hairY - hairNoise;
      if (hairField < 1.0 && y > 0.08) {
        const hDepth = Math.sqrt(Math.max(0, 1.0 - hairField * 0.85)) * 0.68;
        depth = Math.max(depth, hDepth);
        const strand = hash(px * 0.9, py * 0.45);
        const crownRim = Math.exp(-Math.pow(hairField - 0.82, 2) * 18.0) * 0.6;
        const hairLum = (0.18 + strand * 0.45 + crownRim) * (0.65 + y * 0.4);
        lum = Math.max(lum, hairLum);
      }

      const idx = (py * size + px) * 4;
      const lByte = Math.max(0, Math.min(255, Math.round(lum * 255)));
      const dByte = Math.max(0, Math.min(255, Math.round(depth * 255)));

      lImg.data[idx] = lByte;
      lImg.data[idx + 1] = lByte;
      lImg.data[idx + 2] = lByte;
      lImg.data[idx + 3] = lByte > 10 ? 255 : 0;

      dImg.data[idx] = dByte;
      dImg.data[idx + 1] = dByte;
      dImg.data[idx + 2] = dByte;
      dImg.data[idx + 3] = 255;
    }
  }

  lCtx.putImageData(lImg, 0, 0);
  dCtx.putImageData(dImg, 0, 0);
  return { lumData: lImg.data, depthData: dImg.data, width: size, height: size };
}

function loadImagePixels(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      // High-resolution portrait grid preserving exact aspect ratio
      const w = 420;
      const h = Math.round((img.height / img.width) * w);
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);

      const src = ctx.getImageData(0, 0, w, h);
      const lumData = new Uint8ClampedArray(src.data.length);
      const depthData = new Uint8ClampedArray(src.data.length);

      const getLumAt = (px, py) => {
        const cx = Math.max(0, Math.min(w - 1, px));
        const cy = Math.max(0, Math.min(h - 1, py));
        const i = (cy * w + cx) * 4;
        return (src.data[i] * 0.299 + src.data[i + 1] * 0.587 + src.data[i + 2] * 0.114) / 255;
      };

      for (let py = 0; py < h; py++) {
        for (let px = 0; px < w; px++) {
          const i = (py * w + px) * 4;
          const r = src.data[i];
          const g = src.data[i + 1];
          const b = src.data[i + 2];

          const nx = (px / w) * 2 - 1;
          const ny = 1 - (py / h) * 2;

          // Key out scanned photo frame and pure crimson studio background (never warm skin tones)
          const isOuterFrame = Math.abs(nx) > 0.89 || ny > 0.91 || ny < -0.92;
          const isRedBackdrop = r > 110 && g < 85 && b < 85 && r > g * 1.85 && r > b * 1.85;

          if (isOuterFrame || isRedBackdrop) {
            lumData[i + 3] = 0;
            continue;
          }

          // Exact grayscale luminance + gentle unsharp mask for crisp eyes, glasses, lips & hair texture
          const rawLum = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
          const localAvg =
            (getLumAt(px - 3, py) +
              getLumAt(px + 3, py) +
              getLumAt(px, py - 3) +
              getLumAt(px, py + 3)) *
            0.25;
          const gx = getLumAt(px + 1, py) - getLumAt(px - 1, py);
          const gy = getLumAt(px, py + 1) - getLumAt(px, py - 1);
          const edge = Math.min(0.45, Math.hypot(gx, gy) * 2.2);

          // Preserve hair silhouette & strands (dark pixels get subtle strand boost + rim visibility)
          const isHairRegion = ny > 0.18 && rawLum < 0.22;
          let styledLum = Math.pow(rawLum, 0.84) * 0.88 + (rawLum - localAvg) * 0.55 + edge * 0.45;
          if (isHairRegion) {
            styledLum = Math.max(styledLum, 0.22 + edge * 0.65);
          } else {
            styledLum = Math.max(styledLum, 0.14);
          }

          // Soft anti-aliased edge feathering only near pure red backdrop
          if (r > 100 && g < 105 && b < 105 && r > g * 1.55 && r > b * 1.55) {
            styledLum *= 0.28;
          }

          // Gentle bottom fade so shirt dissolves into obsidian
          if (ny < -0.68) {
            styledLum *= Math.max(0, 1 - (-0.68 - ny) * 3.5);
          }

          // Smooth 3D head & shoulders depth envelope
          const headEll = Math.pow(nx / 0.42, 2) + Math.pow((ny - 0.18) / 0.48, 2);
          const headDome = headEll < 1 ? Math.sqrt(1 - headEll) * 0.65 : 0;
          const shoulderEll = Math.pow(nx / 0.92, 2) + Math.pow((ny + 0.65) / 0.48, 2);
          const shoulderDome = shoulderEll < 1 && ny < -0.18 ? Math.sqrt(1 - shoulderEll) * 0.35 : 0;
          const noseBoost = Math.exp(-Math.pow(nx / 0.08, 2) - Math.pow((ny - 0.1) / 0.12, 2)) * 0.14;
          const depth = Math.min(1, Math.max(headDome, shoulderDome) + noseBoost + rawLum * 0.15);

          const lByte = Math.max(0, Math.min(255, Math.round(styledLum * 255)));
          const dByte = Math.max(0, Math.min(255, Math.round(depth * 255)));

          lumData[i] = lByte;
          lumData[i + 1] = lByte;
          lumData[i + 2] = lByte;
          lumData[i + 3] = lByte > 16 ? 255 : 0;

          depthData[i] = dByte;
          depthData[i + 1] = dByte;
          depthData[i + 2] = dByte;
          depthData[i + 3] = 255;
        }
      }

      resolve({ lumData, depthData, width: w, height: h });
    };
    img.onerror = reject;
    img.src = url;
  });
}

function compileShader(gl, type, src) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`WebGL2 Shader error: ${info}`);
  }
  return shader;
}

export default function ValenteHero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    let rafId = 0;
    let disposed = false;

    const program = gl.createProgram();
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);

    const uTime = gl.getUniformLocation(program, 'uTime');
    const uAssembly = gl.getUniformLocation(program, 'uAssembly');
    const uDpr = gl.getUniformLocation(program, 'uDpr');
    const uAspect = gl.getUniformLocation(program, 'uAspect');
    const uTilt = gl.getUniformLocation(program, 'uTilt');
    const uLightPos = gl.getUniformLocation(program, 'uLightPos');
    const uRipples = gl.getUniformLocation(program, 'uRipples');

    // Orbital wireframe rings program
    const orbitProgram = gl.createProgram();
    const ovs = compileShader(gl, gl.VERTEX_SHADER, ORBIT_VERTEX_SHADER_SRC);
    const ofs = compileShader(gl, gl.FRAGMENT_SHADER, ORBIT_FRAGMENT_SHADER_SRC);
    gl.attachShader(orbitProgram, ovs);
    gl.attachShader(orbitProgram, ofs);
    gl.linkProgram(orbitProgram);
    gl.deleteShader(ovs);
    gl.deleteShader(ofs);

    const uOrbitAspect = gl.getUniformLocation(orbitProgram, 'uAspect');
    const uOrbitTilt = gl.getUniformLocation(orbitProgram, 'uTilt');
    const uOrbitSpin = gl.getUniformLocation(orbitProgram, 'uSpin');
    const uOrbitRingTilt = gl.getUniformLocation(orbitProgram, 'uRingTilt');
    const uOrbitColor = gl.getUniformLocation(orbitProgram, 'uColor');

    const ringSegments = 128;
    const buildRingVao = (radius) => {
      const verts = new Float32Array(ringSegments * 3);
      for (let i = 0; i < ringSegments; i++) {
        const a = (i / ringSegments) * Math.PI * 2;
        verts[i * 3] = Math.cos(a) * radius;
        verts[i * 3 + 1] = 0;
        verts[i * 3 + 2] = Math.sin(a) * radius;
      }
      const rVao = gl.createVertexArray();
      gl.bindVertexArray(rVao);
      const rBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, rBuf);
      gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
      gl.bindVertexArray(null);
      return { rVao, rBuf };
    };
    const ring1 = buildRingVao(0.86);
    const ring2 = buildRingVao(1.04);

    // Pointer & physics state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, vx: 0, active: false };
    const ripples = new Float32Array(16); // 4 vec4s (x, y, startTime, 0)
    let rippleIdx = 0;

    let vao = null;
    let dispBuffer = null;
    let staticBuffers = [];
    let count = 0;
    let targetPos = null;
    let disp = null;
    let vel = null;
    let startTime = performance.now();

    async function initPointCloud() {
      let lumData;
      let depthData;
      let w;
      let h;

      if (CONFIG.portraitUrl) {
        try {
          const loaded = await loadImagePixels(CONFIG.portraitUrl);
          lumData = loaded.lumData;
          depthData = loaded.depthData;
          w = loaded.width;
          h = loaded.height;
          if (CONFIG.depthMapUrl) {
            const depthImg = await loadImagePixels(CONFIG.depthMapUrl);
            depthData = depthImg.depthData;
          }
        } catch {
          const proc = generateProceduralPortrait(384);
          lumData = proc.lumData;
          depthData = proc.depthData;
          w = proc.width;
          h = proc.height;
        }
      } else {
        const proc = generateProceduralPortrait(384);
        lumData = proc.lumData;
        depthData = proc.depthData;
        w = proc.width;
        h = proc.height;
      }

      if (disposed) return;

      const maxPoints = CONFIG.particleCount || 108000;
      targetPos = new Float32Array(maxPoints * 3);
      const scatterPos = new Float32Array(maxPoints * 3);
      const normals = new Float32Array(maxPoints * 3);
      const luminance = new Float32Array(maxPoints);
      const sizes = new Float32Array(maxPoints);
      disp = new Float32Array(maxPoints * 3);
      vel = new Float32Array(maxPoints * 3);

      const getDepth = (ix, iy) => {
        const cx = Math.max(0, Math.min(w - 1, ix));
        const cy = Math.max(0, Math.min(h - 1, iy));
        const i = (cy * w + cx) * 4;
        return (depthData[i] * 0.299 + depthData[i + 1] * 0.587 + depthData[i + 2] * 0.114) / 255;
      };

      let idx = 0;
      const aspectRatio = w / h;

      // Ordered stipple grid scan for exact 1:1 facial fidelity (no blurry random clustering)
      for (let py = 0; py < h && idx < maxPoints; py++) {
        for (let px = 0; px < w && idx < maxPoints; px++) {
          const pIdx = (py * w + px) * 4;
          const alpha = lumData[pIdx + 3] / 255;
          if (alpha < 0.08) continue;

          const lum = (lumData[pIdx] * 0.299 + lumData[pIdx + 1] * 0.587 + lumData[pIdx + 2] * 0.114) / 255;
          // Keep 100% of face, eyes, glasses & hair; light stipple dropout only in darkest shirt shadows
          if (lum < 0.22 && Math.random() > 0.78) continue;

          const d = getDepth(px, py);
          const dx = getDepth(px + 2, py) - getDepth(px - 2, py);
          const dy = getDepth(px, py - 2) - getDepth(px, py + 2);

          // Exact pixel coordinates with tiny sub-pixel stipple jitter + preserved portrait aspect ratio
          const nx = ((px + (Math.random() - 0.5) * 0.55) / w) * 2 - 1;
          const ny = 1 - ((py + (Math.random() - 0.5) * 0.55) / h) * 2;

          targetPos[idx * 3] = nx * 0.88 * aspectRatio;
          targetPos[idx * 3 + 1] = ny * 0.88 - 0.02;
          targetPos[idx * 3 + 2] = d * 0.44 - 0.12;

          // Scattered 3D intro positions
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          const rad = 0.85 + Math.random() * 1.65;
          scatterPos[idx * 3] = Math.sin(phi) * Math.cos(theta) * rad;
          scatterPos[idx * 3 + 1] = Math.sin(phi) * Math.sin(theta) * rad;
          scatterPos[idx * 3 + 2] = Math.cos(phi) * rad - 0.4;

          // Surface normal from depth gradient
          const nLen = Math.hypot(-dx * 3.5, -dy * 3.5, 1.0) || 1.0;
          normals[idx * 3] = (-dx * 3.5) / nLen;
          normals[idx * 3 + 1] = (-dy * 3.5) / nLen;
          normals[idx * 3 + 2] = 1.0 / nLen;

          luminance[idx] = lum;
          sizes[idx] = 0.95 + Math.random() * 0.65;
          idx++;
        }
      }

      count = idx;

      vao = gl.createVertexArray();
      gl.bindVertexArray(vao);

      const bindStatic = (location, data, size, bufCount) => {
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, bufCount * size), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
        staticBuffers.push(buf);
      };

      bindStatic(0, targetPos, 3, count);
      bindStatic(1, scatterPos, 3, count);
      bindStatic(2, normals, 3, count);
      bindStatic(3, luminance, 1, count);
      bindStatic(4, sizes, 1, count);

      dispBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, dispBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, disp.subarray(0, count * 3), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(5);
      gl.vertexAttribPointer(5, 3, gl.FLOAT, false, 0, 0);

      gl.bindVertexArray(null);
      startTime = performance.now();
    }

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const toWorldPointer = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = 1 - ((clientY - rect.top) / rect.height) * 2;
      return { nx, ny };
    };

    const handlePointerMove = (e) => {
      const { nx, ny } = toWorldPointer(e.clientX, e.clientY);
      pointer.targetX = nx;
      pointer.targetY = ny;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const handlePointerDown = (e) => {
      const { nx, ny } = toWorldPointer(e.clientX, e.clientY);
      const aspect = canvas.width / Math.max(1, canvas.height);
      const worldX = (nx * aspect) / 1.65 * 2.05;
      const worldY = (ny / 1.65) * 2.05;
      const nowSec = (performance.now() - startTime) * 0.001;
      const base = rippleIdx * 4;
      ripples[base] = worldX;
      ripples[base + 1] = worldY;
      ripples[base + 2] = nowSec;
      ripples[base + 3] = 1.0;
      rippleIdx = (rippleIdx + 1) % 4;
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('pointerdown', handlePointerDown);

    initPointCloud();

    const render = (now) => {
      if (disposed) return;
      rafId = requestAnimationFrame(render);

      const elapsed = (now - startTime) * 0.001;
      const assembly = Math.min(1.0, elapsed / 1.85);

      // Smooth exponential damping for cursor tracking & mouse velocity
      const prevX = pointer.x;
      pointer.x += (pointer.targetX - pointer.x) * 0.075;
      pointer.y += (pointer.targetY - pointer.y) * 0.075;
      pointer.vx += ((pointer.x - prevX) * 6.0 - pointer.vx) * 0.08;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const aspect = canvas.width / Math.max(1, canvas.height);

      // Convert cursor to portrait world space for hole-punch physics
      const cursorWorldX = (pointer.x * aspect) / 1.65 * 2.05;
      const cursorWorldY = (pointer.y / 1.65) * 2.05;
      const holeRadius = 0.21;
      const holeRadiusSq = holeRadius * holeRadius;

      if (vao && count > 0) {
        // Spring-damper hole-punch + elastic wobble heal
        const stiffness = 0.088;
        const damping = 0.855;
        const pushStrength = 0.048;

        for (let i = 0; i < count; i++) {
          const i3 = i * 3;
          const dxp = disp[i3];
          const dyp = disp[i3 + 1];
          const dzp = disp[i3 + 2];

          const px = targetPos[i3] + dxp;
          const py = targetPos[i3 + 1] + dyp;

          let inHole = false;
          if (pointer.active) {
            const rx = px - cursorWorldX;
            const ry = py - cursorWorldY;
            const distSq = rx * rx + ry * ry;
            if (distSq < holeRadiusSq && distSq > 1e-6) {
              inHole = true;
              const dist = Math.sqrt(distSq);
              const force = (1.0 - dist / holeRadius) * pushStrength;
              vel[i3] += (rx / dist) * force;
              vel[i3 + 1] += (ry / dist) * force;
              vel[i3 + 2] -= force * 1.15;
            }
          }

          if (
            inHole ||
            Math.abs(dxp) > 1e-4 ||
            Math.abs(dyp) > 1e-4 ||
            Math.abs(dzp) > 1e-4 ||
            Math.abs(vel[i3]) > 1e-4 ||
            Math.abs(vel[i3 + 1]) > 1e-4 ||
            Math.abs(vel[i3 + 2]) > 1e-4
          ) {
            vel[i3] = (vel[i3] - dxp * stiffness) * damping;
            vel[i3 + 1] = (vel[i3 + 1] - dyp * stiffness) * damping;
            vel[i3 + 2] = (vel[i3 + 2] - dzp * stiffness) * damping;

            disp[i3] += vel[i3];
            disp[i3 + 1] += vel[i3 + 1];
            disp[i3 + 2] += vel[i3 + 2];
          }
        }

        gl.bindBuffer(gl.ARRAY_BUFFER, dispBuffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, disp.subarray(0, count * 3));

        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

        // Draw 2 tilted 3D wireframe orbital rings behind portrait
        gl.useProgram(orbitProgram);
        gl.uniform1f(uOrbitAspect, aspect);
        gl.uniform2f(uOrbitTilt, pointer.x * 0.244, -pointer.y * 0.139);

        gl.uniform1f(uOrbitSpin, elapsed * 0.22 + pointer.vx * 0.5);
        gl.uniform3f(uOrbitRingTilt, 0.42, 0.0, -0.31);
        gl.uniform4f(uOrbitColor, 0.949, 0.937, 0.914, 0.16);
        gl.bindVertexArray(ring1.rVao);
        gl.drawArrays(gl.LINE_LOOP, 0, ringSegments);

        gl.uniform1f(uOrbitSpin, -elapsed * 0.16 - pointer.vx * 0.4);
        gl.uniform3f(uOrbitRingTilt, -0.56, 0.0, 0.45);
        gl.uniform4f(uOrbitColor, 0.22, 0.74, 0.97, 0.12);
        gl.bindVertexArray(ring2.rVao);
        gl.drawArrays(gl.LINE_LOOP, 0, ringSegments);

        gl.useProgram(program);
        gl.uniform1f(uTime, elapsed);
        gl.uniform1f(uAssembly, assembly);
        gl.uniform1f(uDpr, dpr);
        gl.uniform1f(uAspect, aspect);
        // ±14 deg Y, ±8 deg X
        gl.uniform2f(uTilt, pointer.x * 0.244, -pointer.y * 0.139);
        gl.uniform2f(uLightPos, cursorWorldX, cursorWorldY);
        gl.uniform4fv(uRipples, ripples);

        gl.bindVertexArray(vao);
        gl.drawArrays(gl.POINTS, 0, count);
        gl.bindVertexArray(null);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('pointerdown', handlePointerDown);
      staticBuffers.forEach((b) => gl.deleteBuffer(b));
      gl.deleteBuffer(ring1.rBuf);
      gl.deleteBuffer(ring2.rBuf);
      gl.deleteVertexArray(ring1.rVao);
      gl.deleteVertexArray(ring2.rVao);
      gl.deleteProgram(orbitProgram);
      if (dispBuffer) gl.deleteBuffer(dispBuffer);
      if (vao) gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative h-[100dvh] w-full overflow-hidden bg-[#050505] select-none"
    >
      {/* Top Navigation Bar (z-30) */}
      <header className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-5 py-3.5 md:px-8 md:py-4 bg-[#050505]/80 backdrop-blur-md border-b border-[#EAE6DF]/10">
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.11em] font-mono-ui"
        >
          {/* 3x2 6-dot grid mark */}
          <span
            aria-hidden="true"
            className="grid grid-cols-3 gap-[2.5px] opacity-90"
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="h-[2.5px] w-[2.5px] rounded-full bg-[#F2EFE9]" />
            ))}
          </span>
          <span className="font-semibold text-[#F2EFE9]">{CONFIG.brandName}</span>
          <span className="hidden md:inline text-[#666666]">//</span>
          <span className="hidden md:inline text-[#9A968E]">{CONFIG.roleSubtitle}</span>
        </a>

        <nav className="flex items-center gap-5 md:gap-7 text-[11px] uppercase tracking-[0.1em] font-mono-ui">
          <a
            href="#projects"
            className="text-[#C8C4BC] hover:text-[#F2EFE9] transition-colors"
          >
            PROJECTS <span className="text-[#777777]">({CONFIG.workCount})</span>
          </a>
          <a
            href="#sai-contributions"
            className="hidden sm:inline text-[#C8C4BC] hover:text-[#F2EFE9] transition-colors"
          >
            S&amp;AI PRs
          </a>
          <a
            href="#skills"
            className="hidden md:inline text-[#C8C4BC] hover:text-[#F2EFE9] transition-colors"
          >
            SKILLS
          </a>
          <a
            href="#about"
            className="text-[#C8C4BC] hover:text-[#F2EFE9] transition-colors"
          >
            ABOUT
          </a>
          <a
            href="#contact"
            className="rounded-full bg-[#F2EFE9] text-[#050505] px-4 py-1.5 font-semibold tracking-[0.09em] hover:bg-white transition-colors"
          >
            CONTACT ↗
          </a>
        </nav>
      </header>

      {/* Background Giant Bodoni Wordmark (z-10) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[11vh] md:top-[11.5vh] z-10 flex justify-center overflow-hidden px-4"
      >
        <h1 className="font-bodoni font-black uppercase text-[#F2EFE9] tracking-[-0.04em] leading-[0.86] text-[15vw] md:text-[13.8vw] whitespace-nowrap text-center">
          {CONFIG.wordmark}
        </h1>
      </div>

      {/* Foreground Raw WebGL2 Particle Portrait Canvas (z-20) */}
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D depth-mapped particle portrait"
        className="absolute inset-0 z-20 h-full w-full cursor-crosshair"
      />

      {/* Ambient Dark Vignette */}
      <div className="hero-vignette pointer-events-none absolute inset-0 z-20" />

      {/* Bottom Micro-Status Bar (z-30) */}
      <div className="pointer-events-none absolute bottom-4 left-5 right-5 md:left-8 md:right-8 z-30 flex items-center justify-between text-[10px] uppercase tracking-[0.12em] text-[#777777] font-mono-ui">
        <span>● {CONFIG.locationLabel}</span>
        <span>{CONFIG.availabilityLabel}</span>
      </div>
    </section>
  );
}
