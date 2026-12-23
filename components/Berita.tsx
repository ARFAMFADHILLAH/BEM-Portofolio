'use client'

import React, { useEffect, useState } from 'react'
import { createClient } from '@libsql/client/web'
import { ArrowRight, SectionHead } from "./ui"

const tursoClient = createClient({
  url: process.env.NEXT_PUBLIC_TURSO_DATABASE_URL || 'libsql://bem-arfamfadhillah.aws-ap-southeast-1.turso.io',
  authToken: process.env.NEXT_PUBLIC_TURSO_AUTH_TOKEN || 'eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3OTc5ODcxOTEsImlkIjoiMDFhMjlkZjAtZTYwMS03ZTRlLWE2ZDMtOTVhZDA1YTlmM2U5Iiwia2lkIjoicFMwTk80Y1p3Sm5CYW02Ykl2QTlzNkh5VUx0TW0xQVlxY0M5TU5yTHktYyIsInJpZCI6Ijk0ZjhlYTQ5LWE4ZjEtNDgyZi1hZjEyLTI1MzkzMTkwMjM3YiJ9.HFsSxmWqGdzKnYP-L4di4P7F9zmvVMulHtmdFAwKBIy2Bgtlo4f581K9bLlMhokonwZGsafCD-y43aY5IiMyDA',
})

type Berita = {
  id: string
  kategori: string
  judul: string
  slug: string
  tanggal: string
  ringkasan: string
  konten?: string | null
}

export function Berita() {
  const [beritaList, setBeritaList] = useState<Berita[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBerita = async () => {
      try {
        const res = await tursoClient.execute('SELECT * FROM berita ORDER BY tanggal DESC')
        setBeritaList((res.rows || []) as unknown as Berita[])
      } catch (err) {
        console.error('Gagal memuat berita:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchBerita()
  }, [])

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  if (loading) {
    return (
      <section className="section" id="kegiatan">
        <SectionHead no="05" label="Catatan Terbaru" title="Kegiatan" />
        <div className="news-grid">
          <div className="col-span-full text-center py-16 font-mono text-sm text-[var(--muted)]">
            Memuat catatan terbaru...
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section" id="kegiatan">
      <SectionHead no="05" label="Catatan Terbaru" title="Kegiatan" />

      <div className="news-grid">
        {beritaList.length === 0 ? (
          <div className="col-span-full text-center py-16 font-mono text-sm text-[var(--muted)]">
            Belum ada catatan terbaru.
          </div>
        ) : (
          beritaList.map((b) => (
            <article className="news-card" key={b.id}>
              <div className="news-thumb" aria-hidden="true">
                <span className="news-thumb-index">{b.kategori.charAt(0)}</span>
                <span className="news-thumb-dots" />
              </div>
              <p className="news-meta">
                <span className="news-cat">{b.kategori}</span>
                <span className="news-date">{formatDate(b.tanggal)}</span>
              </p>
              <h3 className="news-title">{b.judul}</h3>
              <p className="news-desc">{b.ringkasan}</p>
              <span className="news-more">
                Baca selengkapnya <ArrowRight />
              </span>
            </article>
          ))
        )}
      </div>
    </section>
  )
}