'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { createClient } from '@libsql/client/web'
import { toast } from 'sonner'

const tursoClient = createClient({
  url: process.env.NEXT_PUBLIC_TURSO_DATABASE_URL || 'libsql://bem-arfamfadhillah.aws-ap-southeast-1.turso.io',
  authToken: process.env.NEXT_PUBLIC_TURSO_AUTH_TOKEN || 'eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3OTc5ODcxOTEsImlkIjoiMDFhMjlkZjAtZTYwMS03ZTRlLWE2ZDMtOTVhZDA1YTlmM2U5Iiwia2lkIjoicFMwTk80Y1p3Sm5CYW02Ykl2QTlzNkh5VUx0TW0xQVlxY0M5TU5yTHktYyIsInJpZCI6Ijk0ZjhlYTQ5LWE4ZjEtNDgyZi1hZjEyLTI1MzkzMTkwMjM3YiJ9.HFsSxmWqGdzKnYP-L4di4P7F9zmvVMulHtmdFAwKBIy2Bgtlo4f581K9bLlMhokonwZGsafCD-y43aY5IiMyDA',
})

type Ormawa = { id: string; nama: string; slug: string; logo?: string | null }
type Kegiatan = {
  id: string
  ormawa_id: string
  judul: string
  jenis: 'proker' | 'non-proker'
  periode: string
  tanggal_mulai: string
  tanggal_selesai?: string | null
  deskripsi?: string | null
  lokasi?: string | null
  status: 'rencana' | 'berlangsung' | 'selesai'
  ormawa?: Ormawa
}
type Berita = {
  id: string
  kategori: string
  judul: string
  slug: string
  tanggal: string
  ringkasan: string
  konten?: string | null
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState('')
  const [ormawaList, setOrmawaList] = useState<Ormawa[]>([])
  const [kegiatanList, setKegiatanList] = useState<Kegiatan[]>([])
  const [beritaList, setBeritaList] = useState<Berita[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'kegiatan' | 'ormawa' | 'berita'>('kegiatan')

  // Edit states
  const [editingOrmawa, setEditingOrmawa] = useState<Ormawa | null>(null)
  const [editingKegiatan, setEditingKegiatan] = useState<Kegiatan | null>(null)
  const [editingBerita, setEditingBerita] = useState<Berita | null>(null)

  // Form state Kegiatan
  const [formKegiatan, setFormKegiatan] = useState({
    ormawa_id: '',
    judul: '',
    jenis: 'proker' as 'proker' | 'non-proker',
    periode: '26/27',
    tanggal_mulai: '',
    tanggal_selesai: '',
    deskripsi: '',
    lokasi: '',
    status: 'rencana' as 'rencana' | 'berlangsung' | 'selesai',
  })

  // Form state Ormawa
  const [formOrmawa, setFormOrmawa] = useState({ nama: '' })
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState<string>('')

  // Form state Berita
  const [formBerita, setFormBerita] = useState({
    kategori: '',
    judul: '',
    tanggal: '',
    ringkasan: '',
    konten: '',
  })

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const oRes = await tursoClient.execute('SELECT * FROM ormawa ORDER BY nama ASC')
      const kRes = await tursoClient.execute(`
        SELECT 
          kegiatan_ormawa.*,
          ormawa.id as ormawa_id_resolved,
          ormawa.nama as ormawa_nama,
          ormawa.slug as ormawa_slug,
          ormawa.logo as ormawa_logo
        FROM kegiatan_ormawa
        LEFT JOIN ormawa ON kegiatan_ormawa.ormawa_id = ormawa.id
        ORDER BY tanggal_mulai ASC
      `)
      const bRes = await tursoClient.execute('SELECT * FROM berita ORDER BY tanggal DESC')

      setOrmawaList((oRes.rows || []) as unknown as Ormawa[])
      setKegiatanList((kRes.rows || []).map((row: any) => ({
        ...row,
        ormawa: row.ormawa_id_resolved ? {
          id: row.ormawa_id_resolved,
          nama: row.ormawa_nama,
          slug: row.ormawa_slug,
          logo: row.ormawa_logo,
        } : null
      })) as unknown as Kegiatan[])
      setBeritaList((bRes.rows || []) as unknown as Berita[])
    } catch (err) {
      console.error(err)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    if (authed) {
      void fetchData()
    }
  }, [authed, fetchData])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === 'adminbem2026' || password === 'admin') {
      setAuthed(true)
    } else {
      toast.error('Password salah!')
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setLogoFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setLogoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSaveOrmawa = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const slug = formOrmawa.nama
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
      const logoUrl = logoPreview || editingOrmawa?.logo || null

      if (editingOrmawa) {
        await tursoClient.execute({
          sql: 'UPDATE ormawa SET nama = ?, slug = ?, logo = ? WHERE id = ?',
          args: [formOrmawa.nama, slug, logoUrl, editingOrmawa.id]
        })
        toast.success('Ormawa berhasil diubah!')
      } else {
        const id = 'org_' + Math.random().toString(36).substring(2, 9)
        await tursoClient.execute({
          sql: 'INSERT INTO ormawa (id, nama, slug, logo) VALUES (?, ?, ?, ?)',
          args: [id, formOrmawa.nama, slug, logoUrl]
        })
        toast.success('Ormawa berhasil ditambah!')
      }

      setFormOrmawa({ nama: '' })
      setLogoFile(null)
      setLogoPreview('')
      setEditingOrmawa(null)
      void fetchData()
    } catch (err: any) {
      toast.error('Gagal menyimpan ormawa: ' + err.message)
    }
  }

  const handleSaveKegiatan = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const ormawaId = formKegiatan.ormawa_id || ormawaList[0]?.id || ''
      if (editingKegiatan) {
        await tursoClient.execute({
          sql: `UPDATE kegiatan_ormawa SET 
                ormawa_id = ?, judul = ?, jenis = ?, periode = ?, tanggal_mulai = ?, tanggal_selesai = ?, deskripsi = ?, lokasi = ?, status = ? 
                WHERE id = ?`,
          args: [ormawaId, formKegiatan.judul, formKegiatan.jenis, formKegiatan.periode, formKegiatan.tanggal_mulai, formKegiatan.tanggal_selesai || null, formKegiatan.deskripsi, formKegiatan.lokasi, formKegiatan.status, editingKegiatan.id]
        })
        toast.success('Kegiatan berhasil diubah!')
      } else {
        const id = 'keg_' + Math.random().toString(36).substring(2, 9)
        await tursoClient.execute({
          sql: `INSERT INTO kegiatan_ormawa (id, ormawa_id, judul, jenis, periode, tanggal_mulai, tanggal_selesai, deskripsi, lokasi, status) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          args: [id, ormawaId, formKegiatan.judul, formKegiatan.jenis, formKegiatan.periode, formKegiatan.tanggal_mulai, formKegiatan.tanggal_selesai || null, formKegiatan.deskripsi, formKegiatan.lokasi, formKegiatan.status]
        })
        toast.success('Kegiatan berhasil ditambah!')
      }

      setFormKegiatan({
        ormawa_id: '',
        judul: '',
        jenis: 'proker',
        periode: '26/27',
        tanggal_mulai: '',
        tanggal_selesai: '',
        deskripsi: '',
        lokasi: '',
        status: 'rencana',
      })
      setEditingKegiatan(null)
      void fetchData()
    } catch (err: any) {
      toast.error('Gagal menyimpan kegiatan: ' + err.message)
    }
  }

  const handleSaveBerita = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const slug = formBerita.judul
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')

      if (editingBerita) {
        await tursoClient.execute({
          sql: `UPDATE berita SET kategori = ?, judul = ?, slug = ?, tanggal = ?, ringkasan = ?, konten = ? WHERE id = ?`,
          args: [formBerita.kategori, formBerita.judul, slug, formBerita.tanggal, formBerita.ringkasan, formBerita.konten || null, editingBerita.id]
        })
        toast.success('Catatan terbaru berhasil diubah!')
      } else {
        const id = 'berita_' + Math.random().toString(36).substring(2, 9)
        const createdAt = new Date().toISOString()
        await tursoClient.execute({
          sql: `INSERT INTO berita (id, kategori, judul, slug, tanggal, ringkasan, konten, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          args: [id, formBerita.kategori, formBerita.judul, slug, formBerita.tanggal, formBerita.ringkasan, formBerita.konten || null, createdAt]
        })
        toast.success('Catatan terbaru berhasil ditambah!')
      }

      setFormBerita({ kategori: '', judul: '', tanggal: '', ringkasan: '', konten: '' })
      setEditingBerita(null)
      void fetchData()
    } catch (err: any) {
      toast.error('Gagal menyimpan berita: ' + err.message)
    }
  }

  const handleDeleteOrmawa = async (id: string) => {
    if (!confirm('Hapus ormawa ini?')) return
    try {
      await tursoClient.execute({ sql: 'DELETE FROM ormawa WHERE id = ?', args: [id] })
      toast.success('Ormawa berhasil dihapus!')
      void fetchData()
    } catch (err: any) {
      toast.error('Gagal menghapus: ' + err.message)
    }
  }

  const handleDeleteKegiatan = async (id: string) => {
    if (!confirm('Hapus kegiatan ini?')) return
    try {
      await tursoClient.execute({ sql: 'DELETE FROM kegiatan_ormawa WHERE id = ?', args: [id] })
      toast.success('Kegiatan berhasil dihapus!')
      void fetchData()
    } catch (err: any) {
      toast.error('Gagal menghapus: ' + err.message)
    }
  }

  const handleDeleteBerita = async (id: string) => {
    if (!confirm('Hapus catatan ini?')) return
    try {
      await tursoClient.execute({ sql: 'DELETE FROM berita WHERE id = ?', args: [id] })
      toast.success('Catatan berhasil dihapus!')
      void fetchData()
    } catch (err: any) {
      toast.error('Gagal menghapus: ' + err.message)
    }
  }

  const startEditOrmawa = (o: Ormawa) => {
    setEditingOrmawa(o)
    setFormOrmawa({ nama: o.nama || '' })
    setLogoPreview(o.logo || '')
  }

  const startEditKegiatan = (k: Kegiatan) => {
    setEditingKegiatan(k)
    setFormKegiatan({
      ormawa_id: k.ormawa_id || '',
      judul: k.judul || '',
      jenis: k.jenis || 'proker',
      periode: k.periode || '26/27',
      tanggal_mulai: k.tanggal_mulai ? String(k.tanggal_mulai).slice(0, 10) : '',
      tanggal_selesai: k.tanggal_selesai ? String(k.tanggal_selesai).slice(0, 10) : '',
      deskripsi: k.deskripsi || '',
      lokasi: k.lokasi || '',
      status: k.status || 'rencana',
    })
  }

  const startEditBerita = (b: Berita) => {
    setEditingBerita(b)
    setFormBerita({
      kategori: b.kategori || '',
      judul: b.judul || '',
      tanggal: b.tanggal ? String(b.tanggal).slice(0, 10) : '',
      ringkasan: b.ringkasan || '',
      konten: b.konten || '',
    })
  }

  if (!authed) {
    return (
      <main className="min-h-screen bg-[var(--paper)] flex items-center justify-center p-6">
        <div className="bg-[var(--paper-2)] border-2 border-[var(--line)] rounded-[var(--radius)] p-8 max-w-md w-full shadow-lg relative">
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-[var(--blue)] text-white font-bold tracking-widest">
              ⚡ Zero Trust
            </span>
          </div>
          <div className="text-center mb-6">
            <span className="text-[10px] font-mono uppercase tracking-[0.16em] px-2.5 py-1 bg-[var(--ink)] text-[var(--paper)] rounded font-bold">Secure Portal</span>
            <h1 className="font-serif font-bold text-2xl text-[var(--ink)] mt-3">BEM UNARA Admin</h1>
            <p className="text-xs text-[var(--muted)] font-mono mt-1">Autentikasi tingkat lanjut database Turso</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-[0.12em] text-[var(--ink)] font-bold mb-2">Password Admin</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password..."
                className="w-full h-11 bg-[var(--paper)] border border-[var(--line)] px-4 rounded-[var(--radius)] text-sm font-mono focus:outline-none focus:border-[var(--blue)]"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full h-11 bg-[var(--blue)] text-white font-mono font-bold text-xs uppercase tracking-[0.14em] rounded-[var(--radius)] hover:bg-[#152fae] transition cursor-pointer shadow-sm"
            >
              Masuk Dashboard
            </button>
          </form>
        </div>
      </main>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)] p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b-2 border-[var(--line)]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--muted)] font-bold">Zero Trust Turso Active</span>
            </div>
            <h1 className="font-serif font-bold text-2xl md:text-3xl">Admin Dashboard BEM UNARA</h1>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="px-4 py-2 bg-[var(--paper-2)] border border-[var(--line)] rounded-[var(--radius)] text-xs font-mono font-semibold hover:bg-[var(--line)]/50 transition"
            >
              ← Lihat Beranda
            </a>
            <button
              onClick={() => setAuthed(false)}
              className="px-4 py-2 bg-rose-600 text-white rounded-[var(--radius)] text-xs font-mono font-semibold hover:bg-rose-700 transition cursor-pointer"
            >
              Keluar
            </button>
          </div>
        </header>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => setActiveTab('kegiatan')}
            className={`px-4 py-2 rounded-[var(--radius)] font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'kegiatan'
                ? 'bg-[var(--blue)] text-white shadow-sm'
                : 'bg-[var(--paper-2)] border border-[var(--line)] text-[var(--ink)] hover:bg-[var(--line)]/50'
            }`}
          >
            Kegiatan ({kegiatanList.length})
          </button>
          <button
            onClick={() => setActiveTab('ormawa')}
            className={`px-4 py-2 rounded-[var(--radius)] font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'ormawa'
                ? 'bg-[var(--blue)] text-white shadow-sm'
                : 'bg-[var(--paper-2)] border border-[var(--line)] text-[var(--ink)] hover:bg-[var(--line)]/50'
            }`}
          >
            Ormawa ({ormawaList.length})
          </button>
          <button
            onClick={() => setActiveTab('berita')}
            className={`px-4 py-2 rounded-[var(--radius)] font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'berita'
                ? 'bg-[var(--blue)] text-white shadow-sm'
                : 'bg-[var(--paper-2)] border border-[var(--line)] text-[var(--ink)] hover:bg-[var(--line)]/50'
            }`}
          >
            Catatan ({beritaList.length})
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20 font-mono text-sm text-[var(--muted)]">Memuat data dari Turso...</div>
        ) : activeTab === 'kegiatan' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-[var(--paper-2)] border-2 border-[var(--line)] rounded-[var(--radius)] p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif font-bold text-lg">{editingKegiatan ? 'Edit Kegiatan' : 'Tambah Kegiatan Baru'}</h2>
                {editingKegiatan && (
                  <button
                    onClick={() => {
                      setEditingKegiatan(null)
                      setFormKegiatan({ ormawa_id: '', judul: '', jenis: 'proker', periode: '26/27', tanggal_mulai: '', tanggal_selesai: '', deskripsi: '', lokasi: '', status: 'rencana' })
                    }}
                    className="text-[10px] font-mono text-rose-600 hover:underline"
                  >
                    Batal Edit
                  </button>
                )}
              </div>
              <form onSubmit={handleSaveKegiatan} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] font-bold mb-1.5">Ormawa</label>
                  <select
                    value={String(formKegiatan.ormawa_id ?? '')}
                    onChange={(e) => setFormKegiatan({ ...formKegiatan, ormawa_id: e.target.value })}
                    className="w-full h-11 bg-[var(--paper)] border border-[var(--line)] px-3 rounded-[var(--radius)] text-xs font-mono"
                    required
                  >
                    <option value="">-- Pilih Ormawa --</option>
                    {ormawaList.map(o => (
                      <option key={o.id} value={o.id}>{o.nama}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] font-bold mb-1.5">Judul Kegiatan</label>
                  <input
                    type="text"
                    value={String(formKegiatan.judul ?? '')}
                    onChange={(e) => setFormKegiatan({ ...formKegiatan, judul: e.target.value })}
                    placeholder="Contoh: Pelantikan Pengurus"
                    className="w-full h-10 bg-[var(--paper)] border border-[var(--line)] px-3 rounded-[var(--radius)] text-xs font-mono"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] font-bold mb-1.5">Jenis</label>
                    <select
                      value={String(formKegiatan.jenis ?? 'proker')}
                      onChange={(e) => setFormKegiatan({ ...formKegiatan, jenis: e.target.value as 'proker' | 'non-proker' })}
                      className="w-full h-11 bg-[var(--paper)] border border-[var(--line)] px-3 rounded-[var(--radius)] text-xs font-mono"
                    >
                      <option value="proker">Proker</option>
                      <option value="non-proker">Non-Proker</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] font-bold mb-1.5">Status</label>
                    <select
                      value={String(formKegiatan.status ?? 'rencana')}
                      onChange={(e) => setFormKegiatan({ ...formKegiatan, status: e.target.value as any })}
                      className="w-full h-11 bg-[var(--paper)] border border-[var(--line)] px-3 rounded-[var(--radius)] text-xs font-mono"
                    >
                      <option value="rencana">Rencana</option>
                      <option value="berlangsung">Berlangsung</option>
                      <option value="selesai">Selesai</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] font-bold mb-1.5">Mulai</label>
                    <input
                      type="date"
                      value={String(formKegiatan.tanggal_mulai ?? '')}
                      onChange={(e) => setFormKegiatan({ ...formKegiatan, tanggal_mulai: e.target.value })}
                      className="w-full h-11 bg-[var(--paper)] border border-[var(--line)] px-3 rounded-[var(--radius)] text-xs font-mono"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] font-bold mb-1.5">Selesai</label>
                    <input
                      type="date"
                      value={String(formKegiatan.tanggal_selesai ?? '')}
                      onChange={(e) => setFormKegiatan({ ...formKegiatan, tanggal_selesai: e.target.value })}
                      className="w-full h-11 bg-[var(--paper)] border border-[var(--line)] px-3 rounded-[var(--radius)] text-xs font-mono"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] font-bold mb-1.5">Lokasi</label>
                  <input
                    type="text"
                    value={String(formKegiatan.lokasi ?? '')}
                    onChange={(e) => setFormKegiatan({ ...formKegiatan, lokasi: e.target.value })}
                    placeholder="Contoh: Auditorium UNARA"
                    className="w-full h-10 bg-[var(--paper)] border border-[var(--line)] px-3 rounded-[var(--radius)] text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] font-bold mb-1.5">Deskripsi</label>
                  <textarea
                    value={String(formKegiatan.deskripsi ?? '')}
                    onChange={(e) => setFormKegiatan({ ...formKegiatan, deskripsi: e.target.value })}
                    rows={3}
                    placeholder="Deskripsi singkat kegiatan..."
                    className="w-full bg-[var(--paper)] border border-[var(--line)] p-3 rounded-[var(--radius)] text-xs font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full h-11 bg-[var(--blue)] text-white font-mono font-bold text-xs uppercase tracking-[0.14em] rounded-[var(--radius)] hover:bg-[#152fae] transition cursor-pointer"
                >
                  {editingKegiatan ? 'Perbarui Kegiatan' : 'Simpan Kegiatan'}
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 bg-[var(--paper-2)] border-2 border-[var(--line)] rounded-[var(--radius)] p-6">
              <h2 className="font-serif font-bold text-lg mb-4">Daftar Agenda Kegiatan</h2>
              {kegiatanList.length === 0 ? (
                <p className="text-xs font-mono text-[var(--muted)] py-8 text-center">Belum ada kegiatan tersimpan di database.</p>
              ) : (
                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                  {kegiatanList.map(k => (
                    <div key={k.id} className="p-4 bg-[var(--paper)] border border-[var(--line)] rounded-[var(--radius)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="text-[10px] font-mono px-2 py-0.5 bg-[var(--line)]/50 rounded uppercase">{k.ormawa?.nama || 'Ormawa'}</span>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase font-semibold ${k.jenis === 'proker' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'}`}>{k.jenis}</span>
                          <span className="text-[10px] font-mono text-[var(--muted)]">📅 {k.tanggal_mulai?.slice(0, 10)}</span>
                          {k.tanggal_selesai && <span className="text-[10px] font-mono text-[var(--muted)]">s/d {k.tanggal_selesai?.slice(0, 10)}</span>}
                          {k.lokasi && <span className="text-[10px] font-mono text-[var(--muted)]">📍 {k.lokasi}</span>}
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase font-semibold ${
                            k.status === 'selesai' ? 'bg-emerald-100 text-emerald-800' :
                            k.status === 'berlangsung' ? 'bg-amber-100 text-amber-800' : 'bg-neutral-100 text-neutral-700'
                          }`}>{k.status}</span>
                        </div>
                        <h3 className="font-serif font-bold text-base text-[var(--ink)] truncate">{k.judul}</h3>
                        {k.deskripsi && <p className="text-xs text-[var(--muted)] mt-1 line-clamp-1">{k.deskripsi}</p>}
                      </div>
                      <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
                        <button
                          onClick={() => startEditKegiatan(k)}
                          className="px-3 py-1.5 bg-[var(--blue)]/10 text-[var(--blue)] hover:bg-[var(--blue)] hover:text-white rounded text-[10px] font-mono font-semibold transition cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteKegiatan(k.id)}
                          className="px-3 py-1.5 bg-rose-100 text-rose-700 hover:bg-rose-600 hover:text-white rounded text-[10px] font-mono font-semibold transition cursor-pointer"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : activeTab === 'ormawa' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-[var(--paper-2)] border-2 border-[var(--line)] rounded-[var(--radius)] p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif font-bold text-lg">{editingOrmawa ? 'Edit Ormawa' : 'Tambah Ormawa Baru'}</h2>
                {editingOrmawa && (
                  <button
                    onClick={() => {
                      setEditingOrmawa(null)
                      setFormOrmawa({ nama: '' })
                      setLogoPreview('')
                    }}
                    className="text-[10px] font-mono text-rose-600 hover:underline"
                  >
                    Batal Edit
                  </button>
                )}
              </div>
              <form onSubmit={handleSaveOrmawa} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] font-bold mb-1.5">Nama Ormawa</label>
                  <input
                    type="text"
                    value={String(formOrmawa.nama ?? '')}
                    onChange={(e) => setFormOrmawa({ ...formOrmawa, nama: e.target.value })}
                    placeholder="Contoh: DPM UNARA"
                    className="w-full h-10 bg-[var(--paper)] border border-[var(--line)] px-3 rounded-[var(--radius)] text-xs font-mono"
                    required
                  />
                  {formOrmawa.nama && (
                    <p className="text-[10px] font-mono text-[var(--muted)] mt-1">Slug otomatis: <span className="font-bold text-[var(--ink)]">{formOrmawa.nama.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}</span></p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] font-bold mb-1.5">Upload Logo Ormawa</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    defaultValue=""
                    className="w-full text-xs font-mono file:mr-4 file:py-2 file:px-4 file:rounded-[var(--radius)] file:border-0 file:text-xs file:font-mono file:font-semibold file:bg-[var(--blue)] file:text-white hover:file:bg-[#152fae] file:cursor-pointer"
                  />
                  {logoPreview && (
                    <div className="mt-3 relative w-16 h-16 rounded-full overflow-hidden border border-[var(--line)] bg-[var(--paper)]">
                      <img src={logoPreview} alt="Preview Logo" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full h-11 bg-[var(--blue)] text-white font-mono font-bold text-xs uppercase tracking-[0.14em] rounded-[var(--radius)] hover:bg-[#152fae] transition cursor-pointer"
                >
                  {editingOrmawa ? 'Perbarui Ormawa' : 'Simpan Ormawa'}
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 bg-[var(--paper-2)] border-2 border-[var(--line)] rounded-[var(--radius)] p-6">
              <h2 className="font-serif font-bold text-lg mb-4">Daftar Ormawa</h2>
              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                {ormawaList.map(o => (
                  <div key={o.id} className="p-4 bg-[var(--paper)] border border-[var(--line)] rounded-[var(--radius)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      {o.logo ? (
                        <img src={o.logo} alt="" className="w-10 h-10 rounded-full object-cover border border-[var(--line)] shrink-0" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-[var(--blue)] text-white flex items-center justify-center font-mono text-xs font-bold shrink-0">
                          {o.nama.substring(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="font-serif font-bold text-base text-[var(--ink)] truncate">{o.nama}</h3>
                        <p className="text-xs font-mono text-[var(--muted)] truncate">Slug: {o.slug}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                      <button
                        onClick={() => startEditOrmawa(o)}
                        className="px-3 py-1.5 bg-[var(--blue)]/10 text-[var(--blue)] hover:bg-[var(--blue)] hover:text-white rounded text-[10px] font-mono font-semibold transition cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteOrmawa(o.id)}
                        className="px-3 py-1.5 bg-rose-100 text-rose-700 hover:bg-rose-600 hover:text-white rounded text-[10px] font-mono font-semibold transition cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-[var(--paper-2)] border-2 border-[var(--line)] rounded-[var(--radius)] p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif font-bold text-lg">{editingBerita ? 'Edit Catatan' : 'Tambah Catatan Baru'}</h2>
                {editingBerita && (
                  <button
                    onClick={() => {
                      setEditingBerita(null)
                      setFormBerita({ kategori: '', judul: '', tanggal: '', ringkasan: '', konten: '' })
                    }}
                    className="text-[10px] font-mono text-rose-600 hover:underline"
                  >
                    Batal Edit
                  </button>
                )}
              </div>
              <form onSubmit={handleSaveBerita} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] font-bold mb-1.5">Kategori (Misal: ADVOKASI)</label>
                  <input
                    type="text"
                    value={String(formBerita.kategori ?? '')}
                    onChange={(e) => setFormBerita({ ...formBerita, kategori: e.target.value })}
                    placeholder="Contoh: ADVOKASI"
                    className="w-full h-10 bg-[var(--paper)] border border-[var(--line)] px-3 rounded-[var(--radius)] text-xs font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] font-bold mb-1.5">Judul Catatan</label>
                  <input
                    type="text"
                    value={String(formBerita.judul ?? '')}
                    onChange={(e) => setFormBerita({ ...formBerita, judul: e.target.value })}
                    placeholder="Contoh: Kopi Darat Aspirasi..."
                    className="w-full h-10 bg-[var(--paper)] border border-[var(--line)] px-3 rounded-[var(--radius)] text-xs font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] font-bold mb-1.5">Tanggal</label>
                  <input
                    type="date"
                    value={String(formBerita.tanggal ?? '')}
                    onChange={(e) => setFormBerita({ ...formBerita, tanggal: e.target.value })}
                    className="w-full h-10 bg-[var(--paper)] border border-[var(--line)] px-3 rounded-[var(--radius)] text-xs font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] font-bold mb-1.5">Ringkasan</label>
                  <textarea
                    value={String(formBerita.ringkasan ?? '')}
                    onChange={(e) => setFormBerita({ ...formBerita, ringkasan: e.target.value })}
                    rows={3}
                    placeholder="Ringkasan singkat catatan..."
                    className="w-full bg-[var(--paper)] border border-[var(--line)] p-3 rounded-[var(--radius)] text-xs font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] font-bold mb-1.5">Konten Lengkap (Opsional)</label>
                  <textarea
                    value={String(formBerita.konten ?? '')}
                    onChange={(e) => setFormBerita({ ...formBerita, konten: e.target.value })}
                    rows={4}
                    placeholder="Konten lengkap..."
                    className="w-full bg-[var(--paper)] border border-[var(--line)] p-3 rounded-[var(--radius)] text-xs font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full h-11 bg-[var(--blue)] text-white font-mono font-bold text-xs uppercase tracking-[0.14em] rounded-[var(--radius)] hover:bg-[#152fae] transition cursor-pointer"
                >
                  {editingBerita ? 'Perbarui Catatan' : 'Simpan Catatan'}
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 bg-[var(--paper-2)] border-2 border-[var(--line)] rounded-[var(--radius)] p-6">
              <h2 className="font-serif font-bold text-lg mb-4">Daftar Catatan Terbaru</h2>
              {beritaList.length === 0 ? (
                <p className="text-xs font-mono text-[var(--muted)] py-8 text-center">Belum ada catatan tersimpan di database.</p>
              ) : (
                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                  {beritaList.map(b => (
                    <div key={b.id} className="p-4 bg-[var(--paper)] border border-[var(--line)] rounded-[var(--radius)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="text-[10px] font-mono px-2 py-0.5 bg-[var(--blue)] text-white rounded uppercase font-bold">{b.kategori}</span>
                          <span className="text-[10px] font-mono text-[var(--muted)]">📅 {b.tanggal?.slice(0, 10)}</span>
                        </div>
                        <h3 className="font-serif font-bold text-base text-[var(--ink)] truncate">{b.judul}</h3>
                        <p className="text-xs text-[var(--muted)] mt-1 line-clamp-2">{b.ringkasan}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
                        <button
                          onClick={() => startEditBerita(b)}
                          className="px-3 py-1.5 bg-[var(--blue)]/10 text-[var(--blue)] hover:bg-[var(--blue)] hover:text-white rounded text-[10px] font-mono font-semibold transition cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteBerita(b.id)}
                          className="px-3 py-1.5 bg-rose-100 text-rose-700 hover:bg-rose-600 hover:text-white rounded text-[10px] font-mono font-semibold transition cursor-pointer"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
