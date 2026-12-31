import Link from "next/link";
import { CATEGORIAS, PRODUTOS, type Produto } from "@/lib/produtos";

type CatalogoPageProps = {
  searchParams: Promise<{ categoria?: string }>;
};

function normalizarSlug(valor: string): string {
  return valor
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function formatarPreco(preco: number): string {
  if (preco <= 0) return "Sob consulta";
  return preco.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export default async function CatalogoPage({ searchParams }: CatalogoPageProps) {
  const params = await searchParams;
  const categoriaAtiva = params.categoria ? normalizarSlug(params.categoria) : "";

  const produtosFiltrados: Produto[] = categoriaAtiva
    ? PRODUTOS.filter((item) => normalizarSlug(item.categoria) === categoriaAtiva)
    : PRODUTOS;

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-14 text-black">
      <div className="mb-10 border-b border-black pb-6">
        <p className="font-[family-name:var(--font-montserrat)] text-xs uppercase tracking-[0.2em]">
          Arquivo / Coleção
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-bodoni)] text-4xl font-semibold uppercase tracking-tight">
          Catálogo
        </h1>
      </div>

      {/* Filtros por categoria */}
      <div className="mb-10 flex flex-wrap gap-3">
        <Link
          href="/catalogo"
          className={`border border-black px-4 py-2 font-[family-name:var(--font-montserrat)] text-xs uppercase tracking-[0.15em] ${
            !categoriaAtiva
              ? "bg-black text-white"
              : "bg-white text-black hover:bg-black hover:text-white"
          }`}
        >
          Todas
        </Link>

        {CATEGORIAS.map((categoria) => {
          const slug = normalizarSlug(categoria);
          const ativa = categoriaAtiva === slug;

          return (
            <Link
              key={categoria}
              href={`/catalogo?categoria=${encodeURIComponent(slug)}`}
              className={`border border-black px-4 py-2 font-[family-name:var(--font-montserrat)] text-xs uppercase tracking-[0.15em] ${
                ativa
                  ? "bg-black text-white"
                  : "bg-white text-black hover:bg-black hover:text-white"
              }`}
            >
              {categoria}
            </Link>
          );
        })}
      </div>

      {/* Grade de peças */}
      {produtosFiltrados.length === 0 ? (
        <p className="border border-black p-8 font-[family-name:var(--font-montserrat)] text-sm">
          Nenhuma peça encontrada nesta categoria.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {produtosFiltrados.map((produto) => {
            const imagemCapa = produto.imagens[0];

            return (
              <Link
                key={produto.slug}
                href={`/produto/${produto.slug}`}
                className="group block border border-black bg-white"
              >
                <div className="aspect-[3/4] w-full overflow-hidden border-b border-black bg-[#E6E3DE]">
                  {imagemCapa ? (
                    <img
                      src={imagemCapa}
                      alt={produto.nome}
                      className="h-full w-full object-cover grayscale transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-end p-4">
                      <span className="font-[family-name:var(--font-montserrat)] text-[10px] uppercase tracking-[0.2em] text-black/70">
                        {produto.pecaUnica ? "Peça única" : "Arquivo"}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <p className="font-[family-name:var(--font-montserrat)] text-[11px] uppercase tracking-[0.15em] text-neutral-600">
                    {produto.categoria}
                  </p>
                  <h2 className="mt-1 font-[family-name:var(--font-bodoni)] text-xl font-semibold">
                    {produto.nome}
                  </h2>
                  <p className="mt-2 font-[family-name:var(--font-montserrat)] text-sm font-bold">
                    {formatarPreco(produto.preco)}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}