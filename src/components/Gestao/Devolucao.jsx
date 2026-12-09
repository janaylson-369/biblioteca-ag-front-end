import { useState } from "react"
import { AvisoIntegracao, FormularioConsulta, ListaVazia } from "./ComponentesGestao"
import styles from "./OperacaoGestao.module.css"

export default function Devolucao() {
    const [inspecionado, setInspecionado] = useState(false)
    const [mensagem, setMensagem] = useState("")

    return (
        <section>
            <h2>Devolução</h2>
            <AvisoIntegracao>A consulta de empréstimos ativos, o cálculo de atrasos e a suspensão do leitor dependem do backend e da política institucional.</AvisoIntegracao>
            <FormularioConsulta botao="Buscar empréstimos ativos" campos={[
                { nome: "busca", label: "Código do exemplar, CPF, matrícula ou nome do leitor", obrigatorio: true },
            ]} />
            <label className={styles.selecaoEmprestimo}>
                Selecionar empréstimo
                <select disabled defaultValue="">
                    <option value="">Resultados da busca aparecerão aqui após a integração</option>
                </select>
            </label>
            <ListaVazia titulo="Empréstimos ativos encontrados" colunas={["Obra", "Exemplar", "Leitor", "Prazo de devolução", "Selecionar"]} />
            <div className={styles.confirmacao}>
                <label>
                    <input type="checkbox" checked={inspecionado} onChange={(event) => setInspecionado(event.target.checked)} />
                    Confirmo que a obra foi inspecionada no balcão.
                </label>
                <button type="button" disabled={!inspecionado} onClick={() => setMensagem("Backend não conectado: a devolução e qualquer suspensão não foram registradas.")}>
                    Registrar devolução
                </button>
                <small>O registro não estará disponível até a integração com o backend.</small>
                {mensagem && <small role="status">{mensagem}</small>}
            </div>
        </section>
    )
}
