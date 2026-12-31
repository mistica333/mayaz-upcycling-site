import Link from "next/link";
import { CATEGORIAS } from "@/lib/produtos";

function slugCategoria(categoria: string): string {
  return categoria
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function Rodape() {
  return (
    <footer className="mt-16 w-full border-t border-black bg-white text-black">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-[family-name:var(--font-bodoni)] text-lg font-semibold tracking-[0.18em] uppercase">
            MAYAZ UPCYCLING
          </p>
          <p className="mt-3 font-[family-name:var(--font-montserrat)] text-xs leading-relaxed text-black/80">
            Moda autoral em upcycling. Peças únicas construídas a partir de
            têxteis reaproveitados, com estética preto e branco.
          </p>
        </div>

        <div>
          <p className="font-[family-name:var(--font-montserrat)] text-[11px] font-bold tracking-[0.14em] uppercase">
            Categorias
          </p>
          <ul className="mt-3 space-y-2 font-[family-name:var(--font-montserrat)] text-xs">
            {CATEGORIAS.map((categoria) => (
              <li key={categoria}>
                <Link
                  href={`/catalogo?categoria=${slugCategoria(categoria)}`}
                  className="hover:underline"
                >
                  {categoria}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-[family-name:var(--font-montserrat)] text-[11px] font-bold tracking-[0.14em] uppercase">
            Navegação
          </p>
          <ul className="mt-3 space-y-2 font-[family-name:var(--font-montserrat)] text-xs">
            <li>
              <Link href="/" className="hover:underline">
                Início
              </Link>
            </li>
            <li>
              <Link href="/catalogo" className="hover:underline">
                Catálogo completo
              </Link>
            </li>
            <li>
              <Link href="/sobre" className="hover:underline">
                Sobre o upcycling
              </Link>
            </li>
            <li>
              <Link href="/sacola" className="hover:underline">
                Sacola
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-black/15">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-4 py-4 font-[family-name:var(--font-montserrat)] text-[11px] text-black/70 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <span>© {new Date().getFullYear()} MAYAZ UPCYCLING</span>
          <span>Estética editorial P&amp;B — sem cantos arredondados</span>
        </div>
      </div>
    </footer>
  );
}