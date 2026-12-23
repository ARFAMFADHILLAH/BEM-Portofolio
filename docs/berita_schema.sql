-- Tambahkan tabel berita / catatan terbaru di Turso

CREATE TABLE IF NOT EXISTS berita (
	id text PRIMARY KEY NOT NULL,
	kategori text NOT NULL,
	judul text NOT NULL,
	slug text NOT NULL UNIQUE,
	tanggal text NOT NULL,
	ringkasan text NOT NULL,
	konten text,
	created_at text NOT NULL
);
