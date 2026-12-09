import { Link } from "react-router"
import styles from "./Footer.module.css"

const links = [
    { to: "/acervo", label: "Acervo" },
    { to: "/categorias", label: "Categorias" },
    { to: "/renovacao", label: "Renovação" },
    { to: "/minha-area", label: "Minha Área do leitor" },
    { to: "/#horarios", label: "Horários e localização" },
    { to: "/admin/login", label: "Área do Servidor" },
]

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.conteudo}>
                <section className={styles.institucional}>
                    <h2>Biblioteca Municipal de Alagoa Grande</h2>
                    <p>Prefeitura Municipal de Alagoa Grande · Paraíba</p>
                    <p className={styles.nota}>Telefone, e-mail, endereço e horários oficiais serão publicados após confirmação pela administração.</p>
                </section>
                <nav className={styles.links} aria-label="Atalhos do rodapé">
                    <h2>Atalhos</h2>
                    {links.map((link) => <Link key={link.to} to={link.to}>{link.label}</Link>)}
                </nav>
                <section className={styles.acessibilidade}>
                    <h2>Acessibilidade</h2>
                    <p>Recursos de contraste e ampliação de texto disponíveis no cabeçalho.</p>
                    <div className={styles.vlibras} aria-label="Área reservada para integração com VLibras">
                        Integração VLibras
                    </div>
                </section>
            </div>
            <div className={styles.rodape}>
                <p>© Biblioteca Municipal de Alagoa Grande</p>
                <p>Informações de contato aguardam confirmação institucional.</p>
            </div>
        </footer>
    )
}
