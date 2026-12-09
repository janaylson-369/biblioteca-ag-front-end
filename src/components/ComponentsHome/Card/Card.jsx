import { useState } from "react";
import { Link } from "react-router";
import { createPortal } from "react-dom";
import styles from "./Card.module.css";
import { ArrowRight } from "../Icons/Icons";

export default function Card({ id, titulo, autor, categoria, disponivel = true, corCapa = "tan", capa }) {
    const [reservaAberta, setReservaAberta] = useState(false)
    const [mensagem, setMensagem] = useState("")

    function solicitarReserva(event) {
        event.preventDefault()
        setMensagem("A reserva online depende da integração com o sistema da biblioteca. Nenhuma solicitação foi enviada.")
    }

    return (
        <article className={styles.divCard}>
            <div className={`${styles.divCapaLivro} ${styles[corCapa] ?? ""}`}>
                <span className={disponivel ? styles.iconDisponivel : styles.iconEmprestado}>
                    <i className={styles.ponto} />
                    {disponivel ? "Disponível" : "Emprestado"}
                </span>

                {capa ? (
                    <img src={capa} alt={`Capa do livro ${titulo}`} className={styles.capaLivro} />
                ) : (
                    <div className={styles.capaVazia} aria-hidden="true" />
                )}
            </div>

            <div className={styles.cabecalhoLivro}>
                <p className={styles.genero}>{categoria}</p>
                <h3 className={styles.tituloLivro}>{titulo}</h3>
                <p className={styles.autor}>{autor}</p>
                <div className={styles.acoes}>
                    <Link to={id ? `/acervo/${id}` : "/acervo"} className={styles.verDetalhes}>Ver detalhes <ArrowRight size={14} /></Link>
                    <button type="button" className={styles.reservar} onClick={() => { setReservaAberta(true); setMensagem("") }}>
                        Reservar livro
                    </button>
                </div>
            </div>
            {reservaAberta && createPortal(
                <div className={styles.modalFundo} role="presentation" onMouseDown={(event) => {
                    if (event.target === event.currentTarget) setReservaAberta(false)
                }}>
                    <section className={styles.modalReserva} role="dialog" aria-modal="true" aria-labelledby={`reserva-${titulo}`}>
                        <button type="button" className={styles.fecharModal} aria-label="Fechar" onClick={() => setReservaAberta(false)}>×</button>
                        <h2 id={`reserva-${titulo}`}>Reservar {titulo}</h2>
                        <p>A solicitação requer autenticação do leitor e integração com o sistema da biblioteca.</p>
                        <div className={styles.avisoReserva}>Esta tela é apenas uma prévia. Nenhuma reserva será registrada.</div>
                        <form onSubmit={solicitarReserva}>
                            <label>
                                CPF ou matrícula
                                <input name="leitor" required />
                            </label>
                            <button type="submit" className={styles.reservar}>Solicitar reserva</button>
                        </form>
                        {mensagem && <p className={styles.mensagemReserva} role="status">{mensagem}</p>}
                    </section>
                </div>,
                document.body
            )}
        </article>
    )
}
