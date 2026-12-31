import Link from "next/link";
import { notFound } from "next/navigation";
import { getProdutoPorSlug, PRODUTOS } from "@/lib/produtos";

type ProdutoPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PRODUTOS.map((produto) => ({ slug: produto.slug }));
}

function formatarPreco(preco: number): string {
  if (preco <= 0) return "Sob consulta";
  return preco.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export default async function ProdutoPage({ params }: ProdutoPageProps) {
  const { slug } = await params;
  const produto = getProdutoPorSlug(slug);

  if (!produto) {
    notFound();
  }

  const imagemPrincipal = produto.imagens[0];

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-14 text-black">
      <div className="mb-8">
        <Link
          href={`/catalogo?categoria=${encodeURIComponent(
            produto.categoria
              .toLowerCase()
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")
          )}`}
          className="font-[family-name:var(--font-montserrat)] text-xs uppercase tracking-[0.2em] underline underline-offset-4"
        >
          ← Voltar para {produto.categoria}
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="aspect-[3/4] w-full overflow-hidden border border-black bg-[#E6E3DE]">
          {imagemPrincipal ? (
            <img
              src={imagemPrincipal}
              alt={produto.nome}
              className="h-full w-full object-cover grayscale"
            />
          ) : (
            <div className="flex h-full w-full items-end p-5">
              <span className="font-[family-name:var(--font-montserrat)] text-[11px] uppercase tracking-[0.2em] text-black/70">
                {produto.pecaUnica ? "Peça única" : "Arquivo"}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between border border-black p-8">
          <div>
            <p className="font-[family-name:var(--font-montserrat)] text-xs uppercase tracking-[0.2em] text-neutral-600">
              {produto.categoria}
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-bodoni)] text-3xl font-semibold">
              {produto.nome}
            </h1>
            <p className="mt-4 font-[family-name:var(--font-montserrat)] text-lg font-bold">
              {formatarPreco(produto.preco)}
            </p>

            <div className="mt-8 border-t border-black pt-6">
              <p className="font-[family-name:var(--font-montserrat)] text-xs uppercase tracking-[0.15em]">
                Tamanhos disponíveis
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {produto.tamanhos.map((tamanho) => (
                  <span
                    key={tamanho}
                    className="border border-black px-3 py-1 font-[family-name:var(--font-montserrat)] text-xs"
                  >
                    {tamanho}
                  </span>
                ))}
              </div>
            </div>

            <dl className="mt-8 space-y-3 border-t border-black pt-6 font-[family-name:var(--font-montserrat)] text-sm">
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-neutral-600">
                  Medidas
                </dt>
                <dd>{produto.medidas}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-neutral-600">
                  Composição
                </dt>
                <dd>{produto.composicao}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-neutral-600">
                  Origem
                </dt>
                <dd>{produto.origem}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-10 border-t border-black pt-6">
            <p className="font-[family-name:var(--font-montserrat)] text-xs uppercase tracking-[0.15em] text-neutral-600">
              Estoque: {produto.estoque} {produto.estoque === 1 ? "unidade" : "unidades"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}