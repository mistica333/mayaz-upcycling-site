import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[1280px] flex-col justify-center px-6 py-20 text-black">
      <p className="font-[family-name:var(--font-montserrat)] text-xs uppercase tracking-[0.2em] text-neutral-600">
        Erro 404 / Arquivo
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-bodoni)] text-5xl font-semibold uppercase tracking-tight">
        Peça não encontrada
      </h1>
      <p className="mt-4 max-w-md font-[family-name:var(--font-montserrat)] text-sm leading-relaxed text-neutral-700">
        O endereço acessado não existe ou a peça já saiu do catálogo atual.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/catalogo"
          className="border border-black bg-black px-5 py-2.5 font-[family-name:var(--font-montserrat)] text-xs uppercase tracking-[0.15em] text-white"
        >
          Ir para o catálogo
        </Link>
        <Link
          href="/"
          className="border border-black bg-white px-5 py-2.5 font-[family-name:var(--font-montserrat)] text-xs uppercase tracking-[0.15em] text-black hover:bg-black hover:text-white"
        >
          Voltar ao início
        </Link>
      </div>
    </section>
  );
}