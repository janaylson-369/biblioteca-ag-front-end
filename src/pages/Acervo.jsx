import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router"
import AcervoFiltros from "../components/Acervo/AcervoFiltros"
import ResultadoAcervo from "../components/Acervo/ResultadoAcervo"
import { buscarCategorias, buscarLivros } from "../services/api"
import styles from "./Acervo.module.css"

const normalizar = (texto) =>
    texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()

export default function Acervo() {
    const [livros, setLivros] = useState([])
    const [categoriasApi, setCategoriasApi] = useState([])
    const [paginaAtual, setPaginaAtual] = useState(0)
    const [totalPaginas, setTotalPaginas] = useState(1)
    const [totalElementos, setTotalElementos] = useState(0)
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState("")
    const [searchParams, setSearchParams] = useSearchParams()

    const busca = searchParams.get("q") ?? ""
    const categoriaAtiva = searchParams.get("categoria") ?? ""
    const apenasDisponiveis = ["1", "true", "sim"].includes(
        (searchParams.get("disponiveis") ?? "").toLowerCase()
    )

    useEffect(() => {
        buscarCategorias()
            .then(setCategoriasApi)
            .catch(() => {})
    }, [])

    useEffect(() => {
        let ativo = true
        async function carregar() {
            try {
                setCarregando(true)
                setErro("")
                const dados = await buscarLivros({ page: paginaAtual, size: 24 })
                if (ativo) {
                    setLivros(dados.livros)
                    setTotalPaginas(dados.totalPaginas)
                    setTotalElementos(dados.totalElementos)
                }
            } catch (e) {
                if (ativo) setErro("Não foi possível carregar o acervo no momento.")
                console.error(e)
            } finally {
                if (ativo) setCarregando(false)
            }
        }
        carregar()
        return () => { ativo = false }
    }, [paginaAtual])

    const obrasAtivas = useMemo(() => livros.filter((livro) => livro.ativo !== false), [livros])

    const categorias = useMemo(() => {
        const base = categoriasApi.length > 0
            ? categoriasApi
            : obrasAtivas.map((livro) => livro.categoria)
        return [...new Set(base)].sort((a, b) => a.localeCompare(b, "pt-BR"))
    }, [categoriasApi, obrasAtivas])

    const obrasEncontradas = useMemo(() => {
        const termo = normalizar(busca.trim())
        const categoriaBusca = normalizar(categoriaAtiva.trim())

        return obrasAtivas.filter((obra) => {
            const correspondeBusca = !termo || normalizar(
                `${obra.titulo} ${obra.autor} ${obra.categoria}`
            ).includes(termo)
            const correspondeCategoria = !categoriaBusca || normalizar(obra.categoria).includes(categoriaBusca)
            const correspondeDisponibilidade = !apenasDisponiveis || obra.disponivel

            return correspondeBusca && correspondeCategoria && correspondeDisponibilidade
        })
    }, [obrasAtivas, busca, categoriaAtiva, apenasDisponiveis])

    function atualizarParametro(chave, valor) {
        const novosParametros = new URLSearchParams(searchParams)
        if (valor) novosParametros.set(chave, valor)
        else novosParametros.delete(chave)
        setSearchParams(novosParametros, { replace: true })
    }

    return (
        <main className={styles.pagina}>
            <section className={styles.introducao}>
                <div className={styles.conteudoIntroducao}>
                    <p className={styles.sobretitulo}>Conhecimento ao alcance de todos</p>
                    <h1>Acervo Online</h1>
                    <p>Explore as obras da Biblioteca Municipal de Alagoa Grande e encontre sua próxima leitura.</p>
                </div>
            </section>

            <div className={styles.filtrosContainer}>
                <AcervoFiltros
                    busca={busca}
                    categorias={categorias}
                    categoriaAtiva={categoriaAtiva}
                    apenasDisponiveis={apenasDisponiveis}
                    onBuscaChange={(valor) => atualizarParametro("q", valor)}
                    onCategoriaChange={(valor) => atualizarParametro("categoria", valor)}
                    onDisponibilidadeChange={(valor) => atualizarParametro("disponiveis", valor ? "1" : "")}
                />
            </div>

            {carregando ? (
                <p style={{ textAlign: "center", padding: "2rem" }}>Carregando obras do acervo...</p>
            ) : erro ? (
                <p style={{ textAlign: "center", padding: "2rem", color: "#b91c1c" }}>{erro}</p>
            ) : (
                <>
                    <ResultadoAcervo
                        obras={obrasEncontradas}
                        totalCatalogo={totalElementos || obrasAtivas.length}
                        busca={busca}
                        categoriaAtiva={categoriaAtiva}
                        apenasDisponiveis={apenasDisponiveis}
                    />

                    {totalPaginas > 1 && (
                        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "1rem", padding: "2rem 1rem" }}>
                            <button
                                type="button"
                                disabled={paginaAtual === 0}
                                onClick={() => {
                                    setPaginaAtual((p) => Math.max(0, p - 1))
                                    window.scrollTo({ top: 0, behavior: "smooth" })
                                }}
                                style={{ padding: "0.5rem 1rem", cursor: paginaAtual === 0 ? "not-allowed" : "pointer" }}
                            >
                                Anterior
                            </button>
                            <span>
                                Página {paginaAtual + 1} de {totalPaginas}
                            </span>
                            <button
                                type="button"
                                disabled={paginaAtual + 1 >= totalPaginas}
                                onClick={() => {
                                    setPaginaAtual((p) => p + 1)
                                    window.scrollTo({ top: 0, behavior: "smooth" })
                                }}
                                style={{ padding: "0.5rem 1rem", cursor: paginaAtual + 1 >= totalPaginas ? "not-allowed" : "pointer" }}
                            >
                                Próxima
                            </button>
                        </div>
                    )}
                </>
            )}
        </main>
    )
}