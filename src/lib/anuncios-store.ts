// Local storage layer for prestador anúncios (MVP, no backend yet).
export type Anuncio = {
  id: string;
  titulo: string;
  categoria: string;
  subcategoria: string;
  descricao: string;
  preco: string;
  unidade: "hora" | "servico" | "diaria";
  cidade: string;
  raio: string;
  diasAtendidos: string[]; // e.g. ["seg", "ter"]
  horarioInicio: string;
  horarioFim: string;
  fotos: string[]; // dataURLs
  ativo: boolean;
  criadoEm: number;
};

const KEY = "casalar:anuncios";

export const CATEGORIAS_TREE = {
  Limpeza: ["Diarista", "Faxina pesada", "Pós-obra", "Vidros e fachadas", "Estofados e tapetes"],
  Elétrica: ["Eletricista residencial", "Instalação de chuveiro", "Ar-condicionado", "Câmeras e alarmes", "Automação"],
  Encanamento: ["Encanador", "Desentupidora", "Caça-vazamentos", "Instalação de aquecedor"],
  Jardinagem: ["Jardineiro", "Paisagismo", "Poda de árvores", "Controle de pragas"],
  Reformas: ["Pedreiro", "Pintor", "Marceneiro", "Vidraceiro", "Gesseiro", "Serralheiro", "Azulejista"],
  Mudanças: ["Carreto", "Mudança residencial", "Frete pequeno", "Montagem de móveis"],
  Aulas: ["Reforço escolar", "Idiomas", "Música", "Informática"],
  Cuidadores: ["Cuidador de idosos", "Babá", "Pet sitter", "Acompanhante hospitalar"],
} as const satisfies Record<string, readonly string[]>;

export type Categoria = keyof typeof CATEGORIAS_TREE;

export const CATEGORIAS = Object.keys(CATEGORIAS_TREE) as Categoria[];

export function getSubcategorias(cat: string): readonly string[] {
  return (CATEGORIAS_TREE as Record<string, readonly string[]>)[cat] ?? [];
}

export const DIAS = [
  { id: "seg", label: "Seg" },
  { id: "ter", label: "Ter" },
  { id: "qua", label: "Qua" },
  { id: "qui", label: "Qui" },
  { id: "sex", label: "Sex" },
  { id: "sab", label: "Sáb" },
  { id: "dom", label: "Dom" },
] as const;

export function loadAnuncios(): Anuncio[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Anuncio[];
  } catch {
    return [];
  }
}

export function saveAnuncios(items: Anuncio[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(items));
}

export function upsertAnuncio(a: Anuncio) {
  const items = loadAnuncios();
  const idx = items.findIndex((i) => i.id === a.id);
  if (idx >= 0) items[idx] = a;
  else items.unshift(a);
  saveAnuncios(items);
}

export function removeAnuncio(id: string) {
  saveAnuncios(loadAnuncios().filter((i) => i.id !== id));
}

export function emptyAnuncio(): Anuncio {
  return {
    id: crypto.randomUUID(),
    titulo: "",
    categoria: "",
    subcategoria: "",
    descricao: "",
    preco: "",
    unidade: "hora",
    cidade: "",
    raio: "10",
    diasAtendidos: ["seg", "ter", "qua", "qui", "sex"],
    horarioInicio: "08:00",
    horarioFim: "18:00",
    fotos: [],
    ativo: true,
    criadoEm: Date.now(),
  };
}
