import { Link } from "react-router"
import { FormularioConsulta } from "../components/Gestao/ComponentesGestao"
import styles from "./AcessoLeitor.module.css"

export default function MinhaArea() {
    return (
        <main className={styles.pagina}>
            <div className={styles.cartao}>
                <Link to="/" className={styles.voltar}>← Voltar à biblioteca</Link>
                <p className={styles.sobretitulo}>Área do leitor</p>
                <h1>Minha Área</h1>
                <p className={styles.intro}>Consulte empréstimos e reservas após a integração com o sistema da biblioteca.</p>
                <p className={styles.aviso} role="note">A autenticação do leitor ainda não está conectada. Não informe dados reais.</p>
                <FormularioConsulta botao="Acessar Minha Área" campos={[
                    { nome: "identificador", label: "CPF ou matrícula", obrigatorio: true },
                    { nome: "senha", label: "Senha", tipo: "password", obrigatorio: true },
                ]} />
                <p className={styles.links}>Ainda não tem cadastro? <Link to="/leitor/cadastro">Solicitar cadastro</Link></p>
            </div>
        </main>
    )
}
