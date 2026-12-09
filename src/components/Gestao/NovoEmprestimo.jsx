import { AvisoIntegracao, FormularioConsulta, ListaVazia } from "./ComponentesGestao"

export default function NovoEmprestimo() {
    return (
        <section>
            <h2>Novo Empréstimo</h2>
            <AvisoIntegracao>As verificações de leitor, exemplar, disponibilidade e prazo precisam ser realizadas pelo backend antes de registrar qualquer empréstimo.</AvisoIntegracao>
            <FormularioConsulta botao="Verificar e registrar empréstimo" campos={[
                { nome: "leitor", label: "CPF ou matrícula do leitor", obrigatorio: true },
                { nome: "exemplar", label: "Código do exemplar", obrigatorio: true },
                { nome: "prazo", label: "Prazo (3 a 30 dias)", tipo: "number", min: 3, max: 30, obrigatorio: true },
            ]} />
            <ListaVazia titulo="Resultado da consulta" colunas={["Leitor", "Exemplar", "Situação", "Prazo de devolução"]} />
        </section>
    )
}
