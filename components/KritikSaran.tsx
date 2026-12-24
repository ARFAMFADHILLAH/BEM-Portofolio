'use client'

import React, { useEffect, useState } from 'react'
import { createClient } from '@libsql/client/web'
import { ArrowRight, SectionHead } from "./ui"

const tursoClient = createClient({
  url: process.env.NEXT_PUBLIC_TURSO_DATABASE_URL || 'libsql://bem-arfamfadhillah.aws-ap-southeast-1.turso.io',
  authToken: process.env.NEXT_PUBLIC_TURSO_AUTH_TOKEN || 'eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3OTc5ODcxOTEsImlkIjoiMDFhMjlkZjAtZTYwMS03ZTRlLWE2ZDMtOTVhZDA1YTlmM2U5Iiwia2lkIjoicFMwTk80Y1p3Sm5CYW02Ykl2QTlzNkh5VUx0TW0xQVlxY0M5TU5yTHktYyIsInJpZCI6Ijk0ZjhlYTQ5LWE4ZjEtNDgyZi1hZjEyLTI1MzkzMTkwMjM3YiJ9.HFsSxmWqGdzKnYP-L4di4P7F9zmvVMulHtmdFAwKBIy2Bgtlo4f581K9bLlMhokonwZGsafCD-y43aY5IiMyDA',
})

type KritikSaranItem = {
  id: string
  nama: string | null
  kategori: string
  pesan: string
  created_at: string
}

export function KritikSaran() {
  const [list, setList] = useState<KritikSaranItem[]>([])
  const [loading, setLoading] = useState(true)
  const [nama, setNama] = useState('')
  const [kategori, setKategori] = useState('Saran')
  const [pesan, setPesan] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const fetchKritikSaran = async () => {
    try {
      const res = await tursoClient.execute('SELECT * FROM kritik_saran ORDER BY created_at DESC')
      setList((res.rows || []) as unknown as KritikSaranItem[])
    } catch (err) {
      console.error('Gagal memuat kritik & saran:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchKritikSaran()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!pesan.trim()) {
      setErrorMsg('Pesan kritik atau saran wajib diisi.')
      return
    }

    setErrorMsg('')
    setSuccessMsg('')
    setSubmitting(true)

    try {
      const id = 'ks_' + Date.now() + Math.random().toString(36).substring(2, 7)
      const createdAt = new Date().toISOString()
      const cleanNama = nama.trim() || 'Anonim'

      await tursoClient.execute({
        sql: 'INSERT INTO kritik_saran (id, nama, kategori, pesan, created_at) VALUES (?, ?, ?, ?, ?)',
        args: [id, cleanNama, kategori, pesan.trim(), createdAt]
      })

      setNama('')
      setPesan('')
      setKategori('Saran')
      setSuccessMsg('Terima kasih! Kritik & saran berhasil dikirim dan langsung tampil.')
      await fetchKritikSaran()
    } catch (err: any) {
      console.error('Gagal mengirim:', err)
      setErrorMsg('Gagal mengirim data. Silakan coba lagi.')
    } finally {
      setSubmitting(false)
    }
  }

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr)
      return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    } catch {
      return dateStr
    }
  }

  return (
    <section className="section" id="kritik-saran">
      <SectionHead no="06" label="Suara Mahasiswa" title="Kritik & Saran" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Form input */}
        <div className="lg:col-span-5 bg-[var(--surface)] border border-[var(--border)] p-6 md:p-8 rounded-xl shadow-sm">
          <h3 className="text-xl font-bold mb-2">Sampaikan Suaramu</h3>
          <p className="text-sm text-[var(--muted)] mb-6">
            Kritik, masukan, atau saran membangun untuk BEM yang lebih baik. Data langsung masuk ke database Turso.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase text-[var(--muted)] mb-1">Nama (Opsional / Anonim)</label>
              <input
                type="text"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="cth: Budi Mahasiswa"
                className="w-full bg-[var(--bg)] border border-[var(--border)] px-4 py-2.5 rounded-lg text-sm focus:outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[var(--muted)] mb-1">Kategori</label>
              <select
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                className="w-full bg-[var(--bg)] border border-[var(--border)] px-4 py-2.5 rounded-lg text-sm focus:outline-none focus:border-[var(--accent)]"
              >
                <option value="Saran">Saran</option>
                <option value="Kritik">Kritik</option>
                <option value="Aspirasi">Aspirasi</option>
                <option value="Pertanyaan">Pertanyaan</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[var(--muted)] mb-1">Pesan / Masukan *</label>
              <textarea
                rows={4}
                value={pesan}
                onChange={(e) => setPesan(e.target.value)}
                placeholder="Tuliskan kritik atau saran Anda di sini..."
                className="w-full bg-[var(--bg)] border border-[var(--border)] px-4 py-2.5 rounded-lg text-sm focus:outline-none focus:border-[var(--accent)] resize-none"
                required
              />
            </div>

            {errorMsg && <p className="text-xs text-red-500 font-mono">{errorMsg}</p>}
            {successMsg && <p className="text-xs text-emerald-600 font-mono">{successMsg}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[var(--accent)] text-stone-950 font-semibold py-3 px-6 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {submitting ? 'Mengirim...' : 'Kirim Kritik & Saran'} <ArrowRight />
            </button>
          </form>
        </div>

        {/* Live List */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">Daftar Aspirasi Terbaru</h3>
            <span className="text-xs font-mono text-[var(--muted)]">{list.length} Pesan Masuk</span>
          </div>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
            {loading ? (
              <div className="text-center py-16 font-mono text-sm text-[var(--muted)] bg-[var(--surface)] border border-[var(--border)] rounded-xl">
                Memuat kritik & saran...
              </div>
            ) : list.length === 0 ? (
              <div className="text-center py-16 font-mono text-sm text-[var(--muted)] bg-[var(--surface)] border border-[var(--border)] rounded-xl">
                Belum ada kritik atau saran yang dikirim. Jadilah yang pertama!
              </div>
            ) : (
              list.map((item) => (
                <div key={item.id} className="bg-[var(--surface)] border border-[var(--border)] p-5 rounded-xl shadow-sm space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm">{item.nama || 'Anonim'}</span>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                        item.kategori === 'Kritik' 
                          ? 'bg-red-500/10 text-red-600 border border-red-500/20' 
                          : item.kategori === 'Aspirasi'
                          ? 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                          : 'bg-blue-500/10 text-blue-600 border border-blue-500/20'
                      }`}>
                        {item.kategori}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-[var(--muted)]">{formatDate(item.created_at)}</span>
                  </div>
                  <p className="text-sm text-[var(--foreground)] whitespace-pre-wrap">{item.pesan}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
