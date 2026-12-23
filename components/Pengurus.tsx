'use client'

import { useState } from 'react'
import Image from 'next/image'
import { pimpinan, bph, staf, type Kelompok } from "@/data/pengurus"
import { SectionHead } from "./ui"

type PreviewModalState = {
  foto: string
  nama: string
  subtitle: string
} | null

function PairCard({ group, onPreview }: { group: Kelompok; onPreview: (foto: string, nama: string, subtitle: string) => void }) {
  return (
    <article className="peng-pair">
      <div 
        className="avatar avatar-pair cursor-pointer overflow-hidden relative group" 
        onClick={() => group.foto && onPreview(group.foto, group.label, `${group.abbr} - ${group.anggota.map(a => a.nama).join(' & ')}`)}
      >
        {group.foto ? (
          <>
            <Image
              src={group.foto}
              alt={`Foto ${group.label}`}
              fill
              sizes="(max-width: 620px) 90vw, (max-width: 900px) 45vw, 30vw"
              className="transition-transform duration-300 group-hover:scale-105 object-cover"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-xs font-mono bg-black/60 px-2 py-1 rounded">🔍 Perbesar</span>
            </div>
          </>
        ) : (
          <span className="flex items-center justify-center w-full h-full bg-[var(--blue)] text-[var(--yellow)] font-mono font-bold">
            {group.abbr}
          </span>
        )}
      </div>
      <div className="peng-pair-body">
        <p className="peng-role">
          <span className="peng-abbr">{group.abbr}</span>
          {group.label}
        </p>
        <ul className="peng-pair-names">
          {group.anggota.map((a) => (
            <li key={a.nama}>
              <span className="peng-pair-name">{a.nama}</span>
              <span className="peng-pair-prodi">{a.prodi}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function Pengurus() {
  const [modal, setModal] = useState<PreviewModalState>(null)

  const openPreview = (foto: string, nama: string, subtitle: string) => {
    setModal({ foto, nama, subtitle })
  }

  return (
    <section className="section" id="pengurus">
      <SectionHead no="02" label="Orang-orangnya" title="Pengurus" />

      <div className="peng-leads">
        {pimpinan.map((p) => (
          <article className="peng-lead" key={p.nama}>
            <div 
              className="avatar avatar-portrait cursor-pointer overflow-hidden relative group"
              onClick={() => p.foto && openPreview(p.foto, p.nama, p.jabatan)}
            >
              {p.foto ? (
                <>
                  <Image
                    src={p.foto}
                    alt={`Foto ${p.nama}`}
                    fill
                    sizes="(max-width: 620px) 90vw, (max-width: 900px) 45vw, 30vw"
                    className="transition-transform duration-300 group-hover:scale-105 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-xs font-mono bg-black/60 px-2 py-1 rounded">🔍 Perbesar</span>
                  </div>
                </>
              ) : null}
            </div>
            <div className="peng-lead-info">
              <p className="peng-role">{p.jabatan}</p>
              <h3 className="peng-name">{p.nama}</h3>
              <p className="peng-prodi">Program Studi {p.prodi}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="peng-block">
        <p className="peng-block-title">
          <span>Badan Pengurus Harian</span>
        </p>
        <div className="peng-pairs peng-pairs-2">
          {bph.map((g) => (
            <PairCard group={g} key={g.label} onPreview={openPreview} />
          ))}
        </div>
      </div>

      <div className="peng-block">
        <p className="peng-block-title">
          <span>Kementerian &amp; Lembaga</span>
        </p>
        <div className="peng-pairs peng-pairs-3">
          {staf.map((g) => (
            <PairCard group={g} key={g.label} onPreview={openPreview} />
          ))}
        </div>
      </div>

      {modal && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setModal(null)}
        >
          <div 
            className="relative bg-[var(--paper)] border-2 border-[var(--line)] rounded-[var(--radius)] max-w-lg w-full overflow-hidden shadow-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setModal(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[var(--paper-2)] border border-[var(--line)] flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition"
              aria-label="Tutup"
            >
              ✕
            </button>
            <div className="relative w-full h-[360px] md:h-[420px] rounded-[var(--radius)] overflow-hidden bg-[var(--paper-2)] mb-4 border border-[var(--line)]">
              <Image
                src={modal.foto}
                alt={modal.nama}
                fill
                unoptimized
                className="object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--muted)] font-semibold mb-1">{modal.subtitle}</p>
              <h3 className="font-serif font-bold text-xl md:text-2xl text-[var(--ink)]">{modal.nama}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
