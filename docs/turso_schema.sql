-- Salin dan jalankan query SQL ini langsung di Turso Dashboard / CLI Shell Anda

CREATE TABLE IF NOT EXISTS users (
	id text PRIMARY KEY NOT NULL,
	email text NOT NULL UNIQUE,
	password_hash text NOT NULL,
	role text DEFAULT 'admin' NOT NULL,
	created_at text NOT NULL
);

CREATE TABLE IF NOT EXISTS ormawa (
	id text PRIMARY KEY NOT NULL,
	nama text NOT NULL,
	slug text NOT NULL UNIQUE,
	logo text,
	created_at text NOT NULL
);

CREATE TABLE IF NOT EXISTS kegiatan_ormawa (
	id text PRIMARY KEY NOT NULL,
	ormawa_id text NOT NULL,
	judul text NOT NULL,
	jenis text NOT NULL,
	periode text DEFAULT '26/27' NOT NULL,
	tanggal_mulai text NOT NULL,
	tanggal_selesai text,
	deskripsi text,
	lokasi text,
	status text DEFAULT 'rencana' NOT NULL,
	created_at text NOT NULL,
	CONSTRAINT fk_kegiatan_ormawa_ormawa_id FOREIGN KEY (ormawa_id) REFERENCES ormawa(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_kegiatan_ormawa_id ON kegiatan_ormawa (ormawa_id);
