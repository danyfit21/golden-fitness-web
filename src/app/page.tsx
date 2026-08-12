import { ScrollSuave } from "@/components/Movimiento";
import { CursorFino } from "@/components/Interaccion";
import { Preloader } from "@/components/Preloader";
import { Nav } from "@/components/Nav";
import { BloqueForja } from "@/components/BloqueForja";
import { Clases } from "@/components/Clases";
import { Horarios } from "@/components/Horarios";
import { Planes } from "@/components/Planes";
import { Suplementos } from "@/components/Suplementos";
import { CasaAbierta, Comunidad, Testimonios, Ubicacion, Footer, CtasPersistentes } from "@/components/Cierre";

/**
 * Una sola pagina. El recorrido es la argumentacion:
 * quién somos → qué casi nadie sabe que tenemos → cuándo → cuánto →
 * qué más te vendemos → pruébalo gratis → dónde estamos.
 */
export default function Home() {
  return (
    <ScrollSuave>
      <Preloader />
      <CursorFino />
      <Nav />

      <main>
        <BloqueForja />
        <Clases />
        <Horarios />
        <Planes />
        <Suplementos />
        <CasaAbierta />
        <Comunidad />
        <Testimonios />
        <Ubicacion />
      </main>

      <Footer />
      <CtasPersistentes />
    </ScrollSuave>
  );
}
