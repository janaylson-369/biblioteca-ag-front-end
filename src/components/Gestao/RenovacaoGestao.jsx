import { AvisoIntegracao, FormularioConsulta, ListaVazia } from "./ComponentesGestao"

export default function RenovacaoGestao() {
    return (
        <section>
            <h2>Renovação administrativa</h2>
            <AvisoIntegracao>A mesma política da renovação pública deve ser aplicada pela API. Nenhum prazo pode ser alterado nesta tela isolada.</AvisoIntegracao>
            <FormularioConsulta botao="Verificar renovação" campos={[
                { nome: "emprestimo", label: "Número do empréstimo", obrigatorio: true },
                { nome: "leitor", label: "CPF ou matrícula", obrigatorio: true },
            ]} />
            <ListaVazia titulo="Resultado da verificação" colunas={["Empréstimo", "Leitor", "Prazo atual", "Resultado", "Novo prazo"]} />
        </section>
    )
}
