import { Link } from "react-router"
import { User } from "../components/ComponentsHome/Icons/Icons"
import FormularioLogin from "../components/Login/FormularioLogin"
import styles from "./Login.module.css"

export default function Login() {
    return (
        <main className={styles.pagina}>
            <header className={styles.topo}>
                <Link to="/" className={styles.voltar}>← Voltar à biblioteca</Link>
                <span className={styles.icone}><User size={22} /></span>
                <p className={styles.sobretitulo}>Acesso administrativo</p>
                <h1>Login administrativo</h1>
                <p className={styles.descricao}>Biblioteca Municipal de Alagoa Grande</p>
            </header>
            <FormularioLogin />
            <p className={styles.cadastroLeitor}>
                É leitor? <Link to="/leitor/login">Acesse sua área</Link> ou <Link to="/leitor/cadastro">cadastre-se</Link>.
            </p>
        </main>
    )
}
