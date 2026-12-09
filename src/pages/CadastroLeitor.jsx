import { Link } from "react-router"
import { FormularioConsulta } from "../components/Gestao/ComponentesGestao"
import styles from "./AcessoLeitor.module.css"

export default function CadastroLeitor() {
    return (
        <main className={styles.pagina}>
            <div className={styles.cartao}>
                <Link to="/" className={styles.voltar}>← Voltar à biblioteca</Link>
                <p className={styles.sobretitulo}>Acesso do leitor</p>
                <h1>Cadastro de leitor</h1>
                <p className={styles.intro}>Preencha seus dados para solicitar cadastro. O registro só poderá ser concluído após integração com o sistema da biblioteca.</p>
                <p className={styles.aviso} role="note">Não envie dados pessoais nesta prévia. O formulário não armazena nem transmite os campos.</p>
                <FormularioConsulta botao="Solicitar cadastro" campos={[
                    { nome: "nome", label: "Nome completo", obrigatorio: true },
                    { nome: "cpf", label: "CPF", obrigatorio: true },
                    { nome: "endereco", label: "Endereço", obrigatorio: true },
                    { nome: "telefone", label: "Telefone", tipo: "tel" },
                    { nome: "email", label: "E-mail", tipo: "email", obrigatorio: true },
                    { nome: "vinculo", label: "Vínculo escolar ou geral", tipo: "select", opcoes: ["Escolar", "Geral"], obrigatorio: true },
                ]} />
                <p className={styles.links}>Já tem cadastro? <Link to="/leitor/login">Acessar Minha Área</Link></p>
            </div>
        </main>
    )
}
