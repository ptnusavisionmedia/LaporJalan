// Membuat ilustrasi jalan (SVG) untuk aset video. Jalankan: node src/jalan.mjs  -> src/foto/*.svg
import { mkdirSync, writeFileSync } from 'node:fs'

mkdirSync(new URL('./foto/', import.meta.url), { recursive: true })

function rng(seed) {
  let s = seed >>> 0
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
}

const W = 1600
const H = 1200
const HZ = 430 // garis cakrawala

function blob(r, cx, cy, rx, ry, n = 22, jitter = 0.18) {
  const pts = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    const k = 1 + (r() - 0.5) * jitter * 2
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k])
  }
  return pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ') + ' Z'
}

function base(r, { night = false, fresh = false } = {}) {
  let s = ''
  // langit
  s += `<defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night ? '#1d2b3a' : '#bcd9ea'}"/><stop offset="1" stop-color="${night ? '#46525a' : '#f6efdf'}"/></linearGradient>
    <linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${fresh ? '#4a4e52' : '#5a5d60'}"/><stop offset="1" stop-color="${fresh ? '#2f3235' : '#3b3d40'}"/></linearGradient>
    <linearGradient id="walk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9c5ba"/><stop offset="1" stop-color="#a9a499"/></linearGradient>
    <clipPath id="roadclip"><polygon points="575,${HZ} 1025,${HZ} 1600,${H} 0,${H}"/></clipPath>
  </defs>`
  s += `<rect width="${W}" height="${H}" fill="url(#sky)"/>`
  // gedung & pohon di kejauhan
  let x = 0
  while (x < W) {
    const w = 60 + r() * 120
    const h = 40 + r() * 130
    const tone = 150 + Math.floor(r() * 40)
    s += `<rect x="${x.toFixed(0)}" y="${(HZ - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="rgb(${tone - 30},${tone - 15},${tone - 20})" opacity="0.85"/>`
    x += w - 6
  }
  for (let i = 0; i < 16; i++) {
    const cx = r() * W
    s += `<circle cx="${cx.toFixed(0)}" cy="${HZ - 20 - r() * 20}" r="${26 + r() * 30}" fill="#4a7a58" opacity="0.9"/>`
  }
  // tanah
  s += `<rect y="${HZ}" width="${W}" height="${H - HZ}" fill="#7f8a74"/>`
  // trotoar kiri/kanan
  s += `<polygon points="0,${H} 0,${HZ + 40} 575,${HZ} 575,${HZ} 0,${H}" fill="url(#walk)"/>`
  s += `<polygon points="575,${HZ} 150,${HZ + 18} 0,${HZ + 120} 0,${H}" fill="url(#walk)" opacity="0"/>`
  s += `<polygon points="0,${HZ + 90} 575,${HZ} 575,${HZ} 0,${H}" fill="url(#walk)"/>`
  s += `<polygon points="1025,${HZ} 1600,${HZ + 90} 1600,${H} 1025,${HZ}" fill="url(#walk)"/>`
  // jalan
  s += `<polygon points="575,${HZ} 1025,${HZ} 1600,${H} 0,${H}" fill="url(#road)"/>`
  // tekstur aspal
  s += '<g clip-path="url(#roadclip)">'
  for (let i = 0; i < 900; i++) {
    const y = HZ + r() * (H - HZ)
    const sz = 1 + ((y - HZ) / (H - HZ)) * 3
    s += `<circle cx="${(r() * W).toFixed(0)}" cy="${y.toFixed(0)}" r="${(sz * (0.4 + r())).toFixed(1)}" fill="${r() > 0.5 ? '#ffffff' : '#000000'}" opacity="${(0.04 + r() * 0.09).toFixed(2)}"/>`
  }
  s += '</g>'
  // marka tengah
  for (let i = 0; i < 6; i++) {
    const t0 = Math.pow(i / 6, 1.7)
    const t1 = Math.pow((i + 0.55) / 6, 1.7)
    const y0 = HZ + t0 * (H - HZ)
    const y1 = HZ + t1 * (H - HZ)
    const hw0 = 4 + t0 * 38
    const hw1 = 4 + t1 * 38
    s += `<polygon points="${800 - hw0},${y0} ${800 + hw0},${y0} ${800 + hw1},${y1} ${800 - hw1},${y1}" fill="${fresh ? '#ffffff' : '#e9e2c4'}" opacity="${fresh ? 0.95 : 0.8}"/>`
  }
  // garis tepi
  s += `<line x1="590" y1="${HZ + 6}" x2="60" y2="${H}" stroke="#e8e8e8" stroke-width="5" opacity="0.55"/>`
  s += `<line x1="1010" y1="${HZ + 6}" x2="1540" y2="${H}" stroke="#e8e8e8" stroke-width="5" opacity="0.55"/>`
  // tiang & pagar
  for (let i = 0; i < 5; i++) {
    const t = Math.pow(i / 5, 1.5)
    const y = HZ + t * (H - HZ) * 0.8
    const xx = 575 - t * 575 * 0.95
    s += `<rect x="${(xx - 4).toFixed(0)}" y="${(y - 80 - t * 160).toFixed(0)}" width="${(4 + t * 12).toFixed(0)}" height="${(80 + t * 160).toFixed(0)}" fill="#3d4a44" opacity="0.8"/>`
  }
  return s
}

