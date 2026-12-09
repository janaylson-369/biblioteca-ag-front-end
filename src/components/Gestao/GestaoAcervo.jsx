import { useState } from "react"
import { AvisoIntegracao, FormularioModal, ListaVazia } from "./ComponentesGestao"
import styles from "./GestaoAcervo.module.css"

const secoes = [
    { id: "obras", nome: "Obras" },
    { id: "exemplares", nome: "Exemplares" },
    { id: "referencias", nome: "Autores, editoras e categorias" },
]

const camposObra = [
    { nome: "titulo", label: "Título", obrigatorio: true },
    { nome: "isbn", label: "ISBN" },
    { nome: "categoria", label: "Categoria" },
    { nome: "editora", label: "Editora" },
    { nome: "ano", label: "Ano", tipo: "number", min: 0 },
    { nome: "autores", label: "Autores (um ou mais, separados por vírgula)" },
    { nome: "sinopse", label: "Sinopse", tipo: "textarea" },
    { nome: "capaUrl", label: "URL da capa", tipo: "url" },
    { nome: "capaArquivo", label: "Enviar capa", tipo: "file" },
    { nome: "situacao", label: "Situação", tipo: "select", opcoes: ["Ativa", "Inativa"] },
]

export default function GestaoAcervo() {
    const [secao, setSecao] = useState("obras")
    const [modal, setModal] = useState(null)
    const [filtroObra, setFiltroObra] = useState("")

    return (
        <section>
            <header className={styles.cabecalho}>
                <div>
                    <h2>Gestão de Acervo</h2>
                    <p>Obras, exemplares e cadastros de referência.</p>
                </div>
                {secao !== "exemplares" && (
                    <>
                        <button className={styles.acao} type="button" onClick={() => setModal(secao)}>
                            Adicionar {secao === "obras" ? "obra" : "cadastro"}
                        </button>
                        {secao === "obras" && (
                            <button className={styles.acaoSecundaria} type="button" onClick={() => setModal("editar-obra")}>
                                Prévia de edição
                            </button>
                        )}
                    </>
                )}
                {secao === "exemplares" && (
                    <button className={styles.acao} type="button" onClick={() => setModal("exemplar")}>
                        Cadastrar exemplar
                    </button>
                )}
            </header>

            <AvisoIntegracao />
            <div className={styles.abas} role="tablist" aria-label="Seções da gestão de acervo">
                {secoes.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={secao === item.id}
                        className={secao === item.id ? styles.abaAtiva : styles.aba}
                        onClick={() => setSecao(item.id)}
                    >
                        {item.nome}
                    </button>
                ))}
            </div>

            {secao === "obras" && (
                <ListaVazia titulo="Obras cadastradas" colunas={["Título", "Autores", "ISBN", "Situação", "Ações"]} />
            )}

            {secao === "exemplares" && (
                <>
                    <label className={styles.filtro}>
                        <span>Filtrar exemplares pela obra</span>
                        <select value={filtroObra} onChange={(event) => setFiltroObra(event.target.value)}>
                            <option value="">Todas as obras</option>
                        </select>
                    </label>
                    <ListaVazia titulo="Exemplares cadastrados" colunas={["Código", "Obra", "Localização", "Status", "Ações"]} />
                </>
            )}

            {secao === "referencias" && (
                <div className={styles.referencias}>
                    {["Autores", "Editoras", "Categorias"].map((nome) => (
                        <article key={nome} className={styles.referencia}>
                            <div>
                                <h3>{nome}</h3>
                                <p>Sem registros carregados.</p>
                            </div>
                            <button type="button" className={styles.acaoMenor} onClick={() => setModal(nome.toLowerCase())}>
                                Cadastrar
                            </button>
                            <span className={styles.acoesIndisponiveis}>Editar · Ativar/inativar após integração</span>
                        </article>
                    ))}
                    <ListaVazia titulo="Nomes de referência cadastrados" colunas={["Tipo", "Nome", "Situação", "Ações"]} />
                </div>
            )}

            {modal && (
                <FormularioModal
                    titulo={modal === "obras" ? "Cadastrar obra" : modal === "editar-obra" ? "Editar obra (prévia)" : modal === "exemplar" ? "Cadastrar exemplar" : `Cadastrar ${modal}`}
                    fechar={() => setModal(null)}
                    campos={modal === "obras" || modal === "editar-obra" ? camposObra : modal === "exemplar" ? [
                        { nome: "obra", label: "Obra" },
                        { nome: "patrimonio", label: "Número de patrimônio/tombo", obrigatorio: true },
                        { nome: "localizacao", label: "Localização na estante" },
                    ] : modal === "referencias" ? [
                        { nome: "tipo", label: "Tipo de cadastro", tipo: "select", opcoes: ["Autor", "Editora", "Categoria"], obrigatorio: true },
                        { nome: "nome", label: "Nome", obrigatorio: true },
                    ] : [{ nome: "nome", label: "Nome", obrigatorio: true }]}
                />
            )}
        </section>
    )
}
