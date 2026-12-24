import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { VisiMisi } from "@/components/VisiMisi"
import KalenderKegiatan from "@/components/KalenderKegiatan"
import { Pengurus } from "@/components/Pengurus"
import { ProgramKerja } from "@/components/ProgramKerja"
import { Departemen } from "@/components/Departemen"
import { Berita } from "@/components/Berita"
import { KritikSaran } from "@/components/KritikSaran"
import { KontakFooter } from "@/components/KontakFooter"
import { FadeIn } from "@/components/SmoothScroll"

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <FadeIn>
          <VisiMisi />
        </FadeIn>
        <FadeIn>
          <KalenderKegiatan />
        </FadeIn>
        <FadeIn>
          <Pengurus />
        </FadeIn>
        <FadeIn>
          <ProgramKerja />
        </FadeIn>
        <FadeIn>
          <Departemen />
        </FadeIn>
        <FadeIn>
          <Berita />
        </FadeIn>
        <FadeIn>
          <KritikSaran />
        </FadeIn>
      </main>
      <KontakFooter />
    </>
  )
}
