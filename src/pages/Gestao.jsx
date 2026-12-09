import { useEffect, useRef, useState } from "react"
import { Link } from "react-router"
import { User } from "../components/ComponentsHome/Icons/Icons"
import Devolucao from "../components/Gestao/Devolucao"
import GestaoAcervo from "../components/Gestao/GestaoAcervo"
import GestaoLeitores from "../components/Gestao/GestaoLeitores"
import NovoEmprestimo from "../components/Gestao/NovoEmprestimo"
import RenovacaoGestao from "../components/Gestao/RenovacaoGestao"
import styles from "./Gestao.module.css"

const modulos = [
    { id: "acervo", nome: "Gestão de Acervo" },
    { id: "emprestimo", nome: "Novo Empréstimo" },
    { id: "devolucao", nome: "Devolução" },
    { id: "renovacao", nome: "Renovação administrativa" },
    { id: "leitores", nome: "Gestão de Leitores" },
]

export default function Gestao() {
    const [moduloAtivo, setModuloAtivo] = useState("acervo")
    const [menuAberto, setMenuAberto] = useState(false)
    const tituloRef = useRef(null)
    const atual = modulos.find((modulo) => modulo.id === moduloAtivo)

    useEffect(() => {
        tituloRef.current?.focus()
    }, [moduloAtivo])

    function renderizarModulo() {
        switch (moduloAtivo) {
            case "acervo": return <GestaoAcervo />
            case "emprestimo": return <NovoEmprestimo />
            case "devolucao": return <Devolucao />
            case "renovacao": return <RenovacaoGestao />
            case "leitores": return <GestaoLeitores />
            default: return null
        }
    }

    return (
        <main className={styles.pagina}>
            <a className={styles.pular} href="#modulo-principal">Pular para o conteúdo</a>
            <aside className={`${styles.lateral} ${menuAberto ? styles.lateralAberta : ""}`}>
                <Link to="/" className={styles.marca}>Biblioteca Municipal</Link>
                <p className={styles.rotulo}>ÁREA DE GESTÃO</p>
                <nav className={styles.navegacao} aria-label="Módulos de gestão">
                    {modulos.map((modulo) => (
                        <button
                            key={modulo.id}
                            type="button"
                            className={moduloAtivo === modulo.id ? styles.itemAtivo : styles.item}
                            aria-current={moduloAtivo === modulo.id ? "page" : undefined}
                            onClick={() => {
                                setModuloAtivo(modulo.id)
                                setMenuAberto(false)
                            }}
                        >
                            {modulo.nome}
                        </button>
                    ))}
                    <Link to="/acervo" className={styles.itemLink}>Consultar Acervo</Link>
                </nav>
                <div className={styles.lateralRodape}>
                    <p><User size={16} /> Acesso administrativo</p>
                    <span>Autenticação pendente de integração</span>
                    <Link to="/admin/login">Acesso administrativo</Link>
                </div>
            </aside>

            <div className={styles.corpo}>
                <header className={styles.topo}>
                    <button
                        type="button"
                        className={styles.menuBtn}
                        aria-expanded={menuAberto}
                        onClick={() => setMenuAberto(!menuAberto)}
                    >
                        {menuAberto ? "Fechar navegação" : "Módulos"}
                    </button>
                    <Link to="/" className={styles.linkPublico}>Voltar ao site público</Link>
                    <span className={styles.selo}>Layout para integração · sem autenticação</span>
                </header>

                <section id="modulo-principal" className={styles.conteudo} aria-labelledby="titulo-modulo">
                    <div className={styles.aviso}>
                        Prévia de interface: nenhuma leitura ou gravação está conectada ao backend. Não use dados reais. A autorização e o papel administrativo precisam ser validados pelo servidor.
                    </div>
                    <p className={styles.avisoPermissao}>Usuários e Acessos não aparece neste protótipo porque ainda não existe sessão administrativa verificável. No sistema integrado, o módulo deve ser exibido somente para ROLE_ADMIN.</p>
                    <p className={styles.sobretitulo}>Painel de Gestão</p>
                    <h1 id="titulo-modulo" ref={tituloRef} tabIndex={-1}>{atual?.nome}</h1>
                    {renderizarModulo()}
                </section>
            </div>
        </main>
    )
}
