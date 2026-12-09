import { useState } from "react"
import styles from './Nav.module.css'
import logo from '../../../assets/imgs/Brasaoalagoagrande.png'
import { Accessibility, Search, User } from '../Icons/Icons'
import { Link, useLocation, useNavigate } from 'react-router'

const links = [
    { label: 'Início', href: '/', rota: true },
    { label: 'Acervo Online', href: '/acervo', rota: true },
    { label: 'Categorias', href: '/categorias', rota: true },
    { label: 'Renovação', href: '/renovacao', rota: true },
    { label: 'Horários e localização', href: '/#horarios', rota: true },
]

export default function Nav() {
    const { pathname } = useLocation()
    const navigate = useNavigate()
    const [menuAberto, setMenuAberto] = useState(false)
    const [busca, setBusca] = useState("")
    const [altoContraste, setAltoContraste] = useState(false)
    const [textoAmpliado, setTextoAmpliado] = useState(false)

    function atualizarAcessibilidade(chave, ativado) {
        document.documentElement.classList.toggle(chave, ativado)
    }

    function enviarBusca(event) {
        event.preventDefault()
        navigate(`/acervo?q=${encodeURIComponent(busca.trim())}`)
        setMenuAberto(false)
    }

    return (
        <header className={styles.nav}>
            <div className={styles.skip}>
                <a href="#conteudo-principal">Pular para o conteúdo</a>
            </div>
            <div className={styles.navTop}>
                <div className={styles.container + ' ' + styles.navTopInner}>
                    <p className={styles.navTopTitle}>Prefeitura Municipal de Alagoa Grande</p>
                    <div className={styles.navTopAcoes}>
                        <button
                            type="button"
                            className={styles.acessibilidadeBtn}
                            aria-pressed={altoContraste}
                            onClick={() => {
                                const proximo = !altoContraste
                                setAltoContraste(proximo)
                                atualizarAcessibilidade("alto-contraste", proximo)
                            }}
                        >
                            <Accessibility size={13} /> Alto contraste
                        </button>
                        <button
                            type="button"
                            className={styles.acessibilidadeBtn}
                            aria-pressed={textoAmpliado}
                            onClick={() => {
                                const proximo = !textoAmpliado
                                setTextoAmpliado(proximo)
                                atualizarAcessibilidade("texto-ampliado", proximo)
                            }}
                        >
                            A+ Texto ampliado
                        </button>
                    </div>
                </div>
            </div>

            <div className={styles.navBottom}>
                <div className={styles.container + ' ' + styles.navBottomInner}>
                    <Link to="/" className={styles.logoTitulo}>
                        <img src={logo} className={styles.logo} alt="Brasão de Alagoa Grande" />
                        <div className={styles.tituloDiv}>
                            <span className={styles.tituloH2}>Biblioteca Municipal</span>
                            <span className={styles.tituloP}>Alagoa Grande · Paraíba</span>
                        </div>
                    </Link>

                    <button
                        type="button"
                        className={styles.menuBtn}
                        aria-expanded={menuAberto}
                        aria-controls="navegacao-publica"
                        onClick={() => setMenuAberto(!menuAberto)}
                    >
                        {menuAberto ? "Fechar menu" : "Menu"}
                    </button>
                    <nav
                        id="navegacao-publica"
                        className={`${styles.navLinks} ${menuAberto ? styles.navLinksAberto : ""}`}
                        aria-label="Navegação principal"
                    >
                        <div className={styles.links}>
                            {links.map((l) => {
                                const ativo = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href)
                                return (
                                    <Link
                                        key={l.label}
                                        to={l.href}
                                        className={ativo ? styles.navLinkAtivo : styles.navLink}
                                        onClick={() => setMenuAberto(false)}
                                    >
                                        {l.label}
                                    </Link>
                                )
                            })}
                        </div>
                        <form className={styles.buscaGlobal} role="search" onSubmit={enviarBusca}>
                            <label className={styles.srOnly} htmlFor="busca-global">Buscar no acervo</label>
                            <input
                                id="busca-global"
                                value={busca}
                                onChange={(event) => setBusca(event.target.value)}
                                placeholder="Buscar no acervo"
                            />
                            <button type="submit" aria-label="Pesquisar"><Search size={16} /></button>
                        </form>
                        <Link to="/admin/login" className={styles.buttonEntrar} onClick={() => setMenuAberto(false)}>
                            <User size={14} /> Área do Servidor
                        </Link>
                        <span className={styles.vlibras} aria-label="Área reservada para integração com VLibras">VLibras</span>
                    </nav>
                </div>
            </div>
        </header>
    )
}
