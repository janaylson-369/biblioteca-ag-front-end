import { useState } from "react"
import { AvisoIntegracao, FormularioModal, ListaVazia } from "./ComponentesGestao"
import styles from "./CabecalhoModulo.module.css"

export default function GestaoLeitores() {
    const [modal, setModal] = useState("")

    return (
        <section>
            <header className={styles.header}>
                <div>
                    <h2>Gestão de Leitores</h2>
                    <p>Cadastro, situação e pendências dos leitores.</p>
                </div>
                <div className={styles.acoes}>
                    <button type="button" onClick={() => setModal("novo")}>Cadastrar leitor</button>
                    <button type="button" className={styles.secundario} onClick={() => setModal("editar")}>Prévia de edição</button>
                </div>
            </header>
            <AvisoIntegracao>Dados pessoais, identificação de atrasos e períodos de suspensão serão carregados e validados pelo backend.</AvisoIntegracao>
            <p className={styles.situacoes}>Situações previstas: <strong>Apto</strong>, <strong>Suspenso</strong> e <strong>Pendência por atraso</strong>. A origem dos estados será o sistema integrado.</p>
            <ListaVazia titulo="Leitores cadastrados" colunas={["Nome", "Matrícula", "CPF", "E-mail", "Telefone", "Situação", "Suspensão"]} />
            {modal && <FormularioModal titulo={modal === "editar" ? "Editar leitor (prévia)" : "Cadastrar leitor"} fechar={() => setModal("")} campos={[
                { nome: "nome", label: "Nome", obrigatorio: true },
                { nome: "cpf", label: "CPF", obrigatorio: true },
                { nome: "endereco", label: "Endereço" },
                { nome: "telefone", label: "Telefone", tipo: "tel" },
                { nome: "email", label: "E-mail", tipo: "email" },
                { nome: "vinculo", label: "Vínculo escolar ou geral", tipo: "select", opcoes: ["Escolar", "Geral"], obrigatorio: true },
            ]} />}
        </section>
    )
}
