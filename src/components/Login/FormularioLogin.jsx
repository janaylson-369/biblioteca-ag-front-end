import { useState } from "react"
import styles from "./FormularioLogin.module.css"

export default function FormularioLogin() {
    const [mensagem, setMensagem] = useState("")

    function enviarFormulario(event) {
        event.preventDefault()
        event.currentTarget.reset()
        setMensagem("A autenticação administrativa ainda não está conectada. Nenhuma credencial foi enviada ou armazenada.")
    }

    return (
        <section className={styles.painel} aria-labelledby="titulo-login">
            <div className={styles.cabecalho}>
                <h2 id="titulo-login">Entrar na área administrativa</h2>
                <p>Acesso restrito a servidores autorizados da biblioteca.</p>
            </div>

            <div className={styles.avisoSeguranca} role="note">
                A autenticação administrativa depende do serviço institucional. Não informe credenciais reais enquanto essa integração não estiver disponível.
            </div>

            <form className={styles.formulario} onSubmit={enviarFormulario}>
                <label className={styles.campo}>
                    <span>Matrícula, usuário ou e-mail institucional</span>
                    <input
                        name="identificador"
                        type="text"
                        placeholder="Digite sua matrícula ou e-mail"
                        autoComplete="username"
                        required
                    />
                </label>

                <label className={styles.campo}>
                    <span>Senha</span>
                    <input
                        name="senha"
                        type="password"
                        placeholder="Digite sua senha"
                        autoComplete="current-password"
                        required
                    />
                </label>

                <button className={styles.botao} type="submit">
                    Continuar
                </button>
            </form>

            {mensagem && <p className={styles.erro} role="status">{mensagem}</p>}

            <p className={styles.suporte}>
                Para acesso ou problemas com a conta, procure a administração da biblioteca.
            </p>
        </section>
    )
}
