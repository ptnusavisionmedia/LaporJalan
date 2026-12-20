import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

/** Penampil foto layar penuh di dalam halaman: klik foto untuk zoom, Esc / klik latar / tombol X untuk menutup. */
function Lightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const [zoom, setZoom] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.stopPropagation()
      onClose()
    }
    window.addEventListener('keydown', onKey, true)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey, true)
      document.body.style.overflow = prev
    }
  }, [onClose])

  // Portal ke <body>; event React tetap menjalar lewat portal, jadi klik di sini tidak boleh sampai ke dialog di belakangnya.
  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Foto: ${alt}`} onClick={(e) => { e.stopPropagation(); onClose() }}>
      <div className="lightbox-bar" onClick={(e) => e.stopPropagation()}>
        <span className="lightbox-title">{alt}</span>
        <button className="lightbox-btn" onClick={() => setZoom((z) => !z)}>{zoom ? 'Perkecil' : 'Perbesar'}</button>
        <a className="lightbox-btn" href={src} download target="_blank" rel="noreferrer">Unduh</a>
        <button className="lightbox-btn lightbox-close" onClick={onClose} aria-label="Tutup">✕</button>
      </div>
      <div className={`lightbox-stage${zoom ? ' zoomed' : ''}`}>
        <img
          src={src}
          alt={alt}
          onClick={(e) => { e.stopPropagation(); setZoom((z) => !z) }}
          draggable={false}
        />
      </div>
    </div>,
    document.body,
  )
}

export function ReportImage({ src, alt, className, full = false }: {
  src: string; alt: string; className?: string; full?: boolean
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  if (failedSrc === src) {
    return (
      <div className={`${className ?? ''} photo-unavailable`} role="img" aria-label={`Foto tidak dapat dimuat: ${alt}`}>
        <span>Foto tidak dapat dimuat.</span>
        {full && <small>Jika file rusak, minta pelapor mengganti foto melalui detail laporan di aplikasi.</small>}
        <button className="btn small-btn" onClick={(event) => { event.stopPropagation(); setFailedSrc(null) }}>Coba lagi</button>
      </div>
    )
  }
  const image = <img className={className} src={src} alt={alt} onError={() => setFailedSrc(src)} />
  if (!full) return image
  return (
    <>
      <button type="button" className="photo-open" onClick={(e) => { e.stopPropagation(); setOpen(true) }} aria-label="Lihat foto ukuran penuh" title="Klik untuk memperbesar">
        {image}
      </button>
      {open && <Lightbox src={src} alt={alt} onClose={() => setOpen(false)} />}
    </>
  )
}
