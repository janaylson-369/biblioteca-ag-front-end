import { useEffect, useRef, useState } from "react"
import styles from "./ComponentesGestao.module.css"

export function AvisoIntegracao({ children = "Tela preparada para integração. Consultas e alterações não estão conectadas ao backend e nenhum dado será salvo." }) {
    return <p className={styles.aviso} role="note">{children}</p>
}

export function ListaVazia({ titulo, colunas }) {
    return (
        <div className={styles.tabelaContainer}>
            <h3>{titulo}</h3>
            <div className={styles.rolagemTabela}>
                <table>
                    <thead>
                        <tr>{colunas.map((coluna) => <th key={coluna} scope="col">{coluna}</th>)}</tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colSpan={colunas.length} className={styles.vazio}>
                                Sem registros para exibir. A lista será carregada após a integração com o backend.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export function FormularioModal({ titulo, campos, fechar }) {
    const ref = useRef(null)
    const [mensagem, setMensagem] = useState("")
    const [erroArquivo, setErroArquivo] = useState("")
    const [preview, setPreview] = useState("")

    useEffect(() => {
        const dialog = ref.current
        dialog?.showModal()
        return () => {
            if (dialog?.open) dialog.close()
        }
    }, [])

    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview)
        }
    }, [preview])

    function atualizarArquivo(event) {
        const arquivo = event.target.files?.[0]
        setErroArquivo("")
        setPreview("")
        if (!arquivo) return

        if (!["image/jpeg", "image/png"].includes(arquivo.type)) {
            setErroArquivo("Selecione uma imagem JPEG ou PNG.")
            event.target.value = ""
            return
        }
        if (arquivo.size > 1.5 * 1024 * 1024) {
            setErroArquivo("A imagem deve ter no máximo 1,5 MB.")
            event.target.value = ""
            return
        }
        setPreview(URL.createObjectURL(arquivo))
    }

    function enviar(event) {
        event.preventDefault()
        setMensagem("Backend não conectado: os dados não foram enviados nem salvos.")
    }

    return (
        <dialog
            ref={ref}
            className={styles.dialog}
            aria-labelledby="titulo-dialog"
            onCancel={(event) => {
                event.preventDefault()
                fechar()
            }}
        >
            <div className={styles.dialogTopo}>
                <h2 id="titulo-dialog">{titulo}</h2>
                <button type="button" className={styles.fechar} onClick={fechar} aria-label="Fechar formulário">×</button>
            </div>
            <AvisoIntegracao />
            <form className={styles.formulario} onSubmit={enviar}>
                {campos.map((campo) => (
                    <label className={styles.campo} key={campo.nome}>
                        <span>{campo.label}</span>
                        {campo.tipo === "textarea" ? (
                            <textarea name={campo.nome} rows="4" required={campo.obrigatorio} />
                        ) : campo.tipo === "select" ? (
                            <select name={campo.nome} defaultValue="" required={campo.obrigatorio}>
                                <option value="" disabled>Selecione</option>
                                {campo.opcoes.map((opcao) => <option key={opcao} value={opcao}>{opcao}</option>)}
                            </select>
                        ) : campo.tipo === "file" ? (
                            <>
                                <input
                                    type="file"
                                    name={campo.nome}
                                    accept="image/jpeg,image/png"
                                    onChange={atualizarArquivo}
                                    aria-describedby="restricao-capa"
                                />
                                <small id="restricao-capa">JPEG ou PNG, até 1,5 MB.</small>
                                {erroArquivo && <small className={styles.erro}>{erroArquivo}</small>}
                                {preview && <img className={styles.preview} src={preview} alt="Prévia da capa selecionada" />}
                            </>
                        ) : (
                            <input
                                type={campo.tipo ?? "text"}
                                name={campo.nome}
                                required={campo.obrigatorio}
                                min={campo.min}
                                max={campo.max}
                            />
                        )}
                    </label>
                ))}
                <div className={styles.acoes}>
                    <button className={styles.botaoSecundario} type="button" onClick={fechar}>Cancelar</button>
                    <button className={styles.botaoPrimario} type="submit">Salvar</button>
                </div>
            </form>
            {mensagem && <p className={styles.resultado} role="status">{mensagem}</p>}
        </dialog>
    )
}

export function FormularioConsulta({ campos, botao = "Consultar" }) {
    const [mensagem, setMensagem] = useState("")

    function enviar(event) {
        event.preventDefault()
        setMensagem("Backend não conectado: nenhuma consulta foi realizada.")
    }

    return (
        <form className={styles.formularioConsulta} onSubmit={enviar}>
            {campos.map((campo) => (
                <label className={styles.campo} key={campo.nome}>
                    <span>{campo.label}</span>
                    {campo.tipo === "select" ? (
                        <select name={campo.nome} defaultValue="" required={campo.obrigatorio}>
                            <option value="" disabled>Selecione</option>
                            {campo.opcoes.map((opcao) => <option key={opcao}>{opcao}</option>)}
                        </select>
                    ) : campo.tipo === "textarea" ? (
                        <textarea name={campo.nome} rows="3" required={campo.obrigatorio} />
                    ) : (
                        <input
                            type={campo.tipo ?? "text"}
                            name={campo.nome}
                            min={campo.min}
                            max={campo.max}
                            required={campo.obrigatorio}
                        />
                    )}
                </label>
            ))}
            <button type="submit" className={styles.botaoPrimario}>{botao}</button>
            {mensagem && <p className={styles.resultado} role="status">{mensagem}</p>}
        </form>
    )
}
