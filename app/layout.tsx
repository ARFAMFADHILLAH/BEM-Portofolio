import type { Metadata } from "next"
import localFont from "next/font/local"
import { SmoothScrollProvider } from "@/components/SmoothScroll"
import { Toaster } from "sonner"
import "./globals.css"

const fraunces = localFont({
  variable: "--font-fraunces",
  display: "swap",
  src: [
    {
      path: "./fonts/Fraunces-Variable.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
})

const archivo = localFont({
  variable: "--font-archivo",
  display: "swap",
  src: [
    {
      path: "./fonts/Archivo-Variable.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
})

const plexMono = localFont({
  variable: "--font-plex-mono",
  display: "swap",
  src: [
    { path: "./fonts/IBMPlexMono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/IBMPlexMono-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/IBMPlexMono-600.woff2", weight: "600", style: "normal" },
  ],
})

export const metadata: Metadata = {
  title: "BEM Universitas Nusantara",
  description:
    "Company profile Badan Eksekutif Mahasiswa Universitas Nusantara — suara mahasiswa, gerakan Nusantara. Visi misi, pengurus, program kerja, departemen, dan kegiatan.",
  keywords: [
    "BEM",
    "Universitas Nusantara",
    "UNARA",
    "Badan Eksekutif Mahasiswa",
    "organisasi mahasiswa",
  ],
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${archivo.variable} ${plexMono.variable}`}
    >
      <body>
        <SmoothScrollProvider>
          {children}
          <Toaster position="top-right" richColors theme="light" />
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
