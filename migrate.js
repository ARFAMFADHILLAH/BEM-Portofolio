const { createClient } = require("@libsql/client");

const client = createClient({
  url: "libsql://bem-arfamfadhillah.aws-ap-southeast-1.turso.io",
  authToken: "eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJhb0kzaF80TUVmR2R6MVlBZElvVEJBIiwib3JnX2lkIjoxMDAwMjY2NzAyfQ.bJ0LuHDdTVUZ5lrg8j8bEluKx2w0tIj2SixQC7FW3RuM-rg9DGP59OPWvH2pg62CkqrqRCsZPgy86uaXhTKjAw"
});

async function main() {
  const statements = [
    `CREATE TABLE IF NOT EXISTS users (
      id text PRIMARY KEY NOT NULL,
      email text NOT NULL UNIQUE,
      password_hash text NOT NULL,
      role text DEFAULT 'admin' NOT NULL,
      created_at text NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS ormawa (
      id text PRIMARY KEY NOT NULL,
      nama text NOT NULL,
      slug text NOT NULL UNIQUE,
      logo text,
      created_at text NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS kegiatan_ormawa (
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
      created_at text NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS idx_kegiatan_ormawa_id ON kegiatan_ormawa (ormawa_id)`
  ];

  for (const sql of statements) {
    try {
      await client.execute(sql);
      console.log("Executed successfully:", sql.slice(0, 30) + "...");
    } catch (e) {
      console.error("Error executing:", e.message);
    }
  }
}

main();
