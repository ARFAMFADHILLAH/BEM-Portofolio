import { createClient } from '@libsql/client'

const url = process.env.NEXT_PUBLIC_TURSO_DATABASE_URL || process.env.TURSO_DATABASE_URL || 'libsql://bem-arfamfadhillah.aws-ap-southeast-1.turso.io'
const authToken = process.env.NEXT_PUBLIC_TURSO_AUTH_TOKEN || process.env.TURSO_AUTH_TOKEN || 'eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJhb0kzaF80TUVmR2R6MVlBZElvVEJBIiwib3JnX2lkIjoxMDAwMjY2NzAyfQ.bJ0LuHDdTVUZ5lrg8j8bEluKx2w0tIj2SixQC7FW3RuM-rg9DGP59OPWvH2pg62CkqrqRCsZPgy86uaXhTKjAw'

export const turso = createClient({
  url,
  authToken,
})

// Mock Supabase compatible adapter using Turso libSQL
class TursoQueryBuilder {
  private tableName: string
  private selectedColumns: string = '*'
  private orderCol?: string
  private orderAsc: boolean = true

  constructor(tableName: string) {
    this.tableName = tableName
  }

  select(columns: string = '*') {
    this.selectedColumns = columns
    return this
  }

  order(column: string, opts?: { ascending?: boolean }) {
    this.orderCol = column
    this.orderAsc = opts?.ascending ?? true
    return this
  }

  async then(resolve: (res: { data: any[] | null; error: any }) => void, reject: (err: any) => void) {
    try {
      let query = `SELECT * FROM ${this.tableName}`
      
      if (this.tableName === 'kegiatan_ormawa' && this.selectedColumns.includes('ormawa:ormawa_id')) {
        query = `
          SELECT 
            kegiatan_ormawa.*,
            ormawa.id as ormawa_id_resolved,
            ormawa.nama as ormawa_nama,
            ormawa.slug as ormawa_slug,
            ormawa.logo as ormawa_logo
          FROM kegiatan_ormawa
          LEFT JOIN ormawa ON kegiatan_ormawa.ormawa_id = ormawa.id
        `
      }

      if (this.orderCol) {
        query += ` ORDER BY ${this.orderCol} ${this.orderAsc ? 'ASC' : 'DESC'}`
      }

      const result = await turso.execute(query)
      
      let rows = result.rows.map((row: any) => {
        const obj: any = { ...row }
        if (this.tableName === 'kegiatan_ormawa' && obj.ormawa_id_resolved) {
          obj.ormawa = {
            id: obj.ormawa_id_resolved,
            nama: obj.ormawa_nama,
            slug: obj.ormawa_slug,
            logo: obj.ormawa_logo,
          }
          delete obj.ormawa_id_resolved
          delete obj.ormawa_nama
          delete obj.ormawa_slug
          delete obj.ormawa_logo
        }
        return obj
      })

      resolve({ data: rows, error: null })
    } catch (err) {
      resolve({ data: null, error: err })
    }
  }
}

export const supabase = {
  from(tableName: string) {
    return new TursoQueryBuilder(tableName)
  }
}
