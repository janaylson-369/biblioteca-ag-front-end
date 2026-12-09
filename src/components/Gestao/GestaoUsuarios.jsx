import { useState } from "react"
import { AvisoIntegracao, FormularioModal, ListaVazia } from "./ComponentesGestao"
import styles from "./CabecalhoModulo.module.css"

export default function GestaoUsuarios() {
    const [modal, setModal] = useState(false)

    return (
        <section>
            <header className={styles.header}>
                <div>
                    <h2>Usuários e Acessos</h2>
                    <p>Disponível somente para contas com papel ROLE_ADMIN.</p>
                </div>
                <button type="button" onClick={() => setModal(true)}>Criar conta</button>
            </header>
            <AvisoIntegracao>A autorização ROLE_ADMIN deve ser validada no servidor. A interface sozinha não protege esta área.</AvisoIntegracao>
            <ListaVazia titulo="Contas administrativas" colunas={["Nome", "Usuário", "E-mail", "Papel", "Situação", "Ações"]} />
            <section className={styles.controles} aria-label="Controles para conta selecionada">
                <h3>Alterar conta selecionada</h3>
                <label>
                    Papel
                    <select defaultValue="" disabled>
                        <option value="">Selecione uma conta primeiro</option>
                        <option value="ROLE_OPERADOR">ROLE_OPERADOR</option>
                        <option value="ROLE_ADMIN">ROLE_ADMIN</option>
                    </select>
                </label>
                <label className={styles.ativo}>
                    <input type="checkbox" disabled />
                    Conta ativa
                </label>
                <button type="button" disabled>Aplicar alteração (requer integração e autorização)</button>
            </section>
            {modal && <FormularioModal titulo="Criar conta administrativa" fechar={() => setModal(false)} campos={[
                { nome: "nome", label: "Nome", obrigatorio: true },
                { nome: "usuario", label: "Usuário", obrigatorio: true },
                { nome: "email", label: "E-mail", tipo: "email", obrigatorio: true },
                { nome: "senha", label: "Senha inicial", tipo: "password", obrigatorio: true },
                { nome: "papel", label: "Papel", tipo: "select", opcoes: ["ROLE_OPERADOR", "ROLE_ADMIN"], obrigatorio: true },
            ]} />}
        </section>
    )
}
