export const VITE_API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

const CORES_CAPA = ["tan", "amarelo", "azul", "pessego", "azulAco", "rosa", "verde", "areia"];

export async function apiFetch(path, options = {}) {
    const baseURL = `${VITE_API_URL.replace(/\/+$/, "")}/`;
    const endpoint = new URL(path.replace(/^\/+/, ""), baseURL);

    const token = localStorage.getItem("token");
    const headers = new Headers(options.headers || {});
    if (token && !headers.has("Authorization")) {
        headers.set("Authorization", `Bearer ${token}`);
    }

    const response = await fetch(endpoint, { ...options, headers });

    if (!response.ok) {
        throw new Error(`Erro na API (${response.status}): ${response.statusText}`);
    }

    return response;
}

export async function buscarLivros({ page = 0, size = 24 } = {}) {
    const response = await apiFetch(`/livros?page=${page}&size=${size}`);
    const dados = await response.json();
    const lista = Array.isArray(dados) ? dados : (dados.content ?? []);

    const livros = lista.map((livro, index) => ({
        id: livro.id,
        titulo: livro.titulo ?? "",
        autor: livro.autor ?? "Autor não informado",
        categoria: livro.categoria || "Sem categoria",
        disponivel: typeof livro.disponivel === "boolean" ? livro.disponivel : true,
        corCapa: CORES_CAPA[index % CORES_CAPA.length],
        capa: livro.capa || null,
        ativo: true,
    }));

    return {
        livros,
        paginaAtual: dados.page?.number ?? page,
        totalPaginas: dados.page?.totalPages ?? 1,
        totalElementos: dados.page?.totalElements ?? livros.length,
    };
}

export async function buscarCategorias() {
    const response = await apiFetch("/categorias");
    const dados = await response.json();
    const lista = Array.isArray(dados) ? dados : (dados.content ?? []);
    return lista.map((cat) => (typeof cat === "string" ? cat : cat.nome)).filter(Boolean);
}