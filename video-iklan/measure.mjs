// Mengukur posisi elemen penting di tiap layar mockup (dalam persen) untuk animasi ketukan/sorotan.
// Jalankan: node measure.mjs  -> public/tutorial/rects.json
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const CH = 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'
const root = path.resolve('.')
const targets = {
  '08-masuk': { daftarLink: '.sw b', masukBtn: '.btn.go', rows: '.row@all' },
  '09-daftar': { rows: '.row@all', daftarBtn: '.btn.go' },
  '01-beranda': { tabs: '.tabbar div@all' },
  '02-buat-laporan': { foto: '.ph', jenis: '.chips', lokasi: '.loc', kirim: '.send' },
  '03-peta': { sheet: '.sheet', pins: '.pin@all' },
  '04-detail-status': { steps: '.steps .st@all', vote: '.vote div@all', tl: '.tl@all', foto: '.ph' },
  '10-profil-off': { saklar: '.sw', baris: '.alert' },
}

const script = (t) => `<script>
addEventListener('load',()=>{
  const T=${JSON.stringify(t)};const out={};
  for(const [k,sel] of Object.entries(T)){
    const all=sel.endsWith('@all');const q=sel.replace('@all','');
    const f=(e)=>{const r=e.getBoundingClientRect();return {x:+((r.left+r.width/2)/360*100).toFixed(2),y:+((r.top+r.height/2)/800*100).toFixed(2),w:+(r.width/360*100).toFixed(2),h:+(r.height/800*100).toFixed(2)}};
    out[k]=all?[...document.querySelectorAll(q)].map(f):f(document.querySelector(q));
  }
  document.body.innerHTML='<pre id="o">'+JSON.stringify(out)+'</pre>';
});
</script>`

const result = {}
for (const [name, t] of Object.entries(targets)) {
  const src = readFileSync(`src/${name}.html`, 'utf8') + script(t)
  const tmp = `src/__m_${name}.html`
  writeFileSync(tmp, src)
  const dom = execFileSync(CH, ['--headless=new', '--disable-gpu', '--window-size=360,800', '--virtual-time-budget=6000', '--dump-dom', pathToFileURL(path.resolve(tmp)).href], { encoding: 'utf8', maxBuffer: 1e8 })
  const m = dom.match(/<pre id="o">(.*?)<\/pre>/s)
  if (!m) throw new Error('gagal ukur ' + name)
  result[name] = JSON.parse(m[1].replace(/&quot;/g, '"'))
}
mkdirSync('public/tutorial', { recursive: true })
writeFileSync('public/tutorial/rects.json', JSON.stringify(result, null, 1))
console.log(JSON.stringify(result))
