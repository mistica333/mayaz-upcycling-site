import Link from "next/link";
import { CATEGORIAS } from "@/lib/produtos";

function slugCategoria(categoria: string): string {
  return categoria
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function Cabecalho() {
  return (
    <header className="w-full border-b border-black bg-white text-black">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-4 md:px-8">
        <Link
          href="/"
          className="font-[family-name:var(--font-bodoni)] text-xl font-semibold tracking-[0.18em] uppercase md:text-2xl"
        >
          MAYAZ UPCYCLING
        </Link>

        <nav
          aria-label="Navegação principal"
          className="flex items-center gap-5 font-[family-name:var(--font-montserrat)] text-xs font-bold tracking-[0.12em] uppercase"
        >
          <Link href="/catalogo" className="hover:underline">
            Catálogo
          </Link>
          <Link href="/sobre" className="hidden hover:underline sm:inline">
            Sobre
          </Link>
          <Link href="/sacola" className="hover:underline">
            Sacola
          </Link>
        </nav>
      </div>

      <div className="border-t border-black/15 bg-white">
        <nav
          aria-label="Categorias"
          className="mx-auto flex max-w-[1280px] gap-6 overflow-x-auto px-4 py-2.5 font-[family-name:var(--font-montserrat)] text-[11px] font-bold tracking-[0.12em] uppercase md:px-8"
        >
          {CATEGORIAS.map((categoria) => (
            <Link
              key={categoria}
              href={`/catalogo?categoria=${slugCategoria(categoria)}`}
              className="shrink-0 whitespace-nowrap hover:underline"
            >
              {categoria}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}