function pothole(r, cx, cy, rx, ry, withWater = true) {
  let s = ''
  // retakan di sekitarnya
  for (let i = 0; i < 9; i++) {
    const a = r() * Math.PI * 2
    const len = rx * (0.6 + r() * 1.0)
    let px = cx + Math.cos(a) * rx * 0.8
    let py = cy + Math.sin(a) * ry * 0.8
    let d = `M${px.toFixed(0)} ${py.toFixed(0)}`
    for (let k = 0; k < 4; k++) {
      px += Math.cos(a + (r() - 0.5) * 0.9) * (len / 4)
      py += Math.sin(a + (r() - 0.5) * 0.9) * (len / 4) * 0.5
      d += ` L${px.toFixed(0)} ${py.toFixed(0)}`
    }
    s += `<path d="${d}" stroke="#1d1e20" stroke-width="${(2 + r() * 3).toFixed(1)}" fill="none" stroke-linecap="round" opacity="0.8"/>`
  }
  s += `<path d="${blob(r, cx + 6, cy + 10, rx * 1.12, ry * 1.15)}" fill="#26282a" opacity="0.55"/>`
  s += `<path d="${blob(r, cx, cy, rx, ry)}" fill="#8a8d90"/>`
  s += `<path d="${blob(r, cx + 4, cy + 6, rx * 0.93, ry * 0.9)}" fill="#2b2d30"/>`
  s += `<path d="${blob(r, cx + 10, cy + 14, rx * 0.7, ry * 0.66)}" fill="#171819"/>`
  if (withWater) s += `<path d="${blob(r, cx + 30, cy + 28, rx * 0.42, ry * 0.3, 18, 0.12)}" fill="#6d8da0" opacity="0.55"/>`
  for (let i = 0; i < 46; i++) {
    const a = r() * Math.PI * 2
    const d = 0.7 + r() * 0.55
    s += `<circle cx="${(cx + Math.cos(a) * rx * d).toFixed(0)}" cy="${(cy + Math.sin(a) * ry * d).toFixed(0)}" r="${(2 + r() * 5).toFixed(1)}" fill="${r() > 0.5 ? '#9a9c9f' : '#6c6e71'}"/>`
  }
  return s
}

