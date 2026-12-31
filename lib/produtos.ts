export type CategoriaProduto =
  | "Calças"
  | "Saias"
  | "Jhorts"
  | "Tops"
  | "Conjuntos"
  | "Blusas"
  | "Casacos";

export type TamanhoProduto = "PP" | "P" | "M" | "G" | "GG";

export interface Produto {
  id: string;
  slug: string;
  nome: string;
  categoria: CategoriaProduto;
  preco: number; // 0 indica a definir / sem preço fictício
  pecaUnica: boolean;
  estoque: number;
  tamanhos: TamanhoProduto[];
  imagens: string[]; // caminhos em /public/produtos/... (vazio = bloco cinza #E6E3DE)
  medidas: string;
  composicao: string;
  origem: string;
}

export const CATEGORIAS: CategoriaProduto[] = [
  "Calças",
  "Saias",
  "Jhorts",
  "Tops",
  "Conjuntos",
  "Blusas",
  "Casacos",
];

function criarPlaceholderCategoria(categoria: CategoriaProduto): Produto[] {
  const prefixo = categoria
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return [1, 2, 3, 4].map((indice) => ({
    id: `${prefixo}-${indice}`,
    slug: `${prefixo}-${indice}`,
    nome: `${categoria} — Peça ${indice}`,
    categoria,
    preco: 0,
    pecaUnica: true,
    estoque: 1,
    tamanhos: ["P", "M", "G"],
    imagens: [],
    medidas: "A definir",
    composicao: "Têxteis reaproveitados (a definir)",
    origem: "Upcycling autoral MAYAZ",
  }));
}

export const PRODUTOS: Produto[] = CATEGORIAS.flatMap(criarPlaceholderCategoria);

export function getProdutosPorCategoria(
  categoria: CategoriaProduto,
  limite?: number
): Produto[] {
  const lista = PRODUTOS.filter((item) => item.categoria === categoria);
  return typeof limite === "number" ? lista.slice(0, limite) : lista;
}

export function getProdutoPorSlug(slug: string): Produto | undefined {
  return PRODUTOS.find((item) => item.slug === slug);
}