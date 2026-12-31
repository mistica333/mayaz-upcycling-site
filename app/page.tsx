import Link from "next/link";
import { CATEGORIAS, getProdutosPorCategoria } from "@/lib/produtos";

function slugCategoria(categoria: string): string {
  return categoria
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 md:px-8 md:py-14">
      <section className="border-b border-black pb-12">
        <p className="font-[family-name:var(--font-montserrat)] text-[11px] font-bold tracking-[0.16em] uppercase">
          Arquivo Editorial
        </p>
        <h1 className="mt-3 max-w-2xl font-[family-name:var(--font-bodoni)] text-4xl font-semibold tracking-[0.06em] uppercase md:text-6xl">
          Peças únicas em upcycling
        </h1>
        <p className="mt-4 max-w-xl font-[family-name:var(--font-montserrat)] text-sm leading-relaxed text-black/80">
          Construção autoral a partir de têxteis reaproveitados. Edições
          limitadas, sem cantos arredondados e sem ruído visual.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            href="/catalogo"
            className="border border-black bg-black px-6 py-3 font-[family-name:var(--font-montserrat)] text-xs font-bold tracking-[0.14em] text-white uppercase hover:bg-white hover:text-black"
          >
            Ver catálogo
          </Link>
          <Link
            href="/sobre"
            className="border border-black bg-white px-6 py-3 font-[family-name:var(--font-montserrat)] text-xs font-bold tracking-[0.14em] text-black uppercase hover:bg-black hover:text-white"
          >
            Sobre a marca
          </Link>
        </div>
      </section>

      <div className="mt-12 space-y-14">
        {CATEGORIAS.map((categoria) => {
          const pecas = getProdutosPorCategoria(categoria, 4);

          return (
            <section key={categoria} className="space-y-5">
              <div className="flex items-baseline justify-between border-b border-black/20 pb-2">
                <h2 className="font-[family-name:var(--font-bodoni)] text-2xl font-semibold tracking-[0.08em] uppercase">
                  {categoria}
                </h2>
                <Link
                  href={`/catalogo?categoria=${slugCategoria(categoria)}`}
                  className="font-[family-name:var(--font-montserrat)] text-[11px] font-bold tracking-[0.14em] uppercase hover:underline"
                >
                  Ver tudo
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
                {pecas.map((peca) => (
                  <Link
                    key={peca.id}
                    href={`/produto/${peca.slug}`}
                    className="group block"
                  >
                    <div className="aspect-[3/4] w-full border border-black/15 bg-[#E6E3DE]" />
                    <div className="mt-2.5 flex items-baseline justify-between gap-2">
                      <p className="font-[family-name:var(--font-montserrat)] text-xs font-bold tracking-[0.04em] group-hover:underline">
                        {peca.nome}
                      </p>
                      <span className="shrink-0 font-[family-name:var(--font-montserrat)] text-[11px] text-black/70">
                        {peca.preco > 0
                          ? peca.preco.toLocaleString("pt-BR", {
                              style: "currency",
                              currency: "BRL",
                            })
                          : "A definir"}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}