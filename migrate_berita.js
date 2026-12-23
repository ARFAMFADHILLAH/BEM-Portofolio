const { createClient } = require('@libsql/client');

const client = createClient({
  url: process.env.NEXT_PUBLIC_TURSO_DATABASE_URL || 'libsql://bem-arfamfadhillah.aws-ap-southeast-1.turso.io',
  authToken: process.env.NEXT_PUBLIC_TURSO_AUTH_TOKEN || 'eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3OTc5ODcxOTEsImlkIjoiMDFhMjlkZjAtZTYwMS03ZTRlLWE2ZDMtOTVhZDA1YTlmM2U5Iiwia2lkIjoicFMwTk80Y1p3Sm5CYW02Ykl2QTlzNkh5VUx0TW0xQVlxY0M5TU5yTHktYyIsInJpZCI6Ijk0ZjhlYTQ5LWE4ZjEtNDgyZi1hZjEyLTI1MzkzMTkwMjM3YiJ9.HFsSxmWqGdzKnYP-L4di4P7F9zmvVMulHtmdFAwKBIy2Bgtlo4f581K9bLlMhokonwZGsafCD-y43aY5IiMyDA',
});

async function run() {
  await client.execute(`
    CREATE TABLE IF NOT EXISTS berita (
      id text PRIMARY KEY NOT NULL,
      kategori text NOT NULL,
      judul text NOT NULL,
      slug text NOT NULL UNIQUE,
      tanggal text NOT NULL,
      ringkasan text NOT NULL,
      konten text,
      created_at text NOT NULL
    )
  `);
  console.log("Tabel berita berhasil dibuat!");
}

run().catch(console.error);