function crack(r, x0, y0, x1, y1, w = 5, branches = 3) {
  let px = x0
  let py = y0
  const steps = 10
  let d = `M${px} ${py}`
  const pts = []
  for (let i = 1; i <= steps; i++) {
    px = x0 + ((x1 - x0) * i) / steps + (r() - 0.5) * 36
    py = y0 + ((y1 - y0) * i) / steps + (r() - 0.5) * 16
    pts.push([px, py])
    d += ` L${px.toFixed(0)} ${py.toFixed(0)}`
  }
  let s = `<path d="${d}" stroke="#141516" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  for (let b = 0; b < branches; b++) {
    const p = pts[2 + Math.floor(r() * 6)]
    const dx = (r() - 0.5) * 220
    const dy = (r() - 0.2) * 70
    s += `<path d="M${p[0].toFixed(0)} ${p[1].toFixed(0)} l${(dx / 3).toFixed(0)} ${(dy / 3).toFixed(0)} l${((r() - 0.5) * 50).toFixed(0)} ${(dy / 3).toFixed(0)} l${(dx / 3).toFixed(0)} ${(dy / 3).toFixed(0)}" stroke="#141516" stroke-width="${(w * 0.55).toFixed(1)}" fill="none" stroke-linecap="round"/>`
  }
  return s
}

function cone(x, y, sc = 1) {
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <ellipse cx="0" cy="8" rx="54" ry="12" fill="#000" opacity="0.3"/>
    <rect x="-52" y="-6" width="104" height="14" rx="4" fill="#2a2a2a"/>
    <polygon points="-34,-6 34,-6 10,-130 -10,-130" fill="#e8501f"/>
    <polygon points="-27,-44 27,-44 22,-68 -22,-68" fill="#ffffff"/>
    <polygon points="-17,-84 17,-84 13,-104 -13,-104" fill="#ffffff"/>
    <ellipse cx="0" cy="-130" rx="10" ry="4" fill="#c33f17"/>
  </g>`
}

function svg(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${inner}</svg>`
}

const out = (name, content) => writeFileSync(new URL(`./foto/${name}.svg`, import.meta.url), content)

// 1. jalan berlubang
{
  const r = rng(11)
  out('jalan-berlubang', svg(base(r) + pothole(r, 700, 900, 260, 95) + crack(r, 300, 1000, 540, 850, 4, 2)))
}
// 2. jalan retak
{
  const r = rng(23)
  out(
    'jalan-retak',
    svg(base(r) + crack(r, 180, 1120, 760, 760, 7, 5) + crack(r, 1500, 1100, 900, 700, 5, 4) + crack(r, 700, 1180, 1000, 900, 4, 3)),
  )
}
// 3. trotoar rusak
{
  const r = rng(37)
  let s = base(r)
  // lempengan trotoar kiri retak dan miring
  for (let i = 0; i < 5; i++) {
    const t = 0.25 + i * 0.16
    const y = HZ + t * (H - HZ)
    const x = 575 - t * 575 * 0.92
    const tilt = (r() - 0.5) * 18
    s += `<polygon points="${(x - 170).toFixed(0)},${(y + tilt).toFixed(0)} ${(x + 40).toFixed(0)},${(y - 6).toFixed(0)} ${(x + 40).toFixed(0)},${(y + 54).toFixed(0)} ${(x - 190).toFixed(0)},${(y + 70 + tilt).toFixed(0)}" fill="#bdb8ac" stroke="#6f6b62" stroke-width="3"/>`
  }
  s += crack(r, 120, 1010, 440, 790, 8, 5) + crack(r, 60, 850, 330, 680, 6, 3)
  s += pothole(r, 220, 960, 150, 60, false)
  out('trotoar-rusak', svg(s))
}
// 4. area berbahaya (lubang besar + kerucut)
{
  const r = rng(53)
  let s = base(r, { night: false })
  s += pothole(r, 760, 920, 330, 120)
  s += cone(470, 1010, 1.15) + cone(1090, 980, 0.95)
  s += `<g transform="translate(1180 700)"><polygon points="0,-90 80,40 -80,40" fill="#f2b705" stroke="#16201d" stroke-width="8" stroke-linejoin="round"/><rect x="-6" y="-44" width="12" height="52" rx="3" fill="#16201d"/><circle cx="0" cy="22" r="7" fill="#16201d"/></g>`
  out('area-berbahaya', svg(s))
}
// 5. sesudah diperbaiki
{
  const r = rng(11)
  let s = base(r, { fresh: true })
  s += `<path d="${blob(r, 700, 900, 285, 105, 28, 0.05)}" fill="#34373a"/>`
  s += `<path d="${blob(r, 700, 900, 285, 105, 28, 0.05)}" fill="none" stroke="#1e2022" stroke-width="3" opacity="0.5"/>`
  out('jalan-sesudah', svg(s))
}
console.log('SVG selesai')
