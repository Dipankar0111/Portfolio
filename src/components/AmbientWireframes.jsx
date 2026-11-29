import { useEffect, useRef } from 'react';

// 3D Icosahedron vertices & edges
const PHI = (1 + Math.sqrt(5)) / 2;
const ICO_VERTS = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(([x, y, z]) => {
  const l = Math.hypot(x, y, z);
  return [x / l, y / l, z / l];
});

const ICO_EDGES = [];
for (let i = 0; i < ICO_VERTS.length; i++) {
  for (let j = i + 1; j < ICO_VERTS.length; j++) {
    const d = Math.hypot(
      ICO_VERTS[i][0] - ICO_VERTS[j][0],
      ICO_VERTS[i][1] - ICO_VERTS[j][1],
      ICO_VERTS[i][2] - ICO_VERTS[j][2]
    );
    if (d < 1.15) ICO_EDGES.push([i, j]);
  }
}

// 3D Node-and-Edge Commit Graph / Branching Tree
const GRAPH_VERTS = [
  [0, -0.9, 0],
  [0, -0.45, 0],
  [0, 0.0, 0],
  [0, 0.5, 0],
  [0, 0.9, 0],
  [0.48, -0.15, 0.28],
  [0.58, 0.3, 0.15],
  [-0.45, 0.1, -0.25],
  [-0.55, 0.55, -0.1],
  [0.25, 0.72, -0.35],
];
const GRAPH_EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [1, 5], [5, 6], [6, 4],
  [2, 7], [7, 8], [8, 4],
  [3, 9], [9, 4],
];

// 3D Spatial Wireframe Cube + Inner Grid
const CUBE_VERTS = [
  [-0.65, -0.65, -0.65], [0.65, -0.65, -0.65],
  [0.65, 0.65, -0.65], [-0.65, 0.65, -0.65],
  [-0.65, -0.65, 0.65], [0.65, -0.65, 0.65],
  [0.65, 0.65, 0.65], [-0.65, 0.65, 0.65],
  [-0.65, 0, -0.65], [0.65, 0, -0.65],
  [-0.65, 0, 0.65], [0.65, 0, 0.65],
  [0, -0.65, -0.65], [0, -0.65, 0.65],
];
const CUBE_EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
  [8, 9], [10, 11], [12, 13],
];

function rotatePoint([x, y, z], rx, ry) {
  const cy = Math.cos(ry), sy = Math.sin(ry);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  const cx = Math.cos(rx), sx = Math.sin(rx);
  const y2 = y * cx - z1 * sx;
  const z2 = y * sx + z1 * cx;
  return [x1, y2, z2];
}

function projectPoint([x, y, z], cx, cy, scale) {
  const perspective = 3.2 / (3.2 - z);
  return [cx + x * scale * perspective, cy + y * scale * perspective];
}

export default function AmbientWireframes() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let disposed = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const targets = [
      { id: 'skills', type: 'ico', side: 'right', color: 'rgba(242, 239, 233, 0.14)' },
      { id: 'sai-contributions', type: 'graph', side: 'left', color: 'rgba(56, 189, 248, 0.15)' },
      { id: 'projects', type: 'cube', side: 'right', color: 'rgba(242, 239, 233, 0.13)' },
      { id: 'worldquant', type: 'wave', side: 'left', color: 'rgba(16, 185, 129, 0.16)' },
    ];

    const drawMesh = (verts, edges, cx, cy, scale, rx, ry, stroke, drawNodes = false) => {
      const projected = verts.map((v) => projectPoint(rotatePoint(v, rx, ry), cx, cy, scale));
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const [a, b] of edges) {
        ctx.moveTo(projected[a][0], projected[a][1]);
        ctx.lineTo(projected[b][0], projected[b][1]);
      }
      ctx.stroke();

      if (drawNodes) {
        ctx.fillStyle = stroke;
        for (const [px, py] of projected) {
          ctx.beginPath();
          ctx.arc(px, py, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const drawWave = (cx, cy, scale, t, rx, ry, stroke) => {
      const cols = 8;
      const rows = 6;
      const pts = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = (c / (cols - 1)) * 1.8 - 0.9;
          const z = (r / (rows - 1)) * 1.4 - 0.7;
          const y = Math.sin(x * 3.1 + t * 1.4) * Math.cos(z * 2.7 - t) * 0.28;
          pts.push(projectPoint(rotatePoint([x, y, z], rx, ry), cx, cy, scale));
        }
      }
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          if (c < cols - 1) {
            ctx.moveTo(pts[idx][0], pts[idx][1]);
            ctx.lineTo(pts[idx + 1][0], pts[idx + 1][1]);
          }
          if (r < rows - 1) {
            ctx.moveTo(pts[idx][0], pts[idx][1]);
            ctx.lineTo(pts[idx + cols][0], pts[idx + cols][1]);
          }
        }
      }
      ctx.stroke();
    };

    const render = (now) => {
      if (disposed) return;
      rafId = requestAnimationFrame(render);
      if (document.hidden) return;

      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Hide on very narrow screens to keep mobile clean
      if (w < 768) return;

      const t = now * 0.001;
      const scrollY = window.scrollY || 0;

      for (const item of targets) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        // Skip off-screen meshes for 60fps performance
        if (rect.bottom < -160 || rect.top > h + 160) continue;

        const cx = item.side === 'right' ? w - 135 : 135;
        const cy = Math.max(120, Math.min(h - 120, rect.top + Math.min(rect.height * 0.35, 240)));
        const ry = t * 0.35 + scrollY * 0.0018;
        const rx = 0.42 + Math.sin(t * 0.4) * 0.14;

        if (item.type === 'ico') {
          drawMesh(ICO_VERTS, ICO_EDGES, cx, cy, 82, rx, ry, item.color, false);
        } else if (item.type === 'graph') {
          drawMesh(GRAPH_VERTS, GRAPH_EDGES, cx, cy, 85, 0.25, ry * 1.1, item.color, true);
        } else if (item.type === 'cube') {
          drawMesh(CUBE_VERTS, CUBE_EDGES, cx, cy, 88, rx + 0.15, ry * 0.9, item.color, false);
        } else if (item.type === 'wave') {
          drawWave(cx, cy, 82, t, 0.55, ry * 0.45, item.color);
        }
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